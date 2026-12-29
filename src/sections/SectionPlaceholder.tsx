import { Reveal } from '../components/motion/Reveal';
import { Badge } from '../components/ui/Badge';
import { SectionShell } from '../components/ui/SectionShell';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import type { SectionId } from '../config/navigation';

interface SectionPlaceholderProps {
  id: SectionId;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  phase: string;
  plannedItems: string[];
}

export function SectionPlaceholder({
  id,
  index,
  eyebrow,
  title,
  description,
  phase,
  plannedItems,
}: SectionPlaceholderProps) {
  return (
    <SectionShell
      id={id}
      index={index}
      eyebrow={eyebrow}
      title={title}
      description={description}
    >
      <div className="rn-placeholder-grid">
        {plannedItems.map((item, itemIdx) => (
          <Reveal key={item} delay={itemIdx * 0.06}>
            <SurfaceCard>
              <div style={{ display: 'grid', gap: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Badge>{phase}</Badge>
                  <span className="rn-section-index">
                    {index}.{itemIdx + 1}
                  </span>
                </div>
                <h3 style={{ fontSize: 'var(--rn-text-lg)' }}>{item}</h3>
                <p style={{ fontSize: 'var(--rn-text-sm)', color: 'var(--rn-text-muted)' }}>
                  Architectural slot reserved in the Midnight Blue layout grid. Ready for
                  dedicated phase implementation.
                </p>
              </div>
            </SurfaceCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
