import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { Container } from '../components/ui/Container';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import {
  ABOUT_COPY,
  EDUCATION,
  IDENTITY_HIGHLIGHTS,
} from '../data/about';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { y: -40 },
          {
            y: 40,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      gsap.from('.rn-about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          end: 'top 25%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="rn-section rn-about-section"
      aria-labelledby="about-heading"
    >
      <span
        ref={watermarkRef}
        className="rn-about-watermark"
        aria-hidden="true"
      >
        ABOUT
      </span>

      <Container>
        <div className="rn-about-grid">
          {/* Left Asymmetric Editorial Column */}
          <div className="rn-about-narrative">
            <div className="rn-section-meta rn-about-reveal">
              <span className="rn-section-index">02 /</span>
              <span className="rn-section-eyebrow">ABOUT ME</span>
            </div>

            <h2 id="about-heading" className="rn-about-heading rn-about-reveal">
              {ABOUT_COPY.headingLine1}
              <br />
              <span className="font-serif-italic rn-about-heading-serif">
                {ABOUT_COPY.headingLine2}
              </span>
            </h2>

            <div className="rn-about-copy">
              {ABOUT_COPY.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="rn-about-paragraph rn-about-reveal"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              className="rn-about-interests rn-about-reveal"
              aria-label="Core engineering and AI interests"
            >
              <span className="rn-about-interests-label">CORE INTERESTS</span>
              <div className="rn-about-interests-list">
                {ABOUT_COPY.interests.map((interest) => (
                  <span key={interest} className="rn-hero-tag">
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Editorial Education Timeline */}
            <div
              className="rn-about-education rn-about-reveal"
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
                    <span>{EDUCATION.yearLabel}</span>
                  </span>
                  <span className="rn-about-edu-year">
                    Expected Graduation: {EDUCATION.expectedGraduation}
                  </span>
                </div>

                <h3 className="rn-about-edu-degree">{EDUCATION.degree}</h3>
                <p className="rn-about-edu-school">{EDUCATION.institution}</p>
              </div>
            </div>
          </div>

          {/* Right Identity Highlights Column */}
          <div className="rn-about-highlights">
            {IDENTITY_HIGHLIGHTS.map((item) => (
              <div key={item.number} className="rn-about-reveal">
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
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
