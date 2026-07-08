import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, Calendar } from 'lucide-react';
import { useBlog } from '@/contexts/BlogContext';
import type { BlogPost } from '@/lib/blogs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { AdminShell } from './AdminShell';

interface BlogFormData {
    title: string;
    slug: string;
    description: string;
    content: string;
    image: string;
    author: string;
    authorImage: string;
    category: string;
    tags: string;
    readTime: string;
    featured: boolean;
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
}

const initialFormData: BlogFormData = {
    title: '',
    slug: '',
    description: '',
    content: '',
    image: '',
    author: '',
    authorImage: '',
    category: '',
    tags: '',
    readTime: '',
    featured: false,
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
};

export default function AdminBlogs() {
    const { blogs, addBlog, updateBlog, deleteBlog } = useBlog();
    const navigate = useNavigate();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
    const [deletingBlogId, setDeletingBlogId] = useState<string | null>(null);
    const [formData, setFormData] = useState<BlogFormData>(initialFormData);

    const handleOpenDialog = (blog?: BlogPost) => {
        if (blog) {
            setEditingBlog(blog);
            setFormData({
                title: blog.title,
                slug: blog.slug,
                description: blog.description,
                content: blog.content,
                image: blog.image,
                author: blog.author,
                authorImage: blog.authorImage || '',
                category: blog.category,
                tags: blog.tags.join(', '),
                readTime: blog.readTime,
                featured: blog.featured || false,
                metaTitle: blog.metaTitle || '',
                metaDescription: blog.metaDescription || '',
                metaKeywords: blog.metaKeywords?.join(', ') || '',
            });
        } else {
            setEditingBlog(null);
            setFormData(initialFormData);
        }
        setIsDialogOpen(true);
    };

    const handleCloseDialog = () => {
        setIsDialogOpen(false);
        setEditingBlog(null);
        setFormData(initialFormData);
    };

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    };

    const handleTitleChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            title: value,
            slug: generateSlug(value),
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const blogData: any = {
            title: formData.title,
            slug: formData.slug,
            description: formData.description,
            content: formData.content,
            image: formData.image,
            author: formData.author,
            publishedDate: new Date().toISOString().split('T')[0],
            tags: formData.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
            category: formData.category,
            readTime: formData.readTime,
            featured: formData.featured,
        };

        // Only add optional fields if they have values
        if (formData.authorImage) {
            blogData.authorImage = formData.authorImage;
        }
        if (formData.metaTitle) {
            blogData.metaTitle = formData.metaTitle;
        }
        if (formData.metaDescription) {
            blogData.metaDescription = formData.metaDescription;
        }
        if (formData.metaKeywords) {
            blogData.metaKeywords = formData.metaKeywords.split(',').map((kw) => kw.trim()).filter(Boolean);
        }

        if (editingBlog) {
            updateBlog(editingBlog.id, blogData);
        } else {
            addBlog(blogData);
        }

        handleCloseDialog();
    };

    const handleDeleteClick = (blogId: string) => {
        setDeletingBlogId(blogId);
        setIsDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (deletingBlogId) {
            deleteBlog(deletingBlogId);
            setDeletingBlogId(null);
        }
        setIsDeleteDialogOpen(false);
    };

    return (
        <AdminShell title="Blogs">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="font-serif text-2xl font-medium">Blog Management</h2>
                    <p className="text-muted-foreground">
                        Create and manage blog posts for SEO and customer engagement
                    </p>
                </div>
                <Button onClick={() => handleOpenDialog()} className="gap-2">
                    <Plus className="h-4 w-4" />
                    New Blog Post
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{blogs.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Featured Posts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {blogs.filter((b) => b.featured).length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Categories</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {new Set(blogs.map((b) => b.category)).size}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Blog Posts List */}
            <Card>
                <CardHeader>
                    <CardTitle>All Blog Posts</CardTitle>
                    <CardDescription>Manage your blog content</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {blogs.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No blog posts yet. Create your first one!
                            </div>
                        ) : (
                            blogs.map((blog) => (
                                <div
                                    key={blog.id}
                                    className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                                >
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="w-24 h-24 object-cover rounded"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-lg line-clamp-1">
                                                    {blog.title}
                                                </h3>
                                                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                                                    {blog.description}
                                                </p>
                                                <div className="flex items-center gap-3 mt-2">
                                                    <Badge variant="secondary">{blog.category}</Badge>
                                                    {blog.featured && (
                                                        <Badge variant="default">Featured</Badge>
                                                    )}
                                                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {new Date(blog.publishedDate).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <div className="flex flex-wrap gap-1 mt-2">
                                                    {blog.tags.slice(0, 3).map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="text-xs bg-secondary px-2 py-0.5 rounded"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => navigate(`/blog/${blog.slug}`)}
                                                    title="View Post"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleOpenDialog(blog)}
                                                    title="Edit Post"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleDeleteClick(blog.id)}
                                                    title="Delete Post"
                                                >
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Create/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {editingBlog ? 'Edit Blog Post' : 'Create New Blog Post'}
                        </DialogTitle>
                        <DialogDescription>
                            Fill in the details to {editingBlog ? 'update' : 'create'} a blog post.
                            All fields are important for SEO.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Basic Info */}
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title *</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={(e) => handleTitleChange(e.target.value)}
                                    placeholder="Enter blog post title"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug (URL) *</Label>
                                <Input
                                    id="slug"
                                    value={formData.slug}
                                    onChange={(e) =>
                                        setFormData((prev) => ({ ...prev, slug: e.target.value }))
                                    }
                                    placeholder="blog-post-url"
                                    required
                                />
                                <p className="text-xs text-muted-foreground">
                                    Auto-generated from title, but you can customize it
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description *</Label>
                                <Textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData((prev) => ({ ...prev, description: e.target.value }))
                                    }
                                    placeholder="Short description of the blog post"
                                    rows={3}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="content">Content (Markdown) *</Label>
                                <Textarea
                                    id="content"
                                    value={formData.content}
                                    onChange={(e) =>
                                        setFormData((prev) => ({ ...prev, content: e.target.value }))
                                    }
                                    placeholder="Write your blog post content in Markdown format..."
                                    rows={10}
                                    required
                                    className="font-mono text-sm"
                                />
                                <p className="text-xs text-muted-foreground">
                                    Supports Markdown formatting (headings, lists, bold, italic, etc.)
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="category">Category *</Label>
                                    <Input
                                        id="category"
                                        value={formData.category}
                                        onChange={(e) =>
                                            setFormData((prev) => ({ ...prev, category: e.target.value }))
                                        }
                                        placeholder="e.g., Education, Tips & Tricks"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="readTime">Read Time *</Label>
                                    <Input
                                        id="readTime"
                                        value={formData.readTime}
                                        onChange={(e) =>
                                            setFormData((prev) => ({ ...prev, readTime: e.target.value }))
                                        }
                                        placeholder="e.g., 5 min read"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="tags">Tags *</Label>
                                <Input
                                    id="tags"
                                    value={formData.tags}
                                    onChange={(e) =>
                                        setFormData((prev) => ({ ...prev, tags: e.target.value }))
                                    }
                                    placeholder="Sunscreen, SPF, Skincare (comma-separated)"
                                    required
                                />
                            </div>
                        </div>

                        {/* Media */}
                        <div className="space-y-4 pt-4 border-t">
                            <h3 className="font-semibold">Media</h3>

                            <div className="space-y-2">
                                <Label htmlFor="image">Featured Image URL *</Label>
                                <Input
                                    id="image"
                                    type="url"
                                    value={formData.image}
                                    onChange={(e) =>
                                        setFormData((prev) => ({ ...prev, image: e.target.value }))
                                    }
                                    placeholder="https://example.com/image.jpg"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="author">Author Name *</Label>
                                    <Input
                                        id="author"
                                        value={formData.author}
                                        onChange={(e) =>
                                            setFormData((prev) => ({ ...prev, author: e.target.value }))
                                        }
                                        placeholder="Dr. Sarah Chen"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="authorImage">Author Image URL</Label>
                                    <Input
                                        id="authorImage"
                                        type="url"
                                        value={formData.authorImage}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                authorImage: e.target.value,
                                            }))
                                        }
                                        placeholder="https://example.com/author.jpg"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* SEO */}
                        <div className="space-y-4 pt-4 border-t">
                            <h3 className="font-semibold">SEO Settings</h3>

                            <div className="space-y-2">
                                <Label htmlFor="metaTitle">Meta Title</Label>
                                <Input
                                    id="metaTitle"
                                    value={formData.metaTitle}
                                    onChange={(e) =>
                                        setFormData((prev) => ({ ...prev, metaTitle: e.target.value }))
                                    }
                                    placeholder="SEO-optimized title (defaults to main title)"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="metaDescription">Meta Description</Label>
                                <Textarea
                                    id="metaDescription"
                                    value={formData.metaDescription}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            metaDescription: e.target.value,
                                        }))
                                    }
                                    placeholder="SEO description (defaults to main description)"
                                    rows={2}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="metaKeywords">Meta Keywords</Label>
                                <Input
                                    id="metaKeywords"
                                    value={formData.metaKeywords}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            metaKeywords: e.target.value,
                                        }))
                                    }
                                    placeholder="keyword1, keyword2, keyword3"
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="featured"
                                    checked={formData.featured}
                                    onChange={(e) =>
                                        setFormData((prev) => ({ ...prev, featured: e.target.checked }))
                                    }
                                    className="h-4 w-4"
                                />
                                <Label htmlFor="featured" className="cursor-pointer">
                                    Mark as Featured Post
                                </Label>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={handleCloseDialog}>
                                Cancel
                            </Button>
                            <Button type="submit">
                                {editingBlog ? 'Update Post' : 'Create Post'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the blog post.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteConfirm}>
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AdminShell>
    );
}
