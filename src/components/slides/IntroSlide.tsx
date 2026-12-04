import { ArrowDown } from 'lucide-react';
import { HERITAGE_IMAGES } from '../../data/heritageData';
import { HeritageImage } from '../HeritageImage';
import { MotionReveal } from '../MotionReveal';

interface IntroSlideProps {
  onNextSlide: () => void;
}

export function IntroSlide({ onNextSlide }: IntroSlideProps) {
  return (
    <section
      id="gioi-thieu"
      aria-label="Giới thiệu — Biểu tượng kiến trúc giữa lòng thành phố"
      className="flex min-h-screen items-center border-t border-[#C99846]/16 bg-[#16110D] py-24 text-[#F4EDE1] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Curatorial Essay */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <MotionReveal>
              <div className="flex items-center gap-2.5 text-xs tracking-widest uppercase text-[#D6AC61]">
                <span className="font-mono tabular-nums">02 / 06</span>
                <span aria-hidden="true">·</span>
                <span>Giới thiệu chung</span>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#FAF6EE] [text-wrap:balance]">
                Nhịp cầu ký ức giữa quảng trường Công xã Paris
              </h2>

              <div className="mt-6 border-t border-[#C99846]/18 pt-7 space-y-5 text-[15.5px] leading-[1.82] tracking-[0.01em] text-[#D3C7B5] max-w-[66ch]">
                <p className="editorial-dropcap">
                  Tọa lạc đối diện Nhà thờ Đức Bà tại số 02 Công xã Paris, Bưu điện Thành phố Hồ Chí Minh là một trong những công trình kiến trúc công cộng lâu đời và giàu sức gợi nhất của đô thị phương Nam. Không đơn thuần là một di tích tĩnh lặng, nơi đây vẫn ngày ngày đón người dân đến gửi thư, đóng dấu bưu chính và đón hàng triệu bước chân du khách tìm về vẻ đẹp Sài Gòn xưa.
                </p>
                <p>
                  Bản sắc thị giác của công trình được định hình bởi sự hòa quyện tinh tế giữa lớp tường vữa vàng đất trầm ấm, hệ cửa chớp gỗ xanh rêu cổ điển và sắc nâu sâu thẳm của quầy gỗ gụ, đồng thau bên trong đại sảnh. Vẻ trầm mặc sang trọng ấy giúp tòa nhà đứng vững vượt lên trên mọi đổi thay hối hả của khu trung tâm Quận 1.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <blockquote className="mt-9 border-y border-[#C99846]/20 py-6">
                <p className="font-serif text-xl italic leading-relaxed text-[#EFE6D7] md:text-2xl">
                  “Một công trình bưu điện không chỉ đo đếm bằng khoảng cách địa lý của những lá thư, mà bằng cách nó giữ lại hơi thở thời gian trong từng vòm cửa.”
                </p>
                <footer className="mt-3 text-xs tracking-wider uppercase text-[#B59766]">
                  Hồ sơ kiến trúc Đô thị Sài Gòn — Chợ Lớn
                </footer>
              </blockquote>

              <div className="mt-8 flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#A89A86]">
                  <span className="font-mono tabular-nums text-[#D6AC61]">135+ năm vận hành liên tục</span>
                  <span aria-hidden="true">·</span>
                  <span>Di sản kiến trúc cấp Thành phố</span>
                </div>

                <button
                  type="button"
                  onClick={onNextSlide}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#D6AC61] transition-colors hover:text-[#FAF6EE] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Chương 03</span>
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column: Grand Central Hall Documentary Photo */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <MotionReveal delay={0.14} className="h-full flex flex-col justify-center">
              <HeritageImage
                src={HERITAGE_IMAGES.introHall}
                alt="Ảnh thực tế đại sảnh vòm cao với quầy giao dịch gỗ gụ và nền gạch hoa văn cổ bên trong Bưu điện Thành phố Hồ Chí Minh"
                figureCode="Tư liệu 02"
                caption="Đại sảnh giao dịch chính với dãy quầy gỗ gụ tối màu, hệ vòm thép Eiffel lấy sáng và nền gạch bông hình học nguyên bản."
                aspectClass="aspect-[4/3] lg:aspect-[4/4.3]"
                priority
              />
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
