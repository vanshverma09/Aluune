import { saveCoupon, type Coupon } from './coupons';

// Default coupons to seed
export const defaultCoupons: Coupon[] = [
  {
    id: 'WELCOME10',
    code: 'WELCOME10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 500,
    maxDiscount: 200,
    isActive: true,
    usageLimit: 1000,
    usedCount: 0,
    description: '10% off on your first order (max ₹200)',
  },
  {
    id: 'FLAT20',
    code: 'FLAT20',
    discountType: 'percentage',
    discountValue: 20,
    minOrderAmount: 1000,
    maxDiscount: 500,
    isActive: true,
    usageLimit: 500,
    usedCount: 0,
    description: '20% off on orders above ₹1000 (max ₹500)',
  },
  {
    id: 'SUMMER25',
    code: 'SUMMER25',
    discountType: 'percentage',
    discountValue: 25,
    minOrderAmount: 1500,
    maxDiscount: 750,
    isActive: true,
    expiresAt: '2026-12-31',
    usageLimit: 300,
    usedCount: 0,
    description: '25% off Summer Special (max ₹750)',
  },
  {
    id: 'SAVE100',
    code: 'SAVE100',
    discountType: 'fixed',
    discountValue: 100,
    minOrderAmount: 800,
    isActive: true,
    usageLimit: 200,
    usedCount: 0,
    description: 'Flat ₹100 off on orders above ₹800',
  },
  {
    id: 'SAVE200',
    code: 'SAVE200',
    discountType: 'fixed',
    discountValue: 200,
    minOrderAmount: 1500,
    isActive: true,
    usageLimit: 150,
    usedCount: 0,
    description: 'Flat ₹200 off on orders above ₹1500',
  },
];

// Function to seed coupons to Firebase
export async function seedCoupons(): Promise<void> {
  console.log('🎫 Seeding coupons to Firebase...');
  
  try {
    let successCount = 0;
    let failCount = 0;

    for (const coupon of defaultCoupons) {
      const success = await saveCoupon(coupon);
      if (success) {
        console.log(`✅ Coupon ${coupon.code} seeded successfully`);
        successCount++;
      } else {
        console.error(`❌ Failed to seed coupon ${coupon.code}`);
        failCount++;
      }
    }

    console.log(`\n📊 Summary: ${successCount} succeeded, ${failCount} failed`);
    console.log('✨ Coupon seeding completed!');
  } catch (error) {
    console.error('❌ Error seeding coupons:', error);
    throw error;
  }
}

// Uncomment the line below and run this file once to seed coupons
// seedCoupons();
