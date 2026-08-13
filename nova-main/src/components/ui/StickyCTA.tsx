import { motion, AnimatePresence } from 'framer-motion';
import { useScrolledPast } from '@/hooks/useScrolledPast';
import { useProduct } from '@/lib/product-context';
import { formatPrice } from '@/utils/pricing';
import { track } from '@/services/analytics';
import MagneticButton from '@/components/ui/MagneticButton';

export default function StickyCTA() {
  const past = useScrolledPast(700);
  const { breakdown } = useProduct();

  return (
    <AnimatePresence>
      {past && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
        >
          <div className="glass-strong flex items-center justify-between gap-3 rounded-2xl px-5 py-3 shadow-2xl">
            <div className="flex flex-col">
              <span className="font-display text-sm font-semibold text-white">
                NOVA ONE
              </span>
              <span className="text-xs text-ink-400">
                From {formatPrice(breakdown.model.price)}
              </span>
            </div>
            <MagneticButton
              onClick={() => {
                track('configure_clicked', { source: 'sticky_cta' });
                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
              }}
              ariaLabel="Configure your NOVA ONE"
              className="text-xs"
            >
              Configure yours
            </MagneticButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
