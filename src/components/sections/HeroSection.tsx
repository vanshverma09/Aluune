import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import hero1 from '@/assets/1hero.png';
import hero2 from '@/assets/2hero.jpeg';
import heroimg3 from '@/assets/heroimg3.jpeg';
import heroimg4 from '@/assets/heroimg4.jpeg';
import mobile1 from '@/assets/1Mobile.png';
import mobile2 from '@/assets/2Mobile.jpeg';
import mobile3 from '@/assets/mobileimg3.jpeg';
import mobile4 from '@/assets/4Mobile.jpeg';
import { useEffect, useMemo, useState } from 'react';

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const slides = useMemo(
    () => [
      {
        id: 'hero-1',
        image: hero1,
        mobileImage: mobile1,
        badge: 'Heritage of Beauty • Premium Collection',
        heading: (
          <>
            Discover Radiant
            <br />
            Skin Care
          </>
        ),
        subtext:
          'Experience the perfect blend of tradition and innovation. Our heritage-inspired formulas nurture your skin with nature\'s finest ingredients.',
        primaryCta: { label: 'Shop Collection', to: '/shop' },
        secondaryCta: { label: 'Our Story', to: '/story' },
      },
      {
        id: 'hero-2',
        image: hero2,
        mobileImage: mobile2,
        badge: 'New Launch • Hydration Essentials',
        heading: (
          <>
            Nourish, Protect,
            <br />
            Glow
          </>
        ),
        subtext:
          'Luxurious moisturizers and serums crafted with ancient wisdom. Deep hydration meets modern science for radiant, healthy skin.',
        primaryCta: { label: 'Explore Now', to: '/shop' },
        secondaryCta: { label: 'Learn More', to: '/about' },
      },
      {
        id: 'hero-3',
        image: heroimg3,
        mobileImage: mobile3,
        badge: 'Limited Time • Special Care',
        heading: (
          <>
            Calm & Restore
            <br />
            Your Skin
          </>
        ),
        subtext:
          'Gentle formulations for sensitive skin to soothe and restore balance with natural actives.',
        primaryCta: { label: 'Shop Now', to: '/shop' },
        secondaryCta: { label: 'Learn More', to: '/about' },
      },
      {
        id: 'hero-4',
        image: heroimg4,
        mobileImage: mobile4,
        badge: 'Best Seller • Top Picks',
        heading: (
          <>
            Glow Naturally
            <br />
            Everyday
          </>
        ),
        subtext:
          'Customer favorites curated for everyday radiance and nourishment.',
        primaryCta: { label: 'View Bestsellers', to: '/shop' },
        secondaryCta: { label: 'Why Aluune?', to: '/about' },
      },
    ],
    []
  );

  const active = slides[activeIndex];

  // Navigate to previous slide
  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Navigate to next slide
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  // Auto-rotate slides
  useEffect(() => {
    if (isHovering) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isHovering, slides.length]);

  return (
    <section
      className="relative w-full overflow-hidden bg-background"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Desktop fullscreen background image */}
      <AnimatePresence mode="sync">
        <motion.img
          key={`${active.id}-desktop`}
          src={active.image}
          alt="aluune hero campaign"
          className="hidden md:block absolute inset-0 h-full w-full object-cover object-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          loading={activeIndex === 0 ? 'eager' : 'lazy'}
        />
      </AnimatePresence>

      {/* Mobile slideshow - completely separate from desktop grid */}
      <div className="md:hidden w-full">
        <div className="w-full mx-auto">
          {/* Mobile image container with navigation arrows */}
          <div className="relative w-full overflow-hidden bg-black">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${active.id}-mobile`}
                src={active.mobileImage}
                alt="aluune mobile slide"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '4 / 5' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatePresence>

            {/* Left Navigation Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 active:scale-95 transition-all duration-200 shadow-lg"
            >
              <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
            </button>

            {/* Right Navigation Arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 active:scale-95 transition-all duration-200 shadow-lg"
            >
              <ChevronRight className="w-5 h-5 text-white" strokeWidth={2.5} />
            </button>

            {/* Slide indicator dots - minimal, bottom center */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/30 backdrop-blur-md">
              {slides.map((s, i) => (
                <div
                  key={s.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Mobile hero content - directly after image */}
          <motion.div
            key={`${active.id}-mobile-content`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="px-6 py-8 bg-white"
          >
            <div className="max-w-xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-foreground/70 border border-border/50 rounded-sm">
                {active.badge}
              </span>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-medium leading-tight text-foreground">
                {active.heading}
              </h2>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {active.subtext}
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <Button size="lg" asChild className="w-full h-12 text-base">
                  <Link to={active.primaryCta.to} className="flex items-center justify-center">
                    {active.primaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="w-full h-12 text-base">
                  <Link to={active.secondaryCta.to} className="flex items-center justify-center">
                    {active.secondaryCta.label}
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Desktop content container */}
      <div className="hidden md:block container relative z-10">
        <div className="grid min-h-screen items-center gap-10 pb-16 pt-32 lg:grid-cols-[1fr_1fr]">
          {/* Left side empty for desktop images */}
          <div className="hidden lg:block" />

          {/* Desktop hero content with blur background */}
          <motion.div
            key={`${active.id}-desktop-content`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="text-left max-w-xl lg:ml-auto p-8 rounded-2xl bg-background/20 backdrop-blur-2xl shadow-2xl border border-white/15"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white border border-white/20 rounded-sm bg-white/10 backdrop-blur-md">
              {active.badge}
            </span>

            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-tight md:text-5xl lg:text-6xl text-white">
              {active.heading}
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 md:text-lg">
              {active.subtext}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <Button
                  size="lg"
                  className="h-12 px-8 text-base shadow-lg hover:shadow-xl transition-all duration-300"
                  asChild
                >
                  <Link to={active.primaryCta.to} className="group/btn">
                    {active.primaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-base border-border bg-background/60 backdrop-blur-sm hover:bg-background hover:shadow-lg transition-all duration-300"
                  asChild
                >
                  <Link to={active.secondaryCta.to}>{active.secondaryCta.label}</Link>
                </Button>
              </motion.div>
            </div>

            {/* Desktop dots */}
            <div className="mt-10 flex items-center gap-2">
              {slides.map((s, i) => (
                <motion.button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActiveIndex(i)}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  className="h-2.5 w-2.5 rounded-full border border-border bg-background/60 backdrop-blur-sm transition-all hover:bg-background/80"
                  style={{
                    opacity: i === activeIndex ? 1 : 0.5,
                    transform: i === activeIndex ? 'scale(1.2)' : 'scale(1)',
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}