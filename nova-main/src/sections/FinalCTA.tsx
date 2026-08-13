import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '@/lib/constants';
import { track } from '@/services/analytics';
import MagneticButton from '@/components/ui/MagneticButton';

export default function FinalCTA() {
  const handleClick = () => {
    track('hero_cta_clicked', { source: 'final_cta' });
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="final-cta"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      aria-label="Get NOVA ONE"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-ink-950 to-black" />
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(6,184,230,0.15) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 section-container flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="eyebrow mb-6 block"
        >
          {BRAND.productName}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display text-5xl font-bold tracking-tightest text-gradient md:text-7xl lg:text-8xl"
        >
          Your next workflow
          <br />
          starts here.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 max-w-xl text-lg text-ink-400 md:text-xl"
        >
          Meet {BRAND.productName}. Built to help you focus on what matters.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12"
        >
          <MagneticButton
            onClick={handleClick}
            ariaLabel="Get NOVA ONE"
            className="text-base"
          >
            Get NOVA ONE
            <ArrowRight size={18} />
          </MagneticButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-sm text-ink-600"
        >
          From $299 · One-time purchase · Free shipping
        </motion.p>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/5 py-8">
        <div className="section-container flex flex-col items-center justify-between gap-4 md:flex-row">
          <span className="font-display text-sm font-bold text-white">{BRAND.name}</span>
          <span className="text-xs text-ink-600">
            © 2026 {BRAND.name}. A fictional product for demonstration purposes.
          </span>
          <div className="flex gap-6">
            <button
              onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-xs text-ink-500 transition-colors hover:text-white"
            >
              Back to top
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}
