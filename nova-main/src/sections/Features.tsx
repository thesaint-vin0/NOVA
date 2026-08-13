import { motion } from 'framer-motion';
import {
  Target,
  LayoutGrid,
  BrainCircuit,
  BatteryCharging,
  type LucideIcon,
} from 'lucide-react';
import { FEATURES } from '@/lib/constants';
import SpotlightCard from '@/components/ui/SpotlightCard';
import MagneticButton from '@/components/ui/MagneticButton';
import { track } from '@/services/analytics';

const ICONS: Record<string, LucideIcon> = {
  Target,
  LayoutGrid,
  BrainCircuit,
  BatteryCharging,
};

export default function Features() {
  return (
    <section
      id="features"
      className="relative py-32"
      aria-label="Features"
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
          <span className="eyebrow mb-4 block">Features</span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-gradient md:text-6xl">
            Engineered for your attention.
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-ink-400">
            Every feature exists to remove friction between you and your best work.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURES.map((feature, i) => {
            const Icon = ICONS[feature.icon] ?? Target;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <SpotlightCard className="glass h-full rounded-3xl p-8 transition-all duration-500 hover:border-volt-500/30 hover:bg-white/[0.06]">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-volt-500/10">
                    <Icon size={24} className="text-volt-300" />
                  </div>
                  <span className="eyebrow mb-3 block">{feature.eyebrow}</span>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-ink-400">{feature.body}</p>

                  {/* Decorative visual per feature */}
                  <div className="mt-8 h-px w-full bg-gradient-to-r from-volt-500/30 via-volt-500/10 to-transparent" />

                  {feature.id === 'focus' && <FocusVisual />}
                  {feature.id === 'workspace' && <WorkspaceVisual />}
                  {feature.id === 'intelligence' && <IntelligenceVisual />}
                  {feature.id === 'battery' && <BatteryVisual />}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Feature CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex justify-center"
        >
          <MagneticButton
            onClick={() => {
              track('configure_clicked', { source: 'features_cta' });
              document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
            }}
            variant="secondary"
            ariaLabel="Configure your NOVA ONE"
          >
            See it in action
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Feature visuals ───────────────────────────────────────

function FocusVisual() {
  return (
    <div className="mt-6 flex items-center gap-3">
      <div className="flex-1">
        <div className="h-2 rounded-full bg-ink-700">
          <motion.div
            className="h-full rounded-full bg-volt-400"
            initial={{ width: '0%' }}
            whileInView={{ width: '85%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </div>
        <span className="mt-1 block text-xs text-ink-500">Deep focus session</span>
      </div>
      <span className="font-display text-lg text-volt-300">85%</span>
    </div>
  );
}

function WorkspaceVisual() {
  const tools = ['Tasks', 'Notes', 'Timer', 'Calendar'];
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {tools.map((tool, i) => (
        <motion.span
          key={tool}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-ink-300"
        >
          {tool}
        </motion.span>
      ))}
    </div>
  );
}

function IntelligenceVisual() {
  return (
    <div className="mt-6 flex items-center gap-1">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="h-8 w-1 rounded-full bg-volt-500/40"
          initial={{ height: 4 }}
          whileInView={{ height: [4, 32, 8, 24, 4] }}
          viewport={{ once: true }}
          transition={{
            duration: 1.5,
            delay: i * 0.05,
            repeat: 0,
          }}
        />
      ))}
    </div>
  );
}

function BatteryVisual() {
  return (
    <div className="mt-6 flex items-center gap-3">
      <div className="relative h-6 w-24 rounded-md border-2 border-ink-600">
        <div className="absolute right-[-6px] top-1/2 h-3 w-1 -translate-y-1/2 rounded-r bg-ink-600" />
        <motion.div
          className="h-full rounded-sm bg-gradient-to-r from-volt-500 to-volt-300"
          initial={{ width: '0%' }}
          whileInView={{ width: '92%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </div>
      <span className="text-sm text-ink-400">Up to 24 hours</span>
    </div>
  );
}
