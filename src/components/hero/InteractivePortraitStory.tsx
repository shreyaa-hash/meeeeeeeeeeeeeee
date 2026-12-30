import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { EASE_EDITORIAL } from '../../motion/presets';

export interface StoryNode {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  items: readonly string[];
  quote?: string;
  side: 'left' | 'right';
  order: number;
}

const STORY_NODES: readonly StoryNode[] = [
  {
    id: 'education',
    number: '01',
    title: 'EDUCATION',
    subtitle: 'Academic Foundation',
    summary:
      'Building a strong engineering base in computer science, connected systems, and software architecture.',
    items: [
      'B.Tech Computer Science & Engineering (IoT)',
      'NIET Greater Noida',
      'Third-year student.',
    ],
    side: 'left',
    order: 1,
  },
  {
    id: 'development',
    number: '02',
    title: 'DEVELOPMENT',
    subtitle: 'Full-Stack Engineering',
    summary:
      'Designing and shipping end-to-end web applications from clean relational/document schemas to responsive UI.',
    items: [
      'Full-Stack Development',
      'React',
      'JavaScript',
      'TypeScript',
      'Python',
      'Spring Boot',
      'FastAPI',
      'MySQL',
      'MongoDB',
    ],
    side: 'right',
    order: 2,
  },
  {
    id: 'ai-intelligence',
    number: '03',
    title: 'AI & INTELLIGENCE',
    subtitle: 'Applied Machine Intelligence',
    summary:
      'Integrating modern language models, retrieval pipelines, and predictive ML into usable software products.',
    items: [
      'Machine Learning',
      'NLP',
      'Deep Learning',
      'Generative AI',
      'LLMs',
      'RAG',
    ],
    side: 'left',
    order: 3,
  },
  {
    id: 'problem-solving',
    number: '04',
    title: 'PROBLEM SOLVING',
    subtitle: 'Algorithmic Thinking',
    summary:
      'Approaching complex engineering problems with structured logic, efficiency, and clean data structures.',
    items: [
      'Java',
      'Data Structures & Algorithms',
      'Competitive Programming',
      'Logical Problem Solving',
    ],
    side: 'right',
    order: 4,
  },
  {
    id: 'what-i-build',
    number: '05',
    title: 'WHAT I BUILD',
    subtitle: 'Product Focus',
    summary:
      'Turning curiosity into tangible, thoughtfully engineered applications that solve real problems.',
    items: [
      'AI-powered applications',
      'Full-stack web applications',
      'Intelligent digital experiences',
      'Practical software solutions',
    ],
    side: 'left',
    order: 5,
  },
  {
    id: 'my-approach',
    number: '06',
    title: 'MY APPROACH',
    subtitle: 'Personal Philosophy',
    summary:
      'Every system starts with a question — engineering is how I turn that curiosity into something lasting.',
    quote: 'Curiosity drives the ideas. Engineering brings them to life.',
    items: ['Curiosity-led exploration', 'Disciplined software craft'],
    side: 'right',
    order: 6,
  },
];

const LEFT_NODES = STORY_NODES.filter((n) => n.side === 'left');
const RIGHT_NODES = STORY_NODES.filter((n) => n.side === 'right');

interface SvgGeometry {
  width: number;
  height: number;
  cx: number;
  cy: number;
  lines: Record<string, { x1: number; y1: number; x2: number; y2: number }>;
}

interface InteractivePortraitStoryProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InteractivePortraitStory({
  isOpen,
  onClose,
}: InteractivePortraitStoryProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>('education');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [geometry, setGeometry] = useState<SvgGeometry | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const prefersReducedMotion = useReducedMotion();

  const activeIndex = STORY_NODES.findIndex((n) => n.id === activeNodeId);
  const activeNode = STORY_NODES[activeIndex] ?? STORY_NODES[0];

  const measureGeometry = useCallback(() => {
    const stage = stageRef.current;
    const center = centerRef.current;
    if (!stage || !center) return;

    const stageRect = stage.getBoundingClientRect();
    const centerRect = center.getBoundingClientRect();
    if (stageRect.width === 0 || stageRect.height === 0) return;

    const cx = centerRect.left - stageRect.left + centerRect.width / 2;
    const cy = centerRect.top - stageRect.top + centerRect.height / 2;

    const lines: Record<
      string,
      { x1: number; y1: number; x2: number; y2: number }
    > = {};

    for (const node of STORY_NODES) {
      const el = nodeRefs.current[node.id];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const targetX =
        node.side === 'left'
          ? rect.right - stageRect.left
          : rect.left - stageRect.left;
      const targetY = rect.top - stageRect.top + Math.min(rect.height * 0.45, 34);
      lines[node.id] = { x1: cx, y1: cy, x2: targetX, y2: targetY };
    }

    setGeometry({
      width: stageRect.width,
      height: stageRect.height,
      cx,
      cy,
      lines,
    });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;

    const stage = stageRef.current;
    if (!stage) return;

    const rafId = window.requestAnimationFrame(measureGeometry);
    const timer = window.setTimeout(measureGeometry, 360);

    const observer = new ResizeObserver(() => {
      measureGeometry();
    });
    observer.observe(stage);
    if (centerRef.current) observer.observe(centerRef.current);
    for (const node of STORY_NODES) {
      const el = nodeRefs.current[node.id];
      if (el) observer.observe(el);
    }

    window.addEventListener('resize', measureGeometry);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('resize', measureGeometry);
    };
  }, [isOpen, activeNodeId, measureGeometry]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveNodeId((prev) => {
          const idx = STORY_NODES.findIndex((n) => n.id === prev);
          return STORY_NODES[(idx + 1) % STORY_NODES.length].id;
        });
      } else if (event.key === 'ArrowLeft') {
        setActiveNodeId((prev) => {
          const idx = STORY_NODES.findIndex((n) => n.id === prev);
          return STORY_NODES[
            (idx - 1 + STORY_NODES.length) % STORY_NODES.length
          ].id;
        });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  const stepNode = (direction: -1 | 1) => {
    const nextIndex =
      (activeIndex + direction + STORY_NODES.length) % STORY_NODES.length;
    setActiveNodeId(STORY_NODES[nextIndex].id);
  };

  const renderNodeCard = (node: StoryNode, index: number) => {
    const isActive = node.id === activeNodeId;
    return (
      <motion.div
        key={node.id}
        ref={(el) => {
          nodeRefs.current[node.id] = el;
        }}
        className={`rn-story-node ${isActive ? 'is-active' : ''}`}
        style={{ '--node-order': node.order } as React.CSSProperties}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 14, scale: 0.97 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.45,
          delay: prefersReducedMotion ? 0 : 0.12 + index * 0.05,
          ease: EASE_EDITORIAL,
        }}
      >
        <button
          type="button"
          className="rn-story-node-trigger"
          aria-expanded={isActive}
          onClick={() => setActiveNodeId(node.id)}
          onMouseEnter={() => setHoveredNodeId(node.id)}
          onMouseLeave={() => setHoveredNodeId(null)}
        >
          <span className="rn-story-node-num">{node.number}</span>
          <span className="rn-story-node-head">
            <span className="rn-story-node-title">{node.title}</span>
            <span className="rn-story-node-sub">{node.subtitle}</span>
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isActive && (
            <motion.div
              className="rn-story-node-panel"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: 'auto' }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              onAnimationComplete={measureGeometry}
            >
              <div className="rn-story-node-panel-inner">
                {node.quote ? (
                  <blockquote className="rn-story-node-quote font-serif-italic">
                    “{node.quote}”
                  </blockquote>
                ) : null}

                <p className="rn-story-node-summary">{node.summary}</p>

                <div className="rn-story-node-items">
                  {node.items.map((item) => (
                    <span key={item} className="rn-hero-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="rn-story-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rn-story-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.4,
            ease: EASE_EDITORIAL,
          }}
        >
          <div
            className="rn-story-backdrop"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Top Bar */}
          <header className="rn-story-topbar">
            <button
              ref={closeButtonRef}
              type="button"
              className="rn-story-back-btn"
              onClick={onClose}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Hero</span>
            </button>

            <div className="rn-story-heading-wrap">
              <span className="rn-section-eyebrow">INTERACTIVE PROFILE</span>
              <h2 id="rn-story-title" className="rn-story-title">
                Shreya Gupta —{' '}
                <span className="font-serif-italic rn-story-title-serif">
                  Inside the Craft
                </span>
              </h2>
            </div>

            <button
              type="button"
              className="rn-icon-btn"
              onClick={onClose}
              aria-label="Close interactive profile"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </header>

          {/* Main Centered Viewport-Safe Radial Stage */}
          <div className="rn-story-scroll-area">
            <div ref={stageRef} className="rn-story-stage">
              {/* Dynamic SVG Orbital & Connection Lines */}
              {geometry && (
                <svg
                  className="rn-story-svg"
                  viewBox={`0 0 ${geometry.width} ${geometry.height}`}
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient
                      id="rn-story-rose-glow"
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="rgba(184, 117, 145, 0.34)" />
                      <stop
                        offset="60%"
                        stopColor="rgba(53, 35, 45, 0.16)"
                      />
                      <stop offset="100%" stopColor="rgba(23, 20, 22, 0)" />
                    </radialGradient>
                  </defs>

                  <circle
                    cx={geometry.cx}
                    cy={geometry.cy}
                    r={Math.min(geometry.width, geometry.height) * 0.38}
                    fill="url(#rn-story-rose-glow)"
                  />

                  <circle
                    cx={geometry.cx}
                    cy={geometry.cy}
                    r={Math.min(geometry.width, geometry.height) * 0.27}
                    fill="none"
                    stroke="rgba(216, 175, 192, 0.18)"
                    strokeWidth="1"
                  />
                  <circle
                    cx={geometry.cx}
                    cy={geometry.cy}
                    r={Math.min(geometry.width, geometry.height) * 0.39}
                    fill="none"
                    stroke="rgba(184, 117, 145, 0.2)"
                    strokeWidth="1"
                    strokeDasharray="4 7"
                  />

                  {STORY_NODES.map((node, index) => {
                    const pts = geometry.lines[node.id];
                    if (!pts) return null;

                    const isActive =
                      node.id === activeNodeId || node.id === hoveredNodeId;
                    const midX = (pts.x1 + pts.x2) / 2;
                    const midY =
                      (pts.y1 + pts.y2) / 2 - (index % 2 === 0 ? 16 : -16);
                    const d = `M ${pts.x1} ${pts.y1} Q ${midX} ${midY} ${pts.x2} ${pts.y2}`;

                    return (
                      <g key={node.id}>
                        <motion.path
                          d={d}
                          fill="none"
                          stroke={
                            isActive
                              ? 'rgba(216, 175, 192, 0.85)'
                              : 'rgba(184, 117, 145, 0.25)'
                          }
                          strokeWidth={isActive ? 1.8 : 1}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { pathLength: 0, opacity: 0 }
                          }
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.65,
                            delay: prefersReducedMotion
                              ? 0
                              : 0.08 + index * 0.05,
                            ease: EASE_EDITORIAL,
                          }}
                        />
                        <circle
                          cx={pts.x2}
                          cy={pts.y2}
                          r={isActive ? 5 : 3.2}
                          fill={isActive ? '#D8AFC0' : '#B87591'}
                        />
                      </g>
                    );
                  })}
                </svg>
              )}

              {/* Symmetric 3-Column Composition (Left Nodes | Center Portrait | Right Nodes) */}
              <div className="rn-story-layout">
                <div className="rn-story-col rn-story-col--left">
                  {LEFT_NODES.map((node, i) => renderNodeCard(node, i * 2))}
                </div>

                <motion.div
                  ref={centerRef}
                  className="rn-story-center"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.9 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.94 }
                  }
                  transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                >
                  <div className="rn-story-portrait-wrap">
                    <div
                      className="rn-story-portrait-ring"
                      aria-hidden="true"
                    />
                    <div className="rn-story-portrait-frame">
                      <img
                        src="/Shreya.webp"
                        alt="Shreya Gupta"
                        className="rn-story-portrait-img"
                      />
                    </div>
                  </div>
                  <span className="rn-story-center-caption">
                    SHREYA GUPTA · NODE {activeNode.number} / 06
                  </span>
                </motion.div>

                <div className="rn-story-col rn-story-col--right">
                  {RIGHT_NODES.map((node, i) =>
                    renderNodeCard(node, i * 2 + 1),
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Dedicated Bottom Navigation Row */}
          <footer className="rn-story-footer">
            <button
              type="button"
              className="rn-story-step-btn"
              onClick={() => stepNode(-1)}
              aria-label="Previous profile node"
            >
              <ChevronLeft size={15} aria-hidden="true" />
              <span>Prev</span>
            </button>

            <div
              className="rn-story-dots"
              role="tablist"
              aria-label="Select profile node"
            >
              {STORY_NODES.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  aria-selected={node.id === activeNodeId}
                  aria-label={`Node ${node.number}: ${node.title}`}
                  className={`rn-story-dot ${node.id === activeNodeId ? 'is-active' : ''}`}
                  onClick={() => setActiveNodeId(node.id)}
                />
              ))}
            </div>

            <button
              type="button"
              className="rn-story-step-btn"
              onClick={() => stepNode(1)}
              aria-label="Next profile node"
            >
              <span>Next</span>
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
