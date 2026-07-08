import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';

export default function CartPage() {
  const { items, total, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <PageLayout>
      <PageHeader
        title="Cart"
        description="Review your items, update quantities, and proceed to checkout."
        right={
          items.length ? (
            <Button variant="outline" onClick={clearCart}>
              Clear cart
            </Button>
          ) : null
        }
      />

      <section className="container py-12 md:py-16">
        {items.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-8 text-center shadow-soft">
            <h2 className="font-serif text-2xl">Your cart is empty</h2>
            <p className="mt-3 text-muted-foreground">Let’s find your daily SPF.</p>
            <Button className="mt-6" asChild>
              <Link to="/shop">Shop now</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 rounded-xl border border-border bg-card p-4 shadow-soft">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 rounded-lg object-cover"
                    loading="lazy"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-lg leading-tight">{item.name}</h3>
                        {item.size ? (
                          <p className="mt-1 text-sm text-muted-foreground">Size: {item.size}</p>
                        ) : null}
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="rounded-md p-2 hover:bg-muted transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center border border-border rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-muted transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-10 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-muted transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="font-serif text-lg">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-xl border border-border bg-card p-6 shadow-soft h-fit">
              <h2 className="font-serif text-2xl">Summary</h2>
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="text-foreground font-medium">₹{total.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Shipping</span>
                  <span className="text-foreground font-medium">Calculated at checkout</span>
                </div>
              </div>

              <Button className="mt-6 w-full" size="lg" asChild>
                <Link to="/checkout">Proceed to checkout</Link>
              </Button>
              <Button className="mt-3 w-full" variant="outline" asChild>
                <Link to="/shop">Continue shopping</Link>
              </Button>
            </aside>
          </div>
        )}
      </section>
    </PageLayout>
  );
}
