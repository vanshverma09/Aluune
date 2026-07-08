import { products } from '@/data/products';
import { seedProducts } from '@/lib/products';

// Run this once to seed products to Firebase
export async function initializeProducts() {
  console.log('Seeding products to Firebase...');
  const success = await seedProducts(products);
  if (success) {
    console.log('✅ Products successfully seeded to Firebase!');
    console.log('Products:', products.map(p => ({ id: p.id, name: p.name })));
  } else {
    console.error('❌ Failed to seed products');
  }
}

// Uncomment the line below and run this file once to seed products
// initializeProducts();

export default initializeProducts;
