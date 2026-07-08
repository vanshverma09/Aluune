import { useEffect, useMemo, useState } from 'react';
import { Tag, X, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  validateCoupon,
  calculateDiscount,
  getCoupons,
  type Coupon,
} from '@/lib/coupons';

interface CouponInputProps {
  orderTotal: number;
  appliedCoupon: Coupon | null;
  onApplyCoupon: (coupon: Coupon | null, discount: number) => void;
  userEmail?: string;
}

// A coupon is "available" to show as a suggestion if it is active, marked
// public (visible) by the admin, not expired, and has not hit its usage limit.
// Hidden coupons (isPublic === false) still work if the code is typed, they
// just don't appear in the public suggestions list.
function isCouponAvailable(coupon: Coupon): boolean {
  if (!coupon.isActive) return false;
  if (coupon.isPublic === false) return false;
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) return false;
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) return false;
  return true;
}

export function CouponInput({ orderTotal, appliedCoupon, onApplyCoupon, userEmail }: CouponInputProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [available, setAvailable] = useState<Coupon[]>([]);

  // Load live coupons from Firebase so the list always matches what actually
  // exists (and what the admin has created/disabled).
  useEffect(() => {
    let cancelled = false;
    getCoupons()
      .then((coupons) => {
        if (!cancelled) {
          setAvailable(coupons.filter(isCouponAvailable));
        }
      })
      .catch((err) => console.error('Failed to load coupons:', err));
    return () => {
      cancelled = true;
    };
  }, []);

  const suggestions = useMemo(
    () => [...available].sort((a, b) => a.minOrderAmount - b.minOrderAmount),
    [available]
  );

  const applyCode = async (rawCode: string) => {
    const normalizedCode = rawCode.replace(/\s+/g, '').toUpperCase();
    if (!normalizedCode) {
      setError('Please enter a coupon code');
      return;
    }

    setIsValidating(true);
    setError(null);

    try {
      const result = await validateCoupon(normalizedCode, orderTotal, userEmail);

      if (result.valid && result.coupon) {
        const discount = calculateDiscount(result.coupon, orderTotal);
        onApplyCoupon(result.coupon, discount);
        setCode('');
      } else {
        setError(result.error || 'Invalid coupon');
      }
    } catch (err) {
      setError('Failed to validate coupon. Please try again.');
    }

    setIsValidating(false);
  };

  const handleRemove = () => {
    onApplyCoupon(null, 0);
    setError(null);
  };

  if (appliedCoupon) {
    const discount = calculateDiscount(appliedCoupon, orderTotal);
    return (
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Check className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-medium text-sm">{appliedCoupon.code}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {appliedCoupon.description}
              </p>
              <p className="text-sm font-medium text-primary mt-1">
                -₹{discount.toFixed(2)} saved
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={handleRemove}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                applyCode(code);
              }
            }}
            placeholder="Enter coupon code"
            className="pl-10 uppercase"
            maxLength={30}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => applyCode(code)}
          disabled={isValidating || !code.trim()}
        >
          {isValidating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Apply'}
        </Button>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {suggestions.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Available offers</p>
          <div className="space-y-2">
            {suggestions.map((coupon) => {
              const eligible = orderTotal >= coupon.minOrderAmount;
              return (
                <button
                  key={coupon.code}
                  type="button"
                  onClick={() => {
                    setCode(coupon.code);
                    applyCode(coupon.code);
                  }}
                  disabled={isValidating}
                  className="flex w-full items-center justify-between gap-3 rounded-lg border border-dashed border-primary/40 bg-primary/5 px-3 py-2 text-left transition-colors hover:bg-primary/10 disabled:opacity-60"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-primary">{coupon.code}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {coupon.description}
                      {coupon.minOrderAmount > 0 && !eligible
                        ? ` · Add ₹${(coupon.minOrderAmount - orderTotal).toFixed(0)} more to use`
                        : ''}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-primary">Apply</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
