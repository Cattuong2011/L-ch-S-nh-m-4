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
        className={`relative overflow-hidden bg-[#2C2117] border border-[#3E2E22]/15 ${aspectClass}`}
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
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#3A2B1E] via-[#2A1F15] to-[#1D150E] p-6 text-center text-[#E5D7C3]">
            <Landmark className="h-8 w-8 text-[#C49A52]" strokeWidth={1.25} />
            <p className="font-serif text-lg font-medium">{alt}</p>
            <span className="text-xs text-[#C49A52]/80">Tư liệu kiến trúc Bưu điện TP.HCM</span>
          </div>
        )}
      </div>
      {(caption || figureCode) && (
        <figcaption className="mt-2.5 flex items-baseline gap-2.5 text-xs leading-relaxed text-[#6E5B49]">
          {figureCode && (
            <span className="font-mono text-[11px] font-medium tracking-wider text-[#8C612B] tabular-nums shrink-0">
              {figureCode}
            </span>
          )}
          {caption && <span className="italic">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
