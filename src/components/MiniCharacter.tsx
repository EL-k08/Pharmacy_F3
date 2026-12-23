import React from 'react';
import { useMiniCharacters } from '../context/MiniCharacterContext';

export type MiniCharacterType =
  | 'pharmacist'
  | 'patient'
  | 'courier'
  | 'capsule'
  | 'heart'
  | 'pill'
  | 'leaf'
  | 'exchange'
  | 'success'
  | 'guide';

export type MiniCharacterSize = 'xs' | 'sm' | 'md' | 'lg';

interface MiniCharacterProps {
  type: MiniCharacterType;
  size?: MiniCharacterSize;
  className?: string;
  ariaLabel?: string;
  animate?: boolean;
}

const SIZE_PX: Record<MiniCharacterSize, number> = {
  xs: 40,
  sm: 52,
  md: 64,
  lg: 76,
};

const DEFAULT_LABELS: Record<MiniCharacterType, string> = {
  pharmacist: 'کاراکتر داروساز',
  patient: 'کاراکتر بیمار',
  courier: 'کاراکتر پیک دارو',
  capsule: 'کاراکتر کپسول سلامت',
  heart: 'کاراکتر قلب سلامت',
  pill: 'کاراکتر قرص مهربان',
  leaf: 'کاراکتر برگ سبز',
  exchange: 'کاراکتر تبادل و اهدا',
  success: 'کاراکتر موفقیت',
  guide: 'کاراکتر راهنما',
};

const Eyes: React.FC<{ cx1: number; cx2: number; cy: number; r?: number; blink?: boolean; happy?: boolean }> = ({
  cx1,
  cx2,
  cy,
  r = 2.6,
  blink = true,
  happy = false,
}) => {
  if (happy) {
    return (
      <g stroke="#4a0e29" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d={`M${cx1 - 3.2} ${cy + 1} Q${cx1} ${cy - 3.2} ${cx1 + 3.2} ${cy + 1}`} />
        <path d={`M${cx2 - 3.2} ${cy + 1} Q${cx2} ${cy - 3.2} ${cx2 + 3.2} ${cy + 1}`} />
      </g>
    );
  }

  return (
    <g className={blink ? 'mc-blink' : undefined} style={{ transformOrigin: `${(cx1 + cx2) / 2}px ${cy}px` }}>
      <circle cx={cx1} cy={cy} r={r} fill="#4a0e29" />
      <circle cx={cx2} cy={cy} r={r} fill="#4a0e29" />
      <circle cx={cx1 - 0.8} cy={cy - 0.9} r={r * 0.36} fill="#ffffff" />
      <circle cx={cx2 - 0.8} cy={cy - 0.9} r={r * 0.36} fill="#ffffff" />
    </g>
  );
};

const Cheeks: React.FC<{ cx1: number; cx2: number; cy: number }> = ({ cx1, cx2, cy }) => (
  <g fill="#f472b6" opacity="0.45">
    <ellipse cx={cx1} cy={cy} rx="3.4" ry="1.9" />
    <ellipse cx={cx2} cy={cy} rx="3.4" ry="1.9" />
  </g>
);

export const MiniCharacter: React.FC<MiniCharacterProps> = ({
  type,
  size = 'md',
  className = '',
  ariaLabel,
  animate = true,
}) => {
  const { showMiniCharacters } = useMiniCharacters();

  if (!showMiniCharacters) return null;

  const px = SIZE_PX[size];

  const renderSvgContent = () => {
    switch (type) {
      case 'pharmacist':
        return (
          <>
            <ellipse cx="32" cy="57" rx="18" ry="4" fill="#c084fc" opacity="0.22" />
            {/* Coat Body */}
            <path d="M18 52 C18 39 46 39 46 52 L44 55 L20 55 Z" fill="#ffffff" stroke="#d8b4fe" strokeWidth="1.5" />
            {/* Purple Inner Collar */}
            <path d="M27 42 L32 49 L37 42" fill="none" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Stethoscope */}
            <path d="M24 41 C24 48 40 48 40 41" fill="none" stroke="#7e22ce" strokeWidth="2" strokeLinecap="round" />
            <circle cx="32" cy="49.5" r="2.2" fill="#34d399" stroke="#ffffff" strokeWidth="1" />
            {/* Head */}
            <circle cx="32" cy="27" r="15" fill="#fde6f3" stroke="#e9d5ff" strokeWidth="1.5" />
            {/* Cute Hair Cap */}
            <path d="M18 25 C18 14 46 14 46 25 C43 19 21 19 18 25 Z" fill="#7c3aed" />
            {/* Mini Medical Badge Cap */}
            <rect x="27" y="10" width="10" height="6" rx="3" fill="#ffffff" stroke="#c084fc" strokeWidth="1.2" />
            <path d="M32 11.4 V14.6 M30.4 13 H33.6" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
            <Eyes cx1={26.5} cx2={37.5} cy={28} />
            <Cheeks cx1={22.5} cx2={41.5} cy={31.5} />
            <path d="M28.5 34 Q32 37.2 35.5 34" fill="none" stroke="#4a0e29" strokeWidth="2" strokeLinecap="round" />
            {/* Waving Hand */}
            <g className="mc-wave" style={{ transformOrigin: '48px 46px' }}>
              <circle cx="49" cy="43" r="4" fill="#fde6f3" stroke="#d8b4fe" strokeWidth="1.2" />
            </g>
          </>
        );

      case 'patient':
        return (
          <>
            <ellipse cx="32" cy="57" rx="17" ry="4" fill="#f472b6" opacity="0.22" />
            {/* Body */}
            <path d="M19 52 C19 40 45 40 45 52 L43 55 L21 55 Z" fill="#f472b6" />
            {/* Head */}
            <circle cx="32" cy="27" r="14.5" fill="#fff1f5" stroke="#fbcfe8" strokeWidth="1.5" />
            {/* Soft Hair */}
            <path d="M18 26 C18 12 46 12 46 26 C42 20 26 22 18 26 Z" fill="#a855f7" />
            <Eyes cx1={26.5} cx2={37.5} cy={28.5} />
            <Cheeks cx1={22.5} cx2={41.5} cy={32} />
            <path d="M28.5 34 Q32 37 35.5 34" fill="none" stroke="#4a0e29" strokeWidth="2" strokeLinecap="round" />
            {/* Tiny Rx Card */}
            <rect x="38" y="38" width="13" height="15" rx="3" fill="#ffffff" stroke="#c084fc" strokeWidth="1.6" transform="rotate(8 44 45)" />
            <path d="M41 42 H47 M41 46 H46" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" transform="rotate(8 44 45)" />
            <circle cx="46.5" cy="49" r="1.6" fill="#34d399" />
          </>
        );

      case 'courier':
        return (
          <>
            <ellipse cx="32" cy="57" rx="18" ry="4" fill="#34d399" opacity="0.24" />
            {/* Body */}
            <path d="M18 52 C18 40 46 40 46 52 L44 55 L20 55 Z" fill="#a78bfa" />
            {/* Head */}
            <circle cx="32" cy="28" r="14" fill="#fff1f5" stroke="#ddd6fe" strokeWidth="1.5" />
            {/* Pastel Helmet */}
            <path d="M17 26 C17 12 47 12 47 26 Z" fill="#34d399" />
            <rect x="16" y="23.5" width="32" height="4.5" rx="2.2" fill="#10b981" />
            <circle cx="32" cy="18" r="3" fill="#ffffff" opacity="0.85" />
            <Eyes cx1={26.5} cx2={37.5} cy={31.5} r={2.4} />
            <Cheeks cx1={22.5} cx2={41.5} cy={34.5} />
            <path d="M29 36.2 Q32 38.8 35 36.2" fill="none" stroke="#4a0e29" strokeWidth="1.9" strokeLinecap="round" />
            {/* Care Box */}
            <rect x="37" y="40" width="16" height="13" rx="3.5" fill="#f9a8d4" stroke="#ec4899" strokeWidth="1.4" />
            <path d="M45 43.2 V49.8 M41.7 46.5 H48.3" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
          </>
        );

      case 'capsule':
        return (
          <>
            <ellipse cx="32" cy="57" rx="15" ry="3.8" fill="#c084fc" opacity="0.25" />
            {/* Rounded Tilted Capsule Body */}
            <g transform="rotate(-10 32 32)">
              <rect x="17" y="10" width="30" height="44" rx="15" fill="#f9a8d4" />
              <path d="M17 31 V25 A15 15 0 0 1 47 25 V31 Z" fill="#a78bfa" />
              {/* Soft Specular Shine */}
              <rect x="22" y="15" width="4.5" height="11" rx="2.25" fill="#ffffff" opacity="0.55" />
              <Eyes cx1={26.5} cx2={37.5} cy={34} />
              <Cheeks cx1={22.5} cx2={41.5} cy={37.5} />
              <path d="M28.5 39.5 Q32 43 35.5 39.5" fill="none" stroke="#4a0e29" strokeWidth="2.1" strokeLinecap="round" />
            </g>
            {/* Tiny Sparkling Cross */}
            <path d="M51 14 V20 M48 17 H54" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
          </>
        );

      case 'heart':
        return (
          <>
            <ellipse cx="32" cy="56" rx="15" ry="3.5" fill="#f472b6" opacity="0.25" />
            {/* Tiny Sprout Leaf */}
            <path d="M32 16 C32 10 38 7 43 8 C42 13 37 16 32 16 Z" fill="#34d399" />
            <path d="M32 16 C31 11 26 9 23 11 C25 14.5 29 16 32 16 Z" fill="#6ee7b7" />
            {/* Plump Heart */}
            <path
              d="M32 52 C14 40 9 29 13 20 C16 13 26 13 32 21 C38 13 48 13 51 20 C55 29 50 40 32 52 Z"
              fill="#f472b6"
            />
            <path d="M19 21 C18 24 19 27 21 29" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.55" />
            <Eyes cx1={26} cx2={38} cy={30} />
            <Cheeks cx1={21.5} cx2={42.5} cy={34} />
            <path d="M28.5 36.2 Q32 39.5 35.5 36.2" fill="none" stroke="#4a0e29" strokeWidth="2.1" strokeLinecap="round" />
          </>
        );

      case 'pill':
        return (
          <>
            <ellipse cx="32" cy="56" rx="16" ry="3.8" fill="#34d399" opacity="0.24" />
            <circle cx="32" cy="31" r="21" fill="#6ee7b7" stroke="#34d399" strokeWidth="2" />
            <path d="M15 31 H49" stroke="#ffffff" strokeWidth="2" opacity="0.45" strokeDasharray="3 3" />
            <path d="M20 18 Q25 14 31 14" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
            <Eyes cx1={25} cx2={39} cy={29} />
            <Cheeks cx1={20.5} cx2={43.5} cy={33.5} />
            <path d="M28 36 Q32 39.5 36 36" fill="none" stroke="#4a0e29" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="51" cy="14" r="3" fill="#c084fc" />
            <circle cx="13" cy="16" r="2.2" fill="#f9a8d4" />
          </>
        );

      case 'leaf':
        return (
          <>
            <ellipse cx="32" cy="56" rx="14" ry="3.5" fill="#34d399" opacity="0.22" />
            <path
              d="M32 52 C14 48 11 31 18 19 C24 9 39 7 49 12 C51 24 49 46 32 52 Z"
              fill="#6ee7b7"
              stroke="#34d399"
              strokeWidth="1.8"
            />
            <path d="M32 52 C31 38 35 24 47 14" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
            <Eyes cx1={26.5} cx2={37.5} cy={31} />
            <Cheeks cx1={22.5} cx2={41.5} cy={35} />
            <path d="M28.5 37.5 Q32 40.8 35.5 37.5" fill="none" stroke="#4a0e29" strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case 'exchange':
        return (
          <>
            <ellipse cx="32" cy="56" rx="22" ry="3.8" fill="#c084fc" opacity="0.22" />
            {/* Left Soft Purple Buddy */}
            <circle cx="21" cy="36" r="13" fill="#c4b5fd" />
            <Eyes cx1={17} cx2={25} cy={34.5} r={2} />
            <path d="M18.5 39 Q21 41.2 23.5 39" fill="none" stroke="#4a0e29" strokeWidth="1.7" strokeLinecap="round" />
            {/* Right Soft Pink Buddy */}
            <circle cx="43" cy="36" r="13" fill="#f9a8d4" />
            <Eyes cx1={39} cx2={47} cy={34.5} r={2} />
            <path d="M40.5 39 Q43 41.2 45.5 39" fill="none" stroke="#4a0e29" strokeWidth="1.7" strokeLinecap="round" />
            {/* Floating Mini Heart Between */}
            <path
              d="M32 24 C26 19.5 25 14 28.5 12.5 C30.5 11.7 31.6 13 32 14.3 C32.4 13 33.5 11.7 35.5 12.5 C39 14 38 19.5 32 24 Z"
              fill="#34d399"
            />
          </>
        );

      case 'success':
        return (
          <>
            <ellipse cx="32" cy="57" rx="17" ry="4" fill="#34d399" opacity="0.25" />
            {/* Confetti Dots */}
            <circle cx="11" cy="18" r="2.8" fill="#f472b6" />
            <circle cx="53" cy="16" r="3" fill="#a78bfa" />
            <circle cx="14" cy="35" r="2" fill="#34d399" />
            <circle cx="51" cy="33" r="2.2" fill="#fbbf24" />
            <path d="M18 10 L21 13 M47 9 L44 12" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" />
            {/* Happy Body */}
            <rect x="16" y="16" width="32" height="36" rx="16" fill="#6ee7b7" stroke="#34d399" strokeWidth="2" />
            <path d="M22 23 Q27 19 33 19" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.65" />
            <Eyes cx1={25.5} cx2={38.5} cy={32} happy />
            <Cheeks cx1={21.5} cx2={42.5} cy={36} />
            <path d="M27.5 37 Q32 43 36.5 37 Z" fill="#4a0e29" />
            {/* Raised Celebrating Hands */}
            <g className="mc-wave" style={{ transformOrigin: '16px 34px' }}>
              <circle cx="11" cy="27" r="4" fill="#6ee7b7" stroke="#34d399" strokeWidth="1.4" />
            </g>
            <circle cx="53" cy="26" r="4" fill="#6ee7b7" stroke="#34d399" strokeWidth="1.4" />
          </>
        );

      case 'guide':
      default:
        return (
          <>
            <ellipse cx="32" cy="57" rx="16" ry="3.8" fill="#a78bfa" opacity="0.22" />
            {/* Soft Lavender Rounded Character */}
            <rect x="16" y="18" width="32" height="34" rx="16" fill="#ddd6fe" stroke="#a78bfa" strokeWidth="1.8" />
            {/* Cute Glasses */}
            <g fill="none" stroke="#7c3aed" strokeWidth="1.8">
              <circle cx="25.5" cy="32" r="5.5" />
              <circle cx="38.5" cy="32" r="5.5" />
              <path d="M31 32 H33" />
            </g>
            <Eyes cx1={25.5} cx2={38.5} cy={32} r={2} />
            <Cheeks cx1={21} cx2={43} cy={39.5} />
            <path d="M29 41.5 Q32 43.2 35 41.5" fill="none" stroke="#4a0e29" strokeWidth="1.9" strokeLinecap="round" />
            {/* Helpful Question Bubble */}
            <circle cx="50" cy="14" r="8.5" fill="#f9a8d4" stroke="#ec4899" strokeWidth="1.4" />
            <text
              x="50"
              y="18"
              textAnchor="middle"
              fontSize="11"
              fontWeight="900"
              fill="#4a0e29"
              fontFamily="Vazirmatn, sans-serif"
            >
              ؟
            </text>
          </>
        );
    }
  };

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none pointer-events-auto transition-transform duration-200 hover:scale-110 ${
        animate ? 'mc-bob' : ''
      } ${className}`}
      style={{ width: px, height: px }}
      role="img"
      aria-label={ariaLabel || DEFAULT_LABELS[type]}
    >
      <svg viewBox="0 0 64 64" width={px} height={px} className="w-full h-full overflow-visible">
        {renderSvgContent()}
      </svg>
    </span>
  );
};
