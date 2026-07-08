import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Ban, CheckCircle, User as UserIcon, Mail, Phone, Calendar, MapPin, Gift } from 'lucide-react';
import { AdminShell } from './AdminShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getUsers, calculateProfileCompletion, type UserData } from '@/lib/users';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';

type UserStatus = 'active' | 'blocked';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | UserStatus>('all');
  const [viewDialog, setViewDialog] = useState<{ open: boolean; user: UserData | null }>({ open: false, user: null });

  useEffect(() => {
    const fetchUsers = async () => {
      const fetchedUsers = await getUsers();
      // Add default status if not present
      const usersWithStatus = fetchedUsers.map(user => ({
        ...user,
        status: (user as any).status || 'active' as UserStatus,
      }));
      setUsers(usersWithStatus);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.displayName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleToggleStatus = (userId: string) => {
    setUsers(prev => prev.map(u => 
      u.uid === userId ? { ...u, status: u.status === 'active' ? 'blocked' as UserStatus : 'active' as UserStatus } : u
    ));
    const user = users.find(u => u.uid === userId);
    toast({
      title: user?.status === 'active' ? 'User blocked' : 'User unblocked',
      description: `${user?.displayName}'s account has been ${user?.status === 'active' ? 'blocked' : 'activated'}.`,
    });
  };

  const userStats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    blocked: users.filter(u => u.status === 'blocked').length,
  };

  return (
    <AdminShell title="Users">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium">User Management</h2>
          <p className="text-muted-foreground">Manage customer accounts</p>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[
          { key: 'all', label: 'Total Users', value: userStats.total },
          { key: 'active', label: 'Active', value: userStats.active },
          { key: 'blocked', label: 'Blocked', value: userStats.blocked },
        ].map((stat) => (
          <button
            key={stat.key}
            onClick={() => setStatusFilter(stat.key as 'all' | UserStatus)}
            className={`p-4 rounded-xl border text-center transition-all ${
              statusFilter === stat.key
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <p className="text-2xl font-semibold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mt-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Users Grid */}
      <div className="mt-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
            <p className="mt-4 text-muted-foreground">Loading users...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-center py-12 rounded-xl border border-dashed border-border">
            <UserIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-medium">No users found</h3>
            <p className="text-muted-foreground mt-1">Try adjusting your search</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.map((user, index) => (
              <motion.div
                key={user.uid}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-xl border border-border bg-card p-5 shadow-soft hover:shadow-medium transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <UserIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{user.displayName || 'N/A'}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    user.status === 'active'
                      ? 'bg-emerald-500/10 text-emerald-600'
                      : 'bg-red-500/10 text-red-600'
              }`}>
                {user.status === 'active' ? 'Active' : 'Blocked'}
              </span>
            </div>

            <div className="mt-4 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="truncate">{user.email}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setViewDialog({ open: true, user })}
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleToggleStatus(user.uid)}
                className={user.status === 'active' ? 'text-destructive hover:text-destructive' : 'text-emerald-600 hover:text-emerald-600'}
              >
                {user.status === 'active' ? <Ban className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
        )}
      </div>

      {/* View User Dialog */}
      <Dialog open={viewDialog.open} onOpenChange={(open) => setViewDialog({ open, user: null })}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
            <DialogDescription>
              Complete customer profile information
            </DialogDescription>
          </DialogHeader>
          {viewDialog.user && (
            <div className="space-y-6 py-4">
              {/* User Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <UserIcon className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-lg">{viewDialog.user.displayName || 'N/A'}</p>
                    <p className="text-muted-foreground flex items-center gap-1 text-sm">
                      <Mail className="h-4 w-4" />
                      {viewDialog.user.email}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      UID: {viewDialog.user.uid}
                    </p>
                  </div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  viewDialog.user.status === 'active'
                    ? 'bg-emerald-500/10 text-emerald-600'
                    : 'bg-red-500/10 text-red-600'
                }`}>
                  {viewDialog.user.status === 'active' ? 'Active' : 'Blocked'}
                </span>
              </div>

              {/* Profile Completion */}
              {(() => {
                const completion = calculateProfileCompletion(viewDialog.user);
                return (
                  <div className="p-4 rounded-lg bg-muted/50 border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium flex items-center gap-2">
                        <Gift className="h-4 w-4 text-primary" />
                        Profile Completion
                      </p>
                      <span className="text-sm font-semibold">{completion}%</span>
                    </div>
                    <div className="w-full bg-background rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-primary h-full transition-all"
                        style={{ width: `${completion}%` }}
                      />
                    </div>
                    {completion === 100 && (
                      <p className="text-xs text-primary mt-2">✓ WELCOME10 coupon unlocked</p>
                    )}
                  </div>
                );
              })()}

              {/* Basic Info */}
              <div className="space-y-3">
                <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Display Name</p>
                    <p className="text-sm font-medium">{viewDialog.user.displayName || 'Not set'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium">{viewDialog.user.email}</p>
                  </div>
                </div>
              </div>

              {/* Profile Details */}
              {viewDialog.user.profile && (
                <div className="space-y-3 pt-4 border-t border-border">
                  <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Profile Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        Phone Number
                      </p>
                      <p className="text-sm font-medium">{viewDialog.user.profile.phone || 'Not set'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Age</p>
                      <p className="text-sm font-medium">{viewDialog.user.profile.age || 'Not set'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Date of Birth
                      </p>
                      <p className="text-sm font-medium">{viewDialog.user.profile.dateOfBirth || 'Not set'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Gender</p>
                      <p className="text-sm font-medium capitalize">{viewDialog.user.profile.gender || 'Not set'}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Address */}
              {viewDialog.user.address ? (
                <div className="space-y-3 pt-4 border-t border-border">
                  <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    Saved Address
                  </h3>
                  <div className="p-4 rounded-lg bg-muted/30 border border-border">
                    <p className="font-medium">{viewDialog.user.address.fullName}</p>
                    <p className="text-sm text-muted-foreground mt-1">{viewDialog.user.address.phone}</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {viewDialog.user.address.addressLine1}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {viewDialog.user.address.city}, {viewDialog.user.address.state} {viewDialog.user.address.pincode}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="pt-4 border-t border-border">
                  <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide flex items-center gap-1 mb-2">
                    <MapPin className="h-4 w-4" />
                    Saved Address
                  </h3>
                  <p className="text-sm text-muted-foreground">No address saved</p>
                </div>
              )}

              {/* Account Info */}
              <div className="space-y-3 pt-4 border-t border-border">
                <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Account Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Created At</p>
                    <p className="text-sm font-medium">
                      {viewDialog.user.createdAt ? 
                        new Date(viewDialog.user.createdAt.seconds * 1000).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        }) : 'N/A'}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Last Updated</p>
                    <p className="text-sm font-medium">
                      {viewDialog.user.updatedAt ? 
                        new Date(viewDialog.user.updatedAt.seconds * 1000).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        }) : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialog({ open: false, user: null })}>
              Close
            </Button>
            {viewDialog.user && (
              <Button
                variant={viewDialog.user.status === 'active' ? 'destructive' : 'default'}
                onClick={() => {
                  handleToggleStatus(viewDialog.user!.uid);
                  setViewDialog({ open: false, user: null });
                }}
              >
                {viewDialog.user.status === 'active' ? 'Block User' : 'Unblock User'}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminShell>
  );
}