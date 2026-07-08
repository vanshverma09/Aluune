import { collection, getDocs, doc, getDoc, setDoc, deleteDoc, query, where } from 'firebase/firestore';
import { db } from './firebase';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  image: string;
  author: string;
  authorImage?: string;
  publishedDate: string;
  tags: string[];
  category: string;
  readTime: string;
  featured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
}

const BLOGS_COLLECTION = 'blogs';

// Fetch all blog posts from Firebase
export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const querySnapshot = await getDocs(collection(db, BLOGS_COLLECTION));
    const blogs: BlogPost[] = [];
    querySnapshot.forEach((doc) => {
      blogs.push(doc.data() as BlogPost);
    });
    // Sort by published date (newest first)
    return blogs.sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime());
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

// Fetch single blog post by slug
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const docRef = doc(db, BLOGS_COLLECTION, slug);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data() as BlogPost;
    }
    return null;
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
}

// Fetch featured blog posts
export async function getFeaturedBlogPosts(): Promise<BlogPost[]> {
  try {
    const blogs = await getBlogPosts();
    return blogs.filter(blog => blog.featured);
  } catch (error) {
    console.error('Error fetching featured blogs:', error);
    return [];
  }
}

// Fetch blog posts by tag
export async function getBlogPostsByTag(tag: string): Promise<BlogPost[]> {
  try {
    const blogs = await getBlogPosts();
    return blogs.filter(blog => blog.tags.includes(tag));
  } catch (error) {
    console.error('Error fetching blogs by tag:', error);
    return [];
  }
}

// Fetch blog posts by category
export async function getBlogPostsByCategory(category: string): Promise<BlogPost[]> {
  try {
    const blogs = await getBlogPosts();
    return blogs.filter(blog => blog.category === category);
  } catch (error) {
    console.error('Error fetching blogs by category:', error);
    return [];
  }
}

// Get all unique tags
export async function getAllTags(): Promise<string[]> {
  try {
    const blogs = await getBlogPosts();
    const tags = new Set<string>();
    blogs.forEach(blog => blog.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags).sort();
  } catch (error) {
    console.error('Error fetching tags:', error);
    return [];
  }
}

// Get all unique categories
export async function getAllCategories(): Promise<string[]> {
  try {
    const blogs = await getBlogPosts();
    const categories = new Set<string>();
    blogs.forEach(blog => categories.add(blog.category));
    return Array.from(categories).sort();
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

// Save a blog post to Firebase (uses slug as document ID)
export async function saveBlogPost(blog: BlogPost): Promise<boolean> {
  try {
    await setDoc(doc(db, BLOGS_COLLECTION, blog.slug), blog);
    return true;
  } catch (error) {
    console.error('Error saving blog post:', error);
    return false;
  }
}

// Delete a blog post from Firebase
export async function deleteBlogPost(slug: string): Promise<boolean> {
  try {
    await deleteDoc(doc(db, BLOGS_COLLECTION, slug));
    return true;
  } catch (error) {
    console.error('Error deleting blog post:', error);
    return false;
  }
}

// Update a blog post in Firebase
export async function updateBlogPost(slug: string, blog: Partial<BlogPost>): Promise<boolean> {
  try {
    const docRef = doc(db, BLOGS_COLLECTION, slug);
    await setDoc(docRef, blog, { merge: true });
    return true;
  } catch (error) {
    console.error('Error updating blog post:', error);
    return false;
  }
}
