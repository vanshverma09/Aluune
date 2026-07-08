import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Package, Clock, CheckCircle, Truck, MapPin } from 'lucide-react';
import { AdminShell } from './AdminShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { toast } from '@/hooks/use-toast';
import { getAllOrders, updateOrderStatus, formatOrderDate, type Order } from '@/lib/orders';
import { sendOrderEmail } from '@/lib/emailService';

type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: 'Pending', color: 'bg-yellow-500/10 text-yellow-600', icon: Clock },
  processing: { label: 'Processing', color: 'bg-orange-500/10 text-orange-600', icon: Package },
  shipped: { label: 'Shipped', color: 'bg-blue-500/10 text-blue-600', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-emerald-500/10 text-emerald-600', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'bg-red-500/10 text-red-600', icon: Clock },
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewDialog, setViewDialog] = useState<{ open: boolean; order: Order | null }>({ open: false, order: null });
  const [updateDialog, setUpdateDialog] = useState<{ open: boolean; order: Order | null }>({ open: false, order: null });
  const [newStatus, setNewStatus] = useState<OrderStatus>('processing');

  const loadOrders = async () => {
    setLoading(true);
    try {
      const fetchedOrders = await getAllOrders();
      setOrders(fetchedOrders);
      console.log('Loaded orders:', fetchedOrders.length);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to load orders. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.userName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = async () => {
    if (!updateDialog.order) return;
    
    try {
      await updateOrderStatus(updateDialog.order.id, newStatus);
      
      // Send status update email to customer
      if (updateDialog.order.email) {
        sendOrderEmail({
          type: 'status_update',
          orderData: {
            orderId: updateDialog.order.id,
            customerName: updateDialog.order.shippingAddress?.fullName || 'Customer',
            customerEmail: updateDialog.order.email,
            status: newStatus,
            items: updateDialog.order.items,
            total: updateDialog.order.total,
            shippingAddress: {
              fullName: updateDialog.order.shippingAddress?.fullName || '',
              phone: updateDialog.order.shippingAddress?.phone || '',
              address: updateDialog.order.shippingAddress?.address || '',
              city: updateDialog.order.shippingAddress?.city || '',
              state: updateDialog.order.shippingAddress?.state || '',
              pincode: updateDialog.order.shippingAddress?.pincode || '',
            },
          },
        }).catch(err => console.error('Failed to send status update email:', err));
      }
      
      await loadOrders(); // Refresh orders list
      setUpdateDialog({ open: false, order: null });
      toast({
        title: 'Order updated',
        description: `Order ${updateDialog.order.id} status changed to ${statusConfig[newStatus].label}.`,
      });
    } catch (error) {
      console.error('Error updating order:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update order status.',
      });
    }
  };

  const orderCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
  };

  return (
    <AdminShell title="Orders">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium">Order Management</h2>
          <p className="text-muted-foreground">Track and manage customer orders</p>
        </div>
        <Button onClick={loadOrders} variant="outline">
          Refresh Orders
        </Button>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
        {(['all', 'pending', 'processing', 'shipped', 'delivered'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`p-3 rounded-lg border text-center transition-all ${
              statusFilter === status
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <p className="text-2xl font-semibold">{orderCounts[status]}</p>
            <p className="text-xs text-muted-foreground capitalize">{status === 'all' ? 'All Orders' : status}</p>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mt-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by order ID or customer name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Orders List */}
      <div className="mt-6 space-y-3">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-4 animate-pulse">
                <div className="h-4 bg-muted rounded w-1/4 mb-2"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : filteredOrders.map((order, index) => {
          const StatusIcon = statusConfig[order.status].icon;
          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-border bg-card p-4 shadow-soft hover:shadow-medium transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-medium">{order.id}</p>
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${statusConfig[order.status].color}`}>
                      <StatusIcon className="h-3 w-3" />
                      {statusConfig[order.status].label}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {order.userName} • {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatOrderDate(order.createdAt)}
                    </span>
                    {order.shippingAddress && (
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {order.shippingAddress.city}, {order.shippingAddress.state}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-semibold text-lg">₹{order.total.toFixed(2)}</p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setViewDialog({ open: true, order })}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        setNewStatus(order.status);
                        setUpdateDialog({ open: true, order });
                      }}
                    >
                      Update
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="mt-12 text-center py-12 rounded-xl border border-dashed border-border">
          <Package className="h-12 w-12 mx-auto text-muted-foreground" />
          <h3 className="mt-4 font-medium">No orders found</h3>
          <p className="text-muted-foreground mt-1">Try adjusting your filters</p>
        </div>
      )}

      {/* View Order Dialog */}
      <Dialog open={viewDialog.open} onOpenChange={(open) => setViewDialog({ open, order: null })}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
            <DialogDescription>
              Order {viewDialog.order?.id}
            </DialogDescription>
          </DialogHeader>
          {viewDialog.order && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Customer</p>
                  <p className="font-medium">{viewDialog.order.userName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-medium">{viewDialog.order.userEmail}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{formatOrderDate(viewDialog.order.createdAt)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${statusConfig[viewDialog.order.status].color}`}>
                    {statusConfig[viewDialog.order.status].label}
                  </span>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-3">Order Items</p>
                <div className="space-y-3">
                  {viewDialog.order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 rounded-lg border border-border">
                      {item.productImage && (
                        <img 
                          src={item.productImage} 
                          alt={item.productName}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                      )}
                      <div className="flex-1">
                        <p className="font-medium">{item.productName}</p>
                        <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">₹{item.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{viewDialog.order.subtotal.toFixed(2)}</span>
                </div>
                {viewDialog.order.discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount {viewDialog.order.couponCode ? `(${viewDialog.order.couponCode})` : ''}</span>
                    <span>-₹{viewDialog.order.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold text-lg pt-2 border-t border-border">
                  <span>Total</span>
                  <span>₹{viewDialog.order.total.toFixed(2)}</span>
                </div>
              </div>

              {viewDialog.order.shippingAddress && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Shipping Address</p>
                  <div className="p-3 rounded-lg border border-border">
                    <p className="font-medium">{viewDialog.order.shippingAddress.fullName}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {viewDialog.order.shippingAddress.address}<br />
                      {viewDialog.order.shippingAddress.city}, {viewDialog.order.shippingAddress.state} {viewDialog.order.shippingAddress.pincode}
                    </p>
                    {viewDialog.order.shippingAddress.phone && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Phone: {viewDialog.order.shippingAddress.phone}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div>
                <p className="text-sm text-muted-foreground">Payment Method</p>
                <p className="font-medium capitalize">{viewDialog.order.paymentMethod}</p>
              </div>

              {/* Shiprocket Shipping Info */}
              {(viewDialog.order.shiprocketOrderId || viewDialog.order.awbCode) && (
                <div className="rounded-lg border border-border bg-background/60 p-4 space-y-2">
                  <p className="text-sm font-medium flex items-center gap-2">
                    <Truck className="h-4 w-4 text-blue-500" />
                    Shiprocket Shipment
                  </p>
                  {viewDialog.order.shiprocketOrderId && (
                    <p className="text-sm text-muted-foreground">
                      Shiprocket Order ID: <span className="font-medium text-foreground">{viewDialog.order.shiprocketOrderId}</span>
                    </p>
                  )}
                  {viewDialog.order.shipmentId && (
                    <p className="text-sm text-muted-foreground">
                      Shipment ID: <span className="font-medium text-foreground">{viewDialog.order.shipmentId}</span>
                    </p>
                  )}
                  {viewDialog.order.awbCode && (
                    <p className="text-sm text-muted-foreground">
                      AWB Code: <span className="font-mono font-medium text-foreground">{viewDialog.order.awbCode}</span>
                    </p>
                  )}
                </div>
              )}
              {!viewDialog.order.shiprocketOrderId && (
                <p className="text-xs text-muted-foreground">Shiprocket order not yet created for this order.</p>
              )}
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setViewDialog({ open: false, order: null })}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Status Dialog */}
      <Dialog open={updateDialog.open} onOpenChange={(open) => setUpdateDialog({ open, order: null })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Order Status</DialogTitle>
            <DialogDescription>
              Change the status for order {updateDialog.order?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Select value={newStatus} onValueChange={(val) => setNewStatus(val as OrderStatus)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUpdateDialog({ open: false, order: null })}>
              Cancel
            </Button>
            <Button onClick={handleUpdateStatus}>
              Update Status
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminShell>
  );
}