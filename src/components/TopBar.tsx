import { motion, useScroll, useSpring } from 'motion/react';
import { SLIDES } from '../data/heritageData';

interface TopBarProps {
  activeSlideIndex: number;
  onNavigateSlide: (slideId: string) => void;
}

export function TopBar({ activeSlideIndex, onNavigateSlide }: TopBarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navSlides = SLIDES.slice(0, 5);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#C99846]/18 bg-[#110D0A]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-3.5 md:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#trang-chu"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSlide('trang-chu');
          }}
          className="font-serif text-xl font-semibold tracking-tight text-[#F4EDE1] whitespace-nowrap shrink-0 transition-colors hover:text-[#D6AC61] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99846]"
        >
          Bưu điện TP.HCM
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Điều hướng các chương di sản" className="hidden md:flex items-center gap-7">
          {navSlides.map((slide, idx) => {
            const isActive = activeSlideIndex === idx;
            return (
              <a
                key={slide.id}
                href={`#${slide.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSlide(slide.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99846] ${
                  isActive ? 'text-[#E3BE7B]' : 'text-[#B5A693] hover:text-[#F4EDE1]'
                }`}
              >
                {slide.navLabel}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-[#D6AC61] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigateSlide('ket-thuc')}
            className="border border-[#C99846]/45 bg-[#C99846] px-5 py-2 text-xs font-semibold tracking-wide text-[#130E0A] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#DDB368] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3BE7B] cursor-pointer"
          >
            Thông tin tham quan
          </button>
        </div>
      </div>

      {/* Smooth reading progress hairline */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[#C99846]"
        style={{ scaleX }}
      />
    </header>
  );
}
