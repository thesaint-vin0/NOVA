import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { STORY_SECTIONS, NARRATIVE_LINES } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface StoryProps {
  scrollProgress: number;
  sectionIndex: number;
}

export default function Story({ scrollProgress, sectionIndex }: StoryProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [activeNarrative, setActiveNarrative] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Narrative line transitions
  const narrativeProgress = useTransform(scrollYProgress, [0.3, 0.9], [0, 1]);

  useEffect(() => {
    const unsub = narrativeProgress.on('change', (v) => {
      const idx = Math.min(
        Math.floor(v * NARRATIVE_LINES.length),
        NARRATIVE_LINES.length - 1,
      );
      setActiveNarrative(idx);
    });
    return () => unsub();
  }, [narrativeProgress]);

  // Background opacity shift
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.3, 0]);

  return (
    <section
      ref={containerRef}
      id="story"
      className="relative h-[400vh] w-full"
      aria-label="The NOVA ONE story"
    >
      {/* Pinned viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Dynamic background */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: reduced ? 0 : bgOpacity,
            background:
              'radial-gradient(ellipse at center, rgba(6,184,230,0.08) 0%, transparent 60%)',
          }}
        />
        <div className="absolute inset-0 bg-grid opacity-20" />

        {/* Layout: text left, 3D space right (product is rendered in App overlay) */}
        <div className="relative z-10 flex h-full items-center">
          <div className="section-container grid h-full grid-cols-1 gap-8 py-20 md:grid-cols-2">
            {/* Left: Story sections */}
            <div className="flex flex-col justify-center">
              {STORY_SECTIONS.map((section, i) => (
                <StoryBlock
                  key={i}
                  section={section}
                  index={i}
                  active={sectionIndex === i}
                  reduced={reduced}
                />
              ))}
            </div>

            {/* Right: Narrative overlay (visible on mobile, product on desktop) */}
            <div className="flex items-center justify-center">
              <div className="relative h-full w-full">
                {/* Narrative text that cycles */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {NARRATIVE_LINES.map((line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{
                        opacity: activeNarrative === i ? 1 : 0,
                        y: activeNarrative === i ? 0 : 30,
                      }}
                      transition={{ duration: 0.6 }}
                      className="absolute max-w-xs text-center font-display text-2xl font-medium text-ink-200 md:text-3xl"
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress dots */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {STORY_SECTIONS.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-500 ${
                sectionIndex === i
                  ? 'w-8 bg-volt-400'
                  : 'w-2 bg-ink-600'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Story block ───────────────────────────────────────────

function StoryBlock({
  section,
  index,
  active,
  reduced,
}: {
  section: (typeof STORY_SECTIONS)[number];
  index: number;
  active: boolean;
  reduced: boolean;
}) {
  return (
    <div
      className={`absolute transition-all duration-700 ${
        active
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
      style={{ transition: reduced ? 'none' : undefined }}
    >
      <span className="eyebrow mb-3 block">{section.eyebrow}</span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
        {section.title}
      </h2>
      <p className="mt-4 max-w-md text-base text-ink-400 md:text-lg">
        {section.body}
      </p>
      <div className="mt-6 text-sm text-ink-600">
        {String(index + 1).padStart(2, '0')} / {String(STORY_SECTIONS.length).padStart(2, '0')}
      </div>
    </div>
  );
}
