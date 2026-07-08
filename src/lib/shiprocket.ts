export interface ShiprocketOrderPayload {
  orderId: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  paymentMethod: 'upi' | 'card' | 'cod';
  subtotal: number;
  discount: number;
}

export interface ShiprocketOrderResult {
  success: boolean;
  shiprocketOrderId?: number | null;
  shipmentId?: number | null;
  awbCode?: string;
  courierName?: string;
  status?: string;
  error?: string;
  detail?: unknown;
}

export interface ShiprocketTrackingResult {
  success: boolean;
  awbCode?: string;
  courierName?: string;
  currentStatus?: string;
  origin?: string;
  destination?: string;
  edd?: string;
  activities?: Array<{ date: string; activity: string; location: string }>;
  error?: string;
}

export async function createShiprocketOrder(
  payload: ShiprocketOrderPayload
): Promise<ShiprocketOrderResult> {
  try {
    const resp = await fetch('/api/shiprocket-create-order.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    return data as ShiprocketOrderResult;
  } catch (error: any) {
    console.error('Shiprocket create order error:', error);
    return { success: false, error: error?.message ?? 'Network error' };
  }
}

export async function trackShiprocketOrder(
  shipmentId: number | string
): Promise<ShiprocketTrackingResult> {
  try {
    const resp = await fetch(
      `/api/shiprocket-track-order.php?shipment_id=${encodeURIComponent(shipmentId)}`
    );
    const data = await resp.json();
    return data as ShiprocketTrackingResult;
  } catch (error: any) {
    console.error('Shiprocket track order error:', error);
    return { success: false, error: error?.message ?? 'Network error' };
  }
}
