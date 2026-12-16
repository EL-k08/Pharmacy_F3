import React, { useState } from 'react';
import {
  Gem,
  ArrowLeftRight,
  ShieldCheck,
  MessageSquareLock,
  Receipt,
  Building2,
  User,
  Layers,
  CheckCircle2,
  ArrowLeft,
  Clock,
  Store,
  CreditCard,
  Truck,
  Sparkles,
  Activity,
  BarChart3,
  EyeOff,
} from 'lucide-react';

type PillarId = 'audience' | 'pain' | 'pride';
type FlowMode = 'rx_flow' | 'finance_flow';
type ComparisonMode = 'bars' | 'cards';

interface ChainNodeInfo {
  id: string;
  stepNum: string;
  title: string;
  roleType: string;
  isOurPlatform?: boolean;
  positionInChain: string;
  riskMitigation: string;
  externalIntermediariesNeeded: string;
  rxHighlight: string;
  financeHighlight: string;
  accentGradient: string;
}

const SUPPLY_CHAIN_NODES: ChainNodeInfo[] = [
  {
    id: 'producers',
    stepNum: '۰۱',
    title: 'تأمین و پخش دارویی',
    roleType: 'تأمین بالادستی و تی‌تک',
    positionInChain: 'تأمین داروهای مجاز و ردیابی اصالت مطابق استاندارد تی‌تک.',
    riskMitigation: 'کنترل اصالت کد UID دارو پیش از چیدمان نسخه توسط داروخانه همکار.',
    externalIntermediariesNeeded: 'شرکت‌های پخش دارویی استان یزد و سامانه تی‌تک',
    rxHighlight: 'ارسال اقلام کددار UID به انبار داروخانه',
    financeHighlight: 'تسویه رسمی پخش دارویی با داروخانه',
    accentGradient: 'from-[#7209b7] to-[#9d4edd]',
  },
  {
    id: 'pharmacies',
    stepNum: '۰۲',
    title: 'داروخانه‌های منتخب تفت',
    roleType: 'عرضه و تایید بالینی',
    positionInChain: 'مسئولیت فنی دکتر داروساز، رزرو موجودی قفسه و تحویل باجه اکسپرس.',
    riskMitigation: 'حذف مراجعات بی‌نتیجه ناشی از کسری دارو و کنترل تداخل دارویی.',
    externalIntermediariesNeeded: 'سامانه‌های نسخه الکترونیک بیمه‌های پایه',
    rxHighlight: 'تایید دوز، چیدمان محرمانه و الصاق کد عددی',
    financeHighlight: 'دریافت مستقیم سهم بیمه و وجه دارو',
    accentGradient: 'from-[#590d22] to-[#800f2f]',
  },
  {
    id: 'platform',
    stepNum: '۰۳',
    title: 'پلتفرم نسخه‌یار تفت',
    roleType: 'هسته هماهنگ‌کننده شفاف',
    isOurPlatform: true,
    positionInChain: 'هماهنگ‌کننده اطلاعاتی، مالی و نوبت‌دهی بین بیمار و ۶ داروخانه محلی.',
    riskMitigation: 'اعتبارسنجی کد ملی، OCR دست‌خط نسخه، پیش‌فاکتور شفاف و چت امن.',
    externalIntermediariesNeeded: 'درگاه شاپرک، سرویس اقساط BNPL، پیامک و پیک بومی',
    rxHighlight: 'پالایش نسخه، رزرو انبار و ارسال پیامک نوبت',
    financeHighlight: 'شفافیت قیمت + تقسیم اقساط ۲ تا ۱۲ ماهه',
    accentGradient: 'from-[#f72585] to-[#7209b7]',
  },
  {
    id: 'patient',
    stepNum: '۰۴',
    title: 'بیمار و خانواده',
    roleType: 'دریافت‌کننده ارزش',
    positionInChain: 'ثبت آنلاین با کد عددی محرمانه و تحویل ۲ دقیقه‌ای بدون صف.',
    riskMitigation: 'حفظ حریم خصوصی با حذف نام از کیسه دارو و تسویه منعطف.',
    externalIntermediariesNeeded: 'دسترسی فوری تحت وب بدون نصب اپلیکیشن (PWA)',
    rxHighlight: 'دریافت بسته پلمپ‌شده در کمتر از ۲ دقیقه',
    financeHighlight: 'صفر تومان کارمزد باجه + اقساط بدون ضامن',
    accentGradient: 'from-emerald-600 to-teal-600',
  },
];

const SCENARIOS = [
  { id: 'normal', label: 'نسخه عادی', amount: 350000, waitTrad: 45, waitOurs: 2 },
  { id: 'chronic', label: 'بیماری مزمن', amount: 1800000, waitTrad: 50, waitOurs: 2 },
  { id: 'special', label: 'نسخه تخصصی', amount: 4500000, waitTrad: 60, waitOurs: 2 },
];

/**
 * Illustrated SVG Character Scenes for Interactive Value Showcase
 */
const PillarIllustration: React.FC<{ pillar: PillarId }> = ({ pillar }) => {
  if (pillar === 'audience') {
    return (
      <svg viewBox="0 0 360 210" className="w-full h-44 sm:h-48" aria-label="شهروندان تفت و شبکه داروخانه‌ها">
        <defs>
          <linearGradient id="bgAudience" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fdf0f7" />
            <stop offset="100%" stopColor="#f3e5f5" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="352" height="202" rx="22" fill="url(#bgAudience)" />
        {/* Connection arcs */}
        <path d="M90 120 Q180 42 270 120" fill="none" stroke="#7209b7" strokeWidth="2.5" strokeDasharray="6 4" />
        <path d="M90 120 Q180 170 270 120" fill="none" stroke="#f72585" strokeWidth="2" strokeOpacity="0.45" />
        {/* Citizen Character (Right) */}
        <g transform="translate(245, 72)">
          <circle cx="32" cy="24" r="18" fill="#590d22" />
          <circle cx="32" cy="26" r="13" fill="#ffd8be" />
          <path d="M12 72 C12 52 52 52 52 72 Z" fill="#7209b7" />
          <rect x="2" y="44" width="18" height="28" rx="4" fill="#ffffff" stroke="#f72585" strokeWidth="2" />
          <circle cx="11" cy="56" r="3.5" fill="#f72585" />
        </g>
        {/* Central Taft Hub Badge */}
        <g transform="translate(148, 36)">
          <rect x="0" y="0" width="64" height="44" rx="14" fill="#590d22" />
          <text x="32" y="20" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">تفت</text>
          <text x="32" y="34" textAnchor="middle" fill="#f72585" fontSize="9" fontWeight="bold">۶ داروخانه</text>
        </g>
        {/* Pharmacy Building (Left) */}
        <g transform="translate(46, 74)">
          <rect x="0" y="14" width="68" height="54" rx="10" fill="#ffffff" stroke="#7209b7" strokeWidth="2" />
          <rect x="10" y="0" width="48" height="18" rx="6" fill="#7209b7" />
          <path d="M34 4 V14 M29 9 H39" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="12" y="30" width="18" height="16" rx="3" fill="#fdf0f7" stroke="#dfc2d7" />
          <rect x="38" y="30" width="18" height="38" rx="4" fill="#590d22" />
        </g>
        {/* Bottom labels */}
        <text x="80" y="176" textAnchor="middle" fill="#38040e" fontSize="11" fontWeight="bold">داروخانه‌های معتمد</text>
        <text x="276" y="176" textAnchor="middle" fill="#38040e" fontSize="11" fontWeight="bold">خانواده و سالمندان</text>
      </svg>
    );
  }

  if (pillar === 'pain') {
    return (
      <svg viewBox="0 0 360 210" className="w-full h-44 sm:h-48" aria-label="کاهش زمان انتظار از ۴۵ به ۲ دقیقه">
        <defs>
          <linearGradient id="bgPain" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff5f7" />
            <stop offset="100%" stopColor="#f3f0ff" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="352" height="202" rx="22" fill="url(#bgPain)" />
        {/* Traditional Queue (Left) */}
        <g transform="translate(26, 30)">
          <rect x="0" y="0" width="136" height="150" rx="16" fill="#ffffff" stroke="#fda4af" strokeWidth="1.5" />
          <text x="68" y="24" textAnchor="middle" fill="#be123c" fontSize="11" fontWeight="bold">روش سنتی حضوری</text>
          {/* Clock showing 45m */}
          <circle cx="68" cy="68" r="24" fill="#fff1f2" stroke="#f43f5e" strokeWidth="2.5" />
          <path d="M68 54 V68 L78 74" fill="none" stroke="#be123c" strokeWidth="2.5" strokeLinecap="round" />
          <text x="68" y="114" textAnchor="middle" fill="#be123c" fontSize="14" fontWeight="900">۴۵ دقیقه صف</text>
          <text x="68" y="134" textAnchor="middle" fill="#881337" fontSize="10">+ کسری و شوک قیمتی</text>
        </g>
        {/* Arrow */}
        <path d="M170 105 H190 M184 99 L191 105 L184 111" fill="none" stroke="#7209b7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {/* Express Counter (Right) */}
        <g transform="translate(198, 30)">
          <rect x="0" y="0" width="136" height="150" rx="16" fill="#590d22" />
          <text x="68" y="24" textAnchor="middle" fill="#fbcfe8" fontSize="11" fontWeight="bold">با نسخه‌یار تفت</text>
          <circle cx="68" cy="68" r="24" fill="#10b981" />
          <path d="M58 68 L65 75 L79 60" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="68" y="114" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">۲ دقیقه تحویل</text>
          <text x="68" y="134" textAnchor="middle" fill="#6ee7b7" fontSize="10">رزرو قطعی + قیمت شفاف</text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 210" className="w-full h-44 sm:h-48" aria-label="تحویل اکسپرس با کد محرمانه">
      <defs>
        <linearGradient id="bgPride" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#590d22" />
          <stop offset="55%" stopColor="#7209b7" />
          <stop offset="100%" stopColor="#f72585" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="352" height="202" rx="22" fill="url(#bgPride)" />
      {/* Pharmacist Character on Left */}
      <g transform="translate(42, 48)">
        <circle cx="38" cy="28" r="20" fill="#ffd8be" />
        <path d="M18 24 C20 6 56 6 58 24 Z" fill="#ffffff" />
        <rect x="14" y="54" width="48" height="60" rx="14" fill="#ffffff" />
        <rect x="33" y="64" width="10" height="10" rx="2" fill="#f72585" />
      </g>
      {/* Medicine Bag with Anonymous Code */}
      <g transform="translate(132, 54)">
        <rect x="0" y="14" width="96" height="82" rx="16" fill="#ffffff" />
        <path d="M32 14 C32 0 64 0 64 14" fill="none" stroke="#fbcfe8" strokeWidth="4" />
        <text x="48" y="42" textAnchor="middle" fill="#6e5564" fontSize="10" fontWeight="bold">کد محرمانه</text>
        <rect x="14" y="50" width="68" height="28" rx="8" fill="#fdf0f7" stroke="#f72585" strokeWidth="1.5" />
        <text x="48" y="69" textAnchor="middle" fill="#7209b7" fontSize="13" fontWeight="900">#984210</text>
      </g>
      {/* Patient Receiving */}
      <g transform="translate(248, 48)">
        <circle cx="38" cy="28" r="20" fill="#ffd8be" />
        <path d="M18 22 C22 8 54 8 58 22" fill="#38040e" />
        <rect x="14" y="54" width="48" height="60" rx="14" fill="#fbcfe8" />
        <circle cx="62" cy="18" r="12" fill="#10b981" />
        <path d="M57 18 L60 22 L68 14" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <text x="180" y="184" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="bold">
        بسته‌بندی پلمپ‌شده بدون درج نام بیمار · تحویل در ۲ دقیقه
      </text>
    </svg>
  );
};

const NodeAvatarSvg: React.FC<{ nodeId: string; isSelected: boolean }> = ({ nodeId, isSelected }) => {
  const fg = isSelected ? '#ffffff' : '#7209b7';
  const accent = isSelected ? '#fbcfe8' : '#f72585';
  if (nodeId === 'producers') return <Truck size={20} style={{ color: fg }} />;
  if (nodeId === 'pharmacies') return <Store size={20} style={{ color: fg }} />;
  if (nodeId === 'platform') return <Gem size={20} style={{ color: isSelected ? '#ffffff' : accent }} />;
  return <User size={20} style={{ color: fg }} />;
};

/**
 * Visually Rich & Interactive Supply Chain Diagram, Value Pillars & Utility vs Exchange Metrics
 */
export const ValueAndIntermediaryModule: React.FC = () => {
  const [selectedValuePillar, setSelectedValuePillar] = useState<PillarId>('pride');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('platform');
  const [comparisonMode, setComparisonMode] = useState<ComparisonMode>('bars');
  const [scenarioId, setScenarioId] = useState<string>('chronic');
  const [flowMode, setFlowMode] = useState<FlowMode>('rx_flow');

  const activeNode =
    SUPPLY_CHAIN_NODES.find((n) => n.id === selectedNodeId) || SUPPLY_CHAIN_NODES[2];
  const activeScenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[1];
  const savedMinutes = activeScenario.waitTrad - activeScenario.waitOurs;
  const savedPercent = Math.round((savedMinutes / activeScenario.waitTrad) * 100);
  const monthlyInstallment = Math.round(activeScenario.amount / 4);

  const PILLARS: {
    id: PillarId;
    title: string;
    shortLabel: string;
    icon: React.ElementType;
    summary: string;
    metrics: { label: string; value: string }[];
  }[] = [
    {
      id: 'audience',
      title: '۱. مخاطب هدف',
      shortLabel: 'مخاطب هدف',
      icon: User,
      summary: 'شهروندان تفت، سالمندان و ۶ داروخانه محلی خارج از پوشش سکوهای کشوری.',
      metrics: [
        { label: 'جمعیت هدف', value: '۳۵,۰۰۰+ نفر' },
        { label: 'شبکه محلی', value: '۶ داروخانه تفت' },
        { label: 'نیاز به نصب اپ', value: '۰ (تحت وب)' },
      ],
    },
    {
      id: 'pain',
      title: '۲. مسئله حل‌شده',
      shortLabel: 'مسئله',
      icon: Layers,
      summary: 'حذف ۴۵ دقیقه صف انتظار، پایان کسری دارو پای باجه و حذف شوک قیمتی.',
      metrics: [
        { label: 'کاهش معطلی', value: 'از ۴۵ به ۲ دقیقه' },
        { label: 'اطمینان موجودی', value: '۱۰۰٪ پیش از حرکت' },
        { label: 'شفافیت هزینه', value: 'پیش‌فاکتور قبل مراجعه' },
      ],
    },
    {
      id: 'pride',
      title: '۳. مزیت اصلی',
      shortLabel: 'مزیت رقابتی',
      icon: Gem,
      summary: 'تحویل ۲ دقیقه‌ای اکسپرس، کد عددی ناشناس و تسهیلات اقساطی سلامت.',
      metrics: [
        { label: 'تحویل باجه', value: '۲ دقیقه‌ای اکسپرس' },
        { label: 'حریم خصوصی', value: 'کد عددی محرمانه' },
        { label: 'تسهیلات مالی', value: '۲ تا ۱۲ ماه اقساط' },
      ],
    },
  ];

  const currentPillar = PILLARS.find((p) => p.id === selectedValuePillar) || PILLARS[2];

  return (
    <div className="space-y-6 text-right animate-fade-in">
      {/* ================================================================= */}
      {/* SECTION 1: INTERACTIVE VISUAL VALUE PROPOSITION STAGE             */}
      {/* ================================================================= */}
      <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-7 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] to-[#f72585] text-white flex items-center justify-center shadow-md">
              <Sparkles size={19} />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#38040e] dark:text-white">
                ارزش پیشنهادی متمایز نسخه‌یار تفت
              </h3>
              <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                برای مشاهده مدل بصری و کاراکتر هر بخش کلیک کنید
              </span>
            </div>
          </div>

          <div className="flex gap-1.5 bg-[#faf4f8] dark:bg-[#250918] p-1 rounded-xl border border-[#ecd3e5] dark:border-[#590d22] text-xs">
            {PILLARS.map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setSelectedValuePillar(pill.id)}
                className={`px-3 py-1.5 rounded-lg font-black transition-all cursor-pointer whitespace-nowrap ${
                  selectedValuePillar === pill.id
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white shadow-sm'
                    : 'text-[#590d22] dark:text-[#d8b4cc] hover:bg-white/60 dark:hover:bg-[#38040e]'
                }`}
              >
                {pill.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Right 5 Cols: 3 Visual Interactive Selector Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {PILLARS.map((item) => {
              const IconComp = item.icon;
              const isSelected = selectedValuePillar === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedValuePillar(item.id)}
                  className={`w-full text-right p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'bg-[#fdf0f7] dark:bg-[#38040e] border-[#f72585] shadow-md'
                      : 'bg-[#FCF9F5] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-gradient-to-tr from-[#590d22] to-[#f72585] text-white'
                        : 'bg-white dark:bg-[#1f0714] text-[#7209b7] dark:text-[#f72585] border border-[#ecd3e5] dark:border-[#590d22]'
                    }`}
                  >
                    <IconComp size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <strong className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white block">
                      {item.title}
                    </strong>
                    <p className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed mt-1">
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Left 7 Cols: Illustrated Visual Stage + Key Metrics */}
          <div className="lg:col-span-7 bg-[#FCF9F5] dark:bg-[#250918] rounded-3xl p-5 border border-[#ecd3e5] dark:border-[#590d22] flex flex-col justify-between gap-4">
            <PillarIllustration pillar={selectedValuePillar} />

            <div className="grid grid-cols-3 gap-3 text-center">
              {currentPillar.metrics.map((m) => (
                <div
                  key={m.label}
                  className="bg-white dark:bg-[#1f0714] p-3 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]"
                >
                  <span className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] block">
                    {m.label}
                  </span>
                  <strong className="text-xs sm:text-sm font-black text-[#590d22] dark:text-[#f72585] mt-1 block">
                    {m.value}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* SECTION 2: INTERACTIVE UTILITY VS EXCHANGE VALUE CHART            */}
      {/* ================================================================= */}
      <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-7 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#f3e5f5] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585] flex items-center justify-center">
              <BarChart3 size={19} />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#38040e] dark:text-white">
                مقایسه بصری ارزش کاربردی و مبادله‌ای
              </h3>
              <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                انتخاب سناریوی نسخه برای محاسبه دقیق سود و صرفه‌جویی بیمار
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Scenario Pills */}
            <div className="flex gap-1 bg-[#faf4f8] dark:bg-[#250918] p-1 rounded-xl border border-[#ecd3e5] dark:border-[#590d22] text-[11px]">
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioId(sc.id)}
                  className={`px-2.5 py-1 rounded-lg font-black transition-all cursor-pointer whitespace-nowrap ${
                    scenarioId === sc.id
                      ? 'bg-[#7209b7] text-white shadow-xs'
                      : 'text-[#590d22] dark:text-[#d8b4cc]'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            {/* Chart vs Cards Toggle */}
            <div className="flex gap-1 bg-[#faf4f8] dark:bg-[#250918] p-1 rounded-xl border border-[#ecd3e5] dark:border-[#590d22] text-[11px]">
              <button
                type="button"
                onClick={() => setComparisonMode('bars')}
                className={`px-2.5 py-1 rounded-lg font-black cursor-pointer whitespace-nowrap ${
                  comparisonMode === 'bars'
                    ? 'bg-[#f72585] text-white'
                    : 'text-[#590d22] dark:text-[#d8b4cc]'
                }`}
              >
                نمودار مقایسه‌ای
              </button>
              <button
                type="button"
                onClick={() => setComparisonMode('cards')}
                className={`px-2.5 py-1 rounded-lg font-black cursor-pointer whitespace-nowrap ${
                  comparisonMode === 'cards'
                    ? 'bg-[#f72585] text-white'
                    : 'text-[#590d22] dark:text-[#d8b4cc]'
                }`}
              >
                شاخص‌های کلیدی
              </button>
            </div>
          </div>
        </div>

        {comparisonMode === 'bars' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Visual Horizontal Bar Comparison (7 Cols) */}
            <div className="lg:col-span-7 space-y-4 bg-[#FCF9F5] dark:bg-[#250918] p-5 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
              {/* Wait Time Comparison */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-[#38040e] dark:text-white flex items-center gap-1.5">
                    <Clock size={14} className="text-[#7209b7]" />
                    زمان معطلی در داروخانه
                  </span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {savedPercent}٪ کاهش زمان ({savedMinutes.toLocaleString('fa-IR')} دقیقه ذخیره)
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="w-24 shrink-0 text-stone-500 font-bold">سنتی حضوری</span>
                    <div className="flex-1 h-3 rounded-full bg-rose-100 dark:bg-rose-950/50 overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full" style={{ width: '100%' }} />
                    </div>
                    <span className="w-16 text-left font-bold text-rose-600">
                      {activeScenario.waitTrad.toLocaleString('fa-IR')} دقیقه
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="w-24 shrink-0 text-[#590d22] dark:text-[#f72585] font-black">نسخه‌یار تفت</span>
                    <div className="flex-1 h-3 rounded-full bg-[#f3e5f0] dark:bg-[#1f0714] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#7209b7] to-[#f72585] rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(6, Math.round((activeScenario.waitOurs / activeScenario.waitTrad) * 100))}%` }}
                      />
                    </div>
                    <span className="w-16 text-left font-black text-[#7209b7] dark:text-[#f72585]">
                      ۲ دقیقه
                    </span>
                  </div>
                </div>
              </div>

              {/* Stock Guarantee Comparison */}
              <div className="space-y-1.5 pt-2 border-t border-[#ecd3e5] dark:border-[#590d22]">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-[#38040e] dark:text-white flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-emerald-600" />
                    تضمین موجودی اقلام پیش از مراجعه
                  </span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-black">۱۰۰٪ رزرو قطعی</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="w-24 shrink-0 text-stone-500 font-bold">سنتی حضوری</span>
                    <div className="flex-1 h-3 rounded-full bg-amber-100 dark:bg-amber-950/40 overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: '48%' }} />
                    </div>
                    <span className="w-16 text-left font-bold text-amber-700">۴۸٪ ریسک</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="w-24 shrink-0 text-[#590d22] dark:text-[#f72585] font-black">نسخه‌یار تفت</span>
                    <div className="flex-1 h-3 rounded-full bg-emerald-100 dark:bg-emerald-950/40 overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full" style={{ width: '100%' }} />
                    </div>
                    <span className="w-16 text-left font-black text-emerald-600">۱۰۰٪</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right-hand / Left-hand Scenario Summary Card (5 Cols) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-center text-xs">
              <div className="p-4 rounded-2xl bg-[#fdf0f7] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22]">
                <Clock size={18} className="mx-auto text-[#7209b7] dark:text-[#f72585] mb-1.5" />
                <strong className="text-[#7209b7] dark:text-[#f72585] block text-xl font-black">
                  {savedMinutes.toLocaleString('fa-IR')} دقیقه
                </strong>
                <span className="text-[#6e5564] dark:text-[#d8b4cc] font-bold">صرفه‌جویی واقعی</span>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <ShieldCheck size={18} className="mx-auto text-emerald-600 mb-1.5" />
                <strong className="text-emerald-600 block text-xl font-black">۱۰۰٪</strong>
                <span className="text-[#6e5564] dark:text-[#d8b4cc] font-bold">رزرو موجودی دارو</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
                <Store size={18} className="mx-auto text-[#f72585] mb-1.5" />
                <strong className="text-[#f72585] block text-xl font-black">۰ تومان</strong>
                <span className="text-[#6e5564] dark:text-[#d8b4cc] font-bold">تحویل باجه اکسپرس</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
                <CreditCard size={18} className="mx-auto text-[#590d22] dark:text-[#e0b1cb] mb-1.5" />
                <strong className="text-[#590d22] dark:text-white block text-base sm:text-lg font-black">
                  {monthlyInstallment.toLocaleString('fa-IR')} ت
                </strong>
                <span className="text-[#6e5564] dark:text-[#d8b4cc] font-bold">قسط ماهانه (۴ ماهه)</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
            <div className="p-4 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
              <Clock size={20} className="mx-auto text-[#7209b7] dark:text-[#f72585] mb-2" />
              <strong className="text-[#7209b7] dark:text-[#f72585] block text-lg font-black">
                {savedMinutes.toLocaleString('fa-IR')} دقیقه
              </strong>
              <span className="text-[#6e5564] dark:text-[#d8b4cc]">صرفه‌جویی زمان</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
              <CheckCircle2 size={20} className="mx-auto text-emerald-600 mb-2" />
              <strong className="text-emerald-600 block text-lg font-black">۱۰۰٪</strong>
              <span className="text-[#6e5564] dark:text-[#d8b4cc]">رزرو موجودی دارو</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
              <Store size={20} className="mx-auto text-[#f72585] mb-2" />
              <strong className="text-[#f72585] block text-lg font-black">۰ تومان</strong>
              <span className="text-[#6e5564] dark:text-[#d8b4cc]">تحویل باجه اکسپرس</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
              <CreditCard size={20} className="mx-auto text-[#590d22] dark:text-white mb-2" />
              <strong className="text-[#590d22] dark:text-white block text-lg font-black">۲ تا ۱۲ ماه</strong>
              <span className="text-[#6e5564] dark:text-[#d8b4cc]">تقسیط شفاف دارو</span>
            </div>
          </div>
        )}
      </div>

      {/* ================================================================= */}
      {/* SECTION 3: INTERACTIVE ECOSYSTEM SUPPLY CHAIN ARCHITECTURE        */}
      {/* ================================================================= */}
      <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-7 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] flex items-center justify-center">
              <Activity size={19} />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#38040e] dark:text-white">
                دیاگرام تعاملی جایگاه ما در زنجیره تأمین
              </h3>
              <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                روی هر حلقه زنجیره کلیک کنید یا مسیر جریان نسخه و پول را تغییر دهید
              </span>
            </div>
          </div>

          <div className="flex gap-1.5 bg-[#faf4f8] dark:bg-[#250918] p-1 rounded-xl border border-[#ecd3e5] dark:border-[#590d22] text-xs">
            <button
              type="button"
              onClick={() => setFlowMode('rx_flow')}
              className={`px-3 py-1.5 rounded-lg font-black transition-all cursor-pointer whitespace-nowrap ${
                flowMode === 'rx_flow'
                  ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white shadow-sm'
                  : 'text-[#590d22] dark:text-[#d8b4cc]'
              }`}
            >
              جریان دارو و نسخه
            </button>
            <button
              type="button"
              onClick={() => setFlowMode('finance_flow')}
              className={`px-3 py-1.5 rounded-lg font-black transition-all cursor-pointer whitespace-nowrap ${
                flowMode === 'finance_flow'
                  ? 'bg-gradient-to-r from-[#7209b7] to-[#f72585] text-white shadow-sm'
                  : 'text-[#590d22] dark:text-[#d8b4cc]'
              }`}
            >
              جریان مالی و اقساط
            </button>
          </div>
        </div>

        {/* Visual 4-Node Supply Chain Pipeline */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {SUPPLY_CHAIN_NODES.map((node, index) => {
            const isSelected = selectedNodeId === node.id;
            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`flex-1 p-4 rounded-2xl border-2 text-right transition-all cursor-pointer relative flex flex-col justify-between gap-2 ${
                    isSelected
                      ? `bg-gradient-to-br ${node.accentGradient} text-white border-transparent shadow-lg scale-[1.02]`
                      : node.isOurPlatform
                      ? 'bg-[#fdf0f7] dark:bg-[#38040e] border-[#f72585] text-[#590d22] dark:text-white hover:shadow-md'
                      : 'bg-[#FCF9F5] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isSelected
                          ? 'bg-white/20'
                          : 'bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]'
                      }`}
                    >
                      <NodeAvatarSvg nodeId={node.id} isSelected={isSelected} />
                    </div>
                    <span className="text-xs font-black opacity-75">حلقه {node.stepNum}</span>
                  </div>

                  <div>
                    <h4 className="text-xs sm:text-sm font-black">{node.title}</h4>
                    <span className="text-[11px] opacity-85 block mt-0.5">{node.roleType}</span>
                  </div>

                  <div
                    className={`text-[10px] font-bold pt-2 border-t ${
                      isSelected
                        ? 'border-white/25 text-white/95'
                        : 'border-[#ecd3e5] dark:border-[#590d22] text-[#7209b7] dark:text-[#f72585]'
                    }`}
                  >
                    {flowMode === 'rx_flow' ? node.rxHighlight : node.financeHighlight}
                  </div>
                </button>

                {index < SUPPLY_CHAIN_NODES.length - 1 && (
                  <div className="hidden sm:flex flex-col items-center justify-center shrink-0 text-[#f72585]">
                    <ArrowLeft size={18} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Selected Node Details Grid */}
        <div className="p-4 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] space-y-1.5">
            <strong className="text-[#7209b7] dark:text-[#f72585] flex items-center gap-1.5">
              <ArrowLeftRight size={14} /> جایگاه {activeNode.title}:
            </strong>
            <p className="text-[#2b091f] dark:text-[#d8b4cc] leading-relaxed">{activeNode.positionInChain}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] space-y-1.5">
            <strong className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck size={14} /> تضمین و کاهش ریسک:
            </strong>
            <p className="text-[#2b091f] dark:text-[#d8b4cc] leading-relaxed">{activeNode.riskMitigation}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] space-y-1.5">
            <strong className="text-[#f72585] flex items-center gap-1.5">
              <Building2 size={14} /> شبکه‌ها و زیرساخت متصل:
            </strong>
            <p className="text-[#2b091f] dark:text-[#d8b4cc] leading-relaxed">{activeNode.externalIntermediariesNeeded}</p>
          </div>
        </div>

        {/* 3 Core Digital Trust Shields */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 size={17} />
            </div>
            <div>
              <strong className="font-black text-emerald-950 dark:text-emerald-200 block">اعتبارسنجی کد ملی و OCR</strong>
              <span className="text-[11px] text-emerald-800 dark:text-emerald-300">حذف خطای خواندن دست‌خط</span>
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#fdf0f7] dark:bg-[#38040e] border border-[#ecd3e5] dark:border-[#7209b7] flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#f72585] text-white flex items-center justify-center shrink-0">
              <Receipt size={17} />
            </div>
            <div>
              <strong className="font-black text-[#590d22] dark:text-white block">شفافیت قیمت قبل مراجعه</strong>
              <span className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc]">محاسبه بیمه و سهم بیمار</span>
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#f3e5f5] dark:bg-[#2b091f] border border-[#d8b4cc] dark:border-[#7209b7] flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#7209b7] text-white flex items-center justify-center shrink-0">
              <EyeOff size={17} />
            </div>
            <div>
              <strong className="font-black text-[#590d22] dark:text-white block">چت امن و کد محرمانه</strong>
              <span className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc]">مسدودسازی خودکار شماره</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
