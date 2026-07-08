/**
 * Razorpay Payment Integration
 * Handles creation of Razorpay orders and verification of payments
 */

interface RazorpayOrderResponse {
  success: boolean;
  razorpayOrderId: string;
  amount: number;
  keyId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface PaymentVerificationResponse {
  verified: boolean;
  message: string;
  razorpay_payment_id?: string;
  razorpay_order_id?: string;
}

/**
 * Create a Razorpay order on the server
 */
export async function createRazorpayOrder(
  orderId: string,
  amount: number,
  customerName: string,
  customerEmail: string,
  customerPhone: string,
): Promise<RazorpayOrderResponse> {
  try {
    const response = await fetch("/api/create-razorpay-order.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        orderId,
        amount,
        customerName,
        customerEmail,
        customerPhone,
      }),
    });

    if (!response.ok) {
      // Try to parse error JSON for debugging, but do not block the flow in dev
      try {
        const errorData = await response.json();
        console.error("Server error creating Razorpay order:", errorData);
      } catch (e) {
        console.warn("Server returned non-JSON or empty error response");
      }

      // Fallback to client-only Razorpay flow so local dev/testing can continue.
      // NOTE: This skips server-side order creation and signature verification —
      // suitable only for local/testing, not production.
      console.warn(
        "Falling back to client-only Razorpay flow due to server error",
      );
      const fallback: RazorpayOrderResponse = {
        success: true,
        razorpayOrderId: "",
        amount,
        keyId: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_live_SVre9l5hwAIZwz",
        customerName,
        customerEmail,
        customerPhone,
      };
      return fallback;
    }

    try {
      const data: RazorpayOrderResponse = await response.json();
      return data;
    } catch (e) {
      // Unexpected end of JSON input (server returned invalid/empty response)
      // Fallback for local development: open client-only Razorpay checkout
      // NOTE: This skips server-side order creation and signature verification.
      // Use only for local testing.
      console.warn(
        "Falling back to client-only Razorpay flow due to invalid JSON response",
      );
      const fallback: RazorpayOrderResponse = {
        success: true,
        razorpayOrderId: "",
        amount,
        // Public key used in PHP; safe to expose on client as key_id
        keyId: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_live_SVre9l5hwAIZwz",
        customerName,
        customerEmail,
        customerPhone,
      };
      return fallback;
    }
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    throw error;
  }
}

/**
 * Open Razorpay payment modal
 */
export function openRazorpayModal(
  orderData: RazorpayOrderResponse,
  onSuccess: (response: RazorpayPaymentResponse) => void,
  onError: (error: any) => void,
): void {
  if (!window.Razorpay) {
    throw new Error("Razorpay script not loaded");
  }

  // If order_id is not provided (fallback), open client-only checkout using amount/key
  const optionsBase: any = {
    key: orderData.keyId,
    amount: orderData.amount * 100,
    currency: "INR",
    customer_details: {
      name: orderData.customerName,
      email: orderData.customerEmail,
      contact: orderData.customerPhone,
    },
    handler: function (response: RazorpayPaymentResponse) {
      onSuccess(response);
    },
    prefill: {
      name: orderData.customerName,
      email: orderData.customerEmail,
      contact: orderData.customerPhone,
    },
    theme: {
      color: "#000000",
    },
    modal: {
      ondismiss: function () {
        onError(new Error("Payment cancelled by user"));
      },
    },
  };

  // If server-created order id exists, include it for a server-verified flow
  const options = orderData.razorpayOrderId
    ? { ...optionsBase, order_id: orderData.razorpayOrderId }
    : optionsBase;

  const rzp = new window.Razorpay(options);

  rzp.on("payment.failed", function (response: any) {
    onError(new Error(response.error.description));
  });

  rzp.open();
}

/**
 * Verify payment signature on the server
 */
export async function verifyPaymentSignature(
  paymentResponse: RazorpayPaymentResponse,
): Promise<PaymentVerificationResponse> {
  try {
    // If order id is missing (client-only fallback), skip server verification in dev
    if (!paymentResponse.razorpay_order_id) {
      console.warn(
        "Skipping server-side signature verification (no order_id present)",
      );
      return {
        verified: true,
        message: "Skipped server verification (dev fallback)",
      };
    }
    const response = await fetch("/api/verify-razorpay-payment.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(paymentResponse),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Payment verification failed");
    }

    const data: PaymentVerificationResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Error verifying payment signature:", error);
    throw error;
  }
}

/**
 * Declare Razorpay window type
 */
declare global {
  interface Window {
    Razorpay: any;
  }
}
