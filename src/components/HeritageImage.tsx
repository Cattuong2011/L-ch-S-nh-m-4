import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface HeritageImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureCode?: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

export function HeritageImage({
  src,
  alt,
  caption,
  figureCode,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: HeritageImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative overflow-hidden bg-[#18120D] border border-[#C99846]/20 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#281E15] via-[#1B140E] to-[#110D0A] p-6 text-center text-[#E8DCCA]">
            <Landmark className="h-8 w-8 text-[#D6AC61]" strokeWidth={1.25} />
            <p className="font-serif text-lg font-medium">{alt}</p>
            <span className="text-xs text-[#D6AC61]/80">Tư liệu kiến trúc Bưu điện TP.HCM</span>
          </div>
        )}
      </div>
      {(caption || figureCode) && (
        <figcaption className="mt-3 flex items-baseline gap-2.5 text-xs leading-relaxed text-[#A89A86]">
          {figureCode && (
            <span className="font-mono text-[11px] font-medium tracking-wider text-[#D6AC61] tabular-nums shrink-0">
              {figureCode}
            </span>
          )}
          {caption && <span className="italic">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
