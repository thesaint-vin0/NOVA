import { motion } from 'framer-motion';
import { Check, Minus, Sparkles } from 'lucide-react';
import { COMPARISON, HOTSPOTS } from '@/lib/constants';
import { useProduct } from '@/lib/product-context';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { track } from '@/services/analytics';

export default function Technology() {
  const { activeHotspot, setActiveHotspot } = useProduct();

  return (
    <section
      id="technology"
      className="relative py-32"
      aria-label="Technology"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-ink-900 to-black" />
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="relative z-10 section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <span className="eyebrow mb-4 block">Technology</span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-gradient md:text-6xl">
            Why NOVA ONE?
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-ink-400">
            A single device that replaces the scattered productivity setup you've been tolerating.
          </p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <SpotlightCard className="glass overflow-hidden rounded-3xl">
            <div className="grid grid-cols-3 gap-px bg-white/5">
              {/* Header row */}
              <div className="bg-ink-900/80 p-6">
                <span className="text-xs uppercase tracking-wider text-ink-500">Feature</span>
              </div>
              <div className="bg-ink-900/80 p-6 text-center">
                <span className="font-display text-sm font-semibold text-volt-300">NOVA ONE</span>
              </div>
              <div className="bg-ink-900/80 p-6 text-center">
                <span className="text-sm text-ink-500">Traditional Setup</span>
              </div>

              {/* Data rows */}
              {COMPARISON.map((row, i) => (
                <ComparisonRow key={row.feature} {...row} index={i} />
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Hotspot info cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20"
        >
          <h3 className="mb-8 text-center font-display text-2xl font-semibold text-white">
            Explore every detail
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOTSPOTS.map((spot, i) => (
              <motion.button
                key={spot.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => {
                  track('hotspot_clicked', { hotspot: spot.id });
                  setActiveHotspot(activeHotspot === spot.id ? null : spot.id);
                }}
                className={`glass rounded-2xl p-6 text-left transition-all duration-300 ${
                  activeHotspot === spot.id
                    ? 'border-volt-500/50 bg-volt-500/5'
                    : 'hover:border-white/20 hover:bg-white/[0.06]'
                }`}
              >
                <span className="text-xs font-medium text-volt-300">{spot.label}</span>
                <h4 className="mt-3 font-display text-lg font-semibold text-white">
                  {spot.title}
                </h4>
                <p className="mt-2 text-sm text-ink-400">{spot.description}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Hotspot detail panel */}
        <ActiveHotspotDetail />
      </div>
    </section>
  );
}

// ─── Comparison Row ────────────────────────────────────────

function ComparisonRow({
  feature,
  nova,
  traditional,
  index,
}: {
  feature: string;
  nova: boolean | string;
  traditional: boolean | string;
  index: number;
}) {
  return (
    <>
      <div
        className={`p-6 ${index % 2 === 0 ? 'bg-ink-950/40' : 'bg-ink-900/40'}`}
      >
        <span className="text-sm text-ink-200">{feature}</span>
      </div>
      <div
        className={`flex items-center justify-center p-6 ${
          index % 2 === 0 ? 'bg-ink-950/40' : 'bg-ink-900/40'
        }`}
      >
        {nova === true ? (
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-volt-500/20">
            <Check size={16} className="text-volt-300" />
          </div>
        ) : (
          <span className="text-sm text-volt-300">{nova}</span>
        )}
      </div>
      <div
        className={`flex items-center justify-center p-6 ${
          index % 2 === 0 ? 'bg-ink-950/40' : 'bg-ink-900/40'
        }`}
      >
        {traditional === false ? (
          <Minus size={16} className="text-ink-600" />
        ) : (
          <span className="text-sm text-ink-500">{traditional}</span>
        )}
      </div>
    </>
  );
}

// ─── Active Hotspot Detail ─────────────────────────────────

function ActiveHotspotDetail() {
  const { activeHotspot, setActiveHotspot } = useProduct();

  if (!activeHotspot) return null;

  const spot = HOTSPOTS.find((h) => h.id === activeHotspot);
  if (!spot) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-24 left-1/2 z-30 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 md:bottom-8"
    >
      <div className="glass-strong rounded-2xl p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium text-volt-300">{spot.label}</span>
          <button
            onClick={() => setActiveHotspot(null)}
            className="text-ink-500 transition-colors hover:text-white"
            aria-label="Close detail"
          >
            <Minus size={16} />
          </button>
        </div>
        <h4 className="font-display text-xl font-bold text-white">{spot.title}</h4>
        <p className="mt-2 text-sm text-ink-300">{spot.description}</p>
        <div className="mt-4 flex items-center gap-2 text-xs text-volt-300">
          <Sparkles size={14} />
          <span>Interact with the 3D model to explore more</span>
        </div>
      </div>
    </motion.div>
  );
}
