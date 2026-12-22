import React, { useEffect, useState } from 'react';
import { Award, RotateCcw, Sparkles, X } from 'lucide-react';
import { KIBERON_COIN_IMAGE } from '../data/missionData';

interface KnittedKiberonCoinProps {
  sizeClass?: string;
  glow?: boolean;
  alt?: string;
  className?: string;
}

/**
 * Handcrafted 3D knitted golden wool coin ("Киберон") with soft yarn edge shadow.
 */
export const KnittedKiberonCoin: React.FC<KnittedKiberonCoinProps> = ({
  sizeClass = 'w-20 h-20',
  glow = false,
  alt = 'Вязаная золотая монетка Киберон',
  className = '',
}) => {
  return (
    <div
      className={`relative rounded-full overflow-hidden select-none shrink-0 ${sizeClass} ${className}`}
      style={{
        boxShadow: glow
          ? '0 14px 36px -6px rgba(223, 175, 72, 0.55), 0 8px 20px rgba(4, 18, 19, 0.72), 0 0 0 2px rgba(223, 175, 72, 0.45)'
          : '0 10px 22px -6px rgba(4, 18, 19, 0.68), 0 0 0 1.5px rgba(223, 175, 72, 0.35)',
      }}
    >
      <img
        src={KIBERON_COIN_IMAGE}
        alt={alt}
        draggable={false}
        className="w-full h-full object-cover scale-[1.24]"
      />
      {/* Soft warm wool inner highlight rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#fcfbf8]/25"
      />
    </div>
  );
};

interface KnittedYarnStarProps {
  size?: number;
  variant?: 'gold' | 'cream' | 'burgundy';
  className?: string;
}

/**
 * Delicate handcrafted yarn-stitched 4-point star & spark element.
 */
const KnittedYarnStar: React.FC<KnittedYarnStarProps> = ({
  size = 24,
  variant = 'gold',
  className = '',
}) => {
  const fill =
    variant === 'cream'
      ? '#f6efe4'
      : variant === 'burgundy'
        ? '#962530'
        : '#dfaf48';
  const stitch =
    variant === 'cream'
      ? '#c99737'
      : variant === 'burgundy'
        ? '#dfaf48'
        : '#fcfbf8';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{
        filter: 'drop-shadow(0 3px 8px rgba(4, 18, 19, 0.5))',
      }}
    >
      <path
        d="M18 3C19.6 11.2 24.8 16.4 33 18C24.8 19.6 19.6 24.8 18 33C16.4 24.8 11.2 19.6 3 18C11.2 16.4 16.4 11.2 18 3Z"
        fill={fill}
        stroke={stitch}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 8.5V27.5M8.5 18H27.5"
        stroke={stitch}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="2 2.4"
        opacity="0.85"
      />
      <circle cx="18" cy="18" r="2.2" fill={stitch} />
    </svg>
  );
};

// 9 orbiting knitted coins around 1 central hero coin = 10 Kiberons total
const CEREMONY_ORBIT_COINS = [
  { id: 1, x: -145, y: -58, size: 'w-14 h-14 sm:w-16 sm:h-16', delay: '920ms', tilt: '-12deg', restTilt: '-8deg' },
  { id: 2, x: 145, y: -58, size: 'w-14 h-14 sm:w-16 sm:h-16', delay: '980ms', tilt: '12deg', restTilt: '8deg' },
  { id: 3, x: -96, y: -116, size: 'w-12 h-12 sm:w-14 sm:h-14', delay: '1060ms', tilt: '-16deg', restTilt: '-10deg' },
  { id: 4, x: 96, y: -116, size: 'w-12 h-12 sm:w-14 sm:h-14', delay: '1120ms', tilt: '16deg', restTilt: '10deg' },
  { id: 5, x: 0, y: -134, size: 'w-14 h-14 sm:w-16 sm:h-16', delay: '1180ms', tilt: '6deg', restTilt: '0deg' },
  { id: 6, x: -156, y: 28, size: 'w-12 h-12 sm:w-14 sm:h-14', delay: '1240ms', tilt: '-10deg', restTilt: '-6deg' },
  { id: 7, x: 156, y: 28, size: 'w-12 h-12 sm:w-14 sm:h-14', delay: '1300ms', tilt: '10deg', restTilt: '6deg' },
  { id: 8, x: -94, y: 102, size: 'w-14 h-14 sm:w-16 sm:h-16', delay: '1360ms', tilt: '-14deg', restTilt: '-8deg' },
  { id: 9, x: 94, y: 102, size: 'w-14 h-14 sm:w-16 sm:h-16', delay: '1420ms', tilt: '14deg', restTilt: '8deg' },
];

const CEREMONY_SPARKS: {
  id: number;
  x: number;
  y: number;
  size: number;
  variant: 'gold' | 'cream' | 'burgundy';
  delay: string;
}[] = [
  { id: 1, x: -58, y: -76, size: 22, variant: 'cream', delay: '1280ms' },
  { id: 2, x: 64, y: -74, size: 20, variant: 'gold', delay: '1360ms' },
  { id: 3, x: -116, y: -12, size: 24, variant: 'gold', delay: '1440ms' },
  { id: 4, x: 118, y: -10, size: 22, variant: 'cream', delay: '1500ms' },
  { id: 5, x: -46, y: 74, size: 18, variant: 'gold', delay: '1560ms' },
  { id: 6, x: 48, y: 74, size: 20, variant: 'cream', delay: '1620ms' },
];

interface KiberonCeremonyOverlayProps {
  onFinish: () => void;
}

/**
 * Full-screen festive award ceremony played when completing Stage 04 ("Я ЗАВЕРШИЛ МИССИЮ!").
 */
export const KiberonCeremonyOverlay: React.FC<KiberonCeremonyOverlayProps> = ({
  onFinish,
}) => {
  const [canDismiss, setCanDismiss] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setCanDismiss(true), 3300);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onFinish();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onFinish]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ceremony-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto kiberon-backdrop-anim bg-[#051719]/90 backdrop-blur-md"
    >
      {/* Subtle golden + burgundy warm aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] rounded-full kiberon-aura-anim"
          style={{
            background:
              'radial-gradient(circle, rgba(223,175,72,0.34) 0%, rgba(125,29,38,0.18) 42%, rgba(9,38,40,0) 72%)',
          }}
        />
      </div>

      {/* Top right gentle close / skip button */}
      <button
        type="button"
        onClick={onFinish}
        aria-label="Закрыть сцену награждения"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#f6efe4]/85 bg-[#0b2e30]/85 border border-[#dfaf48]/35 hover:border-[#dfaf48] hover:text-[#fcfbf8] transition-colors"
      >
        <span>{canDismiss ? 'К итогам' : 'Пропустить'}</span>
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Main Ceremony Stage */}
      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center py-6">
        {/* Orbital Coin Stage (1 central + 9 orbiting knitted Kiberons = 10) */}
        <div className="kiberon-stage-ring relative w-[290px] h-[250px] sm:w-[390px] sm:h-[310px] flex items-center justify-center mb-3 sm:mb-5">
          {/* Knitted Yarn Stars & Sparks */}
          {CEREMONY_SPARKS.map((spark) => (
            <div
              key={spark.id}
              className="absolute left-1/2 top-1/2 kiberon-spark-anim pointer-events-none"
              style={
                {
                  '--spark-x': `calc(${spark.x}px * var(--ring-scale))`,
                  '--spark-y': `calc(${spark.y}px * var(--ring-scale))`,
                  '--delay': spark.delay,
                } as React.CSSProperties
              }
            >
              <KnittedYarnStar size={spark.size} variant={spark.variant} />
            </div>
          ))}

          {/* 9 Orbiting Knitted Kiberons */}
          {CEREMONY_ORBIT_COINS.map((coin) => (
            <div
              key={coin.id}
              className="absolute left-1/2 top-1/2 kiberon-orbit-coin-anim pointer-events-none"
              style={
                {
                  '--orbit-x': `calc(${coin.x}px * var(--ring-scale))`,
                  '--orbit-y': `calc(${coin.y}px * var(--ring-scale))`,
                  '--delay': coin.delay,
                  '--tilt': coin.tilt,
                  '--rest-tilt': coin.restTilt,
                } as React.CSSProperties
              }
            >
              <KnittedKiberonCoin
                sizeClass={coin.size}
                alt=""
                className="kiberon-float-slow"
              />
            </div>
          ))}

          {/* Central Hero Knitted Kiberon Coin */}
          <div className="relative z-10 kiberon-hero-coin-anim">
            <div className="kiberon-float-slow">
              <KnittedKiberonCoin
                sizeClass="w-28 h-28 sm:w-36 sm:h-36"
                glow
                alt="Крупная вязаная золотая монетка Киберон"
              />
            </div>
          </div>
        </div>

        {/* Award Typography Sequence */}
        <div className="space-y-2.5 sm:space-y-3 max-w-lg px-2">
          <p
            id="ceremony-title"
            className="kiberon-text-anim font-display text-2xl sm:text-3xl font-extrabold tracking-wide text-[#fcfbf8]"
            style={
              {
                '--delay': '2250ms',
                textShadow: '0 4px 18px rgba(4,18,19,0.75)',
              } as React.CSSProperties
            }
          >
            ПОЗДРАВЛЯЕМ!
          </p>

          <p
            className="kiberon-text-anim text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#efe5d5]"
            style={{ '--delay': '2480ms' } as React.CSSProperties}
          >
            ТЫ ПОЛУЧИЛ(А)
          </p>

          <div
            className="kiberon-text-anim pt-0.5"
            style={{ '--delay': '2700ms' } as React.CSSProperties}
          >
            <span
              className="inline-block font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#dfaf48]"
              style={{
                textShadow:
                  '0 2px 0 rgba(125,29,38,0.65), 0 10px 28px rgba(223,175,72,0.38)',
              }}
            >
              +10 КИБЕРОНОВ
            </span>
          </div>

          <p
            className="kiberon-text-anim text-sm sm:text-lg text-[#f6efe4]/95 leading-relaxed pt-1"
            style={{ '--delay': '3050ms' } as React.CSSProperties}
          >
            Твоя цифровая магия превращается в настоящие достижения!
          </p>
        </div>

        {/* Final Reveal CTA */}
        <div
          className="kiberon-text-anim mt-6 sm:mt-7"
          style={{ '--delay': '3450ms' } as React.CSSProperties}
        >
          <button
            type="button"
            onClick={onFinish}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide academy-btn-primary shadow-xl"
          >
            <Award className="w-5 h-5 text-[#dfaf48]" />
            <span>ОТКРЫТЬ ФИНАЛ И ИТОГИ</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface KiberonRewardSectionProps {
  onReplay: () => void;
}

// Persistent settled arrangement of 10 knitted Kiberons on the Final screen
const SETTLED_WREATH_COINS = [
  { id: 1, x: -96, y: -46, size: 'w-11 h-11 sm:w-13 sm:h-13' },
  { id: 2, x: 96, y: -46, size: 'w-11 h-11 sm:w-13 sm:h-13' },
  { id: 3, x: -58, y: -88, size: 'w-10 h-10 sm:w-12 sm:h-12' },
  { id: 4, x: 58, y: -88, size: 'w-10 h-10 sm:w-12 sm:h-12' },
  { id: 5, x: 0, y: -98, size: 'w-11 h-11 sm:w-12 sm:h-12' },
  { id: 6, x: -108, y: 18, size: 'w-10 h-10 sm:w-11 sm:h-11' },
  { id: 7, x: 108, y: 18, size: 'w-10 h-10 sm:w-11 sm:h-11' },
  { id: 8, x: -64, y: 74, size: 'w-11 h-11 sm:w-12 sm:h-12' },
  { id: 9, x: 64, y: 74, size: 'w-11 h-11 sm:w-12 sm:h-12' },
];

/**
 * Persistent settled "+10 КИБЕРОНОВ" knitted composition rendered on the FinalView screen.
 */
export const KiberonRewardSection: React.FC<KiberonRewardSectionProps> = ({
  onReplay,
}) => {
  return (
    <section
      aria-labelledby="kiberon-reward-heading"
      className="relative overflow-hidden rounded-2xl academy-surface-teal diorama-showcase-frame p-6 sm:p-8 lg:p-10"
    >
      {/* Subtle warm radial glow behind coin composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(223,175,72,0.22) 0%, rgba(125,29,38,0.1) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Settled 10 Knitted Kiberon Composition */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="kiberon-stage-ring relative w-[240px] h-[215px] sm:w-[290px] sm:h-[245px] flex items-center justify-center">
            {/* Knitted Stars */}
            <div
              className="absolute left-1/2 top-1/2 pointer-events-none"
              style={{
                transform:
                  'translate(calc(-50% - 48px * var(--ring-scale)), calc(-50% - 54px * var(--ring-scale)))',
              }}
            >
              <KnittedYarnStar size={18} variant="cream" />
            </div>
            <div
              className="absolute left-1/2 top-1/2 pointer-events-none"
              style={{
                transform:
                  'translate(calc(-50% + 52px * var(--ring-scale)), calc(-50% - 50px * var(--ring-scale)))',
              }}
            >
              <KnittedYarnStar size={18} variant="gold" />
            </div>
            <div
              className="absolute left-1/2 top-1/2 pointer-events-none"
              style={{
                transform:
                  'translate(calc(-50% + 0px), calc(-50% + 86px * var(--ring-scale)))',
              }}
            >
              <KnittedYarnStar size={20} variant="cream" />
            </div>

            {/* 9 Surrounding Knitted Coins */}
            {SETTLED_WREATH_COINS.map((coin) => (
              <div
                key={coin.id}
                className="absolute left-1/2 top-1/2 pointer-events-none"
                style={{
                  transform: `translate(calc(-50% + ${coin.x}px * var(--ring-scale)), calc(-50% + ${coin.y}px * var(--ring-scale)))`,
                }}
              >
                <KnittedKiberonCoin
                  sizeClass={coin.size}
                  alt=""
                  className="kiberon-float-slow"
                />
              </div>
            ))}

            {/* Central Large Knitted Kiberon */}
            <div className="relative z-10 kiberon-float-slow">
              <KnittedKiberonCoin
                sizeClass="w-24 h-24 sm:w-28 sm:h-28"
                glow
                alt="Центральная вязаная золотая монетка Киберон в композиции награды"
              />
            </div>
          </div>
        </div>

        {/* Right: Award Inscription + Replay */}
        <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#dfaf48]">
            <Sparkles className="w-4 h-4" />
            <span>ПОЗДРАВЛЯЕМ!</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#efe5d5]">ТЫ ПОЛУЧИЛ(А)</span>
          </div>

          <h2
            id="kiberon-reward-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#dfaf48] leading-tight"
            style={{
              textShadow:
                '0 2px 0 rgba(125,29,38,0.6), 0 8px 22px rgba(4,18,19,0.55)',
            }}
          >
            +10 КИБЕРОНОВ
          </h2>

          <p className="text-base sm:text-lg text-[#fcfbf8] font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
            Твоя цифровая магия превращается в настоящие достижения!
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wide bg-[#092628]/85 text-[#dfaf48] border border-[#dfaf48]/45 hover:bg-[#092628] hover:border-[#dfaf48] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Повторить анимацию награды</span>
            </button>

            <span className="text-xs text-[#efe5d5]/75">
              Памятная визуальная награда за завершение миссии
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
