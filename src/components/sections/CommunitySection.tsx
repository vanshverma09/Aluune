import { motion } from 'framer-motion';
import preImage from '@/assets/pre.png';

export function CommunitySection() {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-6xl mx-auto"
        >
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center">
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="inline-block mb-6"
              >
                <span className="px-6 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20">
                  Pre-Launch Offer
                </span>
              </motion.div>

              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
                Get Up to 40% OFF
              </h2>

              <p className="text-xl md:text-2xl text-foreground/90 mb-6 font-light">
                Save up to Rs. 200 on your order during our pre-launch sale.
              </p>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Limited-time pre-launch pricing is live now.{' '}
                <span className="text-xs">Terms and conditions applied.</span>
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mt-10"
              >
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span>Up to 40% OFF</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span>Up to Rs. 200 OFF</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span>T&C applied</span>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="w-full lg:w-4/12 max-w-md lg:max-w-[340px] xl:max-w-[380px] lg:ml-auto"
            >
              <img
                src={preImage}
                alt="Pre-launch offer"
                className="w-full rounded-2xl shadow-xl border border-primary/10"
                loading="lazy"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
