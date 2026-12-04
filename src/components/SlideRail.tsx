import { ChevronDown, ChevronUp } from 'lucide-react';
import { SLIDES } from '../data/heritageData';

interface SlideRailProps {
  activeSlideIndex: number;
  onNavigateSlide: (slideId: string) => void;
}

export function SlideRail({ activeSlideIndex, onNavigateSlide }: SlideRailProps) {
  const prevSlide = activeSlideIndex > 0 ? SLIDES[activeSlideIndex - 1] : null;
  const nextSlide = activeSlideIndex < SLIDES.length - 1 ? SLIDES[activeSlideIndex + 1] : null;

  return (
    <aside
      aria-label="Thanh chuyển trang trình chiếu"
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-3"
    >
      <button
        type="button"
        disabled={!prevSlide}
        onClick={() => prevSlide && onNavigateSlide(prevSlide.id)}
        aria-label="Trang trước"
        className="flex h-9 w-9 items-center justify-center border border-[#C99846]/25 bg-[#16110D]/90 text-[#D6AC61] backdrop-blur-sm transition-colors duration-200 hover:border-[#D6AC61] hover:text-[#FAF6EE] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
      >
        <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
      </button>

      <nav className="flex flex-col items-end gap-1.5 border-y border-[#C99846]/20 py-3">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlideIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onNavigateSlide(slide.id)}
              aria-current={isActive ? 'step' : undefined}
              className={`group flex items-center gap-2.5 py-1 text-right transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99846] ${
                isActive ? 'text-[#E3BE7B]' : 'text-[#8E7F6D] hover:text-[#F4EDE1]'
              }`}
            >
              <span
                className={`text-[11px] font-medium tracking-wide whitespace-nowrap transition-opacity duration-200 ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
              >
                {slide.title}
              </span>
              <span
                className={`font-mono text-xs tabular-nums transition-all duration-200 ${
                  isActive ? 'font-semibold text-[#E3BE7B]' : 'text-[#7F7160]'
                }`}
              >
                {slide.index}
              </span>
              <span
                aria-hidden="true"
                className={`h-[1.5px] transition-all duration-200 ${
                  isActive ? 'w-5 bg-[#D6AC61]' : 'w-2 bg-[#C99846]/30 group-hover:w-3.5'
                }`}
              />
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        disabled={!nextSlide}
        onClick={() => nextSlide && onNavigateSlide(nextSlide.id)}
        aria-label="Trang tiếp theo"
        className="flex h-9 w-9 items-center justify-center border border-[#C99846]/25 bg-[#16110D]/90 text-[#D6AC61] backdrop-blur-sm transition-colors duration-200 hover:border-[#D6AC61] hover:text-[#FAF6EE] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
      >
        <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </aside>
  );
}
