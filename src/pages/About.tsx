import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { SEOHead } from '@/components/SEOHead';
import { motion } from 'framer-motion';
import { Sun, Heart, Leaf, Shield, Sparkles, Award } from 'lucide-react';
import aboutHero from '@/assets/about-hero.jpg';
import aboutLab from '@/assets/about-lab.jpg';
import ritualModel from '@/assets/ritual-model.png';
import heroModel from '@/assets/hero-model.jpg';
import instagram1 from '@/assets/instagram-1.jpeg';
import instagram4 from '@/assets/instagram-4.jpeg';
import instagram6 from '@/assets/instagram-6.jpeg';

export default function AboutPage() {
  return (
    <PageLayout>
      <SEOHead
        title="About aluune - The Heritage of Beauty"
        description="Learn about aluune's philosophy, our story, and our commitment to cosmeceutical excellence that blends heritage with modern dermatological innovation."
        keywords="about aluune, heritage beauty brand, cosmeceutical suncare, skincare philosophy, dermatologist tested"
      />

      {/* Hero Banner */}
              <section className="bg-gradient-to-b from-secondary/30 to-background py-12 md:py-16">
                <div className="container text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4"
                  >
                    aluune: The Heritage of Beauty
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-muted-foreground max-w-lg mx-auto"
                  >
                    A distinguished cosmeceutical brand that unites ancestral beauty traditions with modern dermatological innovation.
                  </motion.p>
                </div>
              </section>

      <section className="container py-12 md:py-16">
        {/* Brand Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center max-w-4xl mx-auto"
        >
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
            aluune: The Heritage of Beauty is a distinguished cosmeceutical brand that unites ancestral beauty traditions
            with modern dermatological innovation. Rooted in the belief that skincare is both a heritage and a science.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 max-w-6xl mx-auto"
        >
          <div className="text-center mb-6">
            <h2 className="font-serif text-2xl md:text-3xl">In Our Community</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <img
              src={instagram1}
              alt="Aluune skincare lifestyle"
              className="w-full aspect-[4/5] rounded-xl object-cover shadow-soft"
              loading="lazy"
            />
            <img
              src={instagram4}
              alt="Morning routine"
              className="w-full aspect-[4/5] rounded-xl object-cover shadow-soft"
              loading="lazy"
            />
            <img
              src={instagram6}
              alt="Product showcase"
              className="w-full aspect-[4/5] rounded-xl object-cover shadow-soft"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* Founders Story - Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 max-w-5xl mx-auto"
        >
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">Our Founding Vision</h2>
          </div>
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg text-center max-w-4xl mx-auto">
              Founded by visionary entrepreneurs <strong>Dhruv Sharma</strong> and <strong>Prateek Tyagi</strong>, aluune emerged as a
              response to the growing impact of urban living—from harsh pollution to rapidly increasing skincare issues such as
              dullness, irritation, pigmentation, and premature ageing.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg text-center max-w-4xl mx-auto">
              Their mission was simple yet profound: to create high-performance skincare that genuinely protects, nourishes,
              and rejuvenates. aluune stands for transparency, purity, and the quiet confidence that comes from knowing you
              are treating your skin with respect.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg text-center max-w-4xl mx-auto">
              It is a brand built on trust, innovation, and a deep love for the timeless heritage of beauty. For everyone
              who believes skincare should feel personal, sincere, and transformative, aluune offers more than products—it
              offers a promise.
            </p>
          </div>
        </motion.div>

        {/* Product Portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">Our Portfolio</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-base md:text-lg">
              aluune's portfolio includes advanced SPF formulations, deeply hydrating moisturizers, and gentle yet effective
              face washes—each crafted to defend the skin from UV damage, environmental stressors, and internal imbalances.
              Every product reflects an elegant fusion of traditional botanical wisdom and contemporary scientific precision.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl border border-border bg-card shadow-soft text-center"
            >
              <Sun className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-medium text-xl mb-3">Advanced SPF Formulations</h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Sophisticated sun protection that defends against UV damage while nourishing your skin.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-xl border border-border bg-card shadow-soft text-center"
            >
              <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-medium text-xl mb-3">Hydrating Moisturizers</h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Deeply nourishing formulas that restore and maintain your skin's natural moisture barrier.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-xl border border-border bg-card shadow-soft text-center"
            >
              <Leaf className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-medium text-xl mb-3">Gentle Face Washes</h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Effective cleansing that respects your skin's delicate balance and natural protective layers.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Ingredient Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-10 lg:grid-cols-2 items-start mb-20 max-w-6xl mx-auto"
        >
          <div>
            <img
              src={aboutLab}
              alt="aluune ingredient research"
              className="rounded-xl shadow-elegant w-full aspect-[4/3] object-cover sticky top-24"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">Ingredient Philosophy: Purity with Purpose</h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-base md:text-lg">
              aluune's formulations are enriched with a powerful blend of dermatologically trusted and naturally
              inspired ingredients. Each ingredient is chosen not only for its efficacy but for its harmony with
              the skin—ensuring safety, stability, and visible results.
            </p>
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium mb-1">Adenosine</h4>
                  <p className="text-sm text-muted-foreground">Premium anti-aging molecule that strengthens the skin barrier and visibly smoothens fine lines.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium mb-1">Rice Extract (30%)</h4>
                  <p className="text-sm text-muted-foreground">Heritage ingredient celebrated for centuries, brightens, softens, and restores natural luminosity.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium mb-1">Portulaca Extract</h4>
                  <p className="text-sm text-muted-foreground">Known for soothing and anti-inflammatory properties, calms sensitive or irritated skin.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium mb-1">Aloe Vera</h4>
                  <p className="text-sm text-muted-foreground">Timeless healer that delivers deep hydration and cooling relief.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium mb-1">Ginseng</h4>
                  <p className="text-sm text-muted-foreground">Revered botanical that revitalizes the skin and enhances overall radiance.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium mb-1">Green Tea Extract</h4>
                  <p className="text-sm text-muted-foreground">Potent antioxidant that combats free radicals and pollution-induced damage.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium mb-1">Tocopherol (Vitamin E)</h4>
                  <p className="text-sm text-muted-foreground">Classic protector that nourishes, moisturizes, and strengthens skin resilience.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Brand Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 max-w-6xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">What Makes Us Different</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="p-6 rounded-xl border border-border bg-card shadow-soft">
              <div className="flex items-start gap-4 mb-4">
                <Shield className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-medium text-xl mb-3">Protection & Prevention</h3>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    Advanced formulations that defend against UV damage, environmental stressors, and premature aging with
                    scientifically-proven efficacy.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card shadow-soft">
              <div className="flex items-start gap-4 mb-4">
                <Leaf className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-medium text-xl mb-3">Heritage Meets Science</h3>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    Elegant fusion of traditional botanical wisdom with contemporary dermatological precision, creating
                    formulas that honor both heritage and innovation.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card shadow-soft">
              <div className="flex items-start gap-4 mb-4">
                <Heart className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-medium text-xl mb-3">Transparency & Trust</h3>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    Complete transparency in our ingredients and processes. Every component is chosen for its proven
                    safety, stability, and visible results.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card shadow-soft">
              <div className="flex items-start gap-4 mb-4">
                <Award className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-medium text-xl mb-3">Dermatological Excellence</h3>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    Cosmeceutical-grade formulations that combine the best of cosmetics and pharmaceuticals for
                    transformative skincare results.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Philosophy Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl border border-border bg-gradient-to-br from-secondary/40 to-secondary/20 p-10 md:p-16 text-center mb-20 max-w-5xl mx-auto"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-8">Our Philosophy</h2>
          <p className="text-muted-foreground leading-relaxed text-base md:text-lg lg:text-xl max-w-3xl mx-auto">
            With its devotion to innovation, transparency, and the timeless legacy of beauty, aluune: The Heritage of
            Beauty stands not just as a cosmeceutical brand, but as a philosophy—a celebration of conscious self-care,
            environmental resilience, and the enduring elegance of skin well cared for.
          </p>
        </motion.div>

        {/* Commitment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl border border-border bg-card p-10 md:p-12 text-center max-w-5xl mx-auto"
        >
          <h2 className="font-serif text-3xl md:text-4xl mb-6">Our Commitment to You</h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-8 text-base md:text-lg">
            We promise to always prioritize your skin's health and comfort. Every product we create undergoes rigorous
            testing, every ingredient is carefully vetted, and every decision is made with you in mind. For everyone who
            believes skincare should feel personal, sincere, and transformative, aluune offers more than products—it offers
            a promise.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 rounded-full bg-background/60 text-sm">Dermatologist Tested</span>
            <span className="px-4 py-2 rounded-full bg-background/60 text-sm">Cruelty Free</span>
            <span className="px-4 py-2 rounded-full bg-background/60 text-sm">Paraben Free</span>
            <span className="px-4 py-2 rounded-full bg-background/60 text-sm">Cosmeceutical Grade</span>
            <span className="px-4 py-2 rounded-full bg-background/60 text-sm">Made in India</span>
          </div>
        </motion.div>
      </section>
    </PageLayout>
  );
}
