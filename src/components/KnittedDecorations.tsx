import React from 'react';
import { Award, Sparkles } from 'lucide-react';

/**
 * Clean golden winter hairline divider with subtle center star accent.
 */
export const AcademyDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      className={`w-full flex items-center gap-4 py-1 select-none ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c99737]/45 to-[#c99737]/45" />
      <Sparkles className="w-4 h-4 text-[#c99737]" />
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c99737]/45 to-[#c99737]/45" />
    </div>
  );
};

/**
 * Prestigious Academy award crest for the Final Screen: DESIGNER LEVEL: UNLOCKED
 */
export const DesignerLevelCrest: React.FC = () => {
  return (
    <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-gradient-to-br from-[#7d1d26] to-[#591118] border border-[#dfaf48]/60 shadow-[0_16px_32px_-12px_rgba(89,17,24,0.65)]">
      <div className="w-11 h-11 rounded-xl bg-[#092628] border border-[#dfaf48]/70 flex items-center justify-center shrink-0">
        <Award className="w-5 h-5 text-[#dfaf48]" />
      </div>
      <div className="text-left">
        <p className="text-[11px] font-medium tracking-[0.14em] text-[#f6efe4]/85 uppercase">
          Академия цифровой магии
        </p>
        <p className="font-mono-num text-sm sm:text-base font-semibold tracking-wider text-[#dfaf48] mt-0.5">
          DESIGNER LEVEL: UNLOCKED
        </p>
      </div>
    </div>
  );
};

/**
 * Diorama showcase frame with warm golden rim and resilient fallback container.
 */
export const DioramaFrame: React.FC<{
  src: string;
  alt: string;
  fallbackTitle: string;
  aspectClass?: string;
  className?: string;
}> = ({
  src,
  alt,
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
  className = '',
}) => {
  const [hasError, setHasError] = React.useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#092628] diorama-showcase-frame ${className}`}
    >
      <div className={`relative w-full ${aspectClass} overflow-hidden`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center academy-surface-teal text-[#f6efe4]">
            <Sparkles className="w-8 h-8 text-[#dfaf48] mb-3" />
            <p className="font-display text-sm font-semibold">{fallbackTitle}</p>
          </div>
        )}
      </div>
    </div>
  );
};
