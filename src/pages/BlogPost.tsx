import { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, Tag, ArrowLeft, Share2, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBlog } from '@/contexts/BlogContext';
import { PageLayout } from '@/components/PageLayout';
import { SEOHead } from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ReactMarkdown from 'react-markdown';
import type { ReactNode } from 'react';

// Helper function to generate IDs from text
const generateId = (text: ReactNode): string => {
    let str = '';
    if (typeof text === 'string') {
        str = text;
    } else if (Array.isArray(text)) {
        str = text.map(t => generateId(t)).join('');
    }
    return str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
};

// Custom Markdown Components
const MarkdownComponents = {
    h1: ({ children }: { children: ReactNode }) => {
        const id = generateId(children);
        return (
            <h1 id={id} className="font-serif text-3xl md:text-4xl font-bold mt-12 mb-6 text-foreground scroll-mt-20">
                {children}
            </h1>
        );
    },
    h2: ({ children }: { children: ReactNode }) => {
        const id = generateId(children);
        return (
            <h2 id={id} className="font-serif text-2xl md:text-3xl font-bold mt-10 mb-4 text-foreground scroll-mt-20 border-b pb-3">
                {children}
            </h2>
        );
    },
    h3: ({ children }: { children: ReactNode }) => {
        const id = generateId(children);
        return (
            <h3 id={id} className="font-serif text-xl md:text-2xl font-semibold mt-8 mb-3 text-foreground scroll-mt-20">
                {children}
            </h3>
        );
    },
    h4: ({ children }: { children: ReactNode }) => {
        const id = generateId(children);
        return (
            <h4 id={id} className="font-serif text-lg font-semibold mt-6 mb-2 text-foreground">
                {children}
            </h4>
        );
    },
    p: ({ children }: { children: ReactNode }) => (
        <p className="text-foreground/90 leading-relaxed mb-4 text-base md:text-lg">
            {children}
        </p>
    ),
    ul: ({ children }: { children: ReactNode }) => (
        <ul className="list-disc list-inside space-y-2 mb-6 text-foreground/90">
            {children}
        </ul>
    ),
    ol: ({ children }: { children: ReactNode }) => (
        <ol className="list-decimal list-inside space-y-2 mb-6 text-foreground/90">
            {children}
        </ol>
    ),
    li: ({ children }: { children: ReactNode }) => (
        <li className="text-foreground/90 leading-relaxed">
            {children}
        </li>
    ),
    blockquote: ({ children }: { children: ReactNode }) => (
        <blockquote className="border-l-4 border-primary pl-6 py-4 my-6 bg-secondary/30 rounded-r-lg italic text-foreground/80">
            {children}
        </blockquote>
    ),
    code: ({ inline, children }: { inline?: boolean; children: ReactNode }) => {
        if (inline) {
            return (
                <code className="bg-secondary px-2 py-1 rounded text-sm font-mono text-primary">
                    {children}
                </code>
            );
        }
        return null;
    },
    pre: ({ children }: { children: ReactNode }) => (
        <pre className="bg-secondary/50 border border-secondary/80 rounded-lg p-4 overflow-x-auto mb-6 text-sm">
            {children}
        </pre>
    ),
    img: ({ src, alt }: { src?: string; alt?: string }) => (
        <figure className="my-8 rounded-lg overflow-hidden border border-secondary">
            <img
                src={src}
                alt={alt}
                className="w-full h-auto object-cover"
            />
            {alt && <figcaption className="text-sm text-muted-foreground p-3 bg-secondary/20 text-center">{alt}</figcaption>}
        </figure>
    ),
    table: ({ children }: { children: ReactNode }) => (
        <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse border border-secondary">
                {children}
            </table>
        </div>
    ),
    thead: ({ children }: { children: ReactNode }) => (
        <thead className="bg-secondary/50">
            {children}
        </thead>
    ),
    td: ({ children }: { children: ReactNode }) => (
        <td className="border border-secondary p-3 text-foreground/90">
            {children}
        </td>
    ),
    th: ({ children }: { children: ReactNode }) => (
        <th className="border border-secondary p-3 font-semibold text-foreground text-left">
            {children}
        </th>
    ),
    hr: () => (
        <hr className="my-8 border-secondary" />
    ),
    a: ({ href, children }: { href?: string; children: ReactNode }) => (
        <a
            href={href}
            className="text-primary hover:text-primary/80 underline transition-colors"
            target={href?.startsWith('http') ? '_blank' : undefined}
            rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
            {children}
        </a>
    ),
};

export default function BlogPost() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const { getBlogBySlug, blogs } = useBlog();
    const [showToc, setShowToc] = useState(true);

    const blog = slug ? getBlogBySlug(slug) : undefined;

    useEffect(() => {
        if (!blog) {
            // Redirect to blog page if post not found
            navigate('/blog', { replace: true });
        }
    }, [blog, navigate]);

    if (!blog) {
        return null;
    }

    // Get related posts (same category, excluding current)
    const relatedPosts = blogs
        .filter((b) => b.category === blog.category && b.id !== blog.id)
        .slice(0, 3);

    // Extract headings for Table of Contents
    const headings = useMemo(() => {
        const h2s = blog.content.match(/^## .+$/gm) || [];
        return h2s.map((h) => {
            const text = h.replace('## ', '');
            const id = generateId(text);
            return { id, text };
        });
    }, [blog.content]);

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: blog.title,
                    text: blog.description,
                    url: window.location.href,
                });
            } catch (error) {
                // User cancelled share or error occurred
                console.log('Share cancelled or failed');
            }
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    return (
        <PageLayout>
            <SEOHead
                title={blog.metaTitle || `${blog.title} - aluune Blog`}
                description={blog.metaDescription || blog.description}
                keywords={blog.metaKeywords?.join(', ') || blog.tags.join(', ')}
            />

            <article className="py-8 md:py-12">
                <div className="container max-w-5xl">
                    {/* Back Button */}
                    <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Blog
                    </Link>

                    {/* Header */}
                    <motion.header
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12"
                    >
                        <div className="flex items-center gap-3 mb-6 flex-wrap">
                            <Badge className="px-4 py-1">{blog.category}</Badge>
                            <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                                <Clock className="h-4 w-4" />
                                {blog.readTime}
                            </span>
                        </div>

                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground leading-tight">
                            {blog.title}
                        </h1>

                        <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl">
                            {blog.description}
                        </p>

                        <div className="flex items-center justify-between flex-wrap gap-6 pb-8 border-b">
                            <div className="flex items-center gap-4">
                                {blog.authorImage && (
                                    <img
                                        src={blog.authorImage}
                                        alt={blog.author}
                                        className="w-14 h-14 rounded-full object-cover border-2 border-secondary"
                                    />
                                )}
                                <div>
                                    <p className="font-semibold text-foreground">{blog.author}</p>
                                    <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                                        <Calendar className="h-4 w-4" />
                                        {new Date(blog.publishedDate).toLocaleDateString('en-US', {
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
                                    </p>
                                </div>
                            </div>

                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleShare}
                                className="gap-2"
                            >
                                <Share2 className="h-4 w-4" />
                                Share
                            </Button>
                        </div>
                    </motion.header>

                    {/* Featured Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="aspect-[16/9] rounded-xl overflow-hidden mb-12 shadow-lg border border-secondary"
                    >
                        <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </motion.div>

                    <div className="grid lg:grid-cols-[1fr_280px] gap-8">
                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6"
                        >
                            <div className="prose-content space-y-6">
                                <ReactMarkdown components={MarkdownComponents}>
                                    {blog.content}
                                </ReactMarkdown>
                            </div>


                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 pt-8 border-t">
                                {blog.tags.map((tag) => (
                                    <Link
                                        key={tag}
                                        to={`/blog?tag=${encodeURIComponent(tag)}`}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/60 hover:bg-primary hover:text-primary-foreground rounded-full text-sm font-medium transition-all duration-200"
                                    >
                                        <Tag className="h-3.5 w-3.5" />
                                        {tag}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>

                        {/* Sidebar - Table of Contents */}
                        {headings.length > 0 && (
                            <motion.aside
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="hidden lg:block"
                            >
                                <div className="sticky top-24 bg-secondary/30 rounded-lg p-6 border border-secondary">
                                    <button
                                        onClick={() => setShowToc(!showToc)}
                                        className="flex items-center justify-between w-full mb-4 font-semibold text-foreground"
                                    >
                                        <span className="flex items-center gap-2">
                                            📑 Contents
                                        </span>
                                        <ChevronDown className={`h-4 w-4 transition-transform ${showToc ? 'rotate-180' : ''}`} />
                                    </button>
                                    {showToc && (
                                        <nav className="space-y-2">
                                            {headings.map((heading) => (
                                                <a
                                                    key={heading.id}
                                                    href={`#${heading.id}`}
                                                    className="block text-sm text-muted-foreground hover:text-primary hover:pl-2 transition-all py-1"
                                                >
                                                    {heading.text}
                                                </a>
                                            ))}
                                        </nav>
                                    )}
                                </div>
                            </motion.aside>
                        )}
                    </div>
                </div>

                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                    <section className="container max-w-5xl mt-16">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">
                            Related Articles
                        </h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {relatedPosts.map((post) => (
                                <Link
                                    key={post.id}
                                    to={`/blog/${post.slug}`}
                                    className="group"
                                >
                                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 border border-secondary shadow-md">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <h3 className="font-serif text-lg font-bold group-hover:text-primary transition-colors line-clamp-2 mb-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                        {post.description}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </article>

            {/* CTA Section */}
            <section className="py-16 md:py-20 bg-gradient-to-r from-primary/10 to-primary/5 border-y">
                <div className="container max-w-5xl">
                    <div className="text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                                Ready to Transform Your Skin?
                            </h2>
                            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                                Explore our curated collection of clean, effective skincare products based on the tips you've learned.
                            </p>
                            <Button size="lg" asChild className="gap-2">
                                <Link to="/shop">
                                    Shop Now
                                    <span>→</span>
                                </Link>
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
