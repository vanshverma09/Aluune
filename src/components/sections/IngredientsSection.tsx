import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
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
    benefits: 'Brightening • Moisturizing',
    image: ingredientRice,
  },
  {
    id: '2',
    name: 'Centella Asiatica',
    benefits: 'Calming • Healing',
    image: ingredientCentella,
  },
  {
    id: '3',
    name: 'Niacinamide',
    benefits: 'Pore Control • Brightening',
    image: ingredientNiacinamide,
  },
  {
    id: '4',
    name: 'Hyaluronic Acid',
    benefits: 'Hydration • Plumping',
    image: ingredientHyaluronic,
  },
  {
    id: '5',
    name: 'Green Tea',
    benefits: 'Antioxidant • Soothing',
    image: ingredientGreentea,
  },
  {
    id: '6',
    name: 'Almonds',
    benefits: 'Nourishing • Vitamin E Rich',
    image: ingredientalmond,
  },
];

export function IngredientsSection() {
  return (
    <section className="py-16 md:py-24 gradient-sage">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl mb-4">Discover Our Ingredients</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Each ingredient is carefully selected for its proven benefits. Learn what makes our formulas so effective.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {ingredientsData.map((ingredient, index) => (
            <motion.div
              key={ingredient.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Link
                to="/ingredients"
                className="group block bg-card rounded-xl p-4 md:p-6 text-center hover:shadow-medium transition-all hover:-translate-y-1"
              >
                <div className="aspect-[4/3] md:aspect-[3/4] bg-secondary/50 rounded-lg mb-3 md:mb-4 overflow-hidden">
                  <img
                    src={ingredient.image}
                    alt={ingredient.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-medium text-sm md:text-base mb-1 group-hover:text-primary transition-colors">
                  {ingredient.name}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
                  {ingredient.benefits}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} className="text-center mt-10"
        >
          <Link
            to="/ingredients"
            className="inline-flex items-center text-primary hover:underline underline-offset-4"
          >
            Explore All Ingredients
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
