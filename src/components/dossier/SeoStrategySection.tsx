import React, { useState } from 'react';
import {
  Search,
  Globe,
  FileUp,
  Calculator,
  MapPin,
  CreditCard,
  ShieldCheck,
  Clock,
  Target,
  LayoutTemplate,
  ArrowLeft,
} from 'lucide-react';

interface SeoKeyword {
  term: string;
  volume: number;
  volumeLabel: string;
  difficulty: number;
  lpId: 'home' | 'rx' | 'bnpl';
}

const SEO_KEYWORDS: SeoKeyword[] = [
  {
    term: 'ارسال نسخه الکترونیک تامین اجتماعی',
    volume: 2200,
    volumeLabel: '۲,۲۰۰',
    difficulty: 41,
    lpId: 'rx',
  },
  {
    term: 'استعلام قیمت دارو با بیمه',
    volume: 1800,
    volumeLabel: '۱,۸۰۰',
    difficulty: 34,
    lpId: 'bnpl',
  },
  {
    term: 'داروخانه شبانه‌روزی تفت',
    volume: 1400,
    volumeLabel: '۱,۴۰۰',
    difficulty: 28,
    lpId: 'home',
  },
  {
    term: 'ثبت آنلاین نسخه تفت',
    volume: 950,
    volumeLabel: '۹۵۰',
    difficulty: 22,
    lpId: 'rx',
  },
  {
    term: 'خرید اقساطی دارو یزد تفت',
    volume: 680,
    volumeLabel: '۶۸۰',
    difficulty: 19,
    lpId: 'bnpl',
  },
  {
    term: 'داروخانه خیابان ساحلی تفت',
    volume: 540,
    volumeLabel: '۵۴۰',
    difficulty: 15,
    lpId: 'home',
  },
];

interface LandingMap {
  id: 'home' | 'rx' | 'bnpl';
  name: string;
  url: string;
  googleTitle: string;
  googleDesc: string;
  cta: string;
  blocks: { label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[];
}

const LANDING_MAPS: Record<'home' | 'rx' | 'bnpl', LandingMap> = {
  home: {
    id: 'home',
    name: 'صفحه اصلی تفت',
    url: 'darootaft.ir',
    googleTitle: 'داروتفت | دریافت ۲ دقیقه‌ای نسخه از داروخانه‌های تفت',
    googleDesc: 'ثبت آنلاین نسخه و تحویل بدون صف از ۶ داروخانه مجاز شهرستان تفت.',
    cta: 'ثبت نسخه یا کد رهگیری',
    blocks: [
      { label: 'ثبت فوری نسخه', icon: FileUp },
      { label: 'داروخانه‌های باز', icon: MapPin },
      { label: 'استعلام هزینه', icon: Calculator },
    ],
  },
  rx: {
    id: 'rx',
    name: 'صفحه ثبت نسخه',
    url: 'darootaft.ir/rx-upload',
    googleTitle: 'ثبت آنلاین نسخه تفت | رزرو فوری و کد تحویل',
    googleDesc: 'ارسال تصویر یا کد رهگیری نسخه، تأیید داروساز و تحویل سریع از باجه.',
    cta: 'بارگذاری تصویر نسخه',
    blocks: [
      { label: 'بارگذاری نسخه', icon: FileUp },
      { label: 'تأیید داروساز', icon: ShieldCheck },
      { label: 'کد تحویل ۲ دقیقه‌ای', icon: Clock },
    ],
  },
  bnpl: {
    id: 'bnpl',
    name: 'صفحه اقساط سلامت',
    url: 'darootaft.ir/health-bnpl',
    googleTitle: 'خرید اقساطی دارو در تفت | تسهیلات ۲ تا ۱۲ ماهه',
    googleDesc: 'محاسبه شفاف سهم بیمه و پرداخت اقساطی داروهای مزمن بدون ضامن.',
    cta: 'محاسبه قسط ماهانه',
    blocks: [
      { label: 'تفکیک سهم بیمه', icon: Calculator },
      { label: 'انتخاب اقساط', icon: CreditCard },
      { label: 'تأیید سریع اعتبار', icon: ShieldCheck },
    ],
  },
};

const MAX_VOLUME = 2200;

export const SeoStrategySection: React.FC = () => {
  const [selectedTerm, setSelectedTerm] = useState<string>(SEO_KEYWORDS[0].term);

  const activeKeyword =
    SEO_KEYWORDS.find((k) => k.term === selectedTerm) || SEO_KEYWORDS[0];
  const activeMap = LANDING_MAPS[activeKeyword.lpId];

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 sm:p-7 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Clean Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] to-[#7209b7] text-white flex items-center justify-center shrink-0">
          <Search size={19} />
        </div>
        <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white leading-snug">
          سند راهبردی سئو
        </h3>
      </div>

      {/* Minimal Visual 2-Column Flow: Target Keywords -> Landing Page Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Right Column: Target Keywords */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-black text-[#590d22] dark:text-[#f72585]">
            <Target size={15} />
            <span>کلمات کلیدی هدف</span>
          </div>

          <div className="space-y-2.5">
            {SEO_KEYWORDS.map((kw) => {
              const isSelected = kw.term === activeKeyword.term;
              const isEasy = kw.difficulty < 25;
              const widthPct = Math.max(20, Math.round((kw.volume / MAX_VOLUME) * 100));

              return (
                <button
                  key={kw.term}
                  type="button"
                  onClick={() => setSelectedTerm(kw.term)}
                  className={`w-full text-right p-3.5 rounded-2xl border transition-colors cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-[#fdf0f7] dark:bg-[#2b091f] border-[#f72585]'
                      : 'bg-[#faf4f8] dark:bg-[#250918] border-transparent hover:border-[#ecd3e5] dark:hover:border-[#590d22]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white leading-snug">
                      {kw.term}
                    </span>
                    <span
                      className={`text-[11px] font-black shrink-0 ${
                        isEasy
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {isEasy ? 'آسان' : 'متوسط'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full bg-white dark:bg-[#190510] overflow-hidden">
                      <div
                        style={{ width: `${widthPct}%` }}
                        className={`h-full rounded-full transition-all duration-300 ${
                          isSelected
                            ? 'bg-gradient-to-l from-[#f72585] to-[#7209b7]'
                            : 'bg-[#d8b4fe] dark:bg-[#7209b7]/70'
                        }`}
                      />
                    </div>
                    <span className="text-xs font-black text-[#590d22] dark:text-[#f72585] tabular-nums shrink-0 w-12 text-left">
                      {kw.volumeLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Left Column: Linked Landing Page Structure */}
        <div className="lg:col-span-6 space-y-3 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-xs font-black text-[#590d22] dark:text-[#f72585]">
            <span className="inline-flex items-center gap-2">
              <LayoutTemplate size={15} />
              <span>ساختار صفحه لندینگ</span>
            </span>
            <span className="text-[#6e5564] dark:text-[#d8b4cc] font-bold">
              {activeMap.name}
            </span>
          </div>

          <div className="flex-1 rounded-3xl bg-[#faf4f8] dark:bg-[#250918] p-5 flex flex-col justify-between gap-5">
            {/* Search Query Visual */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]">
                <Search size={14} className="text-[#7209b7] dark:text-[#f72585] shrink-0" />
                <span className="text-xs font-bold text-[#38040e] dark:text-white leading-snug">
                  {activeKeyword.term}
                </span>
              </div>

              {/* Clean Google Preview */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#fdf0f7] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585] flex items-center justify-center shrink-0">
                    <Globe size={13} />
                  </div>
                  <span
                    dir="ltr"
                    className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400"
                  >
                    {activeMap.url}
                  </span>
                </div>
                <div className="text-sm font-black text-blue-700 dark:text-blue-400 leading-snug">
                  {activeMap.googleTitle}
                </div>
                <p className="text-xs text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                  {activeMap.googleDesc}
                </p>
              </div>
            </div>

            {/* Minimal Visual Page Wireframe */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-2.5">
                {activeMap.blocks.map((block, idx) => {
                  const Icon = block.icon;
                  return (
                    <div
                      key={block.label}
                      className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] flex flex-col items-center text-center gap-2"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#fdf0f7] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#f72585] flex items-center justify-center">
                        <Icon size={17} />
                      </div>
                      <span className="text-[11px] font-black text-[#38040e] dark:text-white leading-snug tabular-nums">
                        {(idx + 1).toLocaleString('fa-IR')}. {block.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="p-3 rounded-2xl bg-gradient-to-l from-[#590d22] to-[#7209b7] text-white flex items-center justify-between px-4 text-xs font-black">
                <span>اقدام اصلی صفحه</span>
                <span className="inline-flex items-center gap-1.5">
                  <span>{activeMap.cta}</span>
                  <ArrowLeft size={14} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
