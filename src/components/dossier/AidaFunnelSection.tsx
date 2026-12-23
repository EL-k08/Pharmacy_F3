import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Activity,
  BookOpen,
  Sparkles,
  TrendingUp,
  AlertCircle,
  Users,
  Eye,
  Heart,
  ShoppingBag,
  QrCode,
  Share2,
  Bookmark,
  MessageCircle,
  ArrowLeft,
} from 'lucide-react';

type StageKey = 'awareness' | 'interest' | 'desire' | 'action';

interface InboundSample {
  id: string;
  channel: string;
  title: string;
  hook: string;
  cta: string;
  targetStage: string;
  metrics: { label: string; value: string }[];
}

const INBOUND_SAMPLES: InboundSample[] = [
  {
    id: 'clinic-qr',
    channel: 'استند QR درمانگاه',
    title: 'بدون صف، همین الان دارو را رزرو کن',
    hook: 'کد نسخه الکترونیک را اسکن کن و قبل از خروج از مطب، موجودی داروخانه منتخب تفت را ببین.',
    cta: 'اسکن و استعلام موجودی',
    targetStage: 'آگاهی ⟵ علاقه',
    metrics: [
      { label: 'نرخ اسکن', value: '۱۸٪' },
      { label: 'زمان تا ثبت', value: '۴۵ ثانیه' },
    ],
  },
  {
    id: 'local-guide',
    channel: 'محتوای آموزشی ایتا',
    title: 'داروخانه‌های شبانه‌روزی تفت امشب کدام‌ها هستند؟',
    hook: 'لیست به‌روز شیفت شب + راهنمای استعلام قیمت دارو با بیمه تامین اجتماعی و سلامت.',
    cta: 'مشاهده وضعیت باز بودن',
    targetStage: 'آگاهی ⟵ اشتیاق',
    metrics: [
      { label: 'بازارسال محلی', value: '۳۲۰+' },
      { label: 'کلیک به سایت', value: '۲۴٪' },
    ],
  },
];

const BASE_FINAL_ORDERS = Math.round(
  (Math.round((Math.round((3000 * 62) / 100) * 61) / 100) * 63) / 100
);

export const AidaFunnelSection: React.FC = () => {
  const [activeView, setActiveView] = useState<'simulator' | 'inbound'>('simulator');
  const [selectedStage, setSelectedStage] = useState<StageKey>('action');
  const [selectedSampleId, setSelectedSampleId] = useState<string>(INBOUND_SAMPLES[0].id);

  // Interactive adjustable funnel conversion rates
  const [visitors, setVisitors] = useState<number>(3000);
  const [rateInterest, setRateInterest] = useState<number>(62);
  const [rateDesire, setRateDesire] = useState<number>(61);
  const [rateAction, setRateAction] = useState<number>(63);

  // Real-time cascading stage calculations
  const stageAwareness = visitors;
  const stageInterest = Math.round((stageAwareness * rateInterest) / 100);
  const stageDesire = Math.round((stageInterest * rateDesire) / 100);
  const stageAction = Math.round((stageDesire * rateAction) / 100);

  const pctInterestOfTotal = Math.round((stageInterest / Math.max(1, visitors)) * 100);
  const pctDesireOfTotal = Math.round((stageDesire / Math.max(1, visitors)) * 100);
  const pctActionOfTotal = Math.round((stageAction / Math.max(1, visitors)) * 100);
  const orderDelta = stageAction - BASE_FINAL_ORDERS;

  const dropI = stageAwareness - stageInterest;
  const dropD = stageInterest - stageDesire;
  const dropA = stageDesire - stageAction;

  const transitions = [
    { key: 'interest' as const, label: 'آگاهی ⟵ علاقه', rate: rateInterest, setter: setRateInterest, dropped: dropI },
    { key: 'desire' as const, label: 'علاقه ⟵ اشتیاق', rate: rateDesire, setter: setRateDesire, dropped: dropD },
    { key: 'action' as const, label: 'اشتیاق ⟵ اقدام', rate: rateAction, setter: setRateAction, dropped: dropA },
  ];
  const bottleneck = [...transitions].sort((a, b) => a.rate - b.rate)[0];

  const funnelStages: {
    key: StageKey;
    label: string;
    count: number;
    pctOfTotal: number;
    tip: string;
    channel: string;
    gradient: string;
    icon: React.ElementType;
  }[] = [
    {
      key: 'awareness',
      label: 'آگاهی',
      count: stageAwareness,
      pctOfTotal: 100,
      tip: 'نصب استند QR در درمانگاه‌های تفت و محتوای آموزشی بومی ایتا ترافیک را افزایش می‌دهد.',
      channel: 'QR مطب · سئو محلی تفت',
      gradient: 'from-[#a855f7] to-[#c084fc]',
      icon: Eye,
    },
    {
      key: 'interest',
      label: 'علاقه',
      count: stageInterest,
      pctOfTotal: pctInterestOfTotal,
      tip: 'نمایش شفاف داروخانه‌های باز و محاسبه سریع سهم بیمه جلوی ریزش اولیه را می‌گیرد.',
      channel: 'جستجوگر دارو · استعلام هزینه',
      gradient: 'from-[#c084fc] to-[#e879f9]',
      icon: Heart,
    },
    {
      key: 'desire',
      label: 'اشتیاق',
      count: stageDesire,
      pctOfTotal: pctDesireOfTotal,
      tip: 'تضمین موجودی واقعی و امکان تقسیط بدون ضامن نسخ سنگین اعتماد خرید را بالا می‌برد.',
      channel: 'پیش‌فاکتور شفاف · اقساط سلامت',
      gradient: 'from-[#f472b6] to-[#f9a8d4]',
      icon: Sparkles,
    },
    {
      key: 'action',
      label: 'اقدام نهایی',
      count: stageAction,
      pctOfTotal: pctActionOfTotal,
      tip: 'تحویل ۲ دقیقه‌ای در باجه اکسپرس و پیامک آنی باعث ثبت سفارش مجدد ماه بعد می‌شود.',
      channel: 'کد باجه · پیامک اکسپرس',
      gradient: 'from-[#fb7185] to-[#f472b6]',
      icon: ShoppingBag,
    },
  ];

  const activeStage = funnelStages.find((s) => s.key === selectedStage) || funnelStages[3];
  const ActiveStageIcon = activeStage.icon;
  const activeSample = INBOUND_SAMPLES.find((s) => s.id === selectedSampleId) || INBOUND_SAMPLES[0];

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 sm:p-7 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Compact Header & Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0">
            <Activity size={19} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white leading-snug">
            شبیه‌ساز قیف بازاریابی و نرخ تبدیل
          </h3>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#faf4f8] dark:bg-[#2b091f] rounded-xl border border-[#ecd3e5] dark:border-[#590d22] self-start">
          <button
            type="button"
            onClick={() => setActiveView('simulator')}
            className={`px-3.5 py-2 rounded-lg text-xs font-black whitespace-nowrap shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeView === 'simulator'
                ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                : 'text-[#590d22] dark:text-[#d8b4cc] hover:bg-white dark:hover:bg-[#1f0714]'
            }`}
          >
            <SlidersHorizontal size={14} />
            <span>شبیه‌ساز قیف</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('inbound')}
            className={`px-3.5 py-2 rounded-lg text-xs font-black whitespace-nowrap shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeView === 'inbound'
                ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                : 'text-[#590d22] dark:text-[#d8b4cc] hover:bg-white dark:hover:bg-[#1f0714]'
            }`}
          >
            <BookOpen size={14} />
            <span>محتوای درون‌گرا</span>
          </button>
        </div>
      </div>

      {activeView === 'simulator' ? (
        <div className="space-y-6">
          {/* 3 Live Outcome KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                <Users size={14} className="text-[#7209b7]" />
                <span>ورودی ماهانه</span>
              </div>
              <div className="text-xl font-black text-[#38040e] dark:text-white mt-1 tabular-nums">
                {stageAwareness.toLocaleString('fa-IR')} نفر
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#fdf0f7] dark:bg-[#2b091f] border border-[#f72585]/30">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#f72585]">
                <ShoppingBag size={14} />
                <span>سفارش نهایی ماهانه</span>
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-xl font-black text-[#38040e] dark:text-white tabular-nums">
                  {stageAction.toLocaleString('fa-IR')}
                </span>
                {orderDelta !== 0 && (
                  <span
                    className={`text-xs font-black tabular-nums ${
                      orderDelta > 0
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    ({orderDelta > 0 ? `+${orderDelta.toLocaleString('fa-IR')}` : orderDelta.toLocaleString('fa-IR')})
                  </span>
                )}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <TrendingUp size={14} />
                <span>نرخ تبدیل کل</span>
              </div>
              <div className="text-xl font-black text-emerald-800 dark:text-emerald-300 mt-1 tabular-nums">
                {pctActionOfTotal.toLocaleString('fa-IR')}٪
              </div>
            </div>
          </div>

          {/* Main Split: Lighter 3D Funnel (7 cols) + Sliders (5 cols) */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div className="xl:col-span-7 bg-[#fcf8fb] dark:bg-[#1a0511] rounded-3xl p-5 sm:p-6 border border-[#ecd3e5] dark:border-[#590d22] space-y-5">
              {/* Lighter Real-time 3D Frustum Funnel */}
              <div className="relative py-2 flex flex-col items-center select-none">
                {(() => {
                  const w0 = 100;
                  const w1 = Math.max(58, Math.min(96, Math.round(w0 * (0.48 + 0.5 * (rateInterest / 100)))));
                  const w2 = Math.max(40, Math.min(w1 - 5, Math.round(w1 * (0.46 + 0.5 * (rateDesire / 100)))));
                  const w3 = Math.max(28, Math.min(w2 - 5, Math.round(w2 * (0.44 + 0.52 * (rateAction / 100)))));
                  const widths: [number, number][] = [
                    [w0, w1],
                    [w1, w2],
                    [w2, w3],
                    [w3, Math.max(20, Math.round(w3 * 0.72))],
                  ];
                  const rims = [
                    'from-[#ede9fe] via-[#f5f3ff] to-[#ddd6fe]',
                    'from-[#f3e8ff] via-[#faf5ff] to-[#e9d5ff]',
                    'from-[#fce7f3] via-[#fdf2f8] to-[#fbcfe8]',
                    'from-[#ffe4e6] via-[#fff1f2] to-[#fecdd3]',
                  ];
                  const bodies = [
                    'linear-gradient(90deg, #c4b5fd 0%, #ddd6fe 22%, #ede9fe 50%, #ddd6fe 78%, #b7a4f7 100%)',
                    'linear-gradient(90deg, #d8b4fe 0%, #e9d5ff 22%, #f5d0fe 50%, #e9d5ff 78%, #c084fc 100%)',
                    'linear-gradient(90deg, #f9a8d4 0%, #fbcfe8 22%, #fce7f3 50%, #fbcfe8 78%, #f472b6 100%)',
                    'linear-gradient(90deg, #fda4af 0%, #fecdd3 22%, #ffe4e6 50%, #fecdd3 78%, #fb7185 100%)',
                  ];

                  return funnelStages.map((stage, idx) => {
                    const Icon = stage.icon;
                    const isSelected = selectedStage === stage.key;
                    const [topW, botW] = widths[idx];
                    const insetPct = Math.max(0, ((topW - botW) / (2 * topW)) * 100);

                    return (
                      <div
                        key={stage.key}
                        className="w-full flex flex-col items-center relative"
                        style={{ zIndex: 40 - idx, marginTop: idx === 0 ? 0 : '-10px' }}
                      >
                        {/* Top Light 3D Ellipse Rim */}
                        <div
                          className={`h-5 rounded-[100%] bg-gradient-to-r ${rims[idx]} border border-white/80 transition-all duration-300`}
                          style={{
                            width: `${topW}%`,
                            marginBottom: '-10px',
                            zIndex: 45 - idx,
                            opacity: isSelected ? 1 : 0.92,
                          }}
                        />

                        {/* Lighter 3D Shaded Trapezoid Body */}
                        <button
                          type="button"
                          onClick={() => setSelectedStage(stage.key)}
                          className={`relative h-20 sm:h-[86px] flex items-center justify-center transition-all duration-300 cursor-pointer ${
                            isSelected ? 'scale-[1.025]' : 'hover:brightness-[1.02]'
                          }`}
                          style={{
                            width: `${topW}%`,
                            filter: isSelected
                              ? 'drop-shadow(0 10px 18px rgba(244, 114, 182, 0.35))'
                              : 'drop-shadow(0 6px 10px rgba(89, 13, 34, 0.1))',
                          }}
                        >
                          <div
                            className="absolute inset-0 transition-all duration-300"
                            style={{
                              background: bodies[idx],
                              clipPath: `polygon(0% 0%, 100% 0%, ${100 - insetPct}% 100%, ${insetPct}% 100%)`,
                            }}
                          />
                          <div
                            className="absolute inset-0 pointer-events-none opacity-45"
                            style={{
                              background:
                                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 45%, rgba(255,255,255,0.2) 60%, transparent 100%)',
                              clipPath: `polygon(0% 0%, 100% 0%, ${100 - insetPct}% 100%, ${insetPct}% 100%)`,
                            }}
                          />

                          <div className="relative z-10 text-[#4a0e29] text-center px-3 pt-1 flex flex-col items-center gap-0.5">
                            <div className="flex items-center gap-1.5">
                              <Icon size={14} className="shrink-0" />
                              <span className="text-xs sm:text-sm font-black whitespace-nowrap">
                                {stage.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-[11px] font-black tabular-nums">
                              <span>{stage.count.toLocaleString('fa-IR')} نفر</span>
                              <span className="px-1.5 py-0.5 rounded-md bg-white/65 text-[#590d22] text-[10px]">
                                {stage.pctOfTotal.toLocaleString('fa-IR')}٪
                              </span>
                            </div>
                          </div>
                        </button>
                      </div>
                    );
                  });
                })()}

                <div className="w-28 h-2.5 mt-1.5 rounded-[100%] bg-[#7209b7]/12 dark:bg-black/40" />
              </div>

              {/* Selected Stage Practical Recommendation */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-start gap-3">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${activeStage.gradient} text-white flex items-center justify-center shrink-0`}>
                  <ActiveStageIcon size={17} />
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-black text-[#38040e] dark:text-white">
                      راهکار رشد مرحله «{activeStage.label}»
                    </span>
                    <span className="text-[11px] font-bold text-[#7209b7] dark:text-[#f72585]">
                      {activeStage.channel}
                    </span>
                  </div>
                  <p className="text-[#6e5564] dark:text-[#d8b4cc] font-bold leading-relaxed">
                    {activeStage.tip}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Controls Column */}
            <div className="xl:col-span-5 space-y-3.5">
              <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-2">
                <div className="flex justify-between text-xs font-black">
                  <span className="text-[#38040e] dark:text-white">ترافیک ورودی ماهانه</span>
                  <span className="tabular-nums text-[#7209b7] dark:text-[#f72585]">
                    {visitors.toLocaleString('fa-IR')} نفر
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={10000}
                  step={250}
                  value={visitors}
                  onChange={(e) => setVisitors(Number(e.target.value))}
                  className="w-full accent-[#590d22] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc] tabular-nums">
                  <span>۵۰۰</span>
                  <span>۱۰,۰۰۰</span>
                </div>
              </div>

              {transitions.map((tr) => {
                const isWeak = tr.key === bottleneck.key;
                return (
                  <div
                    key={tr.key}
                    className={`p-4 rounded-2xl border space-y-2 transition-colors ${
                      isWeak
                        ? 'bg-amber-50/80 dark:bg-amber-950/25 border-amber-300 dark:border-amber-800'
                        : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22]'
                    }`}
                  >
                    <div className="flex justify-between items-center text-xs font-black">
                      <span className="text-[#38040e] dark:text-white flex items-center gap-1.5">
                        {isWeak && <AlertCircle size={13} className="text-amber-600" />}
                        <span>{tr.label}</span>
                      </span>
                      <span className="tabular-nums text-[#f72585]">{tr.rate.toLocaleString('fa-IR')}٪</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={95}
                      step={1}
                      value={tr.rate}
                      onChange={(e) => {
                        tr.setter(Number(e.target.value));
                        setSelectedStage(tr.key);
                      }}
                      className="w-full accent-[#f72585] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc] tabular-nums">
                      <span>تبدیل نشده: {tr.dropped.toLocaleString('fa-IR')} نفر</span>
                      {isWeak && <span className="text-amber-700 dark:text-amber-300 font-black">ضعیف‌ترین حلقه</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Interactive Inbound Marketing Content Sample */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 space-y-2.5">
            {INBOUND_SAMPLES.map((sample) => {
              const isSelected = sample.id === selectedSampleId;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedSampleId(sample.id)}
                  className={`w-full text-right p-4 rounded-2xl border transition-colors cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-[#fdf0f7] dark:bg-[#2b091f] border-[#f72585]'
                      : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#7209b7] dark:text-[#f72585]">
                    <span className="inline-flex items-center gap-1.5">
                      {sample.id === 'clinic-qr' ? <QrCode size={14} /> : <MessageCircle size={14} />}
                      {sample.channel}
                    </span>
                    <span className="text-[#6e5564] dark:text-[#d8b4cc]">{sample.targetStage}</span>
                  </div>
                  <div className="text-sm font-black text-[#38040e] dark:text-white leading-snug">
                    {sample.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ecd3e5] dark:border-[#590d22]">
                <span className="text-xs font-black text-[#590d22] dark:text-[#f72585]">
                  پیش‌نمایش نمونه محتوا · {activeSample.channel}
                </span>
                <div className="flex items-center gap-2 text-[#6e5564] dark:text-[#d8b4cc]">
                  <Bookmark size={15} />
                  <Share2 size={15} />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] space-y-3">
                <h4 className="text-base sm:text-lg font-black text-[#38040e] dark:text-white leading-snug">
                  {activeSample.title}
                </h4>
                <p className="text-xs sm:text-sm font-medium text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                  {activeSample.hook}
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-l from-[#590d22] to-[#7209b7] text-white text-xs font-black">
                    <span>{activeSample.cta}</span>
                    <ArrowLeft size={14} />
                  </span>
                  {activeSample.id === 'clinic-qr' && (
                    <div className="w-11 h-11 rounded-xl bg-[#faf4f8] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-center text-[#590d22] dark:text-[#f72585]">
                      <QrCode size={24} />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {activeSample.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between"
                >
                  <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc]">{m.label}</span>
                  <span className="text-base font-black text-[#7209b7] dark:text-[#f72585] tabular-nums">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
