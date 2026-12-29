import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { fadeUpVariants, VIEWPORT_ONCE } from '../../motion/presets';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}
