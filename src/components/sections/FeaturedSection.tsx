import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ritualModel from '@/assets/ritual-model.png';

export function FeaturedSection() {
  return (
    <section className="py-16 md:py-24 bg-pink-50/30">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/3] bg-secondary/50 rounded-2xl overflow-hidden">
              <img
                src={ritualModel}
                alt="Woman using Aluune sunscreen"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} className="order-1 lg:order-2"
          >
            <span className="inline-block px-3 py-1 bg-sage/30 text-sage-foreground text-sm font-medium rounded-full mb-4">
              The Aluune Ritual
            </span>
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Level Up Your Routine with{' '}
              <span className="text-primary">Sunscreen</span>
            </h2>
            <p className="text-muted-foreground mb-6 text-lg">
              Our signature formula combines heritage rice extract with modern suncare science. Experience weightless protection that feels like skincare, not sunscreen.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'SPF 50+ PA++++ broad-spectrum protection',
                'No white cast formula for all skin tones',
                'Hydrating rice extract & niacinamide',
                'Perfect as makeup primer',
              ].map((benefit, index) => (
                <li key={index} className="flex items-center gap-3 text-sm">
                  <span className="w-5 h-5 bg-sage/30 rounded-full flex items-center justify-center">
                    <span className="w-2 h-2 bg-sage rounded-full" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
            <Button size="lg" asChild>
              <Link to="/product/1">
                Shop Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
