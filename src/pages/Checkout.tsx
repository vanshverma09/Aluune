import { useMemo, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { CouponInput } from '@/components/checkout/CouponInput';
import { createOrder, updateOrderPayment, updateOrderShiprocket } from '@/lib/orders';
import { incrementCouponUsage } from '@/lib/coupons';
import { createShiprocketOrder } from '@/lib/shiprocket';
import { getUserByEmail } from '@/lib/users';
import { sendOrderEmail } from '@/lib/emailService';
import { createRazorpayOrder, openRazorpayModal, verifyPaymentSignature } from '@/lib/razorpay';
import type { Coupon } from '@/lib/coupons';

const schema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required').max(100),
  phone: z.string().trim().min(8, 'Enter a valid phone number').max(20),
  email: z.string().trim().email('Enter a valid email').max(255),
  addressLine1: z.string().trim().min(1, 'Address is required').max(200),
  city: z.string().trim().min(1, 'City is required').max(100),
  state: z.string().trim().min(1, 'State is required').max(100),
  pincode: z.string().trim().min(4, 'Pincode is required').max(12),
  notes: z.string().trim().max(500).optional(),
  payment: z.enum(['upi', 'card', 'cod']),
});

type Values = z.infer<typeof schema>;
const COD_ADVANCE_AMOUNT = 50;

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [discount, setDiscount] = useState(0);
  const [loadingUserData, setLoadingUserData] = useState(true);

  const shipping = 0; // Free shipping
  const finalTotal = Math.max(0, total - discount + shipping);

  const defaults = useMemo<Values>(
    () => ({
      fullName: '',
      phone: '',
      email: '',
      addressLine1: '',
      city: '',
      state: '',
      pincode: '',
      notes: '',
      payment: 'upi',
    }),
    []
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
    reset,
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: defaults,
    mode: 'onBlur',
  });

  const payment = watch('payment');

  // Auto-fill user data if logged in
  useEffect(() => {
    const loadUserData = async () => {
      if (currentUser?.email) {
        try {
          const userData = await getUserByEmail(currentUser.email);
          if (userData) {
            const formData: Partial<Values> = {
              email: currentUser.email,
              fullName: userData.displayName || currentUser.displayName || '',
            };

            // Fill profile data if available
            if (userData.profile?.phone) {
              formData.phone = userData.profile.phone;
            }

            // Fill address data if available
            if (userData.address) {
              formData.fullName = userData.address.fullName || formData.fullName;
              formData.phone = userData.address.phone || formData.phone;
              formData.addressLine1 = userData.address.addressLine1;
              formData.city = userData.address.city;
              formData.state = userData.address.state;
              formData.pincode = userData.address.pincode;
            }

            // Update form with user data
            Object.entries(formData).forEach(([key, value]) => {
              if (value) {
                setValue(key as keyof Values, value);
              }
            });
          }
        } catch (error) {
          console.error('Error loading user data:', error);
        }
      }
      setLoadingUserData(false);
    };

    loadUserData();
  }, [currentUser, setValue]);

  const handleCouponApply = (coupon: Coupon | null, discountAmount: number) => {
    setAppliedCoupon(coupon);
    setDiscount(discountAmount);
  };

  const onSubmit = async (values: Values) => {
    // Guest checkout is allowed — no login required.
    try {
      const codAdvancePayable = Math.min(COD_ADVANCE_AMOUNT, finalTotal);
      const payableNow = values.payment === 'cod' ? codAdvancePayable : finalTotal;

      // Create order in Firebase first
      const orderId = await createOrder({
        userId: currentUser?.uid || 'guest',
        userEmail: values.email,
        userName: values.fullName,
        items: items.map(item => ({
          productId: item.id,
          productName: item.name,
          productImage: item.image,
          quantity: item.quantity,
          price: item.price,
        })),
        subtotal: total,
        discount: discount,
        total: finalTotal,
        couponCode: appliedCoupon?.code || '',
        codAdvancePaid: values.payment === 'cod' ? codAdvancePayable : 0,
        codDueAmount: values.payment === 'cod' ? Math.max(0, finalTotal - codAdvancePayable) : 0,
        shippingAddress: {
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          address: values.addressLine1,
          city: values.city,
          state: values.state,
          pincode: values.pincode,
        },
        paymentMethod: values.payment,
        status: 'pending',
      });

      if (!orderId) {
        throw new Error('Failed to create order');
      }

      // If nothing is payable right now (e.g. full discount), skip the payment
      // gateway entirely and complete the order directly.
      if (payableNow <= 0) {
        await updateOrderPayment(orderId, {
          paymentMethod: values.payment,
          paymentStatus: values.payment === 'cod' ? 'cod_pending' : 'paid',
        });
        await completeOrder(orderId, values, values.payment, null, null);
        return;
      }

      try {
        // Create Razorpay order for online payments and COD advance
        const razorpayOrderData = await createRazorpayOrder(
          orderId,
          payableNow,
          values.fullName,
          values.email,
          values.phone
        );

        // Open Razorpay payment modal
        openRazorpayModal(
          razorpayOrderData,
          async (paymentResponse) => {
            // Handle payment success
            try {
              // Verify payment signature
              const verificationResult = await verifyPaymentSignature(paymentResponse);

              if (verificationResult.verified) {
                await updateOrderPayment(orderId, {
                  paymentMethod: values.payment,
                  paymentStatus: values.payment === 'cod' ? 'cod_pending' : 'paid',
                  razorpayOrderId: paymentResponse.razorpay_order_id,
                  razorpayPaymentId: paymentResponse.razorpay_payment_id,
                  razorpaySignature: paymentResponse.razorpay_signature,
                });

                // Payment verified - Complete the order
                await completeOrder(
                  orderId,
                  values,
                  values.payment,
                  paymentResponse.razorpay_payment_id,
                  paymentResponse.razorpay_order_id
                );
              } else {
                throw new Error(verificationResult.message);
              }
            } catch (error: any) {
              await updateOrderPayment(orderId, {
                paymentMethod: values.payment,
                paymentStatus: 'failed',
              });

              console.error('Payment verification error:', error);
              alert('Payment verification failed: ' + (error?.message || 'Please contact support'));
            }
          },
          async (error) => {
            await updateOrderPayment(orderId, {
              paymentMethod: values.payment,
              paymentStatus: 'failed',
            });

            // Handle payment error
            console.error('Payment error:', error);
            alert('Payment failed: ' + (error?.message || 'Please try again'));
          }
        );
      } catch (error: any) {
        console.error('Razorpay order creation error:', error);
        alert('Failed to initiate payment: ' + (error?.message || 'Please try again'));
      }
    } catch (error: any) {
      console.error('Error in checkout:', error);
      const errorMessage = error?.message || 'Failed to place order. Please try again.';
      alert(`Order Error: ${errorMessage}\n\nPlease check your internet connection and try again. If it keeps failing, contact support.`);
    }
  };

  const completeOrder = async (
    orderId: string,
    values: Values,
    paymentMethod: 'upi' | 'card' | 'cod',
    razorpayPaymentId: string | null,
    razorpayOrderId: string | null
  ) => {
    try {
      // Send order confirmation emails (to customer and admin)
      sendOrderEmail({
        type: 'order_placed',
        orderData: {
          orderId,
          customerName: values.fullName,
          customerEmail: values.email,
          items: items.map(item => ({
            productName: item.name,
            productImage: item.image,
            quantity: item.quantity,
            price: item.price,
          })),
          subtotal: total,
          discount: discount,
          shipping: shipping,
          total: finalTotal,
          shippingAddress: {
            fullName: values.fullName,
            phone: values.phone,
            address: values.addressLine1,
            city: values.city,
            state: values.state,
            pincode: values.pincode,
          },
          paymentMethod,
          razorpayPaymentId,
          razorpayOrderId,
        },
      }).catch(err => console.error('Failed to send order email:', err));

      // Increment coupon usage if applied (non-fatal — must never block the order)
      if (appliedCoupon) {
        incrementCouponUsage(appliedCoupon.code).catch((e) =>
          console.error('Failed to increment coupon usage:', e)
        );
      }

      // Push order to Shiprocket (non-fatal — runs in background)
      createShiprocketOrder({
        orderId,
        customerName: values.fullName,
        email: values.email,
        phone: values.phone,
        address: values.addressLine1,
        city: values.city,
        state: values.state,
        pincode: values.pincode,
        items: items.map(item => ({
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          price: item.price,
        })),
        paymentMethod,
        subtotal: total,
        discount,
      }).then(result => {
        if (result.success && result.shiprocketOrderId) {
          updateOrderShiprocket(orderId, {
            shiprocketOrderId: result.shiprocketOrderId,
            shipmentId: result.shipmentId,
            awbCode: result.awbCode,
          }).catch(e => console.error('Failed to save Shiprocket IDs:', e));
        } else {
          console.error('Shiprocket order creation failed:', result.error, result.detail);
        }
      }).catch(e => console.error('Shiprocket error:', e));

      clearCart();
      const codAdvancePayable = paymentMethod === 'cod' ? Math.min(COD_ADVANCE_AMOUNT, finalTotal) : finalTotal;
      navigate('/thank-you', {
        state: {
          orderId,
          total: paymentMethod === 'cod' ? codAdvancePayable : finalTotal,
          orderTotal: finalTotal,
          codDueAmount: paymentMethod === 'cod' ? Math.max(0, finalTotal - codAdvancePayable) : 0,
          originalTotal: total,
          discount,
          couponCode: appliedCoupon?.code,
          itemCount: items.reduce((s, i) => s + i.quantity, 0),
          payment: paymentMethod,
          razorpayPaymentId,
          delivery: {
            name: values.fullName,
            address: `${values.addressLine1}, ${values.city}, ${values.state} ${values.pincode}`,
          },
        },
      });
    } catch (error: any) {
      console.error('Error completing order:', error);
      alert('Error completing order: ' + (error?.message || 'Please refresh and try again'));
    }
  };

  return (
    <PageLayout>
      <PageHeader
        title="Checkout"
        description="Complete your order with shipping details and payment."
        right={
          <Button variant="outline" asChild>
            <Link to="/cart">Back to cart</Link>
          </Button>
        }
      />

      <section className="container py-12 md:py-16">
        {!currentUser && items.length > 0 && (
          <div className="mb-8 flex flex-col gap-2 rounded-xl border border-border bg-secondary/40 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Checking out as a guest. <span className="text-foreground font-medium">Have an account?</span> Login to track orders and earn rewards.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link to="/auth" state={{ mode: 'login' }}>Login</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/auth" state={{ mode: 'signup' }}>Sign up</Link>
              </Button>
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-8 text-center shadow-soft">
            <h2 className="font-serif text-2xl">Your cart is empty</h2>
            <p className="mt-3 text-muted-foreground">Add products to proceed to checkout.</p>
            <Button className="mt-6" asChild>
              <Link to="/shop">Shop now</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="lg:col-span-2 space-y-8"
            >
              {/* Shipping Details */}
              <div className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-soft">
                <h2 className="font-serif text-2xl mb-6">Shipping Details</h2>
                {loadingUserData && currentUser ? (
                  <div className="text-center py-8">
                    <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-current border-r-transparent"></div>
                    <p className="mt-3 text-sm text-muted-foreground">Loading your details...</p>
                  </div>
                ) : (
                  <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" {...register('fullName')} maxLength={100} />
                    {errors.fullName && <p className="text-sm text-destructive">{errors.fullName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" {...register('phone')} maxLength={20} />
                    {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" {...register('email')} maxLength={255} />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="addressLine1">Address</Label>
                    <Textarea id="addressLine1" {...register('addressLine1')} rows={3} maxLength={200} />
                    {errors.addressLine1 && <p className="text-sm text-destructive">{errors.addressLine1.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" {...register('city')} maxLength={100} />
                    {errors.city && <p className="text-sm text-destructive">{errors.city.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input id="state" {...register('state')} maxLength={100} />
                    {errors.state && <p className="text-sm text-destructive">{errors.state.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input id="pincode" {...register('pincode')} maxLength={12} />
                    {errors.pincode && <p className="text-sm text-destructive">{errors.pincode.message}</p>}
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="notes">Delivery Notes (Optional)</Label>
                    <Input id="notes" {...register('notes')} maxLength={500} placeholder="Any special instructions..." />
                  </div>
                </div>
                )}
              </div>

              {/* Payment Selection */}
              <div className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-soft">
                <h2 className="font-serif text-2xl mb-6">Payment Method</h2>
                <RadioGroup
                  value={payment}
                  onValueChange={(val) => setValue('payment', val as 'upi' | 'card' | 'cod')}
                  className="space-y-3"
                >
                  {[
                    { id: 'upi', title: 'UPI', desc: 'Pay instantly using UPI apps (GPay, PhonePe, Paytm, BHIM) - Powered by Razorpay' },
                    { id: 'card', title: 'Debit/Credit Card', desc: 'Pay securely with your card - Powered by Razorpay' },
                    { id: 'cod', title: 'Cash on Delivery', desc: 'Pay Rs 50 advance now, remaining amount on delivery' },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                        payment === opt.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border bg-background/60 hover:bg-background'
                      }`}
                    >
                      <RadioGroupItem value={opt.id} id={opt.id} className="mt-0.5" />
                      <div>
                        <p className="font-medium">{opt.title}</p>
                        <p className="text-sm text-muted-foreground">{opt.desc}</p>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
                {errors.payment && <p className="text-sm text-destructive mt-2">{errors.payment.message}</p>}
              </div>

              <Button type="submit" className="w-full md:w-auto" size="lg" disabled={isSubmitting}>
                {isSubmitting
                  ? 'Processing…'
                    : `${payment === 'cod' ? 'Pay COD Advance' : 'Proceed to Payment'} • ₹${(payment === 'cod' ? Math.min(COD_ADVANCE_AMOUNT, finalTotal) : finalTotal).toFixed(2)}`}
              </Button>
            </form>

            {/* Order Summary Sidebar */}
            <aside className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 shadow-soft sticky top-24">
                <h2 className="font-serif text-2xl mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-primary">Free</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-primary">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span>-₹{discount.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-border mt-4 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total</span>
                    <span className="font-serif text-2xl">₹{finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Coupon Section */}
                <div className="border-t border-border mt-6 pt-6">
                  <h3 className="font-medium mb-3">Apply Coupon</h3>
                  <CouponInput
                    orderTotal={total}
                    appliedCoupon={appliedCoupon}
                    onApplyCoupon={handleCouponApply}
                    userEmail={currentUser?.email}
                  />
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </PageLayout>
  );
}
