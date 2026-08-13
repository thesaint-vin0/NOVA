import { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { ProductProvider } from '@/lib/product-context';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useReducedMotion } from '@/hooks/useReducedMotion';

import Navigation from '@/components/navigation/Navigation';
import ScrollProgress from '@/components/ui/ScrollProgress';
import StickyCTA from '@/components/ui/StickyCTA';

import Hero from '@/sections/Hero';
import Story from '@/sections/Story';
import Features from '@/sections/Features';
import Technology from '@/sections/Technology';
import Testimonials from '@/sections/Testimonials';
import Pricing from '@/sections/Pricing';
import FinalCTA from '@/sections/FinalCTA';

// Lazy-load the 3D canvas so it doesn't block initial paint
const ProductCanvas = lazy(() => import('@/components/product/ProductCanvas'));

function AppContent() {
  const scrollProgress = useScrollProgress();
  const reduced = useReducedMotion();

  const [isMobile, setIsMobile] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [storySectionIndex, setStorySectionIndex] = useState(0);
  const [show3D, setShow3D] = useState(false);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Detect WebGL support
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setWebglSupported(!!gl);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  // Track which story section is active (for 3D camera + text)
  useEffect(() => {
    const total = 7; // STORY_SECTIONS.length
    const idx = Math.min(Math.floor(scrollProgress * total * 1.5), total - 1);
    setStorySectionIndex(Math.max(0, idx));
  }, [scrollProgress]);

  // Show 3D product during hero + story sections (first ~40% of page)
  useEffect(() => {
    setShow3D(scrollProgress < 0.35 || scrollProgress > 0.88);
  }, [scrollProgress]);

  const handleExplore = useCallback(() => {
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Calculate 3D product position based on scroll
  // Hero: centered, Story: shifts to right side, Final CTA: centered background
  const getProductStyle = useCallback((): React.CSSProperties => {
    const p = scrollProgress;

    // Default: centered in hero
    let left = '50%';
    let top = '50%';
    let width = '100%';
    let height = '100vh';
    let opacity = 1;
    let zIndex = 5;

    if (p < 0.05) {
      // Hero — full screen centered
      left = '50%';
      top = '50%';
    } else if (p < 0.35) {
      // Story — shift to right side
      const storyP = (p - 0.05) / 0.3; // 0-1 within story
      left = `${50 + storyP * 25}%`; // shift right
      top = '50%';
      opacity = 1;
    } else {
      // Between story and final CTA — hide
      opacity = 0;
      zIndex = -1;
    }

    // Final CTA — show as background
    if (p > 0.88) {
      opacity = 0.4;
      zIndex = 0;
      left = '50%';
      top = '50%';
    }

    return {
      position: 'fixed',
      left,
      top,
      width,
      height,
      transform: 'translate(-50%, -50%)',
      opacity: reduced ? 0.5 : opacity,
      zIndex,
      pointerEvents: opacity > 0 && p < 0.35 ? 'auto' : 'none',
      transition: reduced ? 'none' : 'opacity 0.5s ease, left 0.8s ease',
    };
  }, [scrollProgress, reduced]);

  return (
    <div className="relative min-h-screen bg-ink-950">
      <ScrollProgress />
      <Navigation />

      {/* 3D Product — fixed overlay that moves with scroll */}
      {webglSupported && show3D && (
        <div style={getProductStyle()} aria-hidden="true">
          <Suspense fallback={null}>
            <ProductCanvas
              scrollProgress={scrollProgress}
              sectionIndex={storySectionIndex}
              isMobile={isMobile}
            />
          </Suspense>
        </div>
      )}

      {/* WebGL fallback */}
      {!webglSupported && (
        <div className="fixed left-1/2 top-1/2 z-5 -translate-x-1/2 -translate-y-1/2">
          <div className="glass rounded-2xl p-8 text-center max-w-sm">
            <p className="text-ink-100 font-display text-lg mb-2">
              Your browser doesn't support the interactive 3D experience.
            </p>
            <p className="text-ink-400 text-sm">
              You can still explore the rest of the page in standard view.
            </p>
          </div>
        </div>
      )}

      {/* Page sections */}
      <main>
        <Hero onExplore={handleExplore} />
        <Story scrollProgress={scrollProgress} sectionIndex={storySectionIndex} />
        <Features />
        <Technology />
        <Testimonials />
        <Pricing />
        <FinalCTA />
      </main>

      <StickyCTA />
    </div>
  );
}

export default function App() {
  return (
    <ProductProvider>
      <AppContent />
    </ProductProvider>
  );
}
