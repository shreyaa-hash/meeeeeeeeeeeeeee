import { ArrowUpRight, FolderGit2, ImageOff, Lock, Server } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import type { ProjectItem } from '../../data/projects';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../motion/presets';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  index: number;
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
  const [githubNotice, setGithubNotice] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const mediaParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const variantClass = `rn-project-card--${project.layoutVariant}`;

  return (
    <motion.article
      ref={cardRef}
      className={`rn-project-card ${variantClass}`}
      aria-labelledby={`project-title-${project.id}`}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.72,
        delay: Math.min(index * 0.06, 0.24),
        ease: EASE_EDITORIAL,
      }}
    >
      {/* Visual Media Frame (Real Screenshot or Clearly Marked Placeholder) */}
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
          {project.screenshotPath ? (
            <img
              src={project.screenshotPath}
              alt={project.imageAlt}
              className="rn-project-img"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              className="rn-project-placeholder"
              role="img"
              aria-label={`${project.title} screenshot placeholder`}
            >
              <div className="rn-project-placeholder-grid" aria-hidden="true" />
              <div className="rn-project-placeholder-glow" aria-hidden="true" />
              <span className="rn-project-placeholder-num" aria-hidden="true">
                {project.number}
              </span>
              <div className="rn-project-placeholder-meta">
                <span className="rn-project-placeholder-badge">
                  <ImageOff size={13} aria-hidden="true" />
                  <span>SCREENSHOT PLACEHOLDER · {project.screenshotPlaceholderLabel}</span>
                </span>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Editorial Case Study Details */}
      <div className="rn-project-content">
        <div className="rn-project-head">
          <span className="rn-project-number" aria-hidden="true">
            {project.number}
          </span>
          <Badge accent>{project.categoryLabel}</Badge>
        </div>

        <div className="rn-project-body">
          <h3 id={`project-title-${project.id}`} className="rn-project-title">
            {project.title}
          </h3>
          <p className="rn-project-desc">{project.description}</p>
        </div>

        <div className="rn-project-tags" aria-label="Project domains">
          {project.tags.map((tag) => (
            <span key={tag} className="rn-hero-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="rn-project-actions">
          {project.liveDemoUrl ? (
            <Button
              variant="primary"
              size="sm"
              magnetic
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
          ) : (
            <span className="rn-project-pending-note">
              Live Demo · Deployment pending
            </span>
          )}

          {project.backendUrl && (
            <Button
              variant="secondary"
              size="sm"
              magnetic
              href={project.backendUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Server size={13} aria-hidden="true" />
              <span>Backend API</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
          )}

          {project.githubUrl ? (
            <Button
              variant="secondary"
              size="sm"
              magnetic
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              <span>View on GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
          ) : project.githubIsPrivate ? (
            <div className="rn-project-github-placeholder">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setGithubNotice((prev) => !prev)}
                aria-expanded={githubNotice}
              >
                <Lock size={13} aria-hidden="true" />
                <span>Private Repository</span>
              </Button>
              {githubNotice && (
                <span role="status" className="rn-project-pending-note">
                  Source repository is private and not publicly accessible.
                </span>
              )}
            </div>
          ) : (
            <div className="rn-project-github-placeholder">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setGithubNotice((prev) => !prev)}
                aria-expanded={githubNotice}
              >
                <FolderGit2 size={14} aria-hidden="true" />
                <span>GitHub · Link Pending</span>
              </Button>
              {githubNotice && (
                <span role="status" className="rn-project-pending-note">
                  Repository URL placeholder — add in src/data/projects.ts
                </span>
              )}
            </div>
          )}

          {project.backendGithubUrl && (
            <Button
              variant="ghost"
              size="sm"
              magnetic
              href={project.backendGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              <span>Backend Source</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
