import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { SEOHead } from '@/components/SEOHead';
import { motion } from 'framer-motion';
import ingredientRice from '@/assets/ingredient-rice.png';
import ingredientCentella from '@/assets/ingredient-centella.png';
import ingredientNiacinamide from '@/assets/ingredient-niacinamide.png';
import ingredientHyaluronic from '@/assets/ingredient-hyaluronic.png';
import ingredientGreentea from '@/assets/ingredient-greentea.png';
import ingredientalmond from '@/assets/ingredient-almond.png';

const ingredientsData = [
  {
    id: '1',
    name: 'Rice Extract',
    tagline: 'Brightening • Moisturizing',
    description: 'Heritage ingredient treasured for centuries. Rice extract (30%) gently brightens skin tone while providing deep hydration, leaving your complexion luminous and supple.',
    image: ingredientRice,
    benefits: ['Brightening', 'Moisturizing', 'Anti-aging', 'Softening'],
  },
  {
    id: '2',
    name: 'Centella Asiatica',
    tagline: 'Calming • Healing',
    description: 'Also known as "tiger grass," this powerful botanical soothes irritated skin and supports natural healing. Perfect for sensitive skin types seeking gentle yet effective protection.',
    image: ingredientCentella,
    benefits: ['Calming', 'Healing', 'Anti-inflammatory', 'Barrier Support'],
  },
  {
    id: '3',
    name: 'Niacinamide',
    tagline: 'Pore Control • Brightening',
    description: 'A powerhouse vitamin B3 derivative that visibly minimizes pores while evening out skin tone. It strengthens your skin barrier and helps control excess oil production.',
    image: ingredientNiacinamide,
    benefits: ['Pore Control', 'Brightening', 'Barrier Support', 'Oil Control'],
  },
  {
    id: '4',
    name: 'Hyaluronic Acid',
    tagline: 'Hydration • Plumping',
    description: 'The ultimate hydration hero. This moisture-binding molecule holds up to 1000x its weight in water, delivering intense hydration that plumps and smooths fine lines.',
    image: ingredientHyaluronic,
    benefits: ['Deep Hydration', 'Plumping', 'Smoothing', 'Anti-aging'],
  },
  {
    id: '5',
    name: 'Green Tea',
    tagline: 'Antioxidant • Soothing',
    description: 'Rich in polyphenols and catechins, green tea extract provides powerful antioxidant protection against environmental stressors while calming and soothing the skin.',
    image: ingredientGreentea,
    benefits: ['Antioxidant', 'Soothing', 'Oil Control', 'Anti-aging'],
  },
  {
    id: '6',
    name: 'Almonds',
    tagline: 'Nourishing • Vitamin E Rich',
    description: 'Nature\'s treasure packed with vitamin E and essential fatty acids. Almond extract deeply nourishes and softens skin while providing powerful antioxidant protection for a healthy, radiant glow.',
    image: ingredientalmond,
    benefits: ['Nourishing', 'Vitamin E Rich', 'Softening', 'Antioxidant'],
  },
];

export default function IngredientsPage() {
  return (
    <PageLayout>
      <SEOHead
        title="Ingredients"
        description="Explore the key ingredients in aluune sunscreens - rice extract, centella asiatica, niacinamide, hyaluronic acid, and more."
        keywords="sunscreen ingredients, heritage skincare ingredients, rice extract, centella asiatica, niacinamide"
      />
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-secondary/30 to-background py-12 md:py-16">
        <div className="container text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4"
          >
            Ingredients
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-lg mx-auto"
          >
            A transparent look at the ingredient story behind aluune—why each component is chosen and how it supports your skin.
          </motion.p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ingredientsData.map((ing, index) => (
            <motion.div
              key={ing.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-xl border border-border bg-card overflow-hidden shadow-soft hover:shadow-elegant transition-shadow duration-300"
            >
              {/* Image */}
              <div className="aspect-[4/3] md:aspect-[3/4] bg-secondary/50 rounded-lg mb-3 md:mb-4 overflow-hidden">
                <img
                  src={ing.image}
                  alt={ing.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-xs text-coral font-medium uppercase tracking-wide mb-1">{ing.tagline}</p>
                <h2 className="font-serif text-xl mb-3">{ing.name}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{ing.description}</p>
                <div className="flex flex-wrap gap-2">
                  {ing.benefits.map((b) => (
                    <span
                      key={b}
                      className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-foreground/80"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-xl border border-border bg-muted/40 p-6 md:p-8"
        >
          <h3 className="font-serif text-2xl mb-4">How We Choose Ingredients</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We look for ingredients that support a daily-wear experience: soothing, hydration-friendly, and compatible
                with layering. Our goal is simple—your SPF should feel like it belongs in your skincare routine.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every ingredient is carefully vetted for safety, efficacy, and sensorial experience. We believe in transparency
                and want you to know exactly what you're putting on your skin.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-sage/20 flex items-center justify-center text-sage font-medium text-sm">1</span>
                <div>
                  <h4 className="font-medium mb-1">Science-Backed</h4>
                  <p className="text-sm text-muted-foreground">Every ingredient has proven efficacy in clinical studies.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-coral/20 flex items-center justify-center text-coral font-medium text-sm">2</span>
                <div>
                  <h4 className="font-medium mb-1">Gentle & Safe</h4>
                  <p className="text-sm text-muted-foreground">Suitable for all skin types, including sensitive skin.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-dusty-blue/20 flex items-center justify-center text-dusty-blue font-medium text-sm">3</span>
                <div>
                  <h4 className="font-medium mb-1">Synergistic</h4>
                  <p className="text-sm text-muted-foreground">Ingredients work together for enhanced benefits.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </PageLayout>
  );
}
