import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed left-0 top-0 z-50 h-0.5 w-full"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-volt-500 to-volt-300 origin-left"
        style={{ scaleX: progress }}
      />
    </div>
  );
}
