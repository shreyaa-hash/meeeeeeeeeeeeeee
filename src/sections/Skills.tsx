import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Reveal } from '../components/motion/Reveal';
import { SkillsUniverse } from '../components/skills/SkillsUniverse';
import { Container } from '../components/ui/Container';
import {
  SKILL_CATEGORIES,
  type SkillCategoryId,
} from '../data/skills';
import { SPRING_PILL } from '../motion/presets';

gsap.registerPlugin(ScrollTrigger);

const CORE_STACK_GROUPS: ReadonlyArray<{
  label: string;
  items: readonly string[];
}> = [
  {
    label: 'Programming',
    items: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'HTML', 'CSS', 'TypeScript'],
  },
  {
    label: 'Backend',
    items: ['Spring Boot', 'FastAPI', 'REST APIs'],
  },
  {
    label: 'Databases',
    items: ['MySQL', 'MongoDB'],
  },
  {
    label: 'AI / ML',
    items: [
      'Machine Learning',
      'NLP',
      'Deep Learning',
      'Generative AI',
      'LLMs',
      'RAG',
    ],
  },
  {
    label: 'Other',
    items: ['Git', 'GitHub', 'DSA', 'Problem Solving'],
  },
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.rn-stack-group', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.rn-skills-structured-grid',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="rn-section rn-skills-section"
      aria-labelledby="skills-heading"
    >
      <Container>
        <Reveal>
          <header className="rn-skills-header">
            <div className="rn-section-meta">
              <span className="rn-section-index">04 /</span>
              <span className="rn-section-eyebrow">TECH STACK &amp; SKILLS</span>
            </div>

            <div className="rn-skills-header-grid">
              <h2 id="skills-heading" className="rn-skills-heading">
                The tools behind
                <br />
                <span className="font-serif-italic rn-skills-heading-serif">
                  what I create.
                </span>
              </h2>

              <p className="rn-skills-description">
                A structured ecosystem of languages, frameworks, databases, and
                AI systems I use to build and ship products.
              </p>
            </div>

            <div
              className="rn-skills-filters"
              role="tablist"
              aria-label="Filter technologies by category"
            >
              {SKILL_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`rn-filter-btn ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="rn-skills-filter-pill"
                        className="rn-filter-pill"
                        transition={SPRING_PILL}
                        aria-hidden="true"
                      />
                    )}
                    <span>{category.label}</span>
                  </button>
                );
              })}
            </div>
          </header>
        </Reveal>

        <Reveal delay={0.1}>
          <SkillsUniverse activeCategory={activeCategory} />
        </Reveal>

        <div
          className="rn-skills-structured-grid"
          aria-label="Categorized technology stack"
        >
          {CORE_STACK_GROUPS.map((group) => (
            <div key={group.label} className="rn-stack-group">
              <span className="rn-stack-group-label">{group.label}</span>
              <div className="rn-stack-group-items">
                {group.items.map((item) => (
                  <span key={item} className="rn-hero-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
