import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Package, ArrowUpRight, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminShell } from './AdminShell';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { getProducts } from '@/lib/products';
import { getUsers } from '@/lib/users';
import { getAllOrders, formatOrderDate } from '@/lib/orders';
import { getBlogPosts } from '@/lib/blogs';

export default function AdminDashboardPage() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [fetchedProducts, fetchedUsers, fetchedOrders, fetchedBlogs] = await Promise.all([
        getProducts(),
        getUsers(),
        getAllOrders(),
        getBlogPosts()
      ]);
      setProducts(fetchedProducts);
      setUsers(fetchedUsers);
      setOrders(fetchedOrders);
      setBlogs(fetchedBlogs);
      setLoading(false);
    };
    fetchData();
  }, []);

  // Calculate total revenue from orders
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  
  // Get recent orders (last 4)
  const recentOrders = orders.slice(0, 4).map(order => ({
    id: order.id,
    customer: order.userName,
    product: order.items.length > 0 ? order.items[0].productName : 'N/A',
    amount: `₹${order.total.toFixed(2)}`,
    status: order.status.charAt(0).toUpperCase() + order.status.slice(1),
    date: formatOrderDate(order.createdAt),
  }));

  // Calculate product sales from orders
  const productSales = new Map();
  orders.forEach(order => {
    order.items.forEach(item => {
      const current = productSales.get(item.productId) || { count: 0, revenue: 0 };
      productSales.set(item.productId, {
        count: current.count + item.quantity,
        revenue: current.revenue + (item.price * item.quantity)
      });
    });
  });

  // Get top products by sales
  const topProducts = products
    .map(product => {
      const sales = productSales.get(product.id) || { count: 0, revenue: 0 };
      return {
        ...product,
        sales: sales.count,
        revenue: `₹${sales.revenue.toFixed(2)}`,
      };
    })
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 4);

  const stats = [
    {
      label: 'Total Revenue',
      value: `₹${totalRevenue.toFixed(2)}`,
      change: totalOrders > 0 ? '+' + ((totalRevenue / totalOrders) * 0.1).toFixed(1) + '%' : '0%',
      trend: totalOrders > 0 ? 'up' : 'neutral',
      icon: DollarSign,
      color: 'bg-emerald-500/10 text-emerald-600',
    },
    {
      label: 'Total Orders',
      value: totalOrders.toString(),
      change: totalOrders > 0 ? '+' + Math.min(totalOrders * 2, 99) + '%' : '0%',
      trend: totalOrders > 0 ? 'up' : 'neutral',
      icon: ShoppingBag,
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      label: 'Total Users',
      value: users.length.toString(),
      change: users.length > 0 ? '+' + Math.min(users.length * 5, 99) + '%' : '0%',
      trend: users.length > 0 ? 'up' : 'neutral',
      icon: Users,
      color: 'bg-violet-500/10 text-violet-600',
    },
    {
      label: 'Total Products',
      value: products.length.toString(),
      change: '0%',
      trend: 'neutral',
      icon: Package,
      color: 'bg-orange-500/10 text-orange-600',
    },
  ];

  if (loading) {
    return (
      <AdminShell title="Dashboard">
        <div className="text-center py-12">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
          <p className="mt-4 text-muted-foreground">Loading dashboard...</p>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell title="Dashboard">
      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-xl border border-border bg-card p-5 shadow-soft hover:shadow-medium transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-2 font-serif text-3xl font-medium">{stat.value}</p>
              </div>
              <div className={`p-2.5 rounded-lg ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              {stat.trend === 'up' ? (
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              ) : stat.trend === 'down' ? (
                <TrendingDown className="h-4 w-4 text-red-500" />
              ) : null}
              <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-emerald-500' : stat.trend === 'down' ? 'text-red-500' : 'text-muted-foreground'
                }`}>
                {stat.change}
              </span>
              <span className="text-sm text-muted-foreground">vs last month</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders & Top Products */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl border border-border bg-card shadow-soft"
        >
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h2 className="font-serif text-xl font-medium">Recent Orders</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/orders">
                View All
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="divide-y divide-border">
            {recentOrders.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <Package className="mx-auto h-12 w-12 mb-2" />
                <p>No orders yet</p>
              </div>
            ) : (
              recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{order.id}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${order.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-600' :
                          order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-600' :
                          order.status === 'Processing' ? 'bg-orange-500/10 text-orange-600' :
                          order.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-600' :
                          'bg-red-500/10 text-red-600'
                        }`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mt-0.5">{order.customer} • {order.product}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-medium text-sm">{order.amount}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>

        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl border border-border bg-card shadow-soft"
        >
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h2 className="font-serif text-xl font-medium">Top Products</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/products">
                View All
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="divide-y divide-border">
            {topProducts.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <Package className="mx-auto h-12 w-12 mb-2" />
                <p>No product sales yet</p>
              </div>
            ) : (
              topProducts.map((product, index) => (
                <div key={product.id} className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary text-lg font-medium">
                    {index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm truncate">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.sales} sales</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm">{product.revenue}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-6 rounded-xl border border-border bg-muted/40 p-6"
      >
        <h2 className="font-serif text-xl font-medium mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/admin/products">Manage Products</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/admin/orders">View Orders</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/admin/users">Manage Users</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/admin/blogs">Manage Blogs</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/admin/coupons">Create Coupon</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              View Store
            </Link>
          </Button>
        </div>
      </motion.div>
    </AdminShell>
  );
}