import { useRef, type MouseEvent, type ReactNode } from 'react';

interface SurfaceCardProps {
  children: ReactNode;
  className?: string;
  spotlight?: boolean;
}

export function SurfaceCard({
  children,
  className = '',
  spotlight = true,
}: SurfaceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!spotlight || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      className={className ? `rn-card ${className}` : 'rn-card'}
      onMouseMove={handleMouseMove}
    >
      {spotlight && <div className="rn-card-spotlight" aria-hidden="true" />}
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
}
