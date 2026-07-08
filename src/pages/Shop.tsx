import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { getProducts, type Product } from '@/lib/products';
import { useEffect, useState } from 'react';

const SHOP_ORDER = ['velvet-sun-shield-spf-50', 'aluune-ritual-strips', 'heritage-hydrating-moisturizer', 'radiance-boosting-serum'];

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const fetchedProducts = await getProducts();
      setProducts(
        [...fetchedProducts].sort((a, b) => {
          const aIndex = SHOP_ORDER.indexOf(a.id);
          const bIndex = SHOP_ORDER.indexOf(b.id);
          if (aIndex === -1 && bIndex === -1) return 0;
          if (aIndex === -1) return 1;
          if (bIndex === -1) return -1;
          return aIndex - bIndex;
        })
      );
      setLoading(false);
    };
    fetchProducts();
  }, []);

  // Use product.image directly from Firebase data.
  const visibleProducts = products;

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Shop All Products"
        description="Discover aluune's premium suncare collection. Lightweight, invisible, and nurturing formulas that protect your skin with care."
        keywords="sunscreen shop, heritage skincare, SPF 50, suncare products, aluune shop, buy sunscreen"
      />
      <AnnouncementBar />
      <Header />

      <main>
        {/* Hero Banner */}
        <section className="bg-gradient-to-b from-secondary/30 to-background py-12 md:py-16">
          <div className="container text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4"
            >
              Shop All Products
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground max-w-lg mx-auto"
            >
              Discover our premium Heritage of Beauty collection
            </motion.p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12 md:py-16">
          <div className="container">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
                <p className="mt-4 text-muted-foreground">Loading products...</p>
              </div>
            ) : visibleProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products available at the moment.</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-8">Showing {visibleProducts.length} products</p>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {visibleProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}