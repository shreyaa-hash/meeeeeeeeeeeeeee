import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollToSection: (target: string | HTMLElement) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToSection: (target) => {
    if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  },
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const previousScrollBehavior =
      document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    };
  }, []);

  const scrollToSection = useCallback((target: string | HTMLElement) => {
    const isHome = target === '#home';
    const element =
      typeof target === 'string' ? document.querySelector(target) : target;

    if (lenisRef.current) {
      if (isHome) {
        lenisRef.current.scrollTo(0, { duration: 1.05 });
        return;
      }
      if (element instanceof HTMLElement) {
        lenisRef.current.scrollTo(element, {
          offset: -76,
          duration: 1.05,
        });
        return;
      }
    }

    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    element?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollToSection }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
