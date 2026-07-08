import { collection, getDocs, doc, getDoc, setDoc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';
import { products as localProducts, type Product } from '@/data/products';

export type { Product };

const PRODUCTS_COLLECTION = 'products';

// Fetch all products from Firebase
export async function getProducts(): Promise<Product[]> {
  try {
    const querySnapshot = await getDocs(collection(db, PRODUCTS_COLLECTION));
    const products: Product[] = [];
    querySnapshot.forEach((doc) => {
      products.push({ ...doc.data(), id: doc.id } as Product);
    });

    const productMap = new Map(products.map((product) => [product.id, product]));
    const missingLocalProducts = localProducts.filter((product) => !productMap.has(product.id));

    if (missingLocalProducts.length > 0) {
      missingLocalProducts.forEach((product) => {
        void saveProduct(product);
        productMap.set(product.id, product);
      });
    }

    return Array.from(productMap.values());
  } catch (error) {
    console.error('Error fetching products:', error);
    return [...localProducts];
  }
}

// Fetch single product by ID
export async function getProductById(id: string): Promise<Product | null> {
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { ...docSnap.data(), id: docSnap.id } as Product;
    }

    const localProduct = localProducts.find((product) => product.id === id);
    if (localProduct) {
      void saveProduct(localProduct);
      return localProduct;
    }

    return null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return localProducts.find((product) => product.id === id) || null;
  }
}

// Add or update a product
export async function saveProduct(product: Product): Promise<boolean> {
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, product.id);
    await setDoc(docRef, product);
    return true;
  } catch (error) {
    console.error('Error saving product:', error);
    return false;
  }
}

// Delete a product
export async function deleteProduct(id: string): Promise<boolean> {
  try {
    await deleteDoc(doc(db, PRODUCTS_COLLECTION, id));
    return true;
  } catch (error) {
    console.error('Error deleting product:', error);
    return false;
  }
}

// Update product
export async function updateProduct(id: string, data: Partial<Product>): Promise<boolean> {
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    await updateDoc(docRef, data);
    return true;
  } catch (error) {
    console.error('Error updating product:', error);
    return false;
  }
}

// Seed initial products to Firebase (run once)
export async function seedProducts(products: Product[]): Promise<boolean> {
  try {
    for (const product of products) {
      await saveProduct(product);
    }
    console.log('Products seeded successfully!');
    return true;
  } catch (error) {
    console.error('Error seeding products:', error);
    return false;
  }
}
