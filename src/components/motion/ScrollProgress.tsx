import { useEffect, useRef } from 'react';

/**
 * ScrollProgress
 * Uses native CSS Scroll-Driven Animations (`animation-timeline: scroll()`)
 * when supported, with a lightweight passive scroll-listener fallback.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (supportsScrollTimeline || prefersReducedMotion) {
      return;
    }

    const updateProgress = () => {
      if (!barRef.current) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      barRef.current.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div
      ref={barRef}
      className="rn-scroll-progress"
      aria-hidden="true"
    />
  );
}
