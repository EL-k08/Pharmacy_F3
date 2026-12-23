import React, { useState } from 'react';
import {
  Store,
  CheckCircle2,
  Sparkles,
  UserCheck,
  ScanLine,
  ShoppingBag,
  MessageSquareLock,
} from 'lucide-react';
import { MVP_SCENARIOS } from '../../data/phase3DossierData';
import { ArchifyCanvasShell } from './ArchifyCanvasShell';

type StoryBeat = 'given' | 'when' | 'then' | 'error';

const SCENARIO_META: Record<
  string,
  {
    shortTitle: string;
    caption: string;
    given: string;
    when: string;
    then: string;
    errorCode: string;
    errorShort: string;
    actors: string[];
    icon: React.ElementType;
    accent: string;
  }
> = {
  'SCN-01': {
    shortTitle: 'احراز دوحالته OTP',
    caption: 'ورود بدون اصطکاک کاربر با تایید شماره ۰۹ و نگهداری امن نشست در حافظه.',
    given: 'شماره ۰۹ + رمز معتبر',
    when: 'تایید کد ۶ رقمی ۱۲۰ ثانیه‌ای',
    then: 'ورود فوری به پنل پروفایل',
    errorCode: '401',
    errorShort: 'کد ۶ رقمی منقضی یا شماره غیرمعتبر',
    actors: ['بیمار', 'دروازه Auth', 'حافظه نشست'],
    icon: UserCheck,
    accent: 'from-[#f72585] to-[#b5179e]',
  },
  'SCN-02': {
    shortTitle: 'پیش‌پردازش و OCR نسخه',
    caption: 'پاک‌سازی تصویر نسخه کاغذی در سرور و تبدیل خودکار اقلام چاپی و دست‌نویس به جدول.',
    given: 'تصویر واضح JPG/PNG',
    when: 'فیلتر CV + مدل Vision',
    then: 'جدول دارو، دوز و تعداد',
    errorCode: '422',
    errorShort: 'تصویر تار یا کم‌کنتراست (مسدودسازی)',
    actors: ['اپ بیمار', 'پیش‌پردازش CV', 'مدل Vision'],
    icon: ScanLine,
    accent: 'from-[#7209b7] to-[#f72585]',
  },
  'SCN-03': {
    shortTitle: 'ثبت سفارش و صفحه موفقیت',
    caption: 'انتخاب داروخانه تفت، محاسبه پیش‌فاکتور و انتقال مستقیم به رسید اختصاصی.',
    given: 'سبد خرید + موبایل ۱۱ رقمی',
    when: 'انتخاب داروخانه و پرداخت',
    then: 'مسیر /order-success + کد یکتا',
    errorCode: '400',
    errorShort: 'سبد خالی یا انتخاب نکردن داروخانه',
    actors: ['بیمار', 'سبد داروخانه', 'رسید یکتا'],
    icon: ShoppingBag,
    accent: 'from-[#590d22] to-[#7209b7]',
  },
  'SCN-04': {
    shortTitle: 'تایید و تحویل در باجه',
    caption: 'به‌روزرسانی وضعیت توسط متصدی داروخانه با نمایش کد ۶ رقمی محرمانه در صف عمومی.',
    given: 'کارتابل داروساز تفت',
    when: 'ارتقا به آماده تحویل باجه',
    then: 'آپدیت صف عمومی (#۹۸۴۲۱۰)',
    errorCode: '403',
    errorShort: 'جلوگیری از تغییر وضعیت توسط مدیر ناظر',
    actors: ['متصدی داروخانه', 'گارد RBAC', 'مانیتور صف'],
    icon: Store,
    accent: 'from-[#7209b7] to-[#3f37c9]',
  },
  'SCN-05': {
    shortTitle: 'پالایش گفت‌وگوی امن',
    caption: 'ماسک خودکار شماره تماس و لینک خارجی بین بیمار و داروخانه در سرور.',
    given: 'صفحه گفت‌وگوی سفارش',
    when: 'ارسال پیام حاوی شماره/لینک',
    then: 'ماسک خودکار + ثبت پرچم امن',
    errorCode: '400',
    errorShort: 'ارسال پیام خالی یا تلاش دور زدن پلتفرم',
    actors: ['فرستنده', 'فیلتر /api/chat', 'گیرنده امن'],
    icon: MessageSquareLock,
    accent: 'from-[#059669] to-[#047857]',
  },
};

export const MvpScenariosSection: React.FC = () => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(MVP_SCENARIOS[0].id);
  const [storyBeat, setStoryBeat] = useState<StoryBeat>('given');
  const [testedIds, setTestedIds] = useState<Record<string, boolean>>({
    'SCN-01': true,
  });

  const filteredScenarios = MVP_SCENARIOS;

  const activeScenario =
    filteredScenarios.find((s) => s.id === selectedScenarioId) ||
    filteredScenarios[0];

  const meta = SCENARIO_META[activeScenario.id];

  const handleSelectScenario = (id: string) => {
    setSelectedScenarioId(id);
    setStoryBeat('given');
    setTestedIds((prev) => ({ ...prev, [id]: true }));
  };

  const beatList = [
    {
      key: 'given' as const,
      title: 'پیش‌زمینه',
      summary: meta.given,
      detail: activeScenario.gwt.given,
      activeClass: 'bg-gradient-to-br from-[#590d22] to-[#7209b7] text-white border-transparent shadow-lg -translate-y-0.5',
      pill: 'شروع جریان',
    },
    {
      key: 'when' as const,
      title: 'اقدام کاربر / سامانه',
      summary: meta.when,
      detail: activeScenario.gwt.when,
      activeClass: 'bg-gradient-to-br from-[#7209b7] to-[#f72585] text-white border-transparent shadow-lg -translate-y-0.5',
      pill: 'پردازش زنده',
    },
    {
      key: 'then' as const,
      title: 'نتیجه موفق',
      summary: meta.then,
      detail: activeScenario.gwt.then,
      activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-lg -translate-y-0.5',
      pill: 'تاییدشده',
    },
    {
      key: 'error' as const,
      title: 'گارد خطای مرزی',
      summary: meta.errorShort,
      detail: activeScenario.boundaryError,
      activeClass: 'bg-rose-600 text-white border-rose-600 shadow-lg -translate-y-0.5',
      pill: `خطای ${meta.errorCode}`,
    },
  ];

  const currentBeat = beatList.find((b) => b.key === storyBeat) || beatList[0];

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-5 text-right">
      {/* Compact Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0">
          <Sparkles size={19} />
        </div>
        <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
          شناسنامه سناریوهای مصوب MVP
        </h3>
      </div>

      {/* Clean Visual Scenario Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {filteredScenarios.map((scn) => {
          const isCurrent = scn.id === activeScenario.id;
          const m = SCENARIO_META[scn.id];
          const CardIcon = m.icon;
          const isTested = Boolean(testedIds[scn.id]);
          return (
            <button
              key={scn.id}
              type="button"
              onClick={() => handleSelectScenario(scn.id)}
              className={`group p-3.5 rounded-2xl border-2 text-right transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                isCurrent
                  ? `bg-gradient-to-br ${m.accent} text-white border-transparent shadow-lg scale-[1.02]`
                  : 'bg-[#faf4f8] dark:bg-[#250918] text-[#38040e] dark:text-white border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585] hover:bg-white dark:hover:bg-[#1f0714]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                    isCurrent
                      ? 'bg-white/20 text-white'
                      : 'bg-white dark:bg-[#1f0714] text-[#7209b7] dark:text-[#f72585] border border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  <CardIcon size={17} />
                </div>
                {isTested && (
                  <CheckCircle2
                    size={15}
                    className={isCurrent ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}
                  />
                )}
              </div>

              <div className="space-y-0.5">
                <div className="text-xs font-black leading-snug">{m.shortTitle}</div>
                <div
                  className={`text-[10px] font-bold truncate ${
                    isCurrent ? 'text-white/85' : 'text-[#6e5564] dark:text-[#d8b4cc]'
                  }`}
                >
                  {scn.role}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* INTERACTIVE SEQUENCE DIAGRAM */}
      <div className="space-y-3">
          <ArchifyCanvasShell
            badge="Sequence"
            minHeightClass="min-h-[300px]"
          >
            {(canvasDark) => (
              <svg
                viewBox="0 0 780 310"
                className="w-full max-w-[780px] h-auto overflow-visible"
              >
                {/* 3 Actor Lifelines (RTL) */}
                {[620, 390, 160].map((lx, idx) => (
                  <g key={lx}>
                    <rect
                      x={lx - 82}
                      y="14"
                      width="164"
                      height="42"
                      rx="14"
                      fill={idx === 1 ? '#7209b7' : idx === 0 ? '#f72585' : '#590d22'}
                    />
                    <text
                      x={lx}
                      y="40"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="900"
                    >
                      {meta.actors[idx]}
                    </text>
                    <line
                      x1={lx}
                      y1="56"
                      x2={lx}
                      y2="290"
                      stroke={canvasDark ? '#590d22' : '#d8b4cc'}
                      strokeWidth="2"
                      strokeDasharray="6 5"
                    />
                  </g>
                ))}

                {/* Step 1 Arrow: Given */}
                <g
                  onClick={() => setStoryBeat('given')}
                  className="cursor-pointer"
                  opacity={storyBeat === 'given' ? 1 : 0.72}
                >
                  <line x1="620" y1="100" x2="398" y2="100" stroke="#f72585" strokeWidth={storyBeat === 'given' ? 3.5 : 2.5} />
                  <polygon points="390,100 402,94 402,106" fill="#f72585" />
                  <rect x="425" y="72" width="160" height="22" rx="8" fill={storyBeat === 'given' ? '#f72585' : canvasDark ? '#250918' : '#ffffff'} stroke="#f72585" />
                  <text x="505" y="87" textAnchor="middle" fill={storyBeat === 'given' || canvasDark ? '#ffffff' : '#38040e'} fontSize="10" fontWeight="900">
                    {meta.given}
                  </text>
                </g>

                {/* Step 2 Arrow: When */}
                <g
                  onClick={() => setStoryBeat('when')}
                  className="cursor-pointer"
                  opacity={storyBeat === 'when' ? 1 : 0.72}
                >
                  <line x1="390" y1="160" x2="168" y2="160" stroke="#7209b7" strokeWidth={storyBeat === 'when' ? 3.5 : 2.5} />
                  <polygon points="160,160 172,154 172,166" fill="#7209b7" />
                  <rect x="195" y="132" width="160" height="22" rx="8" fill={storyBeat === 'when' ? '#7209b7' : canvasDark ? '#250918' : '#ffffff'} stroke="#7209b7" />
                  <text x="275" y="147" textAnchor="middle" fill={storyBeat === 'when' || canvasDark ? '#ffffff' : '#38040e'} fontSize="10" fontWeight="900">
                    {meta.when}
                  </text>
                </g>

                {/* Step 3 Return Arrow: Then */}
                <g
                  onClick={() => setStoryBeat('then')}
                  className="cursor-pointer"
                  opacity={storyBeat === 'then' ? 1 : 0.72}
                >
                  <line
                    x1="160"
                    y1="220"
                    x2="612"
                    y2="220"
                    stroke="#2b8a3e"
                    strokeWidth={storyBeat === 'then' ? 3.5 : 2.5}
                    strokeDasharray="6 4"
                  />
                  <polygon points="620,220 608,214 608,226" fill="#2b8a3e" />
                  <rect x="305" y="192" width="170" height="22" rx="8" fill={storyBeat === 'then' ? '#2b8a3e' : canvasDark ? '#0f291e' : '#ecfdf5'} stroke="#2b8a3e" />
                  <text x="390" y="207" textAnchor="middle" fill={storyBeat === 'then' ? '#ffffff' : canvasDark ? '#69db7c' : '#166534'} fontSize="10" fontWeight="900">
                    {meta.then}
                  </text>
                </g>

                {/* Guard Error Bar */}
                <g
                  onClick={() => setStoryBeat('error')}
                  className="cursor-pointer"
                  opacity={storyBeat === 'error' ? 1 : 0.78}
                >
                  <rect
                    x="245"
                    y="252"
                    width="290"
                    height="30"
                    rx="10"
                    fill={storyBeat === 'error' ? '#e11d48' : canvasDark ? '#4c0519' : '#fff1f2'}
                    stroke="#e11d48"
                  />
                  <text
                    x="390"
                    y="271"
                    textAnchor="middle"
                    fill={storyBeat === 'error' ? '#ffffff' : canvasDark ? '#fda4af' : '#9f1239'}
                    fontSize="10"
                    fontWeight="900"
                  >
                    گارد خطا ({meta.errorCode}): {meta.errorShort}
                  </text>
                </g>
              </svg>
            )}
          </ArchifyCanvasShell>

          <div className="p-3.5 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-2.5 text-xs font-bold text-[#38040e] dark:text-white">
            <span className="px-2 py-0.5 rounded-lg bg-[#7209b7] text-white text-[10px] font-black shrink-0">
              {currentBeat.title}
            </span>
            <span>{currentBeat.detail}</span>
          </div>
      </div>
    </div>
  );
};
