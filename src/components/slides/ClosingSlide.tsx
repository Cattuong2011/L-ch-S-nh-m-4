import { ArrowUp } from 'lucide-react';
import { HERITAGE_IMAGES, SLIDES, VISITOR_INFO } from '../../data/heritageData';
import { MotionReveal } from '../MotionReveal';

interface ClosingSlideProps {
  onNavigateSlide: (slideId: string) => void;
}

export function ClosingSlide({ onNavigateSlide }: ClosingSlideProps) {
  return (
    <section
      id="ket-thuc"
      aria-label="Kết thúc — Thông tin tham quan và lời kết"
      className="relative flex min-h-screen flex-col justify-between border-t border-[#C99846]/18 bg-[#0E0A07] text-[#F4EDE1]"
    >
      {/* Twilight Photographic Epilogue Banner */}
      <div className="relative flex flex-1 items-center overflow-hidden py-24 md:py-28">
        <div className="absolute inset-0">
          <img
            src={HERITAGE_IMAGES.closingTwilight}
            alt="Ảnh thực tế Bưu điện Thành phố Hồ Chí Minh rực sáng dịu nhẹ trong ánh đèn hổ phách lúc chạng vạng"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0E0A07] via-[#0E0A07]/78 to-[#0E0A07]/45"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10">
          <MotionReveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 text-xs tracking-widest uppercase text-[#D6AC61]">
                <span className="font-mono tabular-nums">06 / 06</span>
                <span aria-hidden="true">·</span>
                <span>Kết thúc</span>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(2.25rem,4.4vw,3.8rem)] font-medium leading-[1.08] text-[#FAF6EE] [text-wrap:balance]">
                Ánh đèn vàng nâu giữ trọn ký ức Sài Gòn
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-[1.82] tracking-[0.01em] text-[#E2D7C6] md:text-lg">
                Khi hoàng hôn buông xuống quảng trường Công xã Paris, những khung cửa vòm thắp sáng vẫn tiếp tục kể câu chuyện về sự bền bỉ của di sản — nơi quá khứ không nằm sau tủ kính, mà đồng hành cùng từng cánh thư gửi đi khắp năm châu.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigateSlide('trang-chu')}
                  className="inline-flex items-center gap-2.5 bg-[#C99846] px-6 py-3 text-sm font-semibold text-[#130E0A] transition-colors duration-200 hover:bg-[#DDB368] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3BE7B] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
                  <span>Quay lại Trang chủ</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateSlide('kien-truc')}
                  className="border border-[#C99846]/40 bg-[#140F0B]/75 px-5 py-3 text-sm font-medium text-[#F4EDE1] transition-colors duration-200 hover:border-[#D6AC61] hover:bg-[#221912] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3BE7B] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Xem lại hồ sơ kiến trúc
                </button>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>

      {/* Operational Visitor Strip + Minimal Institutional Footer */}
      <div className="relative z-10 border-t border-[#C99846]/18 bg-[#0B0805]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <dl className="grid grid-cols-1 divide-y divide-[#C99846]/15 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {VISITOR_INFO.map((info) => (
              <div key={info.label} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
                <dt className="text-[11px] font-medium tracking-widest uppercase text-[#B59766]">
                  {info.label}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#F4EDE1] tabular-nums">
                  {info.value}
                </dd>
              </div>
            ))}
          </dl>

          <footer className="flex flex-col justify-between gap-4 border-t border-[#C99846]/14 py-6 text-xs text-[#9E8E7A] md:flex-row md:items-center">
            <p>
              Bưu điện Thành phố Hồ Chí Minh · Triển lãm chuyên đề Di sản Kiến trúc Đô thị
            </p>
            <nav aria-label="Liên kết nhanh 6 chương" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {SLIDES.map((slide) => (
                <a
                  key={slide.id}
                  href={`#${slide.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSlide(slide.id);
                  }}
                  className="transition-colors hover:text-[#F4EDE1] whitespace-nowrap shrink-0"
                >
                  {slide.index}. {slide.navLabel}
                </a>
              ))}
            </nav>
          </footer>
        </div>
      </div>
    </section>
  );
}
