import { ArrowDownRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { EASE_EDITORIAL, fadeUpVariants, staggerContainerVariants } from '../motion/presets';
import { useSmoothScroll } from '../motion/SmoothScrollProvider';

const DESIGN_TOKENS = [
  { label: 'Deep Midnight', hex: '#101820' },
  { label: 'Slate Navy', hex: '#192A36' },
  { label: 'Steel Blue', hex: '#263B4A' },
  { label: 'Muted Ice Blue', hex: '#A9C6D8' },
  { label: 'Soft Sky', hex: '#D0E1EB' },
  { label: 'Cloud White', hex: '#F4F5F6' },
  { label: 'Muted Grey', hex: '#929DA5' },
] as const;

export function HeroFoundation() {
  const { scrollToSection } = useSmoothScroll();

  return (
    <section id="home" className="rn-hero" aria-labelledby="hero-heading">
      <Container>
        <motion.div
          className="rn-hero-grid"
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <div style={{ display: 'grid', gap: '1.75rem' }}>
            <motion.div variants={fadeUpVariants} custom={0}>
              <Badge accent dot>
                PHASE 01 · MIDNIGHT BLUE FOUNDATION
              </Badge>
            </motion.div>

            <motion.h1
              id="hero-heading"
              className="rn-hero-title"
              variants={fadeUpVariants}
              custom={0.08}
            >
              Creative{' '}
              <span className="font-serif-italic" style={{ color: 'var(--rn-accent-secondary)' }}>
                engineering
              </span>
              <br />
              with agency{' '}
              <span style={{ color: 'var(--rn-accent-primary)' }}>precision.</span>
            </motion.h1>

            <motion.p
              className="rn-hero-subtitle"
              variants={fadeUpVariants}
              custom={0.16}
            >
              Personal portfolio architecture for Shreya Gupta — crafted on the
              Midnight Blue / Steel Blue design system with GPU-composited motion,
              smooth inertial scroll, and modular section foundations.
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              custom={0.24}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}
            >
              <Button
                variant="primary"
                magnetic
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#projects');
                }}
              >
                <span>Explore Planned Sections</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                magnetic
                href="#nyra"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#nyra');
                }}
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>NYRA AI Preview</span>
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.22, ease: EASE_EDITORIAL }}
          >
            <SurfaceCard>
              <div style={{ display: 'grid', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="rn-section-eyebrow">System Palette</span>
                  <span className="rn-section-index">RN / 01</span>
                </div>

                <div style={{ display: 'grid', gap: '0.65rem' }}>
                  {DESIGN_TOKENS.map((token) => (
                    <div
                      key={token.label}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingBlock: '0.45rem',
                        borderBlockEnd: '1px solid var(--rn-border)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <span
                          aria-hidden="true"
                          style={{
                            inlineSize: '1.1rem',
                            blockSize: '1.1rem',
                            borderRadius: '0.35rem',
                            backgroundColor: token.hex,
                            border: '1px solid var(--rn-border-strong)',
                          }}
                        />
                        <span style={{ fontSize: 'var(--rn-text-sm)' }}>{token.label}</span>
                      </div>
                      <span
                        className="font-mono-tech"
                        style={{ fontSize: 'var(--rn-text-xs)', color: 'var(--rn-text-muted)' }}
                      >
                        {token.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </SurfaceCard>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
