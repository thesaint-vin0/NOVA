import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, BRAND } from '@/lib/constants';
import { track } from '@/services/analytics';
import MagneticButton from '@/components/ui/MagneticButton';
import { useScrolledPast } from '@/hooks/useScrolledPast';

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolledPast(50);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string, label: string) => {
    track('nav_link_clicked', { label });
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const handleConfigure = () => {
    track('configure_clicked', { source: 'nav' });
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-strong py-3 shadow-lg'
            : 'bg-transparent py-5'
        }`}
        aria-label="Main navigation"
      >
        <div className="section-container flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#hero', 'logo')}
            className="font-display text-xl font-bold tracking-tight text-white"
            aria-label="NOVA home"
          >
            {BRAND.name}
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href, link.label)}
                className="text-sm text-ink-300 transition-colors hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <MagneticButton
              onClick={handleConfigure}
              variant="secondary"
              ariaLabel="Configure your NOVA ONE"
              className="text-xs"
            >
              Configure
            </MagneticButton>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="text-white md:hidden"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-xl font-bold text-white">
                {BRAND.name}
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            <motion.div
              className="flex flex-col gap-2 px-6 pt-8"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.08 } },
              }}
            >
              {NAV_LINKS.map((link) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleNavClick(link.href, link.label)}
                  className="py-4 text-left font-display text-2xl font-medium text-ink-100 transition-colors hover:text-volt-300"
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div
                className="mt-6"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <MagneticButton
                  onClick={handleConfigure}
                  className="w-full"
                  ariaLabel="Configure your NOVA ONE"
                >
                  Configure yours
                </MagneticButton>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
