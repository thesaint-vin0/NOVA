import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/constants';
import SpotlightCard from '@/components/ui/SpotlightCard';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-32"
      aria-label="Testimonials"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-ink-950 to-black" />

      <div className="relative z-10 section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <span className="eyebrow mb-4 block">Social Proof</span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-gradient md:text-6xl">
            Built for people who hate wasted time.
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className={i === 0 ? 'lg:col-span-2' : ''}
            >
              <SpotlightCard
                className="glass h-full rounded-3xl p-8 transition-all duration-500 hover:border-volt-500/20 hover:bg-white/[0.06]"
                spotlightColor="rgba(47, 208, 255, 0.08)"
              >
                <Quote size={28} className="mb-4 text-volt-500/40" />
                <p className="font-display text-lg text-ink-100 leading-relaxed">
                  "{t.quote}"
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-volt-500/30 to-volt-700/20 text-sm font-medium text-volt-200">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{t.name}</div>
                    <div className="text-xs text-ink-500">{t.role}</div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Demo disclaimer */}
        <p className="mt-12 text-center text-xs text-ink-600">
          Testimonials are fictional demo content for showcase purposes.
        </p>
      </div>
    </section>
  );
}
