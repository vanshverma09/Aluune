import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, FileText, Image, Eye } from 'lucide-react';
import { AdminShell } from './AdminShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';

interface ContentItem {
  id: string;
  title: string;
  type: 'page' | 'banner' | 'announcement';
  status: 'published' | 'draft';
  lastUpdated: string;
  content: string;
}

const initialContent: ContentItem[] = [
  { id: '1', title: 'Homepage Banner', type: 'banner', status: 'published', lastUpdated: '2025-01-24', content: 'Free shipping on orders above ₹999!' },
  { id: '2', title: 'About Us Page', type: 'page', status: 'published', lastUpdated: '2025-01-20', content: 'Learn about Aluune\'s journey...' },
  { id: '3', title: 'Winter Sale Announcement', type: 'announcement', status: 'published', lastUpdated: '2025-01-15', content: '🎉 Winter Sale: Up to 30% off on all products!' },
  { id: '4', title: 'Spring Collection', type: 'banner', status: 'draft', lastUpdated: '2025-01-23', content: 'New Spring Collection Coming Soon!' },
  { id: '5', title: 'Shipping Policy', type: 'page', status: 'published', lastUpdated: '2025-01-10', content: 'We deliver across India...' },
];

const typeIcons = {
  page: FileText,
  banner: Image,
  announcement: Eye,
};

export default function AdminContentPage() {
  const [content, setContent] = useState<ContentItem[]>(initialContent);
  const [editDialog, setEditDialog] = useState<{ open: boolean; item: ContentItem | null }>({ open: false, item: null });
  const [addDialog, setAddDialog] = useState(false);
  const [formData, setFormData] = useState({ title: '', type: 'page' as ContentItem['type'], content: '' });

  const handleDelete = (id: string) => {
    setContent(prev => prev.filter(c => c.id !== id));
    toast({
      title: 'Content deleted',
      description: 'The content has been removed.',
    });
  };

  const handleEdit = (item: ContentItem) => {
    setFormData({ title: item.title, type: item.type, content: item.content });
    setEditDialog({ open: true, item });
  };

  const handleSaveEdit = () => {
    if (!editDialog.item) return;
    setContent(prev => prev.map(c => 
      c.id === editDialog.item!.id
        ? { ...c, ...formData, lastUpdated: new Date().toISOString().split('T')[0] }
        : c
    ));
    setEditDialog({ open: false, item: null });
    toast({ title: 'Content updated', description: 'Changes saved successfully.' });
  };

  const handleAdd = () => {
    const newItem: ContentItem = {
      id: Date.now().toString(),
      ...formData,
      status: 'draft',
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    setContent(prev => [newItem, ...prev]);
    setAddDialog(false);
    setFormData({ title: '', type: 'page', content: '' });
    toast({ title: 'Content created', description: 'New content added as draft.' });
  };

  const toggleStatus = (id: string) => {
    setContent(prev => prev.map(c => 
      c.id === id ? { ...c, status: c.status === 'published' ? 'draft' : 'published' } : c
    ));
  };

  return (
    <AdminShell title="Content">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium">Content Management</h2>
          <p className="text-muted-foreground">Manage banners, pages, and announcements</p>
        </div>
        <Button onClick={() => {
          setFormData({ title: '', type: 'page', content: '' });
          setAddDialog(true);
        }}>
          <Plus className="mr-2 h-4 w-4" />
          Add Content
        </Button>
      </div>

      {/* Content Grid */}
      <div className="mt-6 grid gap-4">
        {content.map((item, index) => {
          const TypeIcon = typeIcons[item.type];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-border bg-card p-5 shadow-soft hover:shadow-medium transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <TypeIcon className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium">{item.title}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground capitalize">
                        {item.type}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        item.status === 'published'
                          ? 'bg-emerald-500/10 text-emerald-600'
                          : 'bg-orange-500/10 text-orange-600'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{item.content}</p>
                    <p className="text-xs text-muted-foreground mt-2">Last updated: {item.lastUpdated}</p>
                  </div>
                </div>
                <div className="flex gap-2 sm:flex-shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleStatus(item.id)}
                  >
                    {item.status === 'published' ? 'Unpublish' : 'Publish'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(item)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(item.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Edit Dialog */}
      <Dialog open={editDialog.open} onOpenChange={(open) => setEditDialog({ open, item: null })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Content</DialogTitle>
            <DialogDescription>Update the content details below.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Content</label>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialog({ open: false, item: null })}>Cancel</Button>
            <Button onClick={handleSaveEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Dialog */}
      <Dialog open={addDialog} onOpenChange={setAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Content</DialogTitle>
            <DialogDescription>Create new content for your store.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter title..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <div className="flex gap-2">
                {(['page', 'banner', 'announcement'] as const).map((type) => (
                  <Button
                    key={type}
                    variant={formData.type === type ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFormData(prev => ({ ...prev, type }))}
                    className="capitalize"
                  >
                    {type}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Content</label>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Enter content..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDialog(false)}>Cancel</Button>
            <Button onClick={handleAdd} disabled={!formData.title || !formData.content}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminShell>
  );
}