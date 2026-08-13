import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { BRAND } from '@/lib/constants';
import { track } from '@/services/analytics';
import MagneticButton from '@/components/ui/MagneticButton';

interface HeroProps {
  onExplore: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  const handlePrimaryCTA = () => {
    track('hero_cta_clicked');
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExplore = () => {
    track('product_explored');
    onExplore();
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-950 to-black" />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(6,184,230,0.15) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 section-container flex flex-col items-center text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="eyebrow mb-6 block">Introducing</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-display text-6xl font-bold tracking-tightest text-gradient sm:text-7xl md:text-8xl lg:text-9xl"
        >
          {BRAND.productName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 font-display text-xl text-ink-200 md:text-2xl"
        >
          {BRAND.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-4 max-w-xl text-base text-ink-400 md:text-lg"
        >
          {BRAND.heroSubtext}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton onClick={handlePrimaryCTA} ariaLabel="Get NOVA ONE">
            Get NOVA ONE
            <ArrowRight size={16} />
          </MagneticButton>
          <MagneticButton
            onClick={handleExplore}
            variant="secondary"
            ariaLabel="Explore the product"
          >
            Explore the product
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-1 text-ink-500"
        >
          <span className="text-xs tracking-wider">SCROLL</span>
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
