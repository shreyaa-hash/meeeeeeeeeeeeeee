import { ArrowDownRight, ArrowUpRight, Compass, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { EASE_EDITORIAL, fadeUpVariants, staggerContainerVariants } from '../motion/presets';
import { useSmoothScroll } from '../motion/SmoothScrollProvider';

export function Hero() {
  const { scrollToSection } = useSmoothScroll();
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgTextY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const floatLeftY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const floatRightY = useTransform(scrollYProgress, [0, 1], [0, -48]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="rn-hero-stage"
      aria-labelledby="hero-heading"
    >
      {/* Background Oversized Editorial Typography + Orbital Depth */}
      <motion.div
        className="rn-hero-bg-layer"
        style={prefersReducedMotion ? undefined : { y: bgTextY }}
        aria-hidden="true"
      >
        <div className="rn-hero-orbit rn-hero-orbit--outer" />
        <div className="rn-hero-orbit rn-hero-orbit--inner" />
        <span className="rn-hero-ghost-word">SHREYA</span>
        <span className="rn-hero-ghost-word rn-hero-ghost-word--accent">GUPTA</span>
      </motion.div>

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
              CREATIVE DEVELOPER · DIGITAL ENGINEER
            </Badge>
          </motion.div>

          <motion.div
            variants={fadeUpVariants}
            custom={0.08}
            className="rn-hero-edition"
          >
            <span className="font-mono-tech">PORTFOLIO / 01</span>
            <span className="rn-hero-divider" aria-hidden="true" />
            <span className="font-serif-italic" style={{ color: 'var(--rn-accent-secondary)', fontSize: 'var(--rn-text-base)' }}>
              Midnight Blue Edition
            </span>
          </motion.div>
        </motion.div>

        {/* Main Layered Stage: Left Intro | Centered Large Portrait Cutout | Right Floating Card */}
        <div className="rn-hero-composition">
          {/* Left Column: Headline + Animated Introduction + CTAs */}
          <motion.div
            className="rn-hero-intro"
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            style={prefersReducedMotion ? undefined : { y: floatLeftY }}
          >
            <motion.h1
              id="hero-heading"
              className="rn-hero-headline"
              variants={fadeUpVariants}
              custom={0.12}
            >
              Building intelligent
              <br />
              <span className="font-serif-italic rn-hero-headline-serif rn-hero-headline-accent">
                digital experiences.
              </span>
            </motion.h1>

            <motion.p
              className="rn-hero-lead"
              variants={fadeUpVariants}
              custom={0.22}
            >
              I&apos;m Shreya Gupta — a Full-Stack Developer passionate about
              AI-powered applications, problem-solving and building products
              that make an impact.
            </motion.p>

            <motion.div
              className="rn-hero-cta-row"
              variants={fadeUpVariants}
              custom={0.32}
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

          {/* Center Column: LARGE Head-to-Waist Portrait Cutout */}
          <motion.div
            className="rn-hero-portrait-wrap"
            style={prefersReducedMotion ? undefined : { y: portraitY }}
          >
            {/* Studio Rim Halo */}
            <div className="rn-hero-portrait-halo" aria-hidden="true" />

            {/* Floating Decorative Chips around Portrait */}
            <motion.div
              className="rn-hero-float-chip rn-hero-float-chip--top"
              initial={{ opacity: 0, y: 14, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE_EDITORIAL }}
              whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.03 }}
            >
              <Sparkles size={13} style={{ color: 'var(--rn-accent-secondary)' }} aria-hidden="true" />
              <span>Interactive Motion</span>
            </motion.div>

            <motion.div
              className="rn-hero-portrait-frame"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
              }
              transition={{ duration: 1.05, delay: 0.14, ease: EASE_EDITORIAL }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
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

              {/* Bottom Seamless Waist Fade */}
              <div className="rn-hero-portrait-fade" aria-hidden="true" />
            </motion.div>
          </motion.div>

          {/* Right Column: Floating Decorative Agency Details */}
          <motion.div
            className="rn-hero-aside"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: EASE_EDITORIAL }}
            style={prefersReducedMotion ? undefined : { y: floatRightY }}
          >
            <div className="rn-hero-craft-card">
              <div className="rn-hero-craft-head">
                <span className="rn-section-eyebrow">Discipline</span>
                <Compass
                  size={16}
                  className="rn-hero-compass"
                  aria-hidden="true"
                />
              </div>

              <p className="rn-hero-craft-title">
                Full-Stack Development &amp; AI Innovation
              </p>

              <div className="rn-hero-craft-tags">
                <span className="rn-hero-tag">Full-Stack Development</span>
                <span className="rn-hero-tag">AI / ML &amp; Generative AI</span>
                <span className="rn-hero-tag">DSA &amp; Problem Solving</span>
              </div>
            </div>

            <a
              href="#projects"
              className="rn-hero-scroll-cue"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#projects');
              }}
            >
              <span className="rn-hero-scroll-line" aria-hidden="true" />
              <span className="font-mono-tech">SCROLL TO EXPLORE</span>
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
