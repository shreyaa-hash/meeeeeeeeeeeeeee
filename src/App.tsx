import { lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import { AmbientBackdrop } from './components/layout/AmbientBackdrop';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgress } from './components/motion/ScrollProgress';
import { SectionRail } from './components/motion/SectionRail';
import type { SectionId } from './config/navigation';
import { useActiveSection } from './hooks/useActiveSection';
import { SmoothScrollProvider } from './motion/SmoothScrollProvider';
import { Hero } from './sections/Hero';

// Lazy-load below-the-fold sections & floating assistant to keep initial Hero load fast
const About = lazy(() =>
  import('./sections/About').then((m) => ({ default: m.About })),
);
const Projects = lazy(() =>
  import('./sections/Projects').then((m) => ({ default: m.Projects })),
);
const Skills = lazy(() =>
  import('./sections/Skills').then((m) => ({ default: m.Skills })),
);
const BeyondCode = lazy(() =>
  import('./sections/BeyondCode').then((m) => ({ default: m.BeyondCode })),
);
const Contact = lazy(() =>
  import('./sections/Contact').then((m) => ({ default: m.Contact })),
);
const NyraInvitation = lazy(() =>
  import('./sections/NyraInvitation').then((m) => ({
    default: m.NyraInvitation,
  })),
);
const NyraWidget = lazy(() =>
  import('./components/nyra/NyraWidget').then((m) => ({
    default: m.NyraWidget,
  })),
);

const SECTION_IDS: SectionId[] = [
  'home',
  'about',
  'projects',
  'skills',
  'contact',
];

export function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <ScrollProgress />
        <AmbientBackdrop />
        <SectionRail activeSection={activeSection} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <Navbar activeSection={activeSection} />

          <main id="main-content" tabIndex={-1}>
            <Hero />

            <Suspense fallback={null}>
              <About />
              <Projects />
              <Skills />
              <BeyondCode />
              <Contact />
              <NyraInvitation />
            </Suspense>
          </main>

          <Footer />

          <Suspense fallback={null}>
            <NyraWidget />
          </Suspense>
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export default App;
