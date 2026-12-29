import type { Transition, Variants } from 'motion/react';

/**
 * Midnight Blue / Steel Blue Motion Presets
 * Inspired by high-craft editorial agency motion: decisive entry, silky settle.
 */

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_SNAPPY = [0.16, 1, 0.3, 1] as const;

export const SPRING_MAGNETIC: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 20,
  mass: 0.6,
};

export const SPRING_PILL: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const scaleRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    y: 16,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.68,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const VIEWPORT_ONCE = {
  once: true,
  margin: '-64px 0px',
} as const;
