import type { ReactNode } from 'react';
import { Reveal } from '../motion/Reveal';
import { Container } from './Container';

interface SectionShellProps {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
}

export function SectionShell({
  id,
  index,
  eyebrow,
  title,
  description,
  children,
}: SectionShellProps) {
  return (
    <section id={id} className="rn-section" aria-labelledby={`${id}-heading`}>
      <Container>
        <Reveal>
          <header className="rn-section-header">
            <div className="rn-section-meta">
              <span className="rn-section-index">{index} /</span>
              <span className="rn-section-eyebrow">{eyebrow}</span>
            </div>
            <h2 id={`${id}-heading`} className="rn-section-title">
              {title}
            </h2>
            {description && (
              <p className="rn-section-description">{description}</p>
            )}
          </header>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
