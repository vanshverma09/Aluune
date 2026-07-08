import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { SEOHead } from '@/components/SEOHead';
import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { getOrdersByUser, formatOrderDate, type Order } from '@/lib/orders';
import { getUserByEmail, saveUserProfile, saveUserAddress, calculateProfileCompletion, type UserData, type UserProfile, type UserAddress } from '@/lib/users';
import { getCoupons, type Coupon } from '@/lib/coupons';
import { toast } from '@/hooks/use-toast';
import { Package, Mail, User, Edit2, Save, X, Gift, CheckCircle, Tag, Copy } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AccountPage() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [profileCompletion, setProfileCompletion] = useState(0);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  
  // Dialog states
  const [profileDialog, setProfileDialog] = useState(false);
  const [addressDialog, setAddressDialog] = useState(false);
  
  // Form states
  const [profileForm, setProfileForm] = useState<UserProfile>({
    phone: '',
    age: undefined,
    dateOfBirth: '',
    gender: '' as 'male' | 'female' | 'other' | '',
  });
  
  const [addressForm, setAddressForm] = useState<UserAddress>({
    fullName: '',
    phone: '',
    addressLine1: '',
    city: '',
    state: '',
    pincode: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      if (currentUser?.email) {
        try {
          // Fetch orders
          const userOrders = await getOrdersByUser(currentUser.email);
          setOrders(userOrders);
          
          // Fetch coupons
          const allCoupons = await getCoupons();
          const activeCoupons = allCoupons.filter(c => c.isActive);
          setCoupons(activeCoupons);
          
          // Fetch user data
          const user = await getUserByEmail(currentUser.email);
          if (user) {
            setUserData(user);
            const oldCompletion = profileCompletion;
            const completion = calculateProfileCompletion(user);
            setProfileCompletion(completion);
            
            // Show success banner if profile just became 100% complete
            if (oldCompletion < 100 && completion === 100) {
              setShowSuccessBanner(true);
              setTimeout(() => setShowSuccessBanner(false), 10000); // Hide after 10 seconds
            }
            
            // Initialize forms with existing data
            if (user.profile) {
              setProfileForm(user.profile);
            }
            if (user.address) {
              setAddressForm(user.address);
            } else {
              setAddressForm(prev => ({
                ...prev,
                fullName: currentUser.displayName || '',
              }));
            }
          }
        } catch (error) {
          console.error('Error fetching data:', error);
        }
      }
      setLoading(false);
    };
    fetchData();
  }, [currentUser]);

  useEffect(() => {
    // Redirect if not logged in
    if (!currentUser) {
      navigate('/auth', { replace: true });
    }
  }, [currentUser, navigate]);

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        title: 'Logged out',
        description: 'You have been successfully logged out.',
      });
      navigate('/');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to logout. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleSaveProfile = async () => {
    if (!currentUser?.email) return;
    
    try {
      const success = await saveUserProfile(currentUser.email, profileForm);
      if (success) {
        // Refetch user data
        const user = await getUserByEmail(currentUser.email);
        if (user) {
          const oldCompletion = profileCompletion;
          setUserData(user);
          const newCompletion = calculateProfileCompletion(user);
          setProfileCompletion(newCompletion);
          
          // Show success banner if profile just became 100%
          if (oldCompletion < 100 && newCompletion === 100) {
            setShowSuccessBanner(true);
            setTimeout(() => setShowSuccessBanner(false), 10000);
          }
        }
        
        setProfileDialog(false);
        toast({
          title: 'Profile updated',
          description: 'Your profile has been saved successfully.',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update profile.',
        variant: 'destructive',
      });
    }
  };

  const handleSaveAddress = async () => {
    if (!currentUser?.email) return;
    
    try {
      const success = await saveUserAddress(currentUser.email, addressForm);
      if (success) {
        // Refetch user data
        const user = await getUserByEmail(currentUser.email);
        if (user) {
          const oldCompletion = profileCompletion;
          setUserData(user);
          const newCompletion = calculateProfileCompletion(user);
          setProfileCompletion(newCompletion);
          
          // Show success banner if profile just became 100%
          if (oldCompletion < 100 && newCompletion === 100) {
            setShowSuccessBanner(true);
            setTimeout(() => setShowSuccessBanner(false), 10000);
          }
        }
        
        setAddressDialog(false);
        toast({
          title: 'Address saved',
          description: 'Your address has been saved successfully.',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save address.',
        variant: 'destructive',
      });
    }
  };

  return (
    <PageLayout>
      <SEOHead
        title="My Account"
        description="Manage your aluune account, view order history, and update your profile settings."
      />
      <PageHeader
        title="My Account"
        description="Manage your profile, orders, and account settings."
        right={
          currentUser ? (
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <Button variant="outline" asChild>
              <Link to="/auth">Login / Signup</Link>
            </Button>
          )
        }
      />

      <section className="container py-12 md:py-16">
        {/* Profile Completion Banner */}
        {currentUser && (profileCompletion < 100 || showSuccessBanner) && (
          <div className={`mb-8 rounded-xl border p-6 ${
            profileCompletion === 100 
              ? 'border-emerald-500/30 bg-emerald-500/5' 
              : 'border-primary/30 bg-primary/5'
          }`}>
            <div className="flex items-start gap-4">
              <div className={`rounded-full p-3 ${
                profileCompletion === 100 
                  ? 'bg-emerald-500/10' 
                  : 'bg-primary/10'
              }`}>
                {profileCompletion === 100 ? (
                  <CheckCircle className="h-6 w-6 text-emerald-600" />
                ) : (
                  <Gift className="h-6 w-6 text-primary" />
                )}
              </div>
              <div className="flex-1">
                {profileCompletion === 100 ? (
                  <>
                    <h3 className="font-serif text-xl mb-2 text-emerald-700 dark:text-emerald-500 flex items-center gap-2">
                      🎉 Profile Complete! WELCOME10 Unlocked!
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Congratulations! Your profile is 100% complete. You can now use the <strong>WELCOME10</strong> coupon code at checkout to get <strong>10% off (up to ₹200)</strong> on your first order!
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-emerald-200 dark:bg-emerald-900/30 rounded-full h-3 overflow-hidden">
                        <div className="bg-emerald-600 h-full w-full" />
                      </div>
                      <span className="font-medium text-sm text-emerald-600">100%</span>
                    </div>
                    <div className="mt-4 p-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/20 border border-emerald-300 dark:border-emerald-700">
                      <p className="text-sm font-medium text-emerald-700 dark:text-emerald-500">
                        💳 Use coupon code: <span className="font-mono text-base px-2 py-1 bg-white dark:bg-emerald-950 rounded">WELCOME10</span> at checkout
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="font-serif text-xl mb-2">Complete Your Profile & Get WELCOME10!</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Fill in all your details to unlock the WELCOME10 coupon (10% off up to ₹200) on your first order!
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-background rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-primary h-full transition-all duration-500"
                          style={{ width: `${profileCompletion}%` }}
                        />
                      </div>
                      <span className="font-medium text-sm">{profileCompletion}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Complete your profile and address to unlock the coupon!
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl">Profile</h2>
              {currentUser && (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setProfileDialog(true)}
                >
                  <Edit2 className="h-4 w-4 mr-1" />
                  Edit
                </Button>
              )}
            </div>
            <p className="text-sm text-muted-foreground">Your personal information and account details.</p>
            <div className="mt-5 space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Name:</span> {currentUser?.displayName || 'Not set'}
              </p>
              <p>
                <span className="text-muted-foreground">Email:</span> {currentUser?.email || '—'}
              </p>
              <p>
                <span className="text-muted-foreground">Phone:</span> {userData?.profile?.phone || 'Not set'}
              </p>
              <p>
                <span className="text-muted-foreground">Age:</span> {userData?.profile?.age || 'Not set'}
              </p>
              <p>
                <span className="text-muted-foreground">Date of Birth:</span> {userData?.profile?.dateOfBirth || 'Not set'}
              </p>
              <p>
                <span className="text-muted-foreground">Gender:</span> {userData?.profile?.gender ? userData.profile.gender.charAt(0).toUpperCase() + userData.profile.gender.slice(1) : 'Not set'}
              </p>
            </div>
            {!currentUser && (
              <Button className="mt-4" asChild>
                <Link to="/auth">Login to view your profile</Link>
              </Button>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl">Address</h2>
              {currentUser && (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setAddressDialog(true)}
                >
                  <Edit2 className="h-4 w-4 mr-1" />
                  {userData?.address ? 'Edit' : 'Add'}
                </Button>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-4">Save shipping address for faster checkout.</p>
            {userData?.address ? (
              <div className="space-y-2 text-sm">
                <p className="font-medium">{userData.address.fullName}</p>
                <p className="text-muted-foreground">{userData.address.phone}</p>
                <p className="text-muted-foreground">
                  {userData.address.addressLine1}
                </p>
                <p className="text-muted-foreground">
                  {userData.address.city}, {userData.address.state} {userData.address.pincode}
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No address saved yet.</p>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
            <h2 className="font-serif text-xl">Quick links</h2>
            <div className="mt-4 flex flex-col gap-2">
              <Button variant="outline" asChild>
                <Link to="/wishlist">Wishlist</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/cart">Cart</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/shop">Continue shopping</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Your Coupons Section */}
        {currentUser && coupons.length > 0 && (
          <div className="mt-10 rounded-xl border border-border bg-muted/40 p-6 md:p-8">
            <div className="flex items-center gap-2 mb-6">
              <Tag className="h-6 w-6 text-primary" />
              <h3 className="font-serif text-2xl">Your Coupons</h3>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {coupons.map((coupon) => {
                const isWelcome10 = coupon.code === 'WELCOME10';
                const canUseWelcome10 = !isWelcome10 || profileCompletion === 100;
                
                return (
                  <div 
                    key={coupon.id} 
                    className={`rounded-xl border p-4 transition-all ${
                      canUseWelcome10 
                        ? 'border-primary/30 bg-primary/5 hover:shadow-md' 
                        : 'border-muted bg-muted/20 opacity-60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="font-mono font-bold text-lg px-3 py-1 bg-background rounded border border-primary/20">
                            {coupon.code}
                          </div>
                          {!canUseWelcome10 && (
                            <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-600">
                               Locked
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {coupon.description}
                        </p>
                        <div className="flex flex-wrap gap-2 text-xs">
                          <span className="px-2 py-1 rounded bg-background border border-border">
                            {coupon.type === 'percentage' 
                              ? `${coupon.discountValue}% OFF` 
                              : `₹${coupon.discountValue} OFF`}
                          </span>
                          {coupon.minOrderAmount && (
                            <span className="px-2 py-1 rounded bg-background border border-border">
                              Min: ₹{coupon.minOrderAmount}
                            </span>
                          )}
                          {coupon.maxDiscount && (
                            <span className="px-2 py-1 rounded bg-background border border-border">
                              Max: ₹{coupon.maxDiscount}
                            </span>
                          )}
                        </div>
                        {isWelcome10 && profileCompletion < 100 && (
                          <p className="text-xs text-yellow-600 dark:text-yellow-500 mt-2">
                            Complete your profile to unlock this coupon!
                          </p>
                        )}
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={!canUseWelcome10}
                        onClick={() => {
                          navigator.clipboard.writeText(coupon.code);
                          toast({
                            title: 'Copied!',
                            description: `Coupon code ${coupon.code} copied to clipboard.`,
                          });
                        }}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Order History Section */}
        <div className="mt-10 rounded-xl border border-border bg-muted/40 p-6 md:p-8">
          <h3 className="font-serif text-2xl">Order history</h3>
          
          {!currentUser ? (
            <div className="mt-6 text-center">
              <User className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">Please login to view your order history</p>
              <Button className="mt-4" asChild>
                <Link to="/auth">Login / Signup</Link>
              </Button>
            </div>
          ) : loading ? (
            <div className="mt-6 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-xl border border-border bg-card p-6 animate-pulse">
                  <div className="h-4 bg-muted rounded w-1/4 mb-2"></div>
                  <div className="h-3 bg-muted rounded w-1/3"></div>
                </div>
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="mt-6 text-center">
              <Package className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">No orders yet. Start shopping to see your orders here.</p>
              <Button className="mt-4" asChild>
                <Link to="/shop">Continue shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="rounded-xl border border-border bg-card p-6 shadow-soft hover:shadow-medium transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-medium">{order.id}</h3>
                        <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                          order.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-600' :
                          order.status === 'shipped' ? 'bg-blue-500/10 text-blue-600' :
                          order.status === 'processing' ? 'bg-orange-500/10 text-orange-600' :
                          order.status === 'cancelled' ? 'bg-red-500/10 text-red-600' :
                          'bg-yellow-500/10 text-yellow-600'
                        }`}>
                          {order.status === 'delivered' && <Package className="h-3 w-3" />}
                          {order.status === 'shipped' && <Package className="h-3 w-3" />}
                          {order.status === 'processing' && <Package className="h-3 w-3" />}
                          <span className="capitalize">{order.status}</span>
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        <Mail className="inline h-3 w-3 mr-1" />
                        {formatOrderDate(order.createdAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold">₹{order.total.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm">
                        {item.productImage && (
                          <img 
                            src={item.productImage} 
                            alt={item.productName}
                            className="h-12 w-12 rounded-lg object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <p className="font-medium">{item.productName}</p>
                          <p className="text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-medium">₹{item.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  
                  {order.shippingAddress && (
                    <div className="mt-4 pt-4 border-t border-border text-sm">
                      <p className="text-muted-foreground">Shipping to:</p>
                      <p className="font-medium">{order.shippingAddress.fullName}</p>
                      <p className="text-muted-foreground">
                        {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Profile Edit Dialog */}
      <Dialog open={profileDialog} onOpenChange={setProfileDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>
              Update your personal information. Complete all fields to unlock WELCOME10 coupon!
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                type="number"
                placeholder="25"
                min="13"
                max="120"
                value={profileForm.age || ''}
                onChange={(e) => setProfileForm({ ...profileForm, age: parseInt(e.target.value) || undefined })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth *</Label>
              <Input
                id="dob"
                type="date"
                value={profileForm.dateOfBirth}
                onChange={(e) => setProfileForm({ ...profileForm, dateOfBirth: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select 
                value={profileForm.gender} 
                onValueChange={(value) => setProfileForm({ ...profileForm, gender: value as any })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setProfileDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveProfile}>
              <Save className="h-4 w-4 mr-2" />
              Save Profile
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Address Edit Dialog */}
      <Dialog open={addressDialog} onOpenChange={setAddressDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Save Address</DialogTitle>
            <DialogDescription>
              This address will be auto-filled during checkout for faster ordering.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="addr-name">Full Name *</Label>
              <Input
                id="addr-name"
                placeholder="John Doe"
                value={addressForm.fullName}
                onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="addr-phone">Phone Number *</Label>
              <Input
                id="addr-phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={addressForm.phone}
                onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="addr-line">Address *</Label>
              <Input
                id="addr-line"
                placeholder="House no, Street, Area"
                value={addressForm.addressLine1}
                onChange={(e) => setAddressForm({ ...addressForm, addressLine1: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="addr-city">City *</Label>
                <Input
                  id="addr-city"
                  placeholder="Mumbai"
                  value={addressForm.city}
                  onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="addr-state">State *</Label>
                <Input
                  id="addr-state"
                  placeholder="Maharashtra"
                  value={addressForm.state}
                  onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="addr-pincode">Pincode *</Label>
              <Input
                id="addr-pincode"
                placeholder="400001"
                value={addressForm.pincode}
                onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setAddressDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveAddress}>
              <Save className="h-4 w-4 mr-2" />
              Save Address
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}