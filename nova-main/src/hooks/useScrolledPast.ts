import { useEffect, useState } from 'react';

/**
 * Returns true once the user has scrolled past the given threshold (px).
 * Used to reveal the sticky CTA bar.
 */
export function useScrolledPast(threshold = 600): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > threshold);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return past;
}
