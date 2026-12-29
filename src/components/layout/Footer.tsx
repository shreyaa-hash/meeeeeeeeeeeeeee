import { ArrowUp } from 'lucide-react';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function Footer() {
  const { scrollToSection } = useSmoothScroll();

  return (
    <footer className="rn-footer">
      <Container className="rn-footer-inner">
        <div style={{ display: 'grid', gap: '0.35rem' }}>
          <span
            style={{
              fontFamily: 'var(--rn-font-display)',
              fontWeight: 700,
              fontSize: 'var(--rn-text-base)',
            }}
          >
            Shreya Gupta
          </span>
          <span
            style={{
              fontFamily: 'var(--rn-font-mono)',
              fontSize: 'var(--rn-text-xs)',
              color: 'var(--rn-text-subtle)',
            }}
          >
            MIDNIGHT BLUE EDITION · BUILT WITH REACT, VITE &amp; MOTION
          </span>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => scrollToSection('#home')}
          aria-label="Scroll back to top"
        >
          <span>Back to top</span>
          <ArrowUp size={14} aria-hidden="true" />
        </Button>
      </Container>
    </footer>
  );
}
