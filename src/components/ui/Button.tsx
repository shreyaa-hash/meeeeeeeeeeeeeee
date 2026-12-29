import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Magnetic } from '../motion/Magnetic';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md';

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  magnetic = false,
  className = '',
  ...rest
}: ButtonProps) {
  const classes = [
    'rn-btn',
    `rn-btn--${variant}`,
    size === 'sm' ? 'rn-btn--sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const element =
    'href' in rest && rest.href !== undefined ? (
      <a className={classes} {...rest}>
        {children}
      </a>
    ) : (
      <button
        type="button"
        className={classes}
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    );

  return magnetic ? <Magnetic>{element}</Magnetic> : element;
}
