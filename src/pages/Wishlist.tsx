import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  return (
    <PageLayout>
      <PageHeader
        title="Wishlist"
        description="Saved products you can move to cart anytime."
      />

      <section className="container py-12 md:py-16">
        {items.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-8 text-center shadow-soft">
            <h2 className="font-serif text-2xl">No saved products yet</h2>
            <p className="mt-3 text-muted-foreground">Tap the heart icon on a product to save it here.</p>
            <Button className="mt-6" asChild>
              <Link to="/shop">Browse products</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div key={item.id} className="rounded-xl border border-border bg-card p-4 shadow-soft">
                <Link to={`/product/${item.id}`} className="block">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-square w-full rounded-lg object-cover"
                    loading="lazy"
                  />
                  <h3 className="mt-4 font-serif text-lg leading-tight">{item.name}</h3>
                  <p className="mt-1 text-muted-foreground">₹{item.price.toFixed(2)}</p>
                </Link>

                <div className="mt-4 flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() =>
                      addItem({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        originalPrice: item.originalPrice,
                        image: item.image,
                      })
                    }
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Move to cart
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => removeItem(item.id)} aria-label="Remove">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </PageLayout>
  );
}
