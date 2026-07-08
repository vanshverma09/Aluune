# Coupon Setup Instructions

## The Problem
Your coupons weren't working because:
1. The `validateCoupon` function wasn't properly async - it wasn't awaiting the Firebase call
2. No coupons were seeded in the Firebase database
3. Currency symbols were showing $ instead of ₹

## What Was Fixed

### 1. Fixed Async Validation
- Updated `validateCoupon` in `src/lib/coupons.ts` to properly use `await` with `getCouponByCode`
- Added try-catch error handling
- Updated currency symbols to ₹

### 2. Fixed CouponInput Component
- Updated `handleApply` in `src/components/checkout/CouponInput.tsx` to properly await the validation
- Changed currency display from $ to ₹
- Added proper error handling

### 3. Created Seed File
- Created `src/lib/seedCoupons.ts` with 5 default coupons:
  - **WELCOME10**: 10% off on orders above ₹500 (max ₹200 off)
  - **FLAT20**: 20% off on orders above ₹1000 (max ₹500 off)
  - **SUMMER25**: 25% off on orders above ₹1500 (max ₹750 off)
  - **SAVE100**: Flat ₹100 off on orders above ₹800
  - **SAVE200**: Flat ₹200 off on orders above ₹1500

### 4. Added Seed Button to Admin Panel
- Added a "Seed Coupons" button in the Admin Coupons page
- You can now easily populate the database with default coupons

## How to Use

### Option 1: Using Admin Panel (Recommended)
1. Go to the admin panel: `/admin/login`
2. Navigate to the Coupons section
3. Click the **"Seed Coupons"** button
4. All 5 default coupons will be added to Firebase

### Option 2: Manual Code Execution
1. Open `src/lib/seedCoupons.ts`
2. Uncomment the last line: `seedCoupons();`
3. Import and call it from anywhere in your app
4. The coupons will be added to Firebase

## Testing Coupons

Once seeded, you can test the coupons on the checkout page:

1. Add items to cart (minimum amounts vary by coupon)
2. Go to checkout
3. In the "Apply Coupon" section, try these codes:
   - `WELCOME10`
   - `FLAT20`
   - `SUMMER25`
   - `SAVE100`
   - `SAVE200`

## Creating New Coupons

You can create new coupons in two ways:

### Via Admin Panel:
1. Go to `/admin/coupons`
2. Click "Create Coupon"
3. Fill in the details
4. Click Save

### Via Code:
Use the `saveCoupon` function from `src/lib/coupons.ts`:

```typescript
import { saveCoupon } from '@/lib/coupons';

const newCoupon = {
  id: 'CUSTOM',
  code: 'CUSTOM',
  discountType: 'percentage', // or 'fixed'
  discountValue: 15,
  minOrderAmount: 700,
  maxDiscount: 300, // optional, only for percentage
  isActive: true,
  usageLimit: 100, // optional
  usedCount: 0,
  description: '15% off on orders above ₹700',
};

await saveCoupon(newCoupon);
```

## Troubleshooting

### Coupons Not Appearing
- Make sure you've clicked "Seed Coupons" in the admin panel
- Check Firebase console to verify coupons exist in the `coupons` collection

### "Invalid coupon code" Error
- Verify the coupon exists in Firebase
- Check if the coupon is marked as `isActive: true`
- Verify the minimum order amount is met

### Currency Still Showing $
- Clear your browser cache
- Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)

## All Currency Updates Made

All files were updated to show ₹ instead of $:
- ✅ Cart page
- ✅ Checkout page
- ✅ Cart drawer
- ✅ Coupon input
- ✅ Wishlist
- ✅ Thank you page
- ✅ Announcement bar (Free shipping threshold changed to ₹500)
