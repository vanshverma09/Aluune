import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { SEOHead } from '@/components/SEOHead';
import instagram1 from '@/assets/instagram-1.jpeg';
import instagram3 from '@/assets/instagram-3.jpeg';
import instagram5 from '@/assets/instagram-5.jpg';

export default function StoryPage() {
  return (
    <PageLayout>
      <SEOHead
        title="Our Story"
        description="Discover how aluune started and our mission to create lightweight, comfortable sunscreens for everyday use."
        keywords="aluune story, sunscreen brand story, heritage beauty, Indian skincare brand"
      />
      <PageHeader
        title="Learn Our Story"
        description="How aluune started, what we obsess over, and why our SPF is designed for real life—every day, every skin."
      />

      <section className="container py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          <article className="lg:col-span-2 space-y-8">
            <div className="space-y-3">
              <h2 className="font-serif text-2xl">The problem we wanted to solve</h2>
              <p className="text-muted-foreground leading-relaxed">
                Most people know SPF matters—but many skip it because it feels heavy, looks chalky, or doesn’t layer
                well with skincare and makeup. We wanted a formula that disappears into your routine.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl">Our approach</h2>
              <p className="text-muted-foreground leading-relaxed">
                We build protection around comfort: a finish that’s breathable, a texture that spreads effortlessly,
                and a feel that stays refined throughout the day. The ritual should feel premium, not clinical.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl">Ingredient mindset</h2>
              <p className="text-muted-foreground leading-relaxed">
                We focus on balance: gentle hydration, barrier support, and a calm finish.
                Expect familiar favorites like soothing botanicals and skin-tone-friendly textures.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Hydration-supporting base for a comfortable daily wear.</li>
                <li>• Barrier-friendly choices designed for sensitive skin.</li>
                <li>• A finish that works as a primer under makeup.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl">Why you’ll love it</h2>
              <p className="text-muted-foreground leading-relaxed">
                Because it’s easy. You’ll reach for it daily—no dread, no shortcuts. Just consistent protection that
                feels like skincare.
              </p>
            </div>
          </article>

          <aside className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-soft">
            <h3 className="font-serif text-xl">At-a-glance</h3>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div>
                <p className="font-medium text-foreground">Made for:</p>
                <p>Everyday routines, all skin tones, sensitive skin.</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Finish:</p>
                <p>Comfortable, refined, makeup-friendly.</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Ritual:</p>
                <p>Skincare first. SPF always.</p>
              </div>
            </div>

            <div className="pt-2">
              <h4 className="font-medium mb-3">Daily Ritual Moments</h4>
              <div className="grid grid-cols-3 gap-2">
                <img
                  src={instagram1}
                  alt="Sunscreen lifestyle"
                  className="aspect-square w-full rounded-md object-cover"
                  loading="lazy"
                />
                <img
                  src={instagram3}
                  alt="Applying sunscreen"
                  className="aspect-square w-full rounded-md object-cover"
                  loading="lazy"
                />
                <img
                  src={instagram5}
                  alt="Skincare ritual"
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
