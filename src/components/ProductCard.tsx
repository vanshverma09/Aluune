import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '@/lib/products';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleBulkOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    const message = `Hi Aluune, I’m interested in ${product.name} bulk order.
Pack size: ${product.size}.
Quantity required: ____ packs.
Name:
Phone:
City:
Please share the available order details and next steps.`;
    window.location.href = `https://wa.me/919518623489?text=${encodeURIComponent(message)}`;
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      size: product.size,
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
    });
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className={`relative aspect-square rounded-lg overflow-hidden mb-3 ${product.bulkOrderOnly ? 'bg-white p-1.5' : 'bg-secondary/50'}`}>
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${product.bulkOrderOnly ? 'object-contain scale-110' : 'object-cover'}`}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isBestSeller && (
              <span className="px-2.5 py-1 bg-coral text-coral-foreground text-xs font-medium rounded-full">
                Best Seller
              </span>
            )}
            {product.isNew && (
              <span className="px-2.5 py-1 bg-sage text-sage-foreground text-xs font-medium rounded-full">
                New
              </span>
            )}
            {discount > 0 && (
              <span className="px-2.5 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                Save {discount}%
              </span>
            )}
          </div>

          {/* Wishlist Button - Hidden for coming soon products */}
          {!product.comingSoon && (
            <button
              onClick={handleToggleWishlist}
              className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-full shadow-soft opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${isWishlisted ? 'fill-coral text-coral' : 'text-foreground'
                  }`}
              />
            </button>
          )}

          {/* Quick Add Button - Hidden for coming soon and bulk-order-only products */}
          {!product.comingSoon && !product.bulkOrderOnly && (
            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                onClick={handleAddToCart}
                className="w-full bg-background/90 hover:bg-background text-foreground backdrop-blur-sm shadow-medium"
                size="sm"
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          )}

          {/* Bulk Order Button */}
          {!product.comingSoon && product.bulkOrderOnly && (
            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                onClick={handleBulkOrder}
                className="w-full bg-background/90 hover:bg-background text-foreground backdrop-blur-sm shadow-medium"
                size="sm"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Buy for Bulk Order
              </Button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-1.5">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${i < Math.floor(product.rating)
                    ? 'fill-coral text-coral'
                    : 'fill-muted text-muted'
                    }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {product.rating} rating
            </span>
          </div>

          {/* Name */}
          <h3 className="font-medium text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* SPF Badge */}
          {product.spf && (
            <p className="text-xs text-muted-foreground">{product.spf}</p>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            {product.comingSoon ? (
              <span className="font-serif font-medium text-sage">Coming Soon</span>
            ) : (
              <>
                <span className="font-serif font-medium">₹{product.price.toFixed(0)}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ₹{product.originalPrice.toFixed(0)}
                  </span>
                )}
              </>
            )}
          </div>

          {product.bulkOrderOnly && (
            <p className="text-xs text-muted-foreground">Bulk pack: {product.size} · WhatsApp order only</p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
