import { collection, getDocs, doc, getDoc, setDoc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';
import { getUserByEmail, calculateProfileCompletion } from './users';

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  maxDiscount?: number;
  isActive: boolean;
  // Whether the coupon is shown in the checkout "Available offers" list.
  // When false, the coupon still works if a customer types the code, but it
  // is hidden from the public suggestions. Undefined = visible (legacy coupons).
  isPublic?: boolean;
  expiresAt?: string;
  usageLimit?: number;
  usedCount: number;
  description: string;
}

const COUPONS_COLLECTION = 'coupons';

// Fetch all coupons from Firebase
export async function getCoupons(): Promise<Coupon[]> {
  try {
    const querySnapshot = await getDocs(collection(db, COUPONS_COLLECTION));
    const coupons: Coupon[] = [];
    querySnapshot.forEach((doc) => {
      coupons.push(doc.data() as Coupon);
    });
    return coupons;
  } catch (error) {
    console.error('Error fetching coupons:', error);
    return [];
  }
}

// Fetch single coupon by code
export async function getCouponByCode(code: string): Promise<Coupon | null> {
  try {
    const docRef = doc(db, COUPONS_COLLECTION, code.toUpperCase());
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data() as Coupon;
    }
    return null;
  } catch (error) {
    console.error('Error fetching coupon:', error);
    return null;
  }
}

// Save a coupon to Firebase (uses code as document ID)
export async function saveCoupon(coupon: Coupon): Promise<boolean> {
  try {
    await setDoc(doc(db, COUPONS_COLLECTION, coupon.code.toUpperCase()), coupon);
    return true;
  } catch (error) {
    console.error('Error saving coupon:', error);
    return false;
  }
}

// Delete a coupon from Firebase
export async function deleteCoupon(code: string): Promise<boolean> {
  try {
    await deleteDoc(doc(db, COUPONS_COLLECTION, code.toUpperCase()));
    return true;
  } catch (error) {
    console.error('Error deleting coupon:', error);
    return false;
  }
}

// Update a coupon in Firebase
export async function updateCoupon(code: string, data: Partial<Coupon>): Promise<boolean> {
  try {
    const docRef = doc(db, COUPONS_COLLECTION, code.toUpperCase());
    await updateDoc(docRef, data);
    return true;
  } catch (error) {
    console.error('Error updating coupon:', error);
    return false;
  }
}

// Increment usage count
export async function incrementCouponUsage(code: string): Promise<boolean> {
  try {
    const coupon = await getCouponByCode(code);
    if (coupon) {
      await updateCoupon(code, { usedCount: coupon.usedCount + 1 });
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error incrementing coupon usage:', error);
    return false;
  }
}

// Validate coupon
export async function validateCoupon(
  code: string,
  orderTotal: number,
  userEmail?: string
): Promise<{ valid: boolean; coupon?: Coupon; error?: string }> {
  try {
    const coupon = await getCouponByCode(code);

    if (!coupon || !coupon.isActive) {
      return { valid: false, error: 'Invalid coupon code' };
    }

    // Special validation for WELCOME10 - requires 100% profile completion
    if (coupon.code === 'WELCOME10' && userEmail) {
      const userData = await getUserByEmail(userEmail);
      if (userData) {
        const completion = calculateProfileCompletion(userData);
        if (completion < 100) {
          return { 
            valid: false, 
            error: 'Complete your profile (100%) to unlock WELCOME10 coupon. Visit Account page to complete.' 
          };
        }
      } else {
        return { 
          valid: false, 
          error: 'Please complete your profile to use WELCOME10 coupon.' 
        };
      }
    }

    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return { valid: false, error: 'Coupon has expired' };
    }

    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return { valid: false, error: 'Coupon usage limit reached' };
    }

    if (orderTotal < coupon.minOrderAmount) {
      return {
        valid: false,
        error: `Minimum order amount is ₹${coupon.minOrderAmount}`,
      };
    }

    return { valid: true, coupon };
  } catch (error) {
    console.error('Error validating coupon:', error);
    return { valid: false, error: 'Failed to validate coupon' };
  }
}

// Calculate discount amount
export function calculateDiscount(coupon: Coupon, orderTotal: number): number {
  if (coupon.discountType === 'percentage') {
    const discount = (orderTotal * coupon.discountValue) / 100;
    return coupon.maxDiscount ? Math.min(discount, coupon.maxDiscount) : discount;
  }
  return coupon.discountValue;
}
