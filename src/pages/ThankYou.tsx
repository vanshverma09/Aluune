import { Link, useLocation } from 'react-router-dom';
import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';

type ThankYouState = {
  orderId: string;
  total: number;
  orderTotal?: number;
  codDueAmount?: number;
  itemCount: number;
  payment: 'upi' | 'card' | 'cod';
  delivery: { name: string; address: string };
};

export default function ThankYouPage() {
  const location = useLocation();
  const state = (location.state ?? null) as ThankYouState | null;

  return (
    <PageLayout>
      <PageHeader
        title="Order Confirmed"
        description="Thank you for your order. This is a frontend-only flow for now."
      />

      <section className="container py-12 md:py-16">
        <div className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-6 md:p-8 shadow-soft">
          {state ? (
            <>
              <p className="text-muted-foreground">Order ID</p>
              <p className="font-serif text-2xl mt-1">{state.orderId}</p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-border bg-background/60 p-4">
                  <p className="font-medium">Delivery details</p>
                  <p className="mt-2 text-sm text-muted-foreground">{state.delivery.name}</p>
                  <p className="text-sm text-muted-foreground">{state.delivery.address}</p>
                </div>
                <div className="rounded-lg border border-border bg-background/60 p-4">
                  <p className="font-medium">Payment</p>
                  <p className="mt-2 text-sm text-muted-foreground">Method: {state.payment.toUpperCase()}</p>
                  <p className="text-sm text-muted-foreground">Items: {state.itemCount}</p>
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Total paid</span>
                  <span className="font-serif text-xl">₹{state.total.toFixed(2)}</span>
                </div>
                {state.payment === 'cod' && (
                  <>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">COD remaining due</span>
                      <span>₹{(state.codDueAmount ?? 0).toFixed(2)}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Rs 50 advance received. Remaining COD amount will be collected at delivery.
                    </p>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <p className="text-muted-foreground">No order details found.</p>
              <p className="mt-2">If you refreshed the page, the mock order state may be lost.</p>
            </>
          )}

          <div className="mt-6 rounded-lg border border-border bg-secondary/40 p-4">
            <p className="text-sm font-medium">Order Tracking</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your order has been placed and will be picked up by our courier partner shortly.
              You'll receive a shipping confirmation with tracking details once dispatched.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="flex-1">
              <Link to="/shop">Continue shopping</Link>
            </Button>
            <Button variant="outline" asChild className="flex-1">
              <Link to="/account">Go to account</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
