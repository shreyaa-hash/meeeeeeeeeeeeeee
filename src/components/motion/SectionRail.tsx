import { RAIL_ITEMS, type SectionId } from '../../config/navigation';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';

interface SectionRailProps {
  activeSection: SectionId;
}

export function SectionRail({ activeSection }: SectionRailProps) {
  const { scrollToSection } = useSmoothScroll();

  return (
    <nav className="rn-section-rail" aria-label="Section progress navigation">
      {RAIL_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            className={`rn-rail-item ${isActive ? 'is-active' : ''}`}
            aria-label={`Navigate to ${item.label}`}
            aria-current={isActive ? 'location' : undefined}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(item.href);
            }}
          >
            <span className="rn-rail-label">{item.label}</span>
            <span className="rn-rail-dot" aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}
