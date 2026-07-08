import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Copy, TicketPercent, Calendar, Percent, Database, Eye, EyeOff } from 'lucide-react';
import { AdminShell } from './AdminShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getCoupons, saveCoupon, deleteCoupon as removeCoupon, updateCoupon, type Coupon } from '@/lib/coupons';
import { seedCoupons } from '@/lib/seedCoupons';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [addDialog, setAddDialog] = useState(false);
  const [editDialog, setEditDialog] = useState<{ open: boolean; coupon: Coupon | null }>({ open: false, coupon: null });
  const [formData, setFormData] = useState({
    code: '',
    discount: '',
    type: 'percentage' as 'percentage' | 'fixed',
    minOrder: '',
    usageLimit: '',
    expiresAt: '',
  });

  useEffect(() => {
    const fetchCoupons = async () => {
      const fetchedCoupons = await getCoupons();
      setCoupons(fetchedCoupons);
      setLoading(false);
    };
    fetchCoupons();
  }, []);

  const handleSeedCoupons = async () => {
    setSeeding(true);
    try {
      await seedCoupons();
      const fetchedCoupons = await getCoupons();
      setCoupons(fetchedCoupons);
      toast({ 
        title: 'Coupons seeded!', 
        description: 'Default coupons have been added to the database.' 
      });
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: 'Failed to seed coupons. Check console for details.',
        variant: 'destructive'
      });
    }
    setSeeding(false);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({ title: 'Code copied!', description: `${code} copied to clipboard.` });
  };

  const handleDelete = async (code: string) => {
    const success = await removeCoupon(code);
    if (success) {
      setCoupons(prev => prev.filter(c => c.code !== code));
      toast({ title: 'Coupon deleted', description: 'The coupon has been removed.' });
    }
  };

  const handleToggleStatus = async (code: string) => {
    const coupon = coupons.find(c => c.code === code);
    if (coupon) {
      const newStatus = coupon.isActive ? false : true;
      const success = await updateCoupon(code, { isActive: newStatus });
      if (success) {
        setCoupons(prev => prev.map(c => 
          c.code === code ? { ...c, isActive: newStatus } : c
        ));
      }
    }
  };

  // Toggle whether the coupon is shown in the checkout "Available offers" list.
  // Hidden coupons still work when the code is typed manually.
  const handleToggleVisibility = async (code: string) => {
    const coupon = coupons.find(c => c.code === code);
    if (!coupon) return;
    // Treat legacy coupons (no isPublic field) as currently visible.
    const currentlyPublic = coupon.isPublic !== false;
    const newVisibility = !currentlyPublic;
    const success = await updateCoupon(code, { isPublic: newVisibility });
    if (success) {
      setCoupons(prev => prev.map(c =>
        c.code === code ? { ...c, isPublic: newVisibility } : c
      ));
      toast({
        title: newVisibility ? 'Coupon shown on checkout' : 'Coupon hidden from checkout',
        description: newVisibility
          ? 'Customers will see this coupon under "Available offers".'
          : 'Customers can still use it by typing the code.',
      });
    }
  };

  const handleEdit = (coupon: Coupon) => {
    setFormData({
      code: coupon.code,
      discount: coupon.discountValue.toString(),
      type: coupon.discountType,
      minOrder: coupon.minOrderAmount.toString(),
      usageLimit: coupon.usageLimit?.toString() || '',
      expiresAt: coupon.expiresAt || '',
    });
    setEditDialog({ open: true, coupon });
  };

  const handleSaveEdit = async () => {
    if (!editDialog.coupon) return;
    const updatedData: Partial<Coupon> = {
      discountValue: parseFloat(formData.discount),
      discountType: formData.type,
      minOrderAmount: parseFloat(formData.minOrder),
      usageLimit: parseInt(formData.usageLimit),
      expiresAt: formData.expiresAt,
    };
    const success = await updateCoupon(editDialog.coupon.code, updatedData);
    if (success) {
      setCoupons(prev => prev.map(c => 
        c.code === editDialog.coupon!.code
          ? { ...c, ...updatedData }
          : c
      ));
      setEditDialog({ open: false, coupon: null });
      toast({ title: 'Coupon updated', description: 'Changes saved successfully.' });
    }
  };

  const handleAdd = async () => {
    const newCoupon: Coupon = {
      id: Date.now().toString(),
      code: formData.code.toUpperCase(),
      discountValue: parseFloat(formData.discount),
      discountType: formData.type,
      minOrderAmount: parseFloat(formData.minOrder),
      usageLimit: parseInt(formData.usageLimit),
      usedCount: 0,
      expiresAt: formData.expiresAt,
      isActive: true,
      isPublic: true,
      description: `${formData.type === 'percentage' ? formData.discount + '%' : '₹' + formData.discount} off on orders above ₹${formData.minOrder}`,
    };
    const success = await saveCoupon(newCoupon);
    if (success) {
      setCoupons(prev => [newCoupon, ...prev]);
      setAddDialog(false);
      setFormData({ code: '', discount: '', type: 'percentage', minOrder: '', usageLimit: '', expiresAt: '' });
      toast({ title: 'Coupon created', description: 'New coupon is now active.' });
    }
  };

  const stats = {
    total: coupons.length,
    active: coupons.filter(c => c.isActive).length,
    totalUsed: coupons.reduce((acc, c) => acc + c.usedCount, 0),
  };

  return (
    <AdminShell title="Coupons">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium">Coupon Management</h2>
          <p className="text-muted-foreground">Create and manage discount codes</p>
        </div>
        <Button onClick={() => {
          setFormData({ code: '', discount: '', type: 'percentage', minOrder: '', usageLimit: '', expiresAt: '' });
          setAddDialog(true);
        }}>
          <Plus className="mr-2 h-4 w-4" />
          Create Coupon
        </Button>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="p-4 rounded-xl border border-border bg-card text-center">
          <p className="text-2xl font-semibold">{stats.total}</p>
          <p className="text-sm text-muted-foreground">Total Coupons</p>
        </div>
        <div className="p-4 rounded-xl border border-border bg-card text-center">
          <p className="text-2xl font-semibold">{stats.active}</p>
          <p className="text-sm text-muted-foreground">Active</p>
        </div>
        <div className="p-4 rounded-xl border border-border bg-card text-center">
          <p className="text-2xl font-semibold">{stats.totalUsed}</p>
          <p className="text-sm text-muted-foreground">Total Used</p>
        </div>
      </div>

      {/* Coupons Grid */}
      <div className="mt-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
            <p className="mt-4 text-muted-foreground">Loading coupons...</p>
          </div>
        ) : coupons.length === 0 ? (
          <div className="text-center py-12 rounded-xl border border-dashed border-border">
            <TicketPercent className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-medium">No coupons found</h3>
            <p className="text-muted-foreground mt-1">Create your first coupon</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
        {coupons.map((coupon, index) => (
          <motion.div
            key={coupon.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-xl border border-border bg-card p-5 shadow-soft hover:shadow-medium transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TicketPercent className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-mono font-semibold text-lg">{coupon.code}</p>
                    <button
                      onClick={() => handleCopyCode(coupon.code)}
                      className="p-1 hover:bg-muted rounded"
                    >
                      <Copy className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Percent className="h-3 w-3" />
                    {coupon.discountType === 'percentage' ? `${coupon.discountValue}% off` : `$${coupon.discountValue} off`}
                    {' • Min $'}
                    {coupon.minOrderAmount}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  coupon.isActive
                    ? 'bg-emerald-500/10 text-emerald-600'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {coupon.isActive ? 'active' : 'inactive'}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 ${
                  coupon.isPublic !== false
                    ? 'bg-blue-500/10 text-blue-600'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {coupon.isPublic !== false ? (
                    <><Eye className="h-3 w-3" /> shown</>
                  ) : (
                    <><EyeOff className="h-3 w-3" /> hidden</>
                  )}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Expires: {coupon.expiresAt || 'No expiry'}
              </span>
              <span>
                Used: {coupon.usedCount}/{coupon.usageLimit || '∞'}
              </span>
            </div>

            <div className="mt-4 pt-4 border-t border-border flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => handleToggleStatus(coupon.code)}
              >
                {coupon.isActive ? 'Disable' : 'Enable'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleToggleVisibility(coupon.code)}
                title={coupon.isPublic !== false ? 'Hide from checkout offers' : 'Show in checkout offers'}
              >
                {coupon.isPublic !== false ? (
                  <Eye className="h-4 w-4" />
                ) : (
                  <EyeOff className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleEdit(coupon)}
              >
                <Edit2 className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDelete(coupon.code)}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
        )}
      </div>

      {/* Add Dialog */}
      <Dialog open={addDialog} onOpenChange={setAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Coupon</DialogTitle>
            <DialogDescription>Set up a new discount code for your customers.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Coupon Code</label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                placeholder="e.g., SUMMER20"
                className="font-mono"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Discount</label>
                <Input
                  type="number"
                  value={formData.discount}
                  onChange={(e) => setFormData(prev => ({ ...prev, discount: e.target.value }))}
                  placeholder="10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Type</label>
                <div className="flex gap-2">
                  <Button
                    variant={formData.type === 'percentage' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFormData(prev => ({ ...prev, type: 'percentage' }))}
                    className="flex-1"
                  >
                    %
                  </Button>
                  <Button
                    variant={formData.type === 'fixed' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFormData(prev => ({ ...prev, type: 'fixed' }))}
                    className="flex-1"
                  >
                    ₹
                  </Button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Min Order (₹)</label>
                <Input
                  type="number"
                  value={formData.minOrder}
                  onChange={(e) => setFormData(prev => ({ ...prev, minOrder: e.target.value }))}
                  placeholder="500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Usage Limit</label>
                <Input
                  type="number"
                  value={formData.usageLimit}
                  onChange={(e) => setFormData(prev => ({ ...prev, usageLimit: e.target.value }))}
                  placeholder="100"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Expires On</label>
              <Input
                type="date"
                value={formData.expiresAt}
                onChange={(e) => setFormData(prev => ({ ...prev, expiresAt: e.target.value }))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDialog(false)}>Cancel</Button>
            <Button 
              onClick={handleAdd}
              disabled={!formData.code || !formData.discount || !formData.minOrder || !formData.usageLimit || !formData.expiresAt}
            >
              Create Coupon
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editDialog.open} onOpenChange={(open) => setEditDialog({ open, coupon: null })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Coupon</DialogTitle>
            <DialogDescription>Modify coupon settings.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Coupon Code</label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                className="font-mono"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Discount</label>
                <Input
                  type="number"
                  value={formData.discount}
                  onChange={(e) => setFormData(prev => ({ ...prev, discount: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Type</label>
                <div className="flex gap-2">
                  <Button
                    variant={formData.type === 'percentage' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFormData(prev => ({ ...prev, type: 'percentage' }))}
                    className="flex-1"
                  >
                    %
                  </Button>
                  <Button
                    variant={formData.type === 'fixed' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFormData(prev => ({ ...prev, type: 'fixed' }))}
                    className="flex-1"
                  >
                    ₹
                  </Button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Min Order (₹)</label>
                <Input
                  type="number"
                  value={formData.minOrder}
                  onChange={(e) => setFormData(prev => ({ ...prev, minOrder: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Usage Limit</label>
                <Input
                  type="number"
                  value={formData.usageLimit}
                  onChange={(e) => setFormData(prev => ({ ...prev, usageLimit: e.target.value }))}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Expires On</label>
              <Input
                type="date"
                value={formData.expiresAt}
                onChange={(e) => setFormData(prev => ({ ...prev, expiresAt: e.target.value }))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialog({ open: false, coupon: null })}>Cancel</Button>
            <Button onClick={handleSaveEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminShell>
  );
}