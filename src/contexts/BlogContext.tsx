import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { BlogPost, getBlogPosts as fetchBlogPosts, saveBlogPost, deleteBlogPost as removeBlogPost, updateBlogPost as editBlogPost } from '@/lib/blogs';

interface BlogContextType {
    blogs: BlogPost[];
    addBlog: (blog: Omit<BlogPost, 'id'>) => void;
    updateBlog: (id: string, blog: Partial<BlogPost>) => void;
    deleteBlog: (id: string) => void;
    getBlogById: (id: string) => BlogPost | undefined;
    getBlogBySlug: (slug: string) => BlogPost | undefined;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export function BlogProvider({ children }: { children: React.ReactNode }) {
    const [blogs, setBlogs] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch blogs from Firebase on mount
    useEffect(() => {
        const loadBlogs = async () => {
            const fetchedBlogs = await fetchBlogPosts();
            setBlogs(fetchedBlogs);
            setLoading(false);
        };
        loadBlogs();
    }, []);

    const addBlog = useCallback(async (blog: Omit<BlogPost, 'id'>) => {
        const newBlog: BlogPost = {
            ...blog,
            id: Date.now().toString(),
        };
        const success = await saveBlogPost(newBlog);
        if (success) {
            setBlogs(prev => [newBlog, ...prev]);
        }
    }, []);

    const updateBlog = useCallback(async (id: string, updatedData: Partial<BlogPost>) => {
        const blog = blogs.find(b => b.id === id);
        if (blog) {
            const success = await editBlogPost(blog.slug, updatedData);
            if (success) {
                setBlogs(prev => prev.map(b => b.id === id ? { ...b, ...updatedData } : b));
            }
        }
    }, [blogs]);

    const deleteBlog = useCallback(async (id: string) => {
        const blog = blogs.find(b => b.id === id);
        if (blog) {
            const success = await removeBlogPost(blog.slug);
            if (success) {
                setBlogs(prev => prev.filter(b => b.id !== id));
            }
        }
    }, [blogs]);

    const getBlogById = useCallback((id: string) => {
        return blogs.find((blog) => blog.id === id);
    }, [blogs]);

    const getBlogBySlug = useCallback((slug: string) => {
        return blogs.find((blog) => blog.slug === slug);
    }, [blogs]);

    return (
        <BlogContext.Provider
            value={{
                blogs,
                addBlog,
                updateBlog,
                deleteBlog,
                getBlogById,
                getBlogBySlug,
            }}
        >
            {children}
        </BlogContext.Provider>
    );
}

export function useBlog() {
    const context = useContext(BlogContext);
    if (!context) {
        throw new Error('useBlog must be used within a BlogProvider');
    }
    return context;
}
