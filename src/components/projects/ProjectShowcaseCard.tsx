import { ArrowUpRight, GitBranch } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../motion/presets';
import {
  GITHUB_PROFILE_USERNAME,
  type PinnedProject,
} from '../../services/githubPinned';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface ProjectShowcaseCardProps {
  project: PinnedProject;
  index: number;
}

/**
 * Maps known local screenshot assets in /public/projects/ by normalized
 * GitHub repository name. Only used to attach local preview images to
 * repositories dynamically fetched as pinned from GitHub.
 */
const LOCAL_SCREENSHOT_BY_REPO: Record<string, string> = {
  'pptato-': '/projects/pptato.webp',
  pptato: '/projects/pptato.webp',
  'github-clone': '/projects/github-clone.webp',
  'hsrp-smart-campus-parking': '/projects/smart-campus-parking.webp',
  'smart-campus-parking': '/projects/smart-campus-parking.webp',
  mental_health_scoreprediction: '/projects/mental-health-prediction.webp',
  'mental-health-scoreprediction': '/projects/mental-health-prediction.webp',
  portfolio: '/projects/portfolio.webp',
  portfolioo: '/projects/portfolio.webp',
};

function getProjectPreviewImage(repoName: string): string {
  const normalized = repoName.trim().toLowerCase();
  return (
    LOCAL_SCREENSHOT_BY_REPO[normalized] ??
    `https://opengraph.githubassets.com/1/${encodeURIComponent(GITHUB_PROFILE_USERNAME)}/${encodeURIComponent(repoName)}`
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

export function ProjectShowcaseCard({ project, index }: ProjectShowcaseCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const mediaParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const variantClass = `rn-project-card--${project.layoutVariant}`;
  const previewSrc = getProjectPreviewImage(project.name);

  const stackTags = Array.from(
    new Set([
      ...project.languages,
      ...project.topics.slice(0, 2),
    ]),
  ).slice(0, 6);

  return (
    <motion.article
      ref={cardRef}
      className={`rn-project-card rn-project-card--gallery ${variantClass}`}
      aria-labelledby={`project-title-${project.id}`}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.05, 0.2),
        ease: EASE_EDITORIAL,
      }}
    >
      {/* Project Screenshot / GitHub OpenGraph Preview with Rose Noir Fallback */}
      <div className="rn-project-media-col">
        <motion.div
          className="rn-project-media-frame"
          style={prefersReducedMotion ? undefined : { y: mediaParallaxY }}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, clipPath: 'inset(10% 0% 10% 0%)', scale: 1.03 }
          }
          whileInView={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
          }
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
        >
          {!imgFailed ? (
            <img
              src={previewSrc}
              alt={`${project.name} project preview`}
              className="rn-project-img"
              loading="eager"
              decoding="async"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div
              className="rn-project-placeholder"
              role="img"
              aria-label={`${project.name} pinned GitHub repository`}
            >
              <div className="rn-project-placeholder-grid" aria-hidden="true" />
              <div className="rn-project-placeholder-glow" aria-hidden="true" />
              <span className="rn-project-placeholder-num" aria-hidden="true">
                {project.number}
              </span>
              <div className="rn-project-placeholder-meta">
                <span className="rn-project-placeholder-badge">
                  <GitBranch size={13} aria-hidden="true" />
                  <span>
                    PINNED · {project.primaryLanguage ?? 'GitHub Repository'}
                  </span>
                </span>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Editorial Repository Details */}
      <div className="rn-project-content">
        <div className="rn-project-head">
          <span className="rn-project-number" aria-hidden="true">
            {project.number}
          </span>
          <Badge accent>{project.primaryLanguage ?? 'Pinned Repo'}</Badge>
        </div>

        <div className="rn-project-body">
          <h3 id={`project-title-${project.id}`} className="rn-project-title">
            {project.name}
          </h3>
          <p className="rn-project-desc">
            {project.description ?? 'Pinned repository on GitHub.'}
          </p>
        </div>

        {stackTags.length > 0 && (
          <div className="rn-project-tags" aria-label="Languages and tech stack">
            {stackTags.map((tag) => (
              <span key={tag} className="rn-hero-tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="rn-project-actions">
          {project.homepageUrl && (
            <Button
              variant="primary"
              size="sm"
              magnetic
              href={project.homepageUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
          )}

          <Button
            variant="secondary"
            size="sm"
            magnetic
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
            <span>View on GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
