import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, Minus, Plus, ShoppingBag, Check, Truck, RefreshCw, Shield, MessageCircle } from 'lucide-react';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { getProductById, type Product } from '@/lib/products';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Fallback placeholder image
const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=800&q=80';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      if (id) {
        const fetchedProduct = await getProductById(id);
        setProduct(fetchedProduct);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const productImages = product?.images && product.images.length > 0
    ? product.images
    : (product?.image ? [product.image] : [PLACEHOLDER_IMAGE]);

  const handleBulkOrder = () => {
    if (!product) return;

    const message = product.bulkOrderOnly
      ? `Hi Aluune, I’m interested in ${product.name} bulk order.
Pack size: ${product.size}.
Quantity required: ____ packs.
Name:
Phone:
City:
Please share the available order details and next steps.`
      : `Hi Aluune, I want to place a bulk order for ${product.name}. Please share the details.`;
    window.location.href = `https://wa.me/919518623489?text=${encodeURIComponent(message)}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
          <p className="mt-4 text-muted-foreground">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-2xl mb-4">Product not found</h1>
          <Button asChild>
            <Link to="/shop">Back to Shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);

  // Mock reviews data
  const reviews = [
    { id: 1, productId: product.id, author: 'Priya S.', rating: 5, date: '2025-01-15', title: 'Excellent Product', content: 'Amazing! Lightweight and effective.', verified: true },
    { id: 2, productId: product.id, author: 'Rahul M.', rating: 5, date: '2025-01-10', title: 'Highly Recommended', content: 'Best purchase I\'ve made.', verified: true },
  ];

  const productReviews = reviews;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: productImages[0],
        size: product.size,
      });
    }
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen">
      <AnnouncementBar />
      <Header />

      <main className="py-8 md:py-12">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-foreground transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className={`aspect-square rounded-2xl overflow-hidden mb-4 ${product.bulkOrderOnly ? 'bg-white p-4' : 'bg-secondary/30'}`}>
                <img
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className={`w-full h-full ${product.bulkOrderOnly ? 'object-contain' : 'object-cover'}`}
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 bg-secondary/30 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === index ? 'border-primary' : 'border-transparent'
                      }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className={`w-full h-full ${product.bulkOrderOnly ? 'object-contain bg-white' : 'object-cover'}`}
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {product.isBestSeller && (
                  <span className="px-3 py-1 bg-coral text-coral-foreground text-xs font-medium rounded-full">
                    Best Seller
                  </span>
                )}
                {product.isNew && (
                  <span className="px-3 py-1 bg-sage text-sage-foreground text-xs font-medium rounded-full">
                    New
                  </span>
                )}
                {product.spf && (
                  <span className="px-3 py-1 bg-dusty-blue text-dusty-blue-foreground text-xs font-medium rounded-full">
                    {product.spf}
                  </span>
                )}
              </div>

              <h1 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.floor(product.rating)
                        ? 'fill-primary text-primary'
                        : 'fill-muted text-muted'
                        }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviewCount.toLocaleString()} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                {product.comingSoon ? (
                  <div className="flex flex-col gap-2">
                    <span className="font-serif text-3xl text-primary">Coming Soon</span>
                    <span className="text-sm text-muted-foreground">Pre-order notifications available</span>
                  </div>
                ) : (
                  <>
                    <span className="font-serif text-3xl">₹{product.price}</span>
                    {product.originalPrice && (
                      <>
                        <span className="text-lg text-muted-foreground line-through">
                          ₹{product.originalPrice}
                        </span>
                        <span className="px-2 py-1 bg-coral/20 text-coral text-sm font-medium rounded">
                          Save {discount}%
                        </span>
                      </>
                    )}
                  </>
                )}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>

              {/* Size */}
              {!product.bulkOrderOnly ? (
                <div className="mb-6">
                  <p className="text-sm font-medium mb-2">Size: {product.size}</p>
                </div>
              ) : (
                <div className="mb-6">
                  <p className="text-sm font-medium mb-2">Bulk pack: {product.size}</p>
                  <p className="text-xs text-muted-foreground">WhatsApp order only</p>
                </div>
              )}

              {/* Quantity & Add to Cart */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                {!product.comingSoon && !product.bulkOrderOnly && (
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <Button
                  size="lg"
                  className={product.bulkOrderOnly ? 'w-full h-12' : 'flex-1 h-12'}
                  onClick={product.bulkOrderOnly ? handleBulkOrder : handleAddToCart}
                  disabled={product.comingSoon}
                  variant={product.comingSoon ? "outline" : "default"}
                >
                  {product.comingSoon ? (
                    <>
                      <Check className="h-5 w-5 mr-2" />
                      Notify Me When Available
                    </>
                  ) : product.bulkOrderOnly ? (
                    <>
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Buy for Bulk Order
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-5 w-5 mr-2" />
                      Add to Cart
                    </>
                  )}
                </Button>

                {!product.comingSoon && (
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-12 px-4"
                    onClick={() =>
                      toggleItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        originalPrice: product.originalPrice,
                        image: productImages[0],
                      })
                    }
                  >
                    <Heart
                      className={`h-5 w-5 ${isWishlisted ? 'fill-coral text-coral' : ''}`}
                    />
                  </Button>
                )}
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 py-6 border-y border-border mb-6">
                {[
                  { icon: Truck, text: 'Free Shipping ₹500+' },
                  { icon: RefreshCw, text: '7-Day Returns' },
                  { icon: Shield, text: 'Secure Checkout' },
                ].map((feature, index) => (
                  <div key={index} className="text-center">
                    <feature.icon className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-xs text-muted-foreground">{feature.text}</p>
                  </div>
                ))}
              </div>

              {/* Ingredients */}
              {product.ingredients && (
                <div>
                  <p className="text-sm font-medium mb-2">Key Ingredients:</p>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ingredient, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-muted text-sm rounded-full"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Tabs */}
          <div className="mt-16">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0">
                <TabsTrigger
                  value="description"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  Description
                </TabsTrigger>
                <TabsTrigger
                  value="ingredients"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  Ingredients
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
                >
                  Reviews ({productReviews.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="py-8">
                <div className="max-w-3xl">
                  <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

                  <h3 className="font-serif text-xl mb-4">Why You'll Love It</h3>
                  <ul className="space-y-3 mb-6">
                    {product.tags.map((tag, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-sage" />
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="font-serif text-xl mb-4">How to Use</h3>
                  <ol className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="font-medium text-foreground">1.</span>
                      Apply generously to face and neck 15-20 minutes before sun exposure.
                    </li>
                    <li className="flex gap-3">
                      <span className="font-medium text-foreground">2.</span>
                      Reapply every 2-3 hours, especially after swimming or sweating.
                    </li>
                    <li className="flex gap-3">
                      <span className="font-medium text-foreground">3.</span>
                      For best results, use as the last step of your morning skincare routine.
                    </li>
                  </ol>
                </div>
              </TabsContent>

              <TabsContent value="ingredients" className="py-8">
                <div className="max-w-3xl">
                  {product.ingredients ? (
                    <div className="space-y-4">
                      {product.ingredients.map((ingredient, index) => (
                        <div key={index} className="p-4 bg-muted rounded-lg">
                          <h4 className="font-medium mb-1">{ingredient}</h4>
                          <p className="text-sm text-muted-foreground">
                            {ingredient === 'Rice Extract' && 'Heritage ingredient celebrated for centuries, known for brightening, moisturizing, and anti-aging properties. Rich in vitamins and amino acids.'}
                            {ingredient === 'Niacinamide' && 'Vitamin B3 that minimizes pores, evens skin tone, and strengthens the skin barrier for healthier-looking skin.'}
                            {ingredient === 'Hyaluronic Acid' && 'Powerful humectant that holds up to 1000x its weight in water, providing deep hydration and plumping effect.'}
                            {ingredient === 'Centella Asiatica' && 'Also known as Cica, this soothing ingredient calms irritation and supports skin healing and repair.'}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Ingredients information coming soon.</p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="py-8">
                <div className="max-w-3xl">
                  {productReviews.length > 0 ? (
                    <div className="space-y-6">
                      {productReviews.map((review) => (
                        <div key={review.id} className="pb-6 border-b border-border last:border-0">
                          <div className="flex items-center gap-2 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${i < review.rating
                                  ? 'fill-primary text-primary'
                                  : 'fill-muted text-muted'
                                  }`}
                              />
                            ))}
                          </div>
                          <h4 className="font-medium mb-1">{review.title}</h4>
                          <p className="text-muted-foreground text-sm mb-2">{review.content}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{review.author}</span>
                            {review.verified && (
                              <>
                                <span>•</span>
                                <span className="text-sage">Verified Buyer</span>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
