import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { ARCHITECTURE_ELEMENTS, HERITAGE_IMAGES } from '../../data/heritageData';
import { MotionReveal } from '../MotionReveal';

interface ArchitectureSlideProps {
  onNextSlide: () => void;
}

export function ArchitectureSlide({ onNextSlide }: ArchitectureSlideProps) {
  const [selectedId, setSelectedId] = useState(ARCHITECTURE_ELEMENTS[1].id);
  const activeElement =
    ARCHITECTURE_ELEMENTS.find((item) => item.id === selectedId) ?? ARCHITECTURE_ELEMENTS[0];

  return (
    <section
      id="kien-truc"
      aria-label="Kiến trúc — Giao thoa Tân cổ điển và kết cấu thép"
      className="flex min-h-screen items-center border-t border-[#C99846]/16 bg-[#110D0A] py-24 text-[#F4EDE1] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#C99846]/18 pb-7 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2.5 text-xs tracking-widest uppercase text-[#D6AC61]">
                <span className="font-mono tabular-nums">04 / 06</span>
                <span aria-hidden="true">·</span>
                <span>Kiến trúc</span>
              </div>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#FAF6EE] [text-wrap:balance]">
                Tân cổ điển châu Âu trong khí hậu nhiệt đới
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#B9AA95]">
              Từ mặt đứng đối xứng chuẩn mực đến hệ khung vòm thép lấy sáng của xưởng Gustave Eiffel, mỗi chi tiết đều tính toán cho sự thông thoáng và trường tồn.
            </p>
          </div>
        </MotionReveal>

        {/* Dominant 16:9 Architectural Vaulted Ceiling Photograph */}
        <MotionReveal delay={0.08}>
          <figure className="mt-8">
            <div className="relative overflow-hidden border border-[#C99846]/22 bg-[#0B0806] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] aspect-[16/9] max-h-[480px] w-full">
              <img
                src={HERITAGE_IMAGES.architectureVault}
                alt="Ảnh thực tế góc nhìn ngước lên mái vòm thép tán đinh kiểu Eiffel và bức bản đồ cổ 1892 bên trong Bưu điện TP.HCM"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline gap-2.5 text-xs text-[#A89A86]">
              <span className="font-mono text-[11px] tracking-wider text-[#D6AC61] tabular-nums shrink-0">
                Tư liệu 04
              </span>
              <span className="italic">
                Hệ vì kèo vòm thép tán đinh cao vút kết hợp cửa kính lấy sáng và bức bản đồ Nam Kỳ — Campuchia năm 1892 trên đầu hồi đại sảnh.
              </span>
            </figcaption>
          </figure>
        </MotionReveal>

        {/* Interactive Architectural Study Selector */}
        <MotionReveal delay={0.14}>
          <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: 4-Element Menu */}
            <div
              role="tablist"
              aria-label="Các hạng mục kiến trúc tiêu biểu"
              className="flex flex-col divide-y divide-[#C99846]/15 border-y border-[#C99846]/15 lg:col-span-5"
            >
              {ARCHITECTURE_ELEMENTS.map((item) => {
                const isSelected = item.id === activeElement.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    className={`flex items-baseline justify-between gap-4 px-4 py-4 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C99846] ${
                      isSelected
                        ? 'bg-[#221912] text-[#FAF6EE]'
                        : 'bg-transparent text-[#B5A693] hover:bg-[#19130E] hover:text-[#F4EDE1]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isSelected ? 'text-[#D6AC61]' : 'text-[#8E7F6D]'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="font-serif text-lg font-medium leading-snug">
                        {item.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Architectural Detail Card */}
            <div
              role="tabpanel"
              className="flex flex-col justify-between border border-[#C99846]/20 bg-[#19130E] p-7 md:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex items-center gap-2.5 text-xs tracking-wider uppercase text-[#D6AC61]">
                  <span className="font-mono tabular-nums">{activeElement.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>Hồ sơ cấu kiện kiến trúc</span>
                </div>

                <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#FAF6EE] md:text-3xl [text-wrap:balance]">
                  {activeElement.name}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.78] tracking-[0.01em] text-[#DDD1C0]">
                  {activeElement.description}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#C99846]/15 pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-medium tracking-widest uppercase text-[#B59766]">
                      Vật liệu chủ đạo
                    </dt>
                    <dd className="mt-1 text-sm text-[#F4EDE1]">{activeElement.material}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-widest uppercase text-[#B59766]">
                      Quy mô &amp; Thông số
                    </dt>
                    <dd className="mt-1 text-sm text-[#F4EDE1] tabular-nums">
                      {activeElement.dimensions}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#C99846]/15 pt-4 sm:flex-row sm:items-center">
                <p className="text-xs italic leading-relaxed text-[#A89A86]">
                  {activeElement.curatorNote}
                </p>
                <button
                  type="button"
                  onClick={onNextSlide}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#D6AC61] transition-colors hover:text-[#FAF6EE] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Chương 05</span>
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
