import { FileDown, Menu, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, NYRA_NAV_ITEM, type SectionId } from '../../config/navigation';
import { EASE_EDITORIAL, SPRING_PILL } from '../../motion/presets';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';
import { Magnetic } from '../motion/Magnetic';
import { Container } from '../ui/Container';

interface NavbarProps {
  activeSection: SectionId;
}

export function Navbar({ activeSection }: NavbarProps) {
  const { scrollToSection } = useSmoothScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!resumeNotice) return;
    const timer = window.setTimeout(() => setResumeNotice(false), 3200);
    return () => window.clearTimeout(timer);
  }, [resumeNotice]);

  const handleNavigate = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header className={`rn-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <Container className="rn-header-inner">
          <a
            href="#home"
            className="rn-brand"
            aria-current={activeSection === 'home' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('#home');
            }}
          >
            <span className="rn-brand-mark" aria-hidden="true">
              SG
            </span>
            <span>Shreya Gupta</span>
            <span className="rn-brand-sub">Portfolio</span>
          </a>

          <nav className="rn-nav-desktop" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className="rn-nav-link"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="rn-nav-pill"
                      className="rn-nav-pill"
                      transition={SPRING_PILL}
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="rn-header-actions">
            <div className="rn-resume-wrap">
              <Magnetic strength={0.28}>
                <button
                  type="button"
                  className="rn-icon-btn"
                  aria-label="Resume PDF (Placeholder — add /public/resume.pdf)"
                  title="Resume (Placeholder)"
                  onClick={() => setResumeNotice((prev) => !prev)}
                >
                  <FileDown size={17} aria-hidden="true" />
                </button>
              </Magnetic>

              <AnimatePresence>
                {resumeNotice && (
                  <motion.div
                    role="status"
                    className="rn-resume-tooltip"
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                  >
                    <span className="rn-badge-dot" aria-hidden="true" />
                    <span>Resume placeholder · add /public/resume.pdf</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              ref={toggleBtnRef}
              type="button"
              className="rn-menu-toggle"
              aria-expanded={mobileOpen}
              aria-controls="rn-mobile-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="rn-mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="rn-mobile-drawer"
              className="rn-mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 36 }}
              transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="rn-section-eyebrow">Navigation</span>
                <button
                  type="button"
                  className="rn-menu-toggle"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    setMobileOpen(false);
                    toggleBtnRef.current?.focus();
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <ul className="rn-mobile-nav-list">
                <li>
                  <a
                    href="#home"
                    className="rn-mobile-nav-link"
                    aria-current={activeSection === 'home' ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate('#home');
                    }}
                  >
                    <span>Home</span>
                    <span className="rn-section-index">01</span>
                  </a>
                </li>
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        className="rn-mobile-nav-link"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(item.href);
                        }}
                      >
                        <span>{item.label}</span>
                        <span className="rn-section-index">{item.index}</span>
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href={NYRA_NAV_ITEM.href}
                    className="rn-mobile-nav-link"
                    aria-current={activeSection === 'nyra' ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(NYRA_NAV_ITEM.href);
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Sparkles size={15} aria-hidden="true" />
                      <span>{NYRA_NAV_ITEM.label}</span>
                    </span>
                    <span className="rn-section-index">{NYRA_NAV_ITEM.index}</span>
                  </a>
                </li>
              </ul>

              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="rn-btn rn-btn--secondary"
                  onClick={() => {
                    setMobileOpen(false);
                    setResumeNotice(true);
                  }}
                >
                  <FileDown size={15} aria-hidden="true" />
                  <span>Resume (Placeholder)</span>
                </button>
                <div style={{ fontSize: 'var(--rn-text-xs)', color: 'var(--rn-text-subtle)' }}>
                  Shreya Gupta · Midnight Blue Edition
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
