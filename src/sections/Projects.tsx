import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { ProjectShowcaseCard } from '../components/projects/ProjectShowcaseCard';
import { Reveal } from '../components/motion/Reveal';
import { Container } from '../components/ui/Container';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
} from '../data/projects';
import { SPRING_PILL } from '../motion/presets';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="rn-section rn-projects-section"
      aria-labelledby="projects-heading"
    >
      <Container>
        <Reveal>
          <header className="rn-projects-header">
            <div className="rn-section-meta">
              <span className="rn-section-index">02 /</span>
              <span className="rn-section-eyebrow">SELECTED WORK — 2025/26</span>
            </div>

            <div className="rn-projects-header-grid">
              <h2 id="projects-heading" className="rn-projects-heading">
                Ideas turned into
                <br />
                <span className="font-serif-italic rn-projects-heading-serif">
                  real-world experiences.
                </span>
              </h2>

              <p className="rn-projects-description">
                A collection of projects where development, problem-solving and AI
                come together to create meaningful digital experiences.
              </p>
            </div>

            <div
              className="rn-projects-filters"
              role="tablist"
              aria-label="Filter projects by discipline"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`rn-filter-btn ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="rn-project-filter-pill"
                        className="rn-filter-pill"
                        transition={SPRING_PILL}
                        aria-hidden="true"
                      />
                    )}
                    <span>{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </header>
        </Reveal>

        <div className="rn-projects-list">
          {visibleProjects.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
