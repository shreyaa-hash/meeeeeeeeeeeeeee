import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { useRef } from 'react';
import { Reveal } from '../components/motion/Reveal';
import { Container } from '../components/ui/Container';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import {
  ABOUT_COPY,
  EDUCATION,
  IDENTITY_HIGHLIGHTS,
} from '../data/about';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const watermarkY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="rn-section rn-about-section"
      aria-labelledby="about-heading"
    >
      {/* Subtle decorative watermark typography */}
      <motion.span
        className="rn-about-watermark"
        style={shouldReduceMotion ? undefined : { y: watermarkY }}
        aria-hidden="true"
      >
        ABOUT
      </motion.span>

      <Container>
        <div className="rn-about-grid">
          {/* Left Asymmetric Editorial Column */}
          <div className="rn-about-narrative">
            <Reveal>
              <div className="rn-section-meta">
                <span className="rn-section-index">04 /</span>
                <span className="rn-section-eyebrow">{ABOUT_COPY.eyebrow}</span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 id="about-heading" className="rn-about-heading">
                {ABOUT_COPY.headingLine1}
                <br />
                <span className="font-serif-italic rn-about-heading-serif">
                  {ABOUT_COPY.headingLine2}
                </span>
              </h2>
            </Reveal>

            <div className="rn-about-copy">
              {ABOUT_COPY.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.12 + index * 0.06}>
                  <p className="rn-about-paragraph">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {/* Compact Editorial Education Timeline */}
            <Reveal delay={0.22}>
              <div
                className="rn-about-education"
                aria-label="Education details"
              >
                <div className="rn-about-edu-rail" aria-hidden="true">
                  <span className="rn-about-edu-dot" />
                  <span className="rn-about-edu-line" />
                </div>

                <div className="rn-about-edu-content">
                  <div className="rn-about-edu-meta">
                    <span className="rn-about-edu-badge">
                      <GraduationCap size={13} aria-hidden="true" />
                      <span>Education</span>
                    </span>
                    <span className="rn-about-edu-year">
                      Expected Graduation: {EDUCATION.expectedGraduation}
                    </span>
                  </div>

                  <h3 className="rn-about-edu-degree">{EDUCATION.degree}</h3>
                  <p className="rn-about-edu-school">{EDUCATION.institution}</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Identity Highlights Column */}
          <div className="rn-about-highlights">
            {IDENTITY_HIGHLIGHTS.map((item, index) => (
              <Reveal key={item.number} delay={0.08 * (index + 1)}>
                <SurfaceCard className="rn-about-highlight-card">
                  <div className="rn-about-highlight-head">
                    <span className="rn-about-highlight-num">
                      {item.number}
                    </span>
                    <span
                      className="rn-about-highlight-rule"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="rn-about-highlight-title">{item.title}</h3>
                  <p className="rn-about-highlight-desc">{item.description}</p>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
