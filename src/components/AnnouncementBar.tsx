import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function AnnouncementBar() {
  return (
    <div className="bg-neutral-900 text-white py-2 overflow-hidden">
      <motion.div
        className="flex items-center justify-center gap-8 whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{
          x: { repeat: Infinity, repeatType: "loop", duration: 20, ease: "linear" }
        }}
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-8 text-sm font-light tracking-wide">
            <span>Free Shipping on Orders Over ₹999</span>
            <span className="text-white/50">✦</span>
            <span>New: Velvet Sun Shield Now Available</span>
            <span className="text-white/50">✦</span>
            <Link to="/rewards" className="underline underline-offset-2 hover:opacity-80 transition-opacity">
              Join Aluune Rewards – Earn Points on Every Purchase
            </Link>
            <span className="text-white/50">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
