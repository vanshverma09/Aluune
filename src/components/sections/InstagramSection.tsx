import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import instagram1 from '@/assets/instagram-1.png';
import instagram2 from '@/assets/instagram-2.jpeg';
import instagram3 from '@/assets/instagram-3.jpeg';
import instagram4 from '@/assets/instagram-4.png';
import instagram5 from '@/assets/instagram-5.png';
import instagram6 from '@/assets/instagram-6.png';

const instagramPosts = [
  { id: 1, alt: 'Beach day sunscreen', image: instagram1 },
  { id: 2, alt: 'Skincare flat lay', image: instagram2 },
  { id: 3, alt: 'Applying sunscreen', image: instagram3 },
  { id: 4, alt: 'Morning routine', image: instagram4 },
  { id: 5, alt: 'Skincare ritual', image: instagram5 },
  { id: 6, alt: 'Product showcase', image: instagram6 },
];

export function InstagramSection() {
  return (
    <section className="py-16 md:py-24 bg-pink-50/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="text-center mb-10"
        >
          <a
            href="https://www.instagram.com/aluune_official/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
          >
            <Instagram className="h-5 w-5" />
            <span className="font-serif text-xl">@aluune_official</span>
          </a>
          <p className="text-muted-foreground mt-2">
            Follow us for skincare tips, behind-the-scenes, and community love
          </p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={post.id}
              href="https://www.instagram.com/aluune_official/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative aspect-square bg-secondary/50 rounded-lg overflow-hidden"
            >
              <img
                src={post.image}
                alt={post.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Instagram className="h-6 w-6 text-primary-foreground" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
