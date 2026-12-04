import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { ACCESSION_FACTS, HERITAGE_IMAGES } from '../../data/heritageData';

interface HeroSlideProps {
  onNextSlide: () => void;
}

export function HeroSlide({ onNextSlide }: HeroSlideProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      id="trang-chu"
      ref={containerRef}
      aria-label="Trang chủ — Bưu điện Thành phố Hồ Chí Minh"
      className="relative flex min-h-screen flex-col justify-between bg-[#1D150E] pt-[61px] text-[#F5EFE6]"
    >
      {/* Full-bleed photographic canvas with measured scrim */}
      <div className="relative flex flex-1 items-end overflow-hidden">
        <motion.div
          style={prefersReduced ? undefined : { y: imageY, scale: imageScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={HERITAGE_IMAGES.heroFacade}
            alt="Mặt tiền kiến trúc vàng đất trầm của Bưu điện Thành phố Hồ Chí Minh trong nắng sớm"
            referrerPolicy="no-referrer"
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Measured contrast scrim (>= 4.5:1 text contrast) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#19120C] via-[#19120C]/62 to-[#19120C]/25"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-14 pt-28 md:px-10 md:pb-20">
          <div className="max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center gap-2.5 text-xs tracking-widest uppercase text-[#E2C99E]">
              <span className="font-mono tabular-nums">01 / 06</span>
              <span aria-hidden="true">·</span>
              <span>Di sản kiến trúc đô thị</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">1886 — 1891</span>
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[1.06] tracking-tight text-[#FAF6EE] [text-wrap:balance]">
              Bưu điện Thành phố Hồ Chí Minh
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E7DDD0] md:text-lg">
              Dấu ấn kiến trúc Tân cổ điển phương Tây hòa quyện cùng sắc vàng nâu trầm đặc trưng giữa trung tâm Sài Gòn — nơi lưu giữ nhịp cầu thông tin và ký ức đô thị suốt hơn một thế kỷ.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onNextSlide}
                className="inline-flex items-center gap-2.5 bg-[#B3833E] px-6 py-3 text-sm font-medium text-[#18110B] transition-colors duration-200 hover:bg-[#C99A55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C99E] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Khám phá hành trình di sản</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <span className="text-xs tracking-wider uppercase text-[#D2C3AE]">
                Cuộn mượt để theo dõi 6 chương
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Institutional Accession Strip below the hero image frame */}
      <div className="relative z-10 border-t border-[#E2C99E]/18 bg-[#19120C]">
        <dl className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-[#E2C99E]/15 px-6 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4 md:px-10">
          {ACCESSION_FACTS.map((fact) => (
            <div key={fact.label} className="py-4 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <dt className="text-[11px] font-medium tracking-widest uppercase text-[#B89B74]">
                {fact.label}
              </dt>
              <dd className="mt-1 font-serif text-base font-medium text-[#F5EFE6] tabular-nums">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
