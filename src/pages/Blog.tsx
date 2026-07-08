import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Tag, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBlog } from '@/contexts/BlogContext';
import { getAllTags, getAllCategories } from '@/lib/blogs';
import { PageLayout } from '@/components/PageLayout';
import { SEOHead } from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export default function Blog() {
    const { blogs } = useBlog();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedTag, setSelectedTag] = useState<string>('all');
    const [categories, setCategories] = useState<string[]>(['all']);
    const [tags, setTags] = useState<string[]>(['all']);

    useEffect(() => {
        const fetchFilters = async () => {
            const fetchedCategories = await getAllCategories();
            const fetchedTags = await getAllTags();
            setCategories(['all', ...fetchedCategories]);
            setTags(['all', ...fetchedTags]);
        };
        fetchFilters();
    }, [blogs]);

    const filteredBlogs = useMemo(() => {
        return blogs.filter((blog) => {
            const matchesSearch =
                searchQuery === '' ||
                blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                blog.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                blog.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

            const matchesCategory =
                selectedCategory === 'all' || blog.category === selectedCategory;

            const matchesTag =
                selectedTag === 'all' || blog.tags.includes(selectedTag);

            return matchesSearch && matchesCategory && matchesTag;
        });
    }, [blogs, searchQuery, selectedCategory, selectedTag]);

    const featuredBlogs = blogs.filter((blog) => blog.featured).slice(0, 2);

    return (
        <PageLayout>
            <SEOHead
                title="Skincare Blog - Tips, Guides & Expert Advice"
                description="Discover expert skincare tips, ingredient guides, and beauty advice from aluune. Learn how to achieve healthy, glowing skin with our comprehensive blog."
                keywords="skincare blog, beauty tips, skin care advice, skincare guides, ingredient education"
            />

            {/* Hero Section */}
            <section className="py-12 md:py-16 bg-gradient-to-b from-secondary/30 to-background">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6"
                        >
                            Skincare Wisdom
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-lg text-muted-foreground mb-8"
                        >
                            Expert advice, ingredient deep-dives, and everything you need to know
                            about achieving healthy, radiant skin.
                        </motion.p>

                        {/* Search Bar */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="relative max-w-xl mx-auto"
                        >
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                type="text"
                                placeholder="Search articles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-12 h-12 text-base"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Featured Posts */}
            {featuredBlogs.length > 0 && !searchQuery && (
                <section className="py-12 border-b">
                    <div className="container">
                        <h2 className="font-serif text-2xl md:text-3xl mb-8">Featured Articles</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {featuredBlogs.map((blog, index) => (
                                <motion.article
                                    key={blog.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group"
                                >
                                    <Link to={`/blog/${blog.slug}`} className="block">
                                        <div className="relative aspect-[16/10] rounded-lg overflow-hidden mb-4">
                                            <img
                                                src={blog.image}
                                                alt={blog.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute top-4 left-4">
                                                <Badge className="bg-primary text-primary-foreground">
                                                    Featured
                                                </Badge>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-4 w-4" />
                                                    {new Date(blog.publishedDate).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                        year: 'numeric',
                                                    })}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4" />
                                                    {blog.readTime}
                                                </span>
                                            </div>
                                            <h3 className="font-serif text-2xl group-hover:text-primary transition-colors">
                                                {blog.title}
                                            </h3>
                                            <p className="text-muted-foreground line-clamp-2">
                                                {blog.description}
                                            </p>
                                            <div className="flex items-center gap-2 pt-2">
                                                {blog.authorImage && (
                                                    <img
                                                        src={blog.authorImage}
                                                        alt={blog.author}
                                                        className="w-8 h-8 rounded-full"
                                                    />
                                                )}
                                                <span className="text-sm font-medium">{blog.author}</span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Filters */}
            <section className="py-8 border-b">
                <div className="container">
                    <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                        <div>
                            <h3 className="text-sm font-medium mb-2">Categories</h3>
                            <div className="flex flex-wrap gap-2">
                                {categories.map((category) => (
                                    <Button
                                        key={category}
                                        variant={selectedCategory === category ? 'default' : 'outline'}
                                        size="sm"
                                        onClick={() => setSelectedCategory(category)}
                                    >
                                        {category.charAt(0).toUpperCase() + category.slice(1)}
                                    </Button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-medium mb-2">Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {tags.slice(0, 6).map((tag) => (
                                    <Button
                                        key={tag}
                                        variant={selectedTag === tag ? 'default' : 'outline'}
                                        size="sm"
                                        onClick={() => setSelectedTag(tag)}
                                    >
                                        {tag === 'all' ? 'All' : tag}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-12">
                <div className="container">
                    {filteredBlogs.length === 0 ? (
                        <div className="text-center py-16">
                            <p className="text-xl text-muted-foreground">
                                No articles found matching your search.
                            </p>
                            <Button
                                variant="outline"
                                className="mt-4"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('all');
                                    setSelectedTag('all');
                                }}
                            >
                                Clear Filters
                            </Button>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredBlogs.map((blog, index) => (
                                <motion.article
                                    key={blog.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="group"
                                >
                                    <Link to={`/blog/${blog.slug}`} className="block">
                                        <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-4">
                                            <img
                                                src={blog.image}
                                                alt={blog.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="secondary">{blog.category}</Badge>
                                                <span className="text-sm text-muted-foreground">
                                                    {blog.readTime}
                                                </span>
                                            </div>
                                            <h3 className="font-serif text-xl group-hover:text-primary transition-colors line-clamp-2">
                                                {blog.title}
                                            </h3>
                                            <p className="text-muted-foreground line-clamp-2 text-sm">
                                                {blog.description}
                                            </p>
                                            <div className="flex items-center gap-2 pt-2">
                                                {blog.authorImage && (
                                                    <img
                                                        src={blog.authorImage}
                                                        alt={blog.author}
                                                        className="w-6 h-6 rounded-full"
                                                    />
                                                )}
                                                <span className="text-xs text-muted-foreground">
                                                    {blog.author} •{' '}
                                                    {new Date(blog.publishedDate).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                    })}
                                                </span>
                                            </div>
                                            <div className="flex flex-wrap gap-1 pt-2">
                                                {blog.tags.slice(0, 3).map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="inline-flex items-center gap-1 text-xs text-muted-foreground"
                                                    >
                                                        <Tag className="h-3 w-3" />
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-secondary/30">
                <div className="container">
                    <div className="max-w-2xl mx-auto text-center">
                        <h2 className="font-serif text-3xl md:text-4xl mb-4">
                            Stay Updated
                        </h2>
                        <p className="text-muted-foreground mb-8">
                            Subscribe to our newsletter for the latest skincare tips and exclusive offers.
                        </p>
                        <div className="flex gap-2 max-w-md mx-auto">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                className="h-12"
                            />
                            <Button size="lg">Subscribe</Button>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
