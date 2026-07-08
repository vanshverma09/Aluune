import { collection, doc, getDocs, setDoc, Timestamp } from 'firebase/firestore';
import { db } from './firebase';

export interface Review {
  id: string;
  name: string;
  location: string; // e.g. city, or "Verified buyer"
  rating: number; // 1-5
  review: string;
  imageUrl?: string; // optional customer photo
  approved: boolean;
  createdAt: any;
}

const REVIEWS_COLLECTION = 'reviews';

// Add a customer review. Approved by default so it shows immediately; an admin
// can later flip `approved` to false to hide spam.
export async function addReview(input: {
  name: string;
  location?: string;
  rating: number;
  review: string;
  imageUrl?: string;
}): Promise<string | null> {
  try {
    const id = `REV-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const data: Review = {
      id,
      name: input.name.trim().slice(0, 60),
      location: (input.location || 'Verified buyer').trim().slice(0, 60),
      rating: Math.min(5, Math.max(1, Math.round(input.rating))),
      review: input.review.trim().slice(0, 600),
      ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
      approved: true,
      createdAt: Timestamp.now(),
    };
    await setDoc(doc(db, REVIEWS_COLLECTION, id), data);
    return id;
  } catch (error) {
    console.error('Error adding review:', error);
    return null;
  }
}

// Fetch approved reviews, newest first. Sorted client-side to avoid needing a
// composite Firestore index.
export async function getApprovedReviews(): Promise<Review[]> {
  try {
    const snapshot = await getDocs(collection(db, REVIEWS_COLLECTION));
    const reviews: Review[] = [];
    snapshot.forEach((d) => {
      const data = d.data() as Review;
      if (data.approved !== false) {
        reviews.push(data);
      }
    });
    return reviews.sort((a, b) => {
      const ta = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
      const tb = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
      return tb - ta;
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }
}
