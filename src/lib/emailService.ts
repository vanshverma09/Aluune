// Email service to send emails via PHP backend

const API_BASE_URL = '/api'; // PHP files are in public/api folder

export interface AuthEmailData {
  type: 'signup' | 'login';
  email: string;
  name: string;
  profileCompletion?: number;
}

export interface OrderEmailData {
  type: 'order_placed' | 'status_update';
  orderData: {
    orderId: string;
    customerName: string;
    customerEmail: string;
    status?: string;
    items: Array<{
      productName: string;
      productImage?: string;
      quantity: number;
      price: number;
    }>;
    subtotal?: number;
    discount?: number;
    shipping?: number;
    total: number;
    shippingAddress: {
      fullName: string;
      phone: string;
      address: string;
      city: string;
      state: string;
      pincode: string;
    };
    paymentMethod?: 'upi' | 'card' | 'cod';
    razorpayPaymentId?: string | null;
    razorpayOrderId?: string | null;
  };
}

export interface ContactEmailData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Send authentication-related emails (signup, login)
 */
export async function sendAuthEmail(data: AuthEmailData): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/send-auth-email.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error sending auth email:', error);
    return {
      success: false,
      message: 'Failed to send email',
    };
  }
}

/**
 * Send order-related emails (order placed, status update)
 */
export async function sendOrderEmail(data: OrderEmailData): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/send-order-email.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error sending order email:', error);
    return {
      success: false,
      message: 'Failed to send email',
    };
  }
}

/**
 * Send contact form email
 */
export async function sendContactEmail(data: ContactEmailData): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/send-contact-email.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error sending contact email:', error);
    return {
      success: false,
      message: 'Failed to send email',
    };
  }
}
