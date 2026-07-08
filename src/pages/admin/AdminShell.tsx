import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, FileText, TicketPercent, BookOpen, Home, LogOut } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { NavLink } from '@/components/NavLink';
import { SEOHead } from '@/components/SEOHead';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';

const adminItems = [
  { title: 'Dashboard', url: '/admin', icon: LayoutDashboard },
  { title: 'Products', url: '/admin/products', icon: Package },
  { title: 'Orders', url: '/admin/orders', icon: ShoppingCart },
  { title: 'Users', url: '/admin/users', icon: Users },
  { title: 'Blogs', url: '/admin/blogs', icon: BookOpen },
  { title: 'Coupons', url: '/admin/coupons', icon: TicketPercent },
];

export function AdminShell({ children, title }: { children: ReactNode; title: string }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout, adminEmail } = useAdminAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <>
      <SEOHead
        title={`${title} - Admin`}
        description="aluune Admin Dashboard - Manage your store, products, orders and customers."
        noIndex={true}
      />
      <SidebarProvider>
        <div className="min-h-screen flex w-full">
          <Sidebar collapsible="icon" variant="sidebar">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel className="flex items-center justify-between">
                  <span className="font-serif text-lg">aluune Admin</span>
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {adminItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                          <NavLink to={item.url} end activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium">
                            <item.icon className="h-4 w-4" />
                            <span>{item.title}</span>
                          </NavLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              {/* Bottom Actions */}
              <SidebarGroup className="mt-auto">
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild tooltip="Back to Store">
                        <Link to="/">
                          <Home className="h-4 w-4" />
                          <span>Back to Store</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton tooltip="Logout" onClick={handleLogout}>
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          <SidebarInset>
            <header className="h-14 border-b border-border flex items-center gap-3 px-4 bg-background/95 backdrop-blur-sm sticky top-0 z-10">
              <SidebarTrigger />
              <h1 className="font-serif text-xl font-medium">{title}</h1>
            </header>

            <main className="p-4 md:p-6">{children}</main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </>
  );
}