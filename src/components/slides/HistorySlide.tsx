import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERITAGE_IMAGES, TIMELINE_MILESTONES } from '../../data/heritageData';
import { HeritageImage } from '../HeritageImage';
import { MotionReveal } from '../MotionReveal';

interface HistorySlideProps {
  onNextSlide: () => void;
}

export function HistorySlide({ onNextSlide }: HistorySlideProps) {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const activeMilestone = TIMELINE_MILESTONES[selectedIndex];

  return (
    <section
      id="lich-su"
      aria-label="Lịch sử hình thành — Biên niên sử 1860 đến nay"
      className="flex min-h-screen items-center border-t border-[#C99846]/16 bg-[#1C150F] py-24 text-[#F4EDE1] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#C99846]/18 pb-7 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2.5 text-xs tracking-widest uppercase text-[#D6AC61]">
                <span className="font-mono tabular-nums">03 / 06</span>
                <span aria-hidden="true">·</span>
                <span>Lịch sử hình thành</span>
              </div>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#FAF6EE] [text-wrap:balance]">
                Từ Sở Điện tín Gia Định đến biểu tượng thế kỷ XIX
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#B9AA95]">
              Chọn từng cột mốc niên đại bên dưới để theo dõi quá trình hình thành, tái thiết và gắn bó của công trình với lịch sử Sài Gòn.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Interactive Timeline Selector & Reading Panel */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <MotionReveal delay={0.08}>
              {/* Timeline Selector Buttons */}
              <div
                role="tablist"
                aria-label="Các cột mốc lịch sử Bưu điện Thành phố Hồ Chí Minh"
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {TIMELINE_MILESTONES.map((item, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={item.year}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setSelectedIndex(idx)}
                      className={`border px-3.5 py-3 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99846] ${
                        isActive
                          ? 'border-[#C99846] bg-[#C99846] text-[#130E0A]'
                          : 'border-[#C99846]/20 bg-[#140F0B]/80 text-[#D3C7B5] hover:border-[#C99846]/55 hover:bg-[#251C14]'
                      }`}
                    >
                      <span
                        className={`block font-mono text-xs font-semibold tabular-nums ${
                          isActive ? 'text-[#130E0A]' : 'text-[#D6AC61]'
                        }`}
                      >
                        {item.year}
                      </span>
                      <span className="mt-1 block truncate text-xs font-medium">
                        {item.era}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Milestone Detail Surface */}
              <div
                role="tabpanel"
                className="mt-6 border border-[#C99846]/20 bg-[#140F0B] p-7 md:p-9"
              >
                <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-wider uppercase text-[#D6AC61]">
                  <span className="font-mono font-medium tabular-nums">
                    Niên đại {activeMilestone.year}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMilestone.era}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#FAF6EE] md:text-3xl [text-wrap:balance]">
                  {activeMilestone.title}
                </h3>

                <p className="mt-4 text-[15.5px] leading-[1.78] tracking-[0.01em] text-[#DDD1C0]">
                  {activeMilestone.summary}
                </p>

                <p className="mt-4 border-t border-[#C99846]/15 pt-4 text-sm leading-relaxed text-[#B5A693]">
                  {activeMilestone.detail}
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.14}>
              <div className="mt-6 flex items-center justify-between border-t border-[#C99846]/15 pt-5">
                <span className="text-xs text-[#A89A86] font-mono tabular-nums">
                  Mốc {String(selectedIndex + 1).padStart(2, '0')} / {String(TIMELINE_MILESTONES.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={onNextSlide}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#D6AC61] transition-colors hover:text-[#FAF6EE] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Khám phá kiến trúc</span>
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column: Historic Corridor & Teak Phone Booths */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <MotionReveal delay={0.12}>
              <HeritageImage
                src={HERITAGE_IMAGES.historyCorridor}
                alt="Ảnh thực tế dãy buồng điện thoại gỗ tếch nâu sẫm đánh số đồng thau dọc hành lang Bưu điện Thành phố Hồ Chí Minh"
                figureCode="Tư liệu 03"
                caption="Dãy buồng điện thoại gỗ tếch nguyên bản dọc hành lang đại sảnh — chứng tích của kỷ nguyên liên lạc đường dài thế kỷ XX."
                aspectClass="aspect-[4/3]"
              />
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
