import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { InteractivePortraitStory } from '../components/hero/InteractivePortraitStory';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import {
  EASE_EDITORIAL,
  fadeUpVariants,
  staggerContainerVariants,
} from '../motion/presets';
import { useSmoothScroll } from '../motion/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const { scrollToSection } = useSmoothScroll();
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const trigger = {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      };

      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          y: 80,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: trigger,
        });
      }

      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          y: 36,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: trigger,
        });
      }

      if (introRef.current) {
        gsap.to(introRef.current, {
          y: -32,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: trigger,
        });
      }

      if (asideRef.current) {
        gsap.to(asideRef.current, {
          y: -44,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: trigger,
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      <section
        ref={heroRef}
        id="home"
        className="rn-hero-stage"
        aria-labelledby="hero-heading"
      >
        {/* Background Oversized Editorial Typography + Rose Noir Orbital Depth */}
        <div ref={bgLayerRef} className="rn-hero-bg-layer" aria-hidden="true">
          <div className="rn-hero-orbit rn-hero-orbit--outer" />
          <div className="rn-hero-orbit rn-hero-orbit--inner" />
          <span className="rn-hero-ghost-word">SHREYA</span>
          <span className="rn-hero-ghost-word rn-hero-ghost-word--accent">
            GUPTA
          </span>
        </div>

        <Container className="rn-hero-container">
          {/* Top Editorial Meta Strip */}
          <motion.div
            className="rn-hero-topbar"
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUpVariants} custom={0}>
              <Badge accent dot>
                CREATIVE DEVELOPER · FULL-STACK DEVELOPER · AI/ML ENTHUSIAST
              </Badge>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              custom={0.08}
              className="rn-hero-edition"
            >
              <span className="font-mono-tech">01 / OPENING SCENE</span>
              <span className="rn-hero-divider" aria-hidden="true" />
              <span
                className="font-serif-italic"
                style={{
                  color: 'var(--rn-accent-secondary)',
                  fontSize: 'var(--rn-text-base)',
                }}
              >
                Rose Noir Edition
              </span>
            </motion.div>
          </motion.div>

          {/* Main Layered Stage: Left Intro | Centered Interactive Portrait | Right Aside */}
          <div className="rn-hero-composition">
            <div ref={introRef} className="rn-hero-intro">
              <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                animate="visible"
                style={{ display: 'grid', gap: '1.25rem' }}
              >
                <motion.div variants={fadeUpVariants} custom={0.06}>
                  <span className="rn-hero-name-kicker">SHREYA GUPTA</span>
                </motion.div>

                <motion.h1
                  id="hero-heading"
                  className="rn-hero-headline"
                  variants={fadeUpVariants}
                  custom={0.16}
                >
                  Building digital experiences
                  <br />
                  <span className="font-serif-italic rn-hero-headline-serif rn-hero-headline-accent">
                    where engineering meets intelligence.
                  </span>
                </motion.h1>

                <motion.p
                  className="rn-hero-lead"
                  variants={fadeUpVariants}
                  custom={0.26}
                >
                  Creative Developer | Full-Stack Developer | AI/ML Enthusiast —
                  crafting software systems and intelligent products with
                  clarity, depth, and precision.
                </motion.p>

                <motion.div
                  className="rn-hero-cta-row"
                  variants={fadeUpVariants}
                  custom={0.36}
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
                    <span>View Selected Work</span>
                    <ArrowDownRight size={16} aria-hidden="true" />
                  </Button>

                  <Button
                    variant="secondary"
                    magnetic
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#contact');
                    }}
                  >
                    <span>Let’s Collaborate</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Button>
                </motion.div>
              </motion.div>
            </div>

            {/* Center Column: Interactive Portrait Gateway */}
            <div ref={portraitRef} className="rn-hero-portrait-wrap">
              <div className="rn-hero-portrait-halo" aria-hidden="true" />

              <motion.div
                className="rn-hero-float-chip rn-hero-float-chip--top"
                initial={{ opacity: 0, y: 14, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.45, ease: EASE_EDITORIAL }}
              >
                <Sparkles
                  size={13}
                  style={{ color: 'var(--rn-accent-secondary)' }}
                  aria-hidden="true"
                />
                <span>Engineering × AI</span>
              </motion.div>

              <button
                type="button"
                className="rn-hero-portrait-trigger"
                onClick={() => setIsStoryOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={isStoryOpen}
                aria-label="Explore my story — open interactive About Me experience"
              >
                <motion.div
                  className="rn-hero-portrait-frame"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          clipPath: 'inset(100% 0% 0% 0%)',
                          scale: 1.05,
                        }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          clipPath: 'inset(0% 0% 0% 0%)',
                          scale: isStoryOpen ? 1.04 : 1,
                        }
                  }
                  transition={{ duration: 0.95, delay: 0.12, ease: EASE_EDITORIAL }}
                >
                  <img
                    src="/Shreya.webp"
                    alt="Shreya Gupta portrait"
                    className="rn-hero-portrait-img"
                    width={1086}
                    height={1448}
                    decoding="async"
                    fetchPriority="high"
                  />

                  <div className="rn-hero-portrait-fade" aria-hidden="true" />
                </motion.div>

                <span className="rn-hero-explore-hint">
                  <span className="rn-hero-explore-dot" aria-hidden="true" />
                  <span>EXPLORE MY STORY</span>
                </span>
              </button>
            </div>

            {/* Right Column: Discipline & Scroll Cue */}
            <div ref={asideRef} className="rn-hero-aside">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.36, ease: EASE_EDITORIAL }}
                style={{
                  display: 'grid',
                  gap: '1.35rem',
                  justifyItems: 'inherit',
                }}
              >
                <div className="rn-hero-craft-card">
                  <div className="rn-hero-craft-head">
                    <span className="rn-section-eyebrow">FOCUS</span>
                  </div>

                  <p className="rn-hero-craft-title">
                    Full-Stack Systems &amp; Applied Intelligence
                  </p>

                  <div className="rn-hero-craft-tags">
                    <span className="rn-hero-tag">Full-Stack</span>
                    <span className="rn-hero-tag">Generative AI &amp; RAG</span>
                    <span className="rn-hero-tag">DSA</span>
                  </div>
                </div>

                <a
                  href="#about"
                  className="rn-hero-scroll-cue"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#about');
                  }}
                >
                  <span className="rn-hero-scroll-line" aria-hidden="true" />
                  <span className="font-mono-tech">SCROLL TO BEGIN</span>
                </a>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      <InteractivePortraitStory
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
      />
    </>
  );
}
