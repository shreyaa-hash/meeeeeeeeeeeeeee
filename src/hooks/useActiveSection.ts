import { useEffect, useState } from 'react';
import type { SectionId } from '../config/navigation';

export function useActiveSection(sectionIds: readonly SectionId[]) {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0] ?? 'home');

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const elements = sectionIds
        .map((id) => ({ id, el: document.getElementById(id) }))
        .filter((item): item is { id: SectionId; el: HTMLElement } =>
          item.el !== null,
        );

      if (elements.length === 0) return;

      const docBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 40;
      if (docBottom) {
        const lastId = elements[elements.length - 1]?.id;
        if (lastId) {
          setActiveId((prev) => (prev === lastId ? prev : lastId));
          return;
        }
      }

      const anchorY = window.innerHeight * 0.36;
      let current: SectionId = elements[0].id;

      for (const item of elements) {
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = item.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const scheduleCompute = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });

    const observer = new MutationObserver(scheduleCompute);
    const mainEl = document.getElementById('main-content') ?? document.body;
    observer.observe(mainEl, { childList: true, subtree: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeId;
}
