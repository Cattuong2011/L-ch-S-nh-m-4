import { useCallback, useEffect, useState } from 'react';
import { SLIDES } from './data/heritageData';
import { TopBar } from './components/TopBar';
import { SlideRail } from './components/SlideRail';
import { HeroSlide } from './components/slides/HeroSlide';
import { IntroSlide } from './components/slides/IntroSlide';
import { HistorySlide } from './components/slides/HistorySlide';
import { ArchitectureSlide } from './components/slides/ArchitectureSlide';
import { ConservationSlide } from './components/slides/ConservationSlide';
import { ClosingSlide } from './components/slides/ClosingSlide';

export default function App() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const navigateToSlide = useCallback((slideId: string) => {
    const target = document.getElementById(slideId);
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  // Track currently visible slide via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const ratios = new Map<string, number>();

    SLIDES.forEach((slide, idx) => {
      const el = document.getElementById(slide.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratios.set(slide.id, entry.intersectionRatio);
          });

          let bestIndex = idx;
          let maxRatio = -1;
          SLIDES.forEach((s, i) => {
            const ratio = ratios.get(s.id) ?? 0;
            if (ratio > maxRatio) {
              maxRatio = ratio;
              bestIndex = i;
            }
          });

          if (maxRatio > 0.15) {
            setActiveSlideIndex(bestIndex);
          }
        },
        {
          threshold: [0.1, 0.25, 0.45, 0.65],
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // Keyboard slide navigation (PageUp / PageDown) for presentation ergonomics
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (event.key === 'PageDown') {
        event.preventDefault();
        const nextIdx = Math.min(activeSlideIndex + 1, SLIDES.length - 1);
        navigateToSlide(SLIDES[nextIdx].id);
      } else if (event.key === 'PageUp') {
        event.preventDefault();
        const prevIdx = Math.max(activeSlideIndex - 1, 0);
        navigateToSlide(SLIDES[prevIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlideIndex, navigateToSlide]);

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1F1711]">
      <TopBar activeSlideIndex={activeSlideIndex} onNavigateSlide={navigateToSlide} />
      <SlideRail activeSlideIndex={activeSlideIndex} onNavigateSlide={navigateToSlide} />

      <main>
        <HeroSlide onNextSlide={() => navigateToSlide('gioi-thieu')} />
        <IntroSlide onNextSlide={() => navigateToSlide('lich-su')} />
        <HistorySlide onNextSlide={() => navigateToSlide('kien-truc')} />
        <ArchitectureSlide onNextSlide={() => navigateToSlide('bao-ton')} />
        <ConservationSlide onNextSlide={() => navigateToSlide('ket-thuc')} />
        <ClosingSlide onNavigateSlide={navigateToSlide} />
      </main>
    </div>
  );
}
