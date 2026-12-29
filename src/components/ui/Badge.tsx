import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  accent?: boolean;
  dot?: boolean;
  className?: string;
}

export function Badge({
  children,
  accent = false,
  dot = false,
  className = '',
}: BadgeProps) {
  const classes = [
    'rn-badge',
    accent ? 'rn-badge--accent' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {dot && <span className="rn-badge-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
