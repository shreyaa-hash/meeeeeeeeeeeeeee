import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { Container } from '../components/ui/Container';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { BEYOND_THE_CODE } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

export function BeyondCode() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (statementRef.current) {
        gsap.fromTo(
          statementRef.current,
          { y: 42, scale: 0.96, opacity: 0.25 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'top 30%',
              scrub: 0.7,
            },
          },
        );
      }

      gsap.from('.rn-beyond-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="beyond"
      className="rn-section rn-beyond-section"
      aria-labelledby="beyond-heading"
    >
      <div className="rn-beyond-glow" aria-hidden="true" />

      <Container>
        <div className="rn-beyond-stage">
          <div className="rn-section-meta rn-beyond-reveal">
            <span className="rn-section-index">05 /</span>
            <span className="rn-section-eyebrow">BEYOND THE CODE</span>
          </div>

          <h2
            ref={statementRef}
            id="beyond-heading"
            className="rn-beyond-statement"
          >
            Curiosity drives the ideas.
            <br />
            <span className="font-serif-italic rn-beyond-statement-serif">
              Engineering brings them to life.
            </span>
          </h2>

          <p className="rn-beyond-lead rn-beyond-reveal">
            I care about the space where solid software engineering meets
            intelligent applications — turning machine learning, LLMs, and
            full-stack architecture into interfaces people genuinely enjoy using.
          </p>

          <div className="rn-beyond-grid">
            {BEYOND_THE_CODE.map((item) => (
              <div key={item.id} className="rn-beyond-reveal">
                <SurfaceCard className="rn-beyond-card">
                  <span className="rn-beyond-index">{item.index}</span>
                  <h3 className="rn-beyond-title">{item.title}</h3>
                  <p className="rn-beyond-desc">{item.description}</p>
                </SurfaceCard>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
