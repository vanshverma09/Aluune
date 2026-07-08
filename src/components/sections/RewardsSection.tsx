import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Gift, Star, Sparkles, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import rewardsPromo from '@/assets/rewards-promo.jpeg';

export function RewardsSection() {
  return (
    <section className="py-16 md:py-24 bg-white text-black overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:order-2"
          >
            <span className="inline-block px-3 py-1 bg-black/10 text-black text-sm font-medium rounded-full mb-4">
              Members Only
            </span>
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Join the Aluune Rewards Program
            </h2>
            <p className="text-black/70 mb-8 text-lg">
              Earn points on every purchase, unlock exclusive perks, and be the first to access new products. Your glow-up journey deserves rewards.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Gift, title: 'Birthday Gift', desc: 'Extra 5% discount on birthday' },
                { icon: Star, title: 'Early Access', desc: 'Shop new releases first' },
                { icon: Sparkles, title: 'Points on Orders', desc: '₹1 = 1 point earned' },
                { icon: Heart, title: 'Member Exclusives', desc: 'Special offers just for you' },
              ].map((perk, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="p-4 bg-black/5 rounded-lg"
                >
                  <perk.icon className="h-6 w-6 mb-2 text-secondary" />
                  <h4 className="font-medium text-sm mb-1">{perk.title}</h4>
                  <p className="text-xs text-black/60">{perk.desc}</p>
                </motion.div>
              ))}
            </div>

            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              asChild
            >
              <Link to="/rewards">Join for Free</Link>
            </Button>
          </motion.div>

          {/* Visual - Rewards Promo Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} className="relative lg:order-1"
          >
            <div className="aspect-[3/4] max-w-md mx-auto relative rounded-2xl overflow-hidden">
              <img
                src={rewardsPromo}
                alt="Aluune Rewards Program"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
