import { PageLayout } from '@/components/PageLayout';
import { PageHeader } from '@/components/PageHeader';
import { SEOHead } from '@/components/SEOHead';
import { motion } from 'framer-motion';
import { Gift, Star, Sparkles, Crown, Heart, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import rewardsJoin from '@/assets/rewards-join.jpg';
import rewardsEarn from '@/assets/rewards-earn.jpg';
import rewardsRedeem from '@/assets/rewards-redeem.jpg';

const rewardsTiers = [
  { name: 'Bronze', points: 'Coming Soon', perks: ['Early access to sales', '5% birthday discount'] },
  { name: 'Silver', points: 'Coming Soon', perks: ['10% birthday discount', 'Free shipping on orders over ₹500'] },
  { name: 'Gold', points: 'Coming Soon', perks: ['15% birthday discount', 'Free shipping always', 'Exclusive drops access'] },
];

export default function RewardsPage() {
  return (
    <PageLayout>
      <SEOHead
        title="Rewards Program"
        description="Join the aluune Rewards Program - earn points on every purchase and redeem for discounts, free gifts, and exclusive perks."
        keywords="aluune rewards, loyalty program, earn points, skincare rewards"
      />
      {/* Hero Banner */}
        <section className="bg-gradient-to-b from-secondary/30 to-background py-12 md:py-16">
          <div className="container text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4"
            >
              Rewards
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground max-w-lg mx-auto"
            >
              Earn points on every order and redeem them for discounts, early access drops, and members-only perks.
            </motion.p>
          </div>
        </section>

      <section className="container py-12 md:py-16">
        {/* How It Works - 3 Cards with Images */}
        <div className="grid gap-8 lg:grid-cols-3 mb-16">
          {/* Join Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-border bg-card overflow-hidden shadow-soft"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img src={rewardsJoin} alt="Join rewards" className="h-full w-full object-cover" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-full bg-sage/20">
                  <Gift className="h-5 w-5 text-sage" />
                </div>
                <h2 className="font-serif text-xl">Join for Free</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Create your account and start earning points immediately—no minimum purchase required. It's completely free to join and you'll get 100 welcome points just for signing up!
              </p>
            </div>
          </motion.div>

          {/* Earn Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-xl border border-border bg-card overflow-hidden shadow-soft"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img src={rewardsEarn} alt="Earn points" className="h-full w-full object-cover" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-full bg-coral/20">
                  <Star className="h-5 w-5 text-coral" />
                </div>
                <h2 className="font-serif text-xl">Earn Points</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Get 1 point for every ₹1 spent on purchases. Earn bonus points by writing reviews, referring friends, and celebrating your birthday with us. Points add up faster than you think!
              </p>
            </div>
          </motion.div>

          {/* Redeem Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-xl border border-border bg-card overflow-hidden shadow-soft"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img src={rewardsRedeem} alt="Redeem rewards" className="h-full w-full object-cover" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-full bg-dusty-blue/20">
                  <Sparkles className="h-5 w-5 text-dusty-blue" />
                </div>
                <h2 className="font-serif text-xl">Redeem Rewards</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Use points for discounts, free gifts, and limited seasonal drops. 100 points = ₹10 off your next order. The more you shop, the more you save on your favorite suncare essentials!
              </p>
            </div>
          </motion.div>
        </div>

        {/* Ways to Earn */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl border border-border bg-secondary/30 p-6 md:p-8 mb-16"
        >
          <h3 className="font-serif text-2xl mb-6 text-center">Ways to Earn Points</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Heart, label: 'Make a Purchase', points: '1 point per ₹1' },
              { icon: Star, label: 'Write a Review', points: '+5 points' },
              { icon: Gift, label: 'Birthday Bonus', points: '+10 points' },
              { icon: Award, label: 'Refer a Friend', points: '+50 points' },
            ].map((item, i) => (
              <div key={i} className="text-center p-4 rounded-lg bg-background/60">
                <item.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-medium mb-1">{item.label}</p>
                <p className="text-sm text-coral font-semibold">{item.points}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="font-serif text-2xl mb-6 text-center">Membership Tiers</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {rewardsTiers.map((tier, i) => (
              <div
                key={tier.name}
                className={`rounded-xl border p-6 text-center ${i === 2 ? 'border-coral bg-coral/5' : 'border-border bg-card'
                  }`}
              >
                <Crown className={`h-8 w-8 mx-auto mb-3 ${i === 2 ? 'text-coral' : 'text-muted-foreground'}`} />
                <h4 className="font-serif text-xl mb-1">{tier.name}</h4>
                <p className="text-sm text-muted-foreground mb-4">{tier.points} points</p>
                <ul className="space-y-2 text-sm">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="text-muted-foreground">• {perk}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center rounded-xl border border-border bg-background/60 backdrop-blur-sm p-8 md:p-12 shadow-soft"
        >
          <h3 className="font-serif text-2xl md:text-3xl mb-4">Ready to Start Earning?</h3>
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            Join the aluune Rewards Program today and get 100 welcome points instantly. It's free, easy, and rewarding!
          </p>
          <Button size="lg" asChild>
            <Link to="/auth">Create Your Account</Link>
          </Button>
        </motion.div>
      </section>
    </PageLayout>
  );
}
