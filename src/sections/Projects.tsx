import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, ArrowUpRight, FolderGit2, RefreshCw } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ProjectShowcaseCard } from '../components/projects/ProjectShowcaseCard';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SPRING_PILL } from '../motion/presets';
import {
  fetchPinnedProjects,
  GITHUB_PROFILE_URL,
  type PinnedProject,
} from '../services/githubPinned';

gsap.registerPlugin(ScrollTrigger);

type LoadStatus = 'loading' | 'success' | 'error';

const SKELETON_VARIANTS = [
  'featured-split',
  'reverse-split',
  'editorial-wide',
] as const;

export function Projects() {
  const [projects, setProjects] = useState<PinnedProject[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    fetchPinnedProjects()
      .then((data) => {
        if (cancelled) return;
        setProjects(data);
        setStatus('success');
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setStatus('error');
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Unable to load pinned repositories from GitHub.',
        );
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleRetry = useCallback(async () => {
    setStatus('loading');
    setErrorMessage(null);
    try {
      const data = await fetchPinnedProjects({ forceRefresh: true });
      setProjects(data);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to load pinned repositories from GitHub.',
      );
    }
  }, []);

  const filterOptions = useMemo(() => {
    const languages = Array.from(
      new Set(
        projects
          .map((project) => project.primaryLanguage)
          .filter((lang): lang is string => Boolean(lang)),
      ),
    );
    if (languages.length < 2) return [];
    return [
      { id: 'all', label: 'All Pinned' },
      ...languages.map((lang) => ({ id: lang, label: lang })),
    ];
  }, [projects]);

  const effectiveFilter = filterOptions.some((option) => option.id === activeFilter)
    ? activeFilter
    : 'all';

  const visibleProjects = useMemo(() => {
    if (effectiveFilter === 'all') return projects;
    return projects.filter(
      (project) =>
        project.primaryLanguage === effectiveFilter ||
        project.languages.includes(effectiveFilter),
    );
  }, [effectiveFilter, projects]);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      status !== 'success' ||
      visibleProjects.length <= 1 ||
      !stageRef.current ||
      !viewportRef.current ||
      !trackRef.current
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 64rem)', () => {
      const stage = stageRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!stage || !viewport || !track) return;

      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth);

      if (getScrollDistance() <= 0) return;

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: 'top 76px',
          end: () => `+=${getScrollDistance()}`,
        },
      });
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [prefersReducedMotion, status, visibleProjects]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="rn-section rn-projects-section"
      aria-labelledby="projects-heading"
    >
      <div ref={stageRef} className="rn-projects-stage">
        <Container>
          <header className="rn-projects-header">
            <div className="rn-section-meta">
              <span className="rn-section-index">03 /</span>
              <span className="rn-section-eyebrow">
                SELECTED WORK · GITHUB PINNED
              </span>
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
                Live-synced with my pinned repositories on GitHub — presented as
                an editorial gallery of systems, interfaces, and AI builds.
              </p>
            </div>

            {status === 'success' && filterOptions.length > 0 && (
              <div
                className="rn-projects-filters"
                role="tablist"
                aria-label="Filter pinned repositories by language"
              >
                {filterOptions.map((filter) => {
                  const isSelected = effectiveFilter === filter.id;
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
            )}
          </header>
        </Container>

        {status === 'loading' && (
          <Container>
            <div
              className="rn-projects-list"
              aria-busy="true"
              aria-label="Loading pinned GitHub repositories"
            >
              {SKELETON_VARIANTS.map((variant, index) => (
                <div
                  key={variant}
                  className={`rn-project-card rn-project-card--${variant} rn-project-card--skeleton`}
                  aria-hidden="true"
                >
                  <div className="rn-project-media-col">
                    <div className="rn-project-media-frame rn-skeleton-block" />
                  </div>
                  <div className="rn-project-content">
                    <div className="rn-project-head">
                      <span className="rn-project-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="rn-skeleton-pill" />
                    </div>
                    <div className="rn-project-body">
                      <div className="rn-skeleton-line rn-skeleton-line--title" />
                      <div className="rn-skeleton-line rn-skeleton-line--text" />
                      <div className="rn-skeleton-line rn-skeleton-line--short" />
                    </div>
                    <div className="rn-project-tags">
                      <span className="rn-skeleton-pill" />
                      <span className="rn-skeleton-pill" />
                      <span className="rn-skeleton-pill" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        )}

        {status === 'error' && (
          <Container>
            <div className="rn-projects-state-card" role="alert">
              <div className="rn-projects-state-icon" aria-hidden="true">
                <AlertCircle size={20} />
              </div>
              <h3 className="rn-projects-state-title">
                Could not sync pinned repositories
              </h3>
              <p className="rn-projects-state-desc">
                {errorMessage ||
                  'GitHub did not respond in time. Please try again or view the pinned repositories directly on GitHub.'}
              </p>
              <div className="rn-projects-state-actions">
                <Button
                  variant="primary"
                  size="sm"
                  magnetic
                  onClick={() => void handleRetry()}
                >
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>Retry</span>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  magnetic
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Open GitHub Profile</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Container>
        )}

        {status === 'success' && projects.length === 0 && (
          <Container>
            <div className="rn-projects-state-card" role="status">
              <div className="rn-projects-state-icon" aria-hidden="true">
                <FolderGit2 size={20} />
              </div>
              <h3 className="rn-projects-state-title">
                No pinned repositories yet
              </h3>
              <p className="rn-projects-state-desc">
                There are currently no repositories pinned on{' '}
                <code>github.com/shreyaa-hash</code>. Pin repositories on GitHub
                to showcase them here automatically.
              </p>
              <div className="rn-projects-state-actions">
                <Button
                  variant="secondary"
                  size="sm"
                  magnetic
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>View GitHub Profile</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Container>
        )}

        {status === 'success' && projects.length > 0 && (
          <div ref={viewportRef} className="rn-projects-gallery-viewport">
            <div
              ref={trackRef}
              className="rn-projects-gallery-track"
            >
              {visibleProjects.map((project, index) => (
                <div key={project.id} className="rn-projects-gallery-slide">
                  <ProjectShowcaseCard project={project} index={index} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
