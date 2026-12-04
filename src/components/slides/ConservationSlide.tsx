import { ArrowDown } from 'lucide-react';
import { CONSERVATION_PILLARS, HERITAGE_IMAGES } from '../../data/heritageData';
import { HeritageImage } from '../HeritageImage';
import { MotionReveal } from '../MotionReveal';

interface ConservationSlideProps {
  onNextSlide: () => void;
}

export function ConservationSlide({ onNextSlide }: ConservationSlideProps) {
  return (
    <section
      id="bao-ton"
      aria-label="Công tác bảo tồn — Gìn giữ sắc vàng nâu trầm nguyên bản"
      className="flex min-h-screen items-center border-t border-[#3E2E22]/12 bg-[#F5EFE6] py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Preservation Essay + Facade Detail Photograph */}
          <div className="lg:col-span-5">
            <MotionReveal>
              <div className="flex items-center gap-2.5 text-xs tracking-widest uppercase text-[#8C612B]">
                <span className="font-mono tabular-nums">05 / 06</span>
                <span aria-hidden="true">·</span>
                <span>Công tác bảo tồn</span>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.12] text-[#1F1711] [text-wrap:balance]">
                Gìn giữ sắc vàng đất và cấu trúc di sản sống
              </h2>

              <p className="mt-4 text-[15px] leading-[1.75] text-[#4A3828]">
                Bảo tồn Bưu điện Thành phố Hồ Chí Minh là hành trình cân bằng tinh tế giữa kỹ thuật trùng tu chuẩn mực và nhu cầu vận hành liên tục của một bưu cục trung tâm giữa đô thị hiện đại.
              </p>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <HeritageImage
                src={HERITAGE_IMAGES.conservationDetail}
                alt="Chi tiết phù điêu đá, khung cửa gỗ vòm và lớp sơn vàng nâu trầm được trùng tu trên mặt tiền Bưu điện Thành phố Hồ Chí Minh"
                figureCode="Tư liệu 05"
                caption="Bề mặt vữa vàng đất nung sau đợt hiệu chỉnh sắc tố năm 2015 bên cạnh phù điêu đắp nổi và lan can sắt rèn cổ."
                aspectClass="aspect-[4/3]"
                className="mt-8"
              />
            </MotionReveal>
          </div>

          {/* Right Column: 4 Structured Preservation Pillars */}
          <div className="lg:col-span-7">
            <MotionReveal delay={0.12}>
              <div className="divide-y divide-[#3E2E22]/15 border-y border-[#3E2E22]/15">
                {CONSERVATION_PILLARS.map((pillar) => (
                  <article key={pillar.index} className="py-6 md:py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-medium text-[#8C612B] tabular-nums">
                          {pillar.index}.
                        </span>
                        <h3 className="font-serif text-xl font-medium text-[#1F1711] md:text-2xl">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#7A6450]">
                      <span>{pillar.scope}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pillar.standard}</span>
                    </div>

                    <p className="mt-3 text-[15px] leading-[1.75] text-[#3B2D22] max-w-[65ch]">
                      {pillar.description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between">
                <span className="text-xs text-[#6E5B49]">
                  Nguyên tắc trùng tu: Tối thiểu can thiệp · Tối đa nguyên bản
                </span>
                <button
                  type="button"
                  onClick={onNextSlide}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#7C511F] transition-colors hover:text-[#1F1711] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Chương kết</span>
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
