import { Sparkles } from 'lucide-react';
import { Reveal } from '../components/motion/Reveal';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { NYRA_IDENTITY } from '../data/nyraKnowledge';

export function NyraInvitation() {
  const openNyra = () => {
    window.dispatchEvent(new CustomEvent('nyra:open'));
  };

  return (
    <section
      id="nyra"
      className="rn-section rn-nyra-section"
      aria-labelledby="nyra-section-heading"
    >
      <Container>
        <Reveal>
          <div className="rn-nyra-banner">
            <div className="rn-nyra-banner-copy">
              <div className="rn-section-meta">
                <span className="rn-section-index">06 /</span>
                <span className="rn-section-eyebrow">PERSONAL AI ASSISTANT</span>
              </div>
              <h2 id="nyra-section-heading" className="rn-nyra-banner-heading">
                {NYRA_IDENTITY.subtitle}
              </h2>
              <p className="rn-nyra-banner-desc">
                {NYRA_IDENTITY.greetingShort}
              </p>
            </div>

            <Button variant="primary" magnetic onClick={openNyra}>
              <Sparkles size={16} aria-hidden="true" />
              <span>Chat with NYRA</span>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
