import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Upload, Loader2, X } from 'lucide-react';
import tellUsImage from '@/assets/tell-us.png';
import happyCustomersImage from '@/assets/reviews/happy customers.jpeg';
import doctorSirImage from '@/assets/reviews/doctor sir.jpeg';
import doctorMamImage from '@/assets/reviews/doctor mam.jpeg';
import differenceImage from '@/assets/reviews/difference.jpeg';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { addReview, getApprovedReviews, type Review } from '@/lib/reviews';
import { validateImageFile, compressImageToDataUrl } from '@/lib/firebaseStorage';

interface DisplayReview {
  id: string | number;
  name: string;
  location: string;
  rating: number;
  review: string;
  imageUrl?: string;
}

const staticTestimonials: DisplayReview[] = [
  {
    id: 'static-1',
    name: 'Taranpreet Kalra',
    location: 'Verified users',
    rating: 5,
    imageUrl: happyCustomersImage,
    review:
      'Real people, real feedback. These are the kinds of results we love seeing after consistent use.',
  },
  {
    id: 'static-2',
    name: 'Jakson',
    location: 'Skin care feedback',
    rating: 5,
    imageUrl: doctorSirImage,
    review:
      'Trusted by professionals too. Clear, calm, and comfortable on skin is exactly what customers keep highlighting.',
  },
  {
    id: 'static-3',
    name: 'Dr. Garima Aggarwal',
    location: 'Routine approved',
    rating: 5,
    imageUrl: doctorMamImage,
    review:
      'A simple, elegant result: healthy-looking skin without fuss. That is the kind of confidence a good formula builds.',
  },
  {
    id: 'static-4',
    name: 'Before / After',
    location: 'Visible difference',
    rating: 5,
    imageUrl: differenceImage,
    review:
      'Sometimes the best story is the visible difference itself. This image captures that transformation clearly.',
  },
];

function StarRating({
  value,
  onChange,
  size = 'h-6 w-6',
}: {
  value: number;
  onChange?: (v: number) => void;
  size?: string;
}) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const star = i + 1;
        const filled = star <= value;
        return onChange ? (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="text-amber-500 transition-transform hover:scale-110"
            aria-label={`${star} star`}
          >
            <Star className={`${size} ${filled ? 'fill-current' : ''}`} />
          </button>
        ) : (
          <Star key={star} className={`${size} text-amber-500 ${filled ? 'fill-current' : ''}`} />
        );
      })}
    </div>
  );
}

export function ShareStorySection() {
  const { currentUser } = useAuth();
  const [userReviews, setUserReviews] = useState<DisplayReview[]>([]);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const loadReviews = async () => {
    const reviews = await getApprovedReviews();
    setUserReviews(
      reviews.map((r: Review) => ({
        id: r.id,
        name: r.name,
        location: r.location,
        rating: r.rating,
        review: r.review,
        imageUrl: r.imageUrl,
      }))
    );
  };

  useEffect(() => {
    loadReviews();
  }, []);

  // Prefill name when a logged-in user opens the dialog
  useEffect(() => {
    if (open && currentUser?.displayName && !name) {
      setName(currentUser.displayName);
    }
  }, [open, currentUser, name]);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateImageFile(file);
    if (!check.valid) {
      toast({ title: 'Invalid image', description: check.error, variant: 'destructive' });
      return;
    }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const removePhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
  };

  const resetForm = () => {
    setName(currentUser?.displayName || '');
    setLocation('');
    setRating(5);
    setReviewText('');
    setPhoto(null);
    setPhotoPreview(null);
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast({ title: 'Name required', description: 'Please enter your name.', variant: 'destructive' });
      return;
    }
    if (reviewText.trim().length < 10) {
      toast({
        title: 'Review too short',
        description: 'Please write at least 10 characters.',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);
    try {
      let imageUrl: string | undefined;
      if (photo) {
        try {
          // Embed the photo as a compressed data URL inside the review document.
          // This avoids Firebase Storage rules/CORS that block guest uploads, so
          // the photo reliably saves and shows up with the review.
          imageUrl = await compressImageToDataUrl(photo, 0.7, 1000);
        } catch (err) {
          console.error('Photo processing failed:', err);
          toast({
            title: 'Photo could not be added',
            description: 'We will post your review without the photo.',
          });
        }
      }

      const id = await addReview({
        name,
        location: location || (currentUser ? 'Verified buyer' : 'Customer'),
        rating,
        review: reviewText,
        imageUrl,
      });

      if (!id) throw new Error('Could not save review');

      toast({
        title: 'Thank you! 🌸',
        description: 'Your review has been posted.',
      });
      resetForm();
      setOpen(false);
      loadReviews();
    } catch (err: any) {
      toast({
        title: 'Something went wrong',
        description: err?.message || 'Could not submit your review. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  // User reviews show first, then the curated ones.
  const allReviews: DisplayReview[] = [...userReviews, ...staticTestimonials];

  return (
    <section className="py-16 md:py-24 bg-secondary/10">
      <div className="container">
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-border bg-card/70 p-6 md:p-8"
          >
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <div className="space-y-6">
                <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  Happy Customers
                </span>

                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
                  Real stories from
                  <br />
                  people who tried it.
                </h2>

                <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-xl">
                  These are the reviews and photos shared by customers after using the cream. Honest feedback, real
                  results, and a better idea of what people are experiencing.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button size="lg" onClick={() => setOpen(true)}>
                    Share Your Experience
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/shop">Shop Now</Link>
                  </Button>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background/60 p-3 sm:p-4 max-w-xs md:max-w-[340px] lg:max-w-[360px] mx-auto md:ml-auto">
                <img
                  src={tellUsImage}
                  alt="Tell us your skincare story"
                  className="w-full rounded-lg object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative rounded-2xl border border-border bg-card p-6 md:p-8 shadow-soft"
          >
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  Real Stories
                </span>
                <h3 className="mt-3 font-serif text-2xl md:text-3xl">Customer reviews & photos</h3>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <p className="max-w-xl text-sm md:text-base text-muted-foreground">
                  A compact review wall that highlights happy customers, expert feedback, and visible results in one
                  place.
                </p>
                <Button
                  size="lg"
                  onClick={() => setOpen(true)}
                  className="h-12 w-full px-8 text-base font-medium md:w-auto"
                >
                  <Star className="mr-2 h-5 w-5" /> Write a Review
                </Button>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {allReviews.map((item, index) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
                  className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm"
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={`${item.name} review`}
                      className="h-56 w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-56 w-full items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/30">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/15 font-serif text-3xl text-primary">
                        {item.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className="p-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="font-medium leading-tight">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.location}</p>
                      </div>
                    </div>

                    <StarRating value={item.rating} size="h-4 w-4" />

                    <p className="text-sm md:text-[15px] leading-relaxed text-muted-foreground">
                      "{item.review}"
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Review submission dialog */}
      <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) resetForm(); }}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Share your experience</DialogTitle>
            <DialogDescription>
              Tell others how aluune worked for you. Your review will appear on this page.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="review-name">Your Name</Label>
              <Input
                id="review-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                maxLength={60}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="review-location">City / Title (optional)</Label>
              <Input
                id="review-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Mumbai"
                maxLength={60}
              />
            </div>

            <div className="space-y-2">
              <Label>Your Rating</Label>
              <StarRating value={rating} onChange={setRating} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="review-text">Your Review</Label>
              <Textarea
                id="review-text"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="What did you love about it?"
                rows={4}
                maxLength={600}
              />
            </div>

            <div className="space-y-2">
              <Label>Add a photo (optional)</Label>
              {photoPreview ? (
                <div className="relative inline-block">
                  <img src={photoPreview} alt="Preview" className="h-28 w-28 rounded-lg object-cover" />
                  <button
                    type="button"
                    onClick={removePhoto}
                    className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-destructive-foreground"
                    aria-label="Remove photo"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-background/60 px-4 py-6 text-sm text-muted-foreground hover:bg-background">
                  <Upload className="h-4 w-4" />
                  <span>Upload a photo (max 5MB)</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoSelect} />
                </label>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={submitting}>
              {submitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Posting...
                </span>
              ) : (
                'Post Review'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
