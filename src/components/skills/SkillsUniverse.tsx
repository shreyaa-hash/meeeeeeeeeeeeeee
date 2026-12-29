import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { Sparkles, X } from 'lucide-react';
import { useMemo, useState, type PointerEvent } from 'react';
import {
  SKILLS,
  type SkillCategoryId,
  type SkillNode,
} from '../../data/skills';
import { EASE_EDITORIAL } from '../../motion/presets';
import { SkillLogo } from './SkillLogo';

interface SkillsUniverseProps {
  activeCategory: SkillCategoryId;
}

interface NeuralEdge {
  id: string;
  from: SkillNode;
  to: SkillNode;
}

const SKILL_BY_ID = new Map<string, SkillNode>(SKILLS.map((s) => [s.id, s]));

function isSkillInCategory(skill: SkillNode, category: SkillCategoryId): boolean {
  if (category === 'all') return true;
  return skill.categories.includes(category);
}

export function SkillsUniverse({ activeCategory }: SkillsUniverseProps) {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>('python');

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.5 });

  const backX = useTransform(smoothX, [-1, 1], [-6, 6]);
  const backY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const midX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const midY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const frontX = useTransform(smoothX, [-1, 1], [-24, 24]);
  const frontY = useTransform(smoothY, [-1, 1], [-24, 24]);

  const edges = useMemo<NeuralEdge[]>(() => {
    const seen = new Set<string>();
    const result: NeuralEdge[] = [];

    for (const skill of SKILLS) {
      for (const targetId of skill.connections) {
        const target = SKILL_BY_ID.get(targetId);
        if (!target) continue;
        const pairKey = [skill.id, target.id].sort().join('--');
        if (seen.has(pairKey)) continue;
        seen.add(pairKey);
        result.push({ id: pairKey, from: skill, to: target });
      }
    }
    return result;
  }, []);

  const focusId = hoveredId ?? selectedId;
  const focusedSkill = focusId ? SKILL_BY_ID.get(focusId) ?? null : null;
  const selectedSkill = selectedId ? SKILL_BY_ID.get(selectedId) ?? null : null;

  const connectedToFocus = useMemo(() => {
    if (!focusedSkill) return new Set<string>();
    const ids = new Set<string>([focusedSkill.id, ...focusedSkill.connections]);
    for (const skill of SKILLS) {
      if (skill.connections.includes(focusedSkill.id)) {
        ids.add(skill.id);
      }
    }
    return ids;
  }, [focusedSkill]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setHoveredId(null);
  };

  const depthMotionStyle = (depth: SkillNode['depth']) => {
    if (shouldReduceMotion) return undefined;
    if (depth === 'front') return { x: frontX, y: frontY };
    if (depth === 'mid') return { x: midX, y: midY };
    return { x: backX, y: backY };
  };

  const mobileSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS;
    const matching = SKILLS.filter((s) => isSkillInCategory(s, activeCategory));
    const others = SKILLS.filter((s) => !isSkillInCategory(s, activeCategory));
    return [...matching, ...others];
  }, [activeCategory]);

  return (
    <div className="rn-universe-shell">
      {/* Desktop & Tablet Interactive 3D Neural Universe */}
      <div
        className={`rn-universe-stage ${hoveredId ? 'is-paused' : ''}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        role="region"
        aria-label="Interactive 3D skills constellation"
      >
        {/* Ambient Deep Space Core & Orbital Rings */}
        <div className="rn-universe-atmosphere" aria-hidden="true">
          <div className="rn-universe-core-glow" />
          <div className="rn-universe-orbit rn-universe-orbit--1" />
          <div className="rn-universe-orbit rn-universe-orbit--2" />
          <div className="rn-universe-orbit rn-universe-orbit--3" />
        </div>

        {/* Neural Network Connections */}
        <svg
          className="rn-universe-edges"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {edges.map((edge) => {
            const fromMatch = isSkillInCategory(edge.from, activeCategory);
            const toMatch = isSkillInCategory(edge.to, activeCategory);
            const bothMatch = fromMatch && toMatch;
            const isLit =
              focusId !== null &&
              (edge.from.id === focusId || edge.to.id === focusId);

            return (
              <line
                key={edge.id}
                x1={edge.from.x}
                y1={edge.from.y}
                x2={edge.to.x}
                y2={edge.to.y}
                className={[
                  'rn-universe-edge',
                  isLit ? 'is-lit' : '',
                  !bothMatch && activeCategory !== 'all' ? 'is-dimmed' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            );
          })}
        </svg>

        {/* Floating Technology Nodes */}
        <div className="rn-universe-nodes">
          {SKILLS.map((skill) => {
            const matchesCategory = isSkillInCategory(skill, activeCategory);
            const isSelected = selectedId === skill.id;
            const isHovered = hoveredId === skill.id;
            const isNeighbor =
              focusId !== null && connectedToFocus.has(skill.id);
            const isDimmedByFilter =
              activeCategory !== 'all' && !matchesCategory;
            const isDimmedByHover =
              hoveredId !== null && !isNeighbor && !isSelected;

            const tooltipBelow = skill.y < 22;

            return (
              <motion.div
                key={skill.id}
                className={`rn-skill-anchor rn-skill-anchor--${skill.depth} ${
                  isHovered || isSelected ? 'is-elevated' : ''
                }`}
                style={{
                  left: `${skill.x}%`,
                  top: `${skill.y}%`,
                  ...depthMotionStyle(skill.depth),
                }}
              >
                <div
                  className={`rn-skill-float rn-skill-float--${skill.floatVariant}`}
                >
                  <button
                    type="button"
                    className={[
                      'rn-skill-node',
                      `rn-skill-node--${skill.importance}`,
                      `rn-skill-node--${skill.depth}`,
                      isSelected ? 'is-selected' : '',
                      isNeighbor && focusId !== null ? 'is-connected' : '',
                      matchesCategory && activeCategory !== 'all'
                        ? 'is-highlighted'
                        : '',
                      isDimmedByFilter || isDimmedByHover ? 'is-dimmed' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-pressed={isSelected}
                    aria-label={`${skill.name} (${skill.categoryLabel})`}
                    onClick={() =>
                      setSelectedId((prev) =>
                        prev === skill.id ? null : skill.id,
                      )
                    }
                    onMouseEnter={() => setHoveredId(skill.id)}
                    onMouseLeave={() =>
                      setHoveredId((prev) => (prev === skill.id ? null : prev))
                    }
                    onFocus={() => setHoveredId(skill.id)}
                    onBlur={() =>
                      setHoveredId((prev) => (prev === skill.id ? null : prev))
                    }
                  >
                    <span className="rn-skill-node-glow" aria-hidden="true" />
                    <span className="rn-skill-node-inner">
                      <SkillLogo logo={skill.logo} />
                    </span>
                    <span className="rn-skill-node-caption" aria-hidden="true">
                      {skill.shortLabel ?? skill.name}
                    </span>
                  </button>

                  {/* Hover / Focus Tooltip */}
                  <div
                    role="tooltip"
                    className={`rn-skill-tooltip ${
                      tooltipBelow ? 'is-below' : ''
                    } ${isHovered ? 'is-visible' : ''}`}
                    aria-hidden={!isHovered}
                  >
                    <span className="rn-skill-tooltip-name">{skill.name}</span>
                    <span className="rn-skill-tooltip-cat">
                      {skill.categoryLabel}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile Simplified Touch-Friendly Constellation */}
      <div
        className="rn-universe-mobile"
        role="region"
        aria-label="Interactive skills constellation"
      >
        <div className="rn-universe-mobile-orbit" aria-hidden="true">
          <div className="rn-universe-mobile-ring" />
          <span className="rn-universe-mobile-label">
            <Sparkles size={13} />
            <span>Tap any node to inspect</span>
          </span>
        </div>

        <div className="rn-universe-mobile-grid">
          {mobileSkills.map((skill) => {
            const matchesCategory = isSkillInCategory(skill, activeCategory);
            const isSelected = selectedId === skill.id;
            const isDimmed = activeCategory !== 'all' && !matchesCategory;

            return (
              <button
                key={skill.id}
                type="button"
                className={[
                  'rn-skill-pill',
                  isSelected ? 'is-selected' : '',
                  matchesCategory && activeCategory !== 'all'
                    ? 'is-highlighted'
                    : '',
                  isDimmed ? 'is-dimmed' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedId((prev) => (prev === skill.id ? null : skill.id))
                }
              >
                <span className="rn-skill-pill-icon">
                  <SkillLogo logo={skill.logo} />
                </span>
                <span className="rn-skill-pill-name">
                  {skill.shortLabel ?? skill.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Technology Information Panel */}
      <div className="rn-skill-inspector" aria-live="polite">
        <AnimatePresence mode="wait">
          {selectedSkill ? (
            <motion.div
              key={selectedSkill.id}
              className="rn-skill-inspector-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            >
              <div className="rn-skill-inspector-main">
                <div className="rn-skill-inspector-badge" aria-hidden="true">
                  <SkillLogo logo={selectedSkill.logo} />
                </div>

                <div className="rn-skill-inspector-copy">
                  <div className="rn-skill-inspector-meta">
                    <span className="rn-skill-inspector-cat">
                      {selectedSkill.categoryLabel}
                    </span>
                  </div>
                  <h3 className="rn-skill-inspector-title">
                    {selectedSkill.name}
                  </h3>
                  <p className="rn-skill-inspector-desc">
                    {selectedSkill.summary}
                  </p>
                </div>

                <button
                  type="button"
                  className="rn-skill-inspector-close"
                  aria-label={`Close ${selectedSkill.name} details`}
                  onClick={() => setSelectedId(null)}
                >
                  <X size={16} />
                </button>
              </div>

              {selectedSkill.connections.length > 0 && (
                <div className="rn-skill-inspector-links">
                  <span className="rn-skill-inspector-links-label">
                    Connected in stack:
                  </span>
                  <div className="rn-skill-inspector-chips">
                    {selectedSkill.connections.map((connId) => {
                      const conn = SKILL_BY_ID.get(connId);
                      if (!conn) return null;
                      return (
                        <button
                          key={conn.id}
                          type="button"
                          className="rn-skill-conn-chip"
                          onClick={() => setSelectedId(conn.id)}
                        >
                          {conn.shortLabel ?? conn.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              className="rn-skill-inspector-empty"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>
                Select any technology node in the constellation to inspect its
                category and connected stack.
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
