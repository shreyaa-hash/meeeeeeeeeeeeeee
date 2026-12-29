import { motion } from 'motion/react';
import { useState } from 'react';
import { Reveal } from '../components/motion/Reveal';
import { SkillsUniverse } from '../components/skills/SkillsUniverse';
import { Container } from '../components/ui/Container';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import {
  BEYOND_THE_CODE,
  SKILL_CATEGORIES,
  type SkillCategoryId,
} from '../data/skills';
import { SPRING_PILL } from '../motion/presets';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');

  return (
    <section
      id="skills"
      className="rn-section rn-skills-section"
      aria-labelledby="skills-heading"
    >
      <Container>
        <Reveal>
          <header className="rn-skills-header">
            <div className="rn-section-meta">
              <span className="rn-section-index">03 /</span>
              <span className="rn-section-eyebrow">MY TECH STACK</span>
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
                A growing ecosystem of technologies I use to build intelligent
                applications, solve problems and bring ideas to life.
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

        {/* Secondary Section: Beyond the code. */}
        <div className="rn-beyond-block">
          <Reveal>
            <div className="rn-beyond-header">
              <span className="rn-section-eyebrow">ENGINEERING MINDSET</span>
              <h3 className="rn-beyond-heading">
                Beyond the{' '}
                <span className="font-serif-italic rn-skills-heading-serif">
                  code.
                </span>
              </h3>
            </div>
          </Reveal>

          <div className="rn-beyond-grid">
            {BEYOND_THE_CODE.map((item, index) => (
              <Reveal key={item.id} delay={0.08 * (index + 1)}>
                <SurfaceCard className="rn-beyond-card">
                  <span className="rn-beyond-index">{item.index}</span>
                  <h4 className="rn-beyond-title">{item.title}</h4>
                  <p className="rn-beyond-desc">{item.description}</p>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
