import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { motion } from 'framer-motion';
import { SEOHead } from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { sendContactEmail } from '@/lib/emailService';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import instagram2 from '@/assets/instagram-2.jpeg';
import instagram6 from '@/assets/instagram-6.jpeg';

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be under 100 characters'),
  email: z.string().trim().email('Enter a valid email').max(255, 'Email must be under 255 characters'),
  subject: z.string().trim().min(1, 'Subject is required').max(200, 'Subject must be under 200 characters'),
  message: z.string().trim().min(1, 'Message is required').max(1000, 'Message must be under 1000 characters'),
});

type FormValues = z.infer<typeof schema>;

const WHATSAPP_NUMBER = '919518623489';

export default function ContactPage() {
  const defaults = useMemo<FormValues>(() => ({ name: '', email: '', subject: '', message: '' }), []);

  const {  register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: defaults,
    mode: 'onBlur',
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const result = await sendContactEmail({
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
      });

      if (result.success) {
        toast({
          title: 'Message sent!',
          description: 'Thank you for contacting us. We\'ll get back to you within 24-48 hours.',
        });
        reset();
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <PageLayout>
      <SEOHead
        title="Contact Us"
        description="Need help with your order or have questions about aluune sunscreens? Contact our support team via WhatsApp or email."
        keywords="contact aluune, customer support, sunscreen help, order support"
      />

      {/* Hero Banner */}
              <section className="bg-gradient-to-b from-secondary/30 to-background py-12 md:py-16">
                <div className="container text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4"
                  >
                    Need Help?
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-muted-foreground max-w-lg mx-auto"
                  >
                    Questions about sunscreen, shipping, or routines? Send us a message and our support team will get back to you.
                  </motion.p>
                </div>
              </section>

      <section className="container py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-2 rounded-xl border border-border bg-card p-6 md:p-8 shadow-soft"
          >
            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="h-6 w-6 text-primary" />
              <h2 className="font-serif text-xl">Send us a message</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input {...register('name')} placeholder="Your name" maxLength={100} />
                {errors.name ? <p className="text-sm text-destructive">{errors.name.message}</p> : null}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input {...register('email')} placeholder="you@example.com" maxLength={255} />
                {errors.email ? <p className="text-sm text-destructive">{errors.email.message}</p> : null}
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input {...register('subject')} placeholder="What is this about?" maxLength={200} />
              {errors.subject ? <p className="text-sm text-destructive">{errors.subject.message}</p> : null}
            </div>

            <div className="mt-5 space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea {...register('message')} placeholder="Tell us what you need…" rows={7} maxLength={1000} />
              {errors.message ? <p className="text-sm text-destructive">{errors.message.message}</p> : null}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <Button type="submit" disabled={isSubmitting} className="gap-2">
                <Mail className="h-4 w-4" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
              <p className="text-sm text-muted-foreground">We'll respond within 24-48 hours</p>
            </div>
          </form>

          {/* Support Info Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-xl border border-border bg-muted/40 p-6 shadow-soft">
              <h2 className="font-serif text-xl mb-4">Contact Details</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Email</p>
                    <a href="mailto:info@aluune.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      info@aluune.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Phone / WhatsApp</p>
                    <a href="tel:+919518623489" className="text-sm text-muted-foreground hover:text-foreground transition-colors block">
                      +91 95186 23489
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Location</p>
                    <p className="text-sm text-muted-foreground">Delhi, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Support Hours</p>
                    <p className="text-sm text-muted-foreground">Mon–Sat, 10am–6pm IST</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
              <h3 className="font-medium mb-3">Quick Tips</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Include your order ID for faster support</li>
                <li>• Response time: usually within 24 hours</li>
                <li>• For urgent issues, WhatsApp is fastest</li>
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card p-4 shadow-soft">
              <h3 className="font-medium mb-3">From Our Community</h3>
              <div className="grid grid-cols-2 gap-2">
                <img
                  src={instagram2}
                  alt="Skincare flat lay"
                  className="aspect-square w-full rounded-md object-cover"
                  loading="lazy"
                />
                <img
                  src={instagram6}
                  alt="Product showcase"
                  className="aspect-square w-full rounded-md object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PageLayout>
  );
}
