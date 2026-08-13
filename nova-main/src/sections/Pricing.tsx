import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, RotateCcw, ShoppingCart, Star } from 'lucide-react';
import {
  MODELS,
  FINISHES,
  STORAGE,
  PROTECTION,
} from '@/lib/constants';
import { useProduct } from '@/lib/product-context';
import { formatPrice } from '@/utils/pricing';
import { track } from '@/services/analytics';
import { paymentProvider } from '@/services/payment';
import SpotlightCard from '@/components/ui/SpotlightCard';
import MagneticButton from '@/components/ui/MagneticButton';
import type { ModelId, FinishId, StorageId, ProtectionId } from '@/types';

export default function Pricing() {
  const {
    model,
    finish,
    storage,
    protection,
    setModel,
    setFinish,
    setStorage,
    setProtection,
    breakdown,
  } = useProduct();

  const [displayPrice, setDisplayPrice] = useState(breakdown.total);
  const [purchasing, setPurchasing] = useState(false);
  const [purchaseMsg, setPurchaseMsg] = useState<string | null>(null);

  // Animated price transition
  useEffect(() => {
    const start = displayPrice;
    const end = breakdown.total;
    if (start === end) return;

    const duration = 400;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayPrice(Math.round(start + (end - start) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [breakdown.total]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePurchase = async () => {
    setPurchasing(true);
    track('purchase_clicked', {
      product: breakdown.model.name,
      finish: breakdown.finish.name,
      storage: breakdown.storage.label,
      accessories: breakdown.protection.label,
      total: breakdown.total,
    });

    const result = await paymentProvider.createCheckoutSession({
      product: breakdown.model.name,
      variant: breakdown.model.id,
      finish: breakdown.finish.name,
      storage: breakdown.storage.label,
      accessories: breakdown.protection.label,
      quantity: 1,
      total: breakdown.total,
    });

    if (result.success && result.url) {
      window.open(result.url, '_blank', 'noopener,noreferrer');
      setPurchaseMsg(result.message ?? null);
    } else {
      setPurchaseMsg(result.message ?? 'Something went wrong. Please try again.');
    }
    setPurchasing(false);
  };

  return (
    <section
      id="pricing"
      className="relative py-32"
      aria-label="Pricing"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-ink-900 to-black" />
      <div
        className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(6,184,230,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="eyebrow mb-4 block">Pricing</span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-gradient md:text-6xl">
            Choose your NOVA ONE.
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-lg text-ink-400">
            Configure your model, finish, storage, and protection. The price updates instantly.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {MODELS.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SpotlightCard
                className={`relative h-full overflow-hidden rounded-3xl p-8 transition-all duration-300 ${
                  model === m.id
                    ? 'border-volt-500/50 bg-volt-500/5 glass'
                    : 'glass hover:border-white/20 hover:bg-white/[0.06]'
                }`}
              >
                {m.recommended && (
                  <div className="absolute right-6 top-6 flex items-center gap-1 rounded-full bg-volt-500/20 px-3 py-1">
                    <Star size={12} className="text-volt-300" />
                    <span className="text-xs text-volt-300">Recommended</span>
                  </div>
                )}
                <h3 className="font-display text-xl font-bold text-white">{m.name}</h3>
                <p className="mt-1 text-sm text-ink-400">{m.tagline}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold text-gradient">
                    {formatPrice(m.price)}
                  </span>
                  <span className="text-sm text-ink-500">one-time</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-ink-300">
                      <Check size={14} className="text-volt-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setModel(m.id as ModelId)}
                  className={`mt-8 w-full rounded-full py-3 text-sm font-medium transition-all ${
                    model === m.id
                      ? 'bg-volt-500 text-ink-950'
                      : 'glass text-white hover:bg-white/10'
                  }`}
                >
                  {model === m.id ? 'Selected' : 'Select'}
                </button>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Configurator */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <SpotlightCard className="glass-strong overflow-hidden rounded-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: Options */}
              <div className="p-8 md:p-10">
                <h3 className="mb-8 font-display text-2xl font-semibold text-white">
                  Configure
                </h3>

                {/* Finish */}
                <OptionGroup label="Finish">
                  {FINISHES.map((f) => (
                    <OptionChip
                      key={f.id}
                      label={f.name}
                      subLabel={f.price > 0 ? `+${formatPrice(f.price)}` : 'Included'}
                      selected={finish === f.id}
                      onClick={() => setFinish(f.id as FinishId)}
                    >
                      <div
                        className="h-6 w-6 rounded-full border border-white/20"
                        style={{ background: f.swatch }}
                      />
                    </OptionChip>
                  ))}
                </OptionGroup>

                {/* Storage */}
                <OptionGroup label="Storage">
                  {STORAGE.map((s) => (
                    <OptionChip
                      key={s.id}
                      label={s.label}
                      subLabel={s.price > 0 ? `+${formatPrice(s.price)}` : 'Included'}
                      selected={storage === s.id}
                      onClick={() => setStorage(s.id as StorageId)}
                    />
                  ))}
                </OptionGroup>

                {/* Protection */}
                <OptionGroup label="Protection">
                  {PROTECTION.map((p) => (
                    <OptionChip
                      key={p.id}
                      label={p.label}
                      subLabel={p.price > 0 ? `+${formatPrice(p.price)}` : 'Included'}
                      selected={protection === p.id}
                      onClick={() => setProtection(p.id as ProtectionId)}
                    />
                  ))}
                </OptionGroup>

                {/* Reset */}
                <button
                  onClick={() => {
                    setModel('nova-one-pro');
                    setFinish('obsidian');
                    setStorage('256gb');
                    setProtection('none');
                  }}
                  className="mt-6 flex items-center gap-2 text-xs text-ink-500 transition-colors hover:text-ink-300"
                >
                  <RotateCcw size={12} />
                  Reset configuration
                </button>
              </div>

              {/* Right: Summary */}
              <div className="border-t border-white/10 p-8 md:p-10 lg:border-l lg:border-t-0">
                <h3 className="mb-8 font-display text-2xl font-semibold text-white">
                  Summary
                </h3>

                <div className="space-y-4">
                  <SummaryRow label="Model" value={breakdown.model.name} />
                  <SummaryRow label="Finish" value={breakdown.finish.name} />
                  <SummaryRow label="Storage" value={breakdown.storage.label} />
                  <SummaryRow label="Protection" value={breakdown.protection.label} />
                </div>

                <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-ink-400">Total</span>
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={displayPrice}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="font-display text-4xl font-bold text-gradient-volt"
                    >
                      {formatPrice(displayPrice)}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <div className="mt-8">
                  <MagneticButton
                    onClick={handlePurchase}
                    className="w-full"
                    ariaLabel={`Buy ${breakdown.model.name}`}
                  >
                    <ShoppingCart size={16} />
                    {purchasing ? 'Processing...' : `Buy ${breakdown.model.name}`}
                  </MagneticButton>
                </div>

                <AnimatePresence>
                  {purchaseMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 rounded-xl border border-volt-500/20 bg-volt-500/5 p-4 text-xs text-ink-300"
                    >
                      {purchaseMsg}
                    </motion.div>
                  )}
                </AnimatePresence>

                <p className="mt-6 text-xs text-ink-600">
                  {paymentProvider.isConfigured
                    ? 'Secure checkout powered by your configured payment provider.'
                    : 'Demo checkout — no payment will be processed. Connect a provider to enable real purchases.'}
                </p>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Sub-components ────────────────────────────────────────

function OptionGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <span className="mb-3 block text-xs font-medium uppercase tracking-wider text-ink-500">
        {label}
      </span>
      <div className="flex flex-wrap gap-3">{children}</div>
    </div>
  );
}

function OptionChip({
  label,
  subLabel,
  selected,
  onClick,
  children,
}: {
  label: string;
  subLabel: string;
  selected: boolean;
  onClick: () => void;
  children?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 transition-all duration-200 ${
        selected
          ? 'border-volt-500/50 bg-volt-500/10'
          : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.08]'
      }`}
    >
      {children}
      <div className="text-left">
        <div className={`text-sm ${selected ? 'text-white' : 'text-ink-200'}`}>
          {label}
        </div>
        <div className="text-xs text-ink-500">{subLabel}</div>
      </div>
    </button>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-ink-400">{label}</span>
      <span className="text-sm font-medium text-white">{value}</span>
    </div>
  );
}
