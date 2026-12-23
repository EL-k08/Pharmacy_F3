import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { MiniCharacter } from './MiniCharacter';

interface HeroProps {
  onStartPrescription: () => void;
  onOpenOcrTest: () => void;
  onOpenPharmacyQueue?: () => void;
  lang: 'fa' | 'en';
}

export const Hero: React.FC<HeroProps> = ({
  onStartPrescription,
  lang,
}) => {
  const isFa = lang === 'fa';

  return (
    <section
      dir={isFa ? 'rtl' : 'ltr'}
      aria-label={isFa ? 'معرفی سامانه نسخه‌یار' : 'NoskheYar Hero'}
      className="relative pt-6 pb-8 lg:pt-10 lg:pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Rounded Hero Card */}
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#ffffff] via-[#fcfaff] to-[#f4efff] dark:from-[#210716] dark:via-[#1a0511] dark:to-[#2a0921] border border-[#eae3f5] dark:border-[#590d22] shadow-[0_20px_55px_-18px_rgba(114,9,183,0.14)] dark:shadow-[0_20px_55px_-18px_rgba(0,0,0,0.55)]">
          {/* Subtle Ambient Glows matching background tint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-[#e9ddff]/55 dark:bg-[#7209b7]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-1/3 w-64 h-64 rounded-full bg-[#fbe8f6]/45 dark:bg-[#f72585]/10 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row items-stretch justify-between min-h-[420px] lg:min-h-[450px] xl:min-h-[490px]">
            {/* RIGHT COLUMN (in RTL): Brand, Headline, Subtitle, Primary CTA */}
            <div className="relative z-10 w-full lg:w-[53%] xl:w-[54%] flex flex-col justify-center items-start text-right px-6 pt-8 pb-6 sm:px-10 sm:pt-12 sm:pb-8 lg:ps-12 xl:ps-16 lg:pe-4 lg:py-12 space-y-5 sm:space-y-6">
              {/* Brand Row */}
              <div className="flex items-center gap-3">
                {/* Custom Capsule-Heart Brand Mark matching mockup */}
                <span className="inline-flex items-center justify-center w-10 h-10 shrink-0" aria-hidden="true">
                  <svg viewBox="0 0 44 44" className="w-10 h-10 drop-shadow-[0_6px_12px_rgba(147,51,234,0.28)]">
                    <defs>
                      <linearGradient id="noskheBrandPink" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ff4d94" />
                        <stop offset="100%" stopColor="#c026d3" />
                      </linearGradient>
                      <linearGradient id="noskheBrandPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#9333ea" />
                        <stop offset="100%" stopColor="#4c1d95" />
                      </linearGradient>
                    </defs>
                    <rect
                      x="9"
                      y="7"
                      width="15"
                      height="27"
                      rx="7.5"
                      transform="rotate(-38 16.5 20.5)"
                      fill="url(#noskheBrandPink)"
                    />
                    <rect
                      x="20"
                      y="7"
                      width="15"
                      height="27"
                      rx="7.5"
                      transform="rotate(38 27.5 20.5)"
                      fill="url(#noskheBrandPurple)"
                    />
                    <path
                      d="M19 18.5 L22 15.5 L25 18.5 L22 21.5 Z"
                      fill="#ffffff"
                      opacity="0.95"
                    />
                  </svg>
                </span>
                <span className="text-xl sm:text-2xl font-black tracking-tight text-[#5b21b6] dark:text-[#e9d5ff]">
                  {isFa ? 'نسخه‌یار' : 'NoskheYar'}
                </span>
              </div>

              {/* Main Display Headline */}
              <h2 className="text-[1.5rem] sm:text-3xl lg:text-[1.95rem] xl:text-[2.45rem] font-black text-[#1d182b] dark:text-white leading-[1.45] tracking-tight">
                {isFa ? (
                  <>
                    نسخه‌ات رو{' '}
                    <span className="bg-gradient-to-l from-[#a21caf] via-[#8b2fc9] to-[#7209b7] dark:from-[#e879f9] dark:to-[#c084fc] bg-clip-text text-transparent">
                      آنلاین
                    </span>{' '}
                    بفرست،
                    <br />
                    فقط{' '}
                    <span className="bg-gradient-to-l from-[#ec268f] via-[#d91b7a] to-[#a21caf] dark:from-[#f472b6] dark:to-[#e879f9] bg-clip-text text-transparent">
                      ۲ دقیقه‌ای
                    </span>{' '}
                    تحویل بگیر!
                  </>
                ) : (
                  <>
                    Send Your Rx{' '}
                    <span className="bg-gradient-to-l from-[#a21caf] to-[#7209b7] dark:from-[#e879f9] dark:to-[#c084fc] bg-clip-text text-transparent">
                      Online
                    </span>
                    ,
                    <br />
                    Pick Up in{' '}
                    <span className="bg-gradient-to-l from-[#ec268f] to-[#a21caf] dark:from-[#f472b6] dark:to-[#e879f9] bg-clip-text text-transparent">
                      Just 2 Minutes!
                    </span>
                  </>
                )}
              </h2>

              {/* Subtitle */}
              <p className="text-sm sm:text-base lg:text-[17px] font-semibold text-[#4a4259] dark:text-[#d8b4cc] leading-relaxed max-w-xl">
                {isFa
                  ? 'سفارش آسان دارو از داروخانه‌های معتبر شهر'
                  : 'Easy medication ordering from trusted local pharmacies'}
              </p>

              {/* Primary Pill CTA Button + Mini Character */}
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartPrescription}
                  className="group inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:px-10 sm:py-4 rounded-full bg-gradient-to-r from-[#f43f8e] via-[#b5179e] to-[#5b21b6] hover:brightness-105 active:scale-[0.98] text-white font-black text-sm sm:text-base shadow-[0_14px_30px_-6px_rgba(147,51,234,0.48)] hover:shadow-[0_18px_36px_-6px_rgba(236,72,153,0.55)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f72585] focus-visible:ring-offset-2"
                >
                  <span>{isFa ? 'شروع سفارش' : 'Start Order'}</span>
                  <ArrowLeft
                    size={18}
                    className={`transition-transform duration-200 ${
                      isFa ? 'group-hover:-translate-x-1' : 'rotate-180 group-hover:translate-x-1'
                    }`}
                  />
                </button>
                <MiniCharacter type="capsule" size="md" ariaLabel={isFa ? 'کپسول راهنمای نسخه‌یار' : 'NoskheYar Capsule Mascot'} />
              </div>
            </div>

            {/* LEFT COLUMN (in RTL): Curved Pharmacy Bag Visual + Lavender Accent + Decorative Lines */}
            <div className="relative w-full lg:w-[47%] xl:w-[46%] flex items-end justify-end overflow-hidden select-none">
              <div className="relative w-full max-w-[500px] ms-auto aspect-[545/490] lg:max-w-none lg:ms-0 lg:aspect-auto lg:h-full lg:min-h-[450px] xl:min-h-[490px]">
                {/* Fallback backdrop behind SVG image */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#ebe3ff]/60 via-transparent to-transparent dark:from-[#3b0d4c]/40 pointer-events-none"
                />

                <svg
                  viewBox="0 0 545 490"
                  preserveAspectRatio="xMinYMid slice"
                  className="w-full h-full block"
                  role="img"
                  aria-label={isFa ? 'کیسه داروخانه نسخه‌یار به همراه بطری دارو و قرص' : 'NoskheYar pharmacy bag and medication'}
                >
                  <defs>
                    <clipPath id="heroCurvedPhotoMask">
                      <path d="M 0,0 L 128,0 C 256,24 358,84 422,148 C 470,196 490,250 489,310 C 487,382 440,446 352,490 L 0,490 Z" />
                    </clipPath>
                  </defs>

                  {/* Clipped Photo */}
                  <g clipPath="url(#heroCurvedPhotoMask)">
                    <rect x="0" y="0" width="500" height="490" fill="#ece6f6" />
                    <image
                      href="/assets/aistudio/Hero_Section_aeb7dd0d.png"
                      x="-18"
                      y="-18"
                      width="1062"
                      height="526"
                      preserveAspectRatio="xMinYMin slice"
                    />
                  </g>

                  {/* Bottom-Left Soft Lavender Organic Swoosh */}
                  <path
                    d="M 0,392 Q 168,456 353,490 L 0,490 Z"
                    className="fill-[#dccbfe] dark:fill-[#6d28d9]/45"
                  />

                  {/* Three Small Decorative Burst Lines Next to the Curve */}
                  <g strokeLinecap="round" strokeWidth="4.6" fill="none">
                    <line x1="438" y1="68" x2="441" y2="90" stroke="#7e22ce" />
                    <line x1="469" y1="76" x2="454" y2="96" stroke="#c04ee6" />
                    <line x1="486" y1="103" x2="462" y2="110" stroke="#f43f8e" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
