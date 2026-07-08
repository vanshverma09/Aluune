import { collection, getDocs, doc, getDoc, setDoc, query, where, orderBy, Timestamp } from 'firebase/firestore';
import { db } from './firebase';

export type PaymentMethod = 'upi' | 'card' | 'cod';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'cod_pending' | 'partially_paid';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  couponCode: string;
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: PaymentMethod;
  paymentStatus?: PaymentStatus;
  codAdvancePaid?: number;
  codDueAmount?: number;
  razorpayOrderId?: string | null;
  razorpayPaymentId?: string | null;
  razorpaySignature?: string | null;
  shiprocketOrderId?: number | null;
  shipmentId?: number | null;
  awbCode?: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: any;
  updatedAt: any;
}

const ORDERS_COLLECTION = 'orders';

// Create a new order
export async function createOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<string | null> {
  try {
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const orderData: Order = {
      ...order,
      id: orderId,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
    
    console.log('Creating order with ID:', orderId);
    console.log('Order data:', orderData);
    
    await setDoc(doc(db, ORDERS_COLLECTION, orderId), orderData);
    console.log('Order created successfully:', orderId);
    return orderId;
  } catch (error: any) {
    console.error('Error creating order:', error);
    console.error('Error code:', error?.code);
    console.error('Error message:', error?.message);
    return null;
  }
}

export async function updateOrderPayment(
  orderId: string,
  payment: {
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    razorpayOrderId?: string | null;
    razorpayPaymentId?: string | null;
    razorpaySignature?: string | null;
  }
): Promise<boolean> {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, orderId);
    await setDoc(
      docRef,
      {
        ...payment,
        updatedAt: Timestamp.now(),
      },
      { merge: true }
    );
    return true;
  } catch (error: any) {
    console.error('Error updating order payment:', error);
    console.error('Error code:', error?.code);
    return false;
  }
}

// Fetch all orders (for admin)
export async function getAllOrders(): Promise<Order[]> {
  try {
    console.log('Fetching all orders from Firestore...');
    const q = query(collection(db, ORDERS_COLLECTION), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const orders: Order[] = [];
    querySnapshot.forEach((doc) => {
      orders.push(doc.data() as Order);
    });
    console.log('Fetched orders:', orders.length, orders);
    return orders;
  } catch (error: any) {
    console.error('Error fetching orders:', error);
    console.error('Error code:', error?.code);
    return [];
  }
}

// Fetch orders by user email
export async function getOrdersByUser(userEmail: string): Promise<Order[]> {
  try {
    console.log('Fetching orders for user:', userEmail);
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where('userEmail', '==', userEmail),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const orders: Order[] = [];
    querySnapshot.forEach((doc) => {
      orders.push(doc.data() as Order);
    });
    console.log('Fetched user orders:', orders.length, orders);
    return orders;
  } catch (error: any) {
    console.error('Error fetching user orders:', error);
    console.error('Error code:', error?.code);
    return [];
  }
}

// Fetch single order by ID
export async function getOrderById(orderId: string): Promise<Order | null> {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, orderId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data() as Order;
    }
    return null;
  } catch (error) {
    console.error('Error fetching order:', error);
    return null;
  }
}

// Save Shiprocket IDs back to the order document
export async function updateOrderShiprocket(
  orderId: string,
  shiprocket: { shiprocketOrderId?: number | null; shipmentId?: number | null; awbCode?: string }
): Promise<boolean> {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, orderId);
    await setDoc(docRef, { ...shiprocket, updatedAt: Timestamp.now() }, { merge: true });
    return true;
  } catch (error) {
    console.error('Error saving Shiprocket data:', error);
    return false;
  }
}

// Update order status
export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<boolean> {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, orderId);
    await setDoc(docRef, { status, updatedAt: Timestamp.now() }, { merge: true });
    return true;
  } catch (error) {
    console.error('Error updating order status:', error);
    return false;
  }
}

// Format Firestore timestamp to readable date
export function formatOrderDate(timestamp: any): string {
  if (!timestamp) return 'N/A';
  try {
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return 'N/A';
  }
}
