import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { getProducts, type Product } from '@/lib/products';

const BEST_SELLER_ORDER = ['velvet-sun-shield-spf-50', 'aluune-ritual-strips', 'heritage-hydrating-moisturizer'];

export function BestSellersSection() {
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const products = await getProducts();

      // Only show products explicitly marked as best sellers.
      const onlyBestSellers = products
        .filter((product) => product.isBestSeller === true)
        .sort((a, b) => {
          const aIndex = BEST_SELLER_ORDER.indexOf(a.id);
          const bIndex = BEST_SELLER_ORDER.indexOf(b.id);
          if (aIndex === -1 && bIndex === -1) return 0;
          if (aIndex === -1) return 1;
          if (bIndex === -1) return -1;
          return aIndex - bIndex;
        });
      setBestSellers(onlyBestSellers);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl mb-4">Best Sellers</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Our community's most-loved sunscreen. Tried, tested, and obsessed over by thousands.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-10">
          {bestSellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} className="text-center"
        >
          <Button variant="outline" size="lg" asChild>
            <Link to="/shop">
              View All Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
