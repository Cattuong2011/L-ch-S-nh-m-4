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
      className="flex min-h-screen items-center border-t border-[#E2C99E]/15 bg-[#211912] py-24 text-[#F5EFE6] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2C99E]/16 pb-7 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2.5 text-xs tracking-widest uppercase text-[#D4A762]">
                <span className="font-mono tabular-nums">04 / 06</span>
                <span aria-hidden="true">·</span>
                <span>Kiến trúc</span>
              </div>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#FAF6EE] [text-wrap:balance]">
                Tân cổ điển châu Âu trong khí hậu nhiệt đới
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#D2C3AE]">
              Từ mặt đứng đối xứng chuẩn mực đến hệ khung vòm thép lấy sáng của xưởng Gustave Eiffel, mỗi chi tiết đều tính toán cho sự thông thoáng và trường tồn.
            </p>
          </div>
        </MotionReveal>

        {/* Dominant 16:9 Architectural Vaulted Ceiling Photograph */}
        <MotionReveal delay={0.08}>
          <figure className="mt-8">
            <div className="relative overflow-hidden border border-[#E2C99E]/18 bg-[#18110C] aspect-[16/9] max-h-[480px] w-full">
              <img
                src={HERITAGE_IMAGES.architectureVault}
                alt="Góc nhìn ngước lên mái vòm thép uốn cong kiểu Eiffel và bản đồ cổ năm 1892 bên trong Bưu điện Thành phố Hồ Chí Minh"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2.5 flex items-baseline gap-2.5 text-xs text-[#C7B69F]">
              <span className="font-mono text-[11px] tracking-wider text-[#D4A762] tabular-nums shrink-0">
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
              className="flex flex-col divide-y divide-[#E2C99E]/14 border-y border-[#E2C99E]/14 lg:col-span-5"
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
                    className={`flex items-baseline justify-between gap-4 px-4 py-4 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4A762] ${
                      isSelected
                        ? 'bg-[#2E2319] text-[#FAF6EE]'
                        : 'bg-transparent text-[#C7B69F] hover:bg-[#2A1F16]/60 hover:text-[#F5EFE6]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isSelected ? 'text-[#D4A762]' : 'text-[#9C8870]'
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
              className="flex flex-col justify-between border border-[#E2C99E]/16 bg-[#2A1F16] p-7 md:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex items-center gap-2.5 text-xs tracking-wider uppercase text-[#D4A762]">
                  <span className="font-mono tabular-nums">{activeElement.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>Hồ sơ cấu kiện kiến trúc</span>
                </div>

                <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#FAF6EE] md:text-3xl [text-wrap:balance]">
                  {activeElement.name}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.75] text-[#E5DACB]">
                  {activeElement.description}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E2C99E]/14 pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-medium tracking-widest uppercase text-[#B89B74]">
                      Vật liệu chủ đạo
                    </dt>
                    <dd className="mt-1 text-sm text-[#F5EFE6]">{activeElement.material}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-widest uppercase text-[#B89B74]">
                      Quy mô &amp; Thông số
                    </dt>
                    <dd className="mt-1 text-sm text-[#F5EFE6] tabular-nums">
                      {activeElement.dimensions}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#E2C99E]/14 pt-4 sm:flex-row sm:items-center">
                <p className="text-xs italic leading-relaxed text-[#C7B69F]">
                  {activeElement.curatorNote}
                </p>
                <button
                  type="button"
                  onClick={onNextSlide}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#D4A762] transition-colors hover:text-[#FAF6EE] cursor-pointer whitespace-nowrap shrink-0"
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
