import React, { useState } from 'react';
import {
  Users,
  Cpu,
  Store,
  Server,
  ArrowLeft,
  ChevronDown,
  Split,
  Workflow,
  FilePlus2,
  Activity,
  ShieldCheck,
  PackageCheck,
  Clock,
  CreditCard,
  SearchCheck,
  Bell,
  HeartHandshake,
  Database,
  AlertCircle,
  MapPin,
  Timer,
  Wallet,
  CheckCircle2,
  ScanLine,
} from 'lucide-react';

interface ResponsibilityItem {
  title: string;
  summary: string;
  kpi: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

interface TierData {
  id: string;
  level: string;
  shortTitle: string;
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accentHex: string;
  boundaryName: string;
  responsibilities: ResponsibilityItem[];
}

const TIERS: TierData[] = [
  {
    id: 'patient_layer',
    level: 'سطح ۱',
    shortTitle: 'بیمار',
    title: 'تعامل بیمار',
    icon: Users,
    accentHex: '#f72585',
    boundaryName: 'خط تعامل (دیجیتال تا تحویل حضوری)',
    responsibilities: [
      {
        title: 'ثبت آنلاین نسخه',
        summary: 'ثبت کد رهگیری یا تصویر نسخه از خانه یا مطب.',
        kpi: 'کمتر از ۹۰ ثانیه',
        icon: FilePlus2,
      },
      {
        title: 'پایش زنده نوبت',
        summary: 'مشاهده وضعیت ۶ مرحله‌ای آماده‌سازی بدون صف.',
        kpi: 'لحظه‌ای ۱۰۰٪',
        icon: Activity,
      },
      {
        title: 'کد عددی محرمانه',
        summary: 'تحویل با شناسه عددی بدون خواندن نام بیمار.',
        kpi: 'حریم خصوصی کامل',
        icon: ShieldCheck,
      },
      {
        title: 'باجه تحویل اکسپرس',
        summary: 'دریافت مستقیم بسته آماده از باجه شماره ۲.',
        kpi: 'زیر ۲ دقیقه',
        icon: PackageCheck,
      },
    ],
  },
  {
    id: 'platform_layer',
    level: 'سطح ۲',
    shortTitle: 'پلتفرم هوشمند',
    title: 'پردازش و اتوماسیون',
    icon: Cpu,
    accentHex: '#7209b7',
    boundaryName: 'خط شفافیت (پیش‌فاکتور پیش از مراجعه)',
    responsibilities: [
      {
        title: 'بازخوانی هوشمند نسخه',
        summary: 'استخراج خودکار اقلام و دوز داروها از تصویر.',
        kpi: 'دقت بالای ۹۶٪',
        icon: ScanLine,
      },
      {
        title: 'توزیع بار میان داروخانه‌ها',
        summary: 'تعادل‌سازی صف میان ۴ داروخانه فعال تفت.',
        kpi: 'کاهش انباشت صف',
        icon: Workflow,
      },
      {
        title: 'محاسبه اقساط سلامت',
        summary: 'برآورد سهم بیمه و تقسیط ۲ تا ۱۲ ماهه بدون ضامن.',
        kpi: 'تأیید زیر ۳ دقیقه',
        icon: CreditCard,
      },
      {
        title: 'اطلاع‌رسانی پیامکی',
        summary: 'ارسال خودکار کد تحویل و مبلغ نهایی به بیمار.',
        kpi: 'تحویل ۹۹.۸٪',
        icon: Bell,
      },
    ],
  },
  {
    id: 'pharmacy_layer',
    level: 'سطح ۳',
    shortTitle: 'عملیات داروخانه',
    title: 'شبکه داروخانه‌های تفت',
    icon: Store,
    accentHex: '#590d22',
    boundaryName: 'خط داخلی داروخانه (بالینی تا انبار)',
    responsibilities: [
      {
        title: 'تأیید دکتر داروساز',
        summary: 'بررسی علمی دوز و تداخلات دارویی پیش از بسته‌بندی.',
        kpi: 'کنترل بالینی ۱۰۰٪',
        icon: SearchCheck,
      },
      {
        title: 'رزرو انبار محلی',
        summary: 'کسر سیستمی اقلام پیش از خروج بیمار از منزل.',
        kpi: 'کسری صفر در باجه',
        icon: Database,
      },
      {
        title: 'بسته‌بندی با برچسب کد',
        summary: 'قرار دادن داروها در پاکت پلمپ‌شده با شناسه عددی.',
        kpi: 'تحویل محرمانه',
        icon: PackageCheck,
      },
      {
        title: 'باجه مجزای تحویل',
        summary: 'جداکردن تحویل سریع از صف مراجعه سنتی.',
        kpi: 'کاهش ۶۵٪ فشار باجه',
        icon: Timer,
      },
    ],
  },
  {
    id: 'infra_layer',
    level: 'سطح ۴',
    shortTitle: 'زیرساخت و بیمه',
    title: 'رگولاتوری و حامیان',
    icon: Server,
    accentHex: '#2b8a3e',
    boundaryName: 'خط انطباق (اصالت، بیمه و پرداخت)',
    responsibilities: [
      {
        title: 'اتصال تیتک و بیمه',
        summary: 'استعلام برخط اصالت دارو و پوشش بیمه‌های پایه.',
        kpi: 'پایداری ۹۹.۹٪',
        icon: ShieldCheck,
      },
      {
        title: 'درگاه پرداخت امن',
        summary: 'تسویه شفاف بانکی با رسید دیجیتال آنی.',
        kpi: 'تراکنش امن شاپرک',
        icon: Wallet,
      },
      {
        title: 'صندوق مهربانی تفت',
        summary: 'پوشش فرانشیز بیماران نیازمند با مشارکت خیرین.',
        kpi: 'حمایت ۱۰۰٪ مشمولان',
        icon: HeartHandshake,
      },
      {
        title: 'میزبانی بومی استان',
        summary: 'پاسخ‌دهی سریع داخلی با تأخیر شبکه حداقلی.',
        kpi: 'زیر ۳۰۰ میلی‌ثانیه',
        icon: Activity,
      },
    ],
  },
];

interface FlowStep {
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const FLOW_MODES: Record<
  'traditional' | 'noskheyar',
  {
    title: string;
    outcome: string;
    steps: FlowStep[];
  }
> = {
  traditional: {
    title: 'روال سنتی',
    outcome: 'میانگین ۴۵ دقیقه انتظار',
    steps: [
      { label: 'مراجعه بی‌اطلاع', icon: MapPin },
      { label: 'صف طولانی باجه', icon: Clock },
      { label: 'تحویل کاغذی نسخه', icon: FilePlus2 },
      { label: 'ریسک کسری دارو', icon: AlertCircle },
      { label: 'پرداخت ناگهانی', icon: Wallet },
    ],
  },
  noskheyar: {
    title: 'نسخه‌یار تفت',
    outcome: 'تحویل در کمتر از ۲ دقیقه',
    steps: [
      { label: 'ثبت از منزل', icon: FilePlus2 },
      { label: 'استعلام موجودی', icon: SearchCheck },
      { label: 'پیش‌فاکتور شفاف', icon: CreditCard },
      { label: 'چیدمان باجه ۲', icon: PackageCheck },
      { label: 'تحویل با کد', icon: CheckCircle2 },
    ],
  },
};

export const ProcessBoundaries: React.FC = () => {
  const [activeTierId, setActiveTierId] = useState<string>(TIERS[0].id);
  const [expandedIdx, setExpandedIdx] = useState<number>(0);
  const [flowMode, setFlowMode] = useState<'traditional' | 'noskheyar'>('noskheyar');

  const activeTier = TIERS.find((t) => t.id === activeTierId) || TIERS[0];
  const ActiveIcon = activeTier.icon;
  const activeFlow = FLOW_MODES[flowMode];

  const handleSelectTier = (tierId: string) => {
    setActiveTierId(tierId);
    setExpandedIdx(0);
  };

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl border border-[#ecd3e5] dark:border-[#590d22] p-5 sm:p-7 text-right space-y-6">
      {/* Compact Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#faf4f8] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#f72585] flex items-center justify-center shrink-0">
            <Workflow size={20} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
            مرزبندی فرایندها
          </h3>
        </div>
        <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] tabular-nums">
          ۴ سطح عملیاتی
        </span>
      </div>

      {/* Interactive 4-Tier Visual Stack with Flow Arrows */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
        {TIERS.map((tier, idx) => {
          const isSelected = activeTierId === tier.id;
          const TierIcon = tier.icon;
          return (
            <React.Fragment key={tier.id}>
              <button
                type="button"
                onClick={() => handleSelectTier(tier.id)}
                className={`flex-1 min-h-[56px] px-4 py-3 rounded-2xl text-right transition-colors duration-150 flex items-center justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-l from-[#590d22] to-[#7209b7] text-white'
                    : 'bg-[#faf4f8] dark:bg-[#250918] text-[#38040e] dark:text-[#f3e5f0] hover:bg-[#f3e5f0] dark:hover:bg-[#38040e]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-white dark:bg-[#1f0714]'
                    }`}
                    style={isSelected ? undefined : { color: tier.accentHex }}
                  >
                    <TierIcon size={18} />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`text-[11px] font-bold block leading-tight tabular-nums ${
                        isSelected ? 'text-white/80' : 'text-[#6e5564] dark:text-[#d8b4cc]'
                      }`}
                    >
                      {tier.level}
                    </span>
                    <span className="text-sm font-black block whitespace-nowrap">
                      {tier.shortTitle}
                    </span>
                  </div>
                </div>
              </button>

              {idx < TIERS.length - 1 && (
                <ArrowLeft
                  size={16}
                  className="hidden lg:block shrink-0 text-[#d8b4cc] dark:text-[#6e5564]"
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Active Tier Surface */}
      <div className="bg-[#faf4f8] dark:bg-[#250918] rounded-2xl p-5 sm:p-6 space-y-5">
        {/* Tier Heading + Single-Line Boundary Label */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#ecd3e5] dark:border-[#590d22]">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0"
              style={{ backgroundColor: activeTier.accentHex }}
            >
              <ActiveIcon size={20} />
            </div>
            <div>
              <h4 className="text-base font-black text-[#38040e] dark:text-white">
                {activeTier.level} · {activeTier.title}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-[#590d22] dark:text-[#f72585]">
            <Split size={15} className="shrink-0" />
            <span>{activeTier.boundaryName}</span>
          </div>
        </div>

        {/* 4 Interactive Responsibility Cards (Click to expand 1-line summary) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeTier.responsibilities.map((resp, idx) => {
            const RespIcon = resp.icon;
            const isOpen = expandedIdx === idx;
            return (
              <button
                key={resp.title}
                type="button"
                onClick={() => setExpandedIdx(isOpen ? -1 : idx)}
                className={`text-right p-4 rounded-2xl transition-colors duration-150 cursor-pointer border ${
                  isOpen
                    ? 'bg-white dark:bg-[#1f0714] border-[#7209b7]/40 dark:border-[#f72585]/50'
                    : 'bg-white/70 dark:bg-[#1f0714]/60 border-transparent hover:bg-white dark:hover:bg-[#1f0714]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white"
                      style={{ backgroundColor: activeTier.accentHex }}
                    >
                      <RespIcon size={16} />
                    </span>
                    <div className="min-w-0">
                      <span className="text-sm font-black text-[#38040e] dark:text-white block">
                        {resp.title}
                      </span>
                      <span className="text-xs font-bold text-[#7209b7] dark:text-[#f72585] tabular-nums block mt-0.5">
                        {resp.kpi}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-[#6e5564] dark:text-[#d8b4cc] transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#7209b7] dark:text-[#f72585]' : ''
                    }`}
                  />
                </div>

                {isOpen && (
                  <p className="mt-3 pt-3 border-t border-[#f3e5f0] dark:border-[#590d22] text-xs font-medium text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                    {resp.summary}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Interactive Comparison Flow */}
      <div className="pt-2 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#faf4f8] dark:bg-[#250918] self-start">
            <button
              type="button"
              onClick={() => setFlowMode('traditional')}
              className={`px-4 py-2 rounded-lg text-xs font-black transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                flowMode === 'traditional'
                  ? 'bg-rose-600 text-white'
                  : 'text-[#6e5564] dark:text-[#d8b4cc] hover:text-[#38040e] dark:hover:text-white'
              }`}
            >
              روال سنتی
            </button>
            <button
              type="button"
              onClick={() => setFlowMode('noskheyar')}
              className={`px-4 py-2 rounded-lg text-xs font-black transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                flowMode === 'noskheyar'
                  ? 'bg-emerald-600 text-white'
                  : 'text-[#6e5564] dark:text-[#d8b4cc] hover:text-[#38040e] dark:hover:text-white'
              }`}
            >
              نسخه‌یار تفت
            </button>
          </div>

          <span
            className={`text-xs font-black tabular-nums ${
              flowMode === 'noskheyar'
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {activeFlow.outcome}
          </span>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2">
          {activeFlow.steps.map((step, idx) => {
            const StepIcon = step.icon;
            const isPositive = flowMode === 'noskheyar';
            return (
              <React.Fragment key={step.label}>
                <div
                  className={`flex-1 px-3 py-3 rounded-2xl flex items-center gap-2.5 ${
                    isPositive
                      ? 'bg-emerald-50 dark:bg-emerald-950/35 text-emerald-950 dark:text-emerald-100'
                      : 'bg-rose-50 dark:bg-rose-950/35 text-rose-950 dark:text-rose-100'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full text-xs font-black tabular-nums flex items-center justify-center shrink-0 text-white ${
                      isPositive ? 'bg-emerald-600' : 'bg-rose-600'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <StepIcon
                      size={14}
                      className={`shrink-0 ${
                        isPositive
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-rose-700 dark:text-rose-300'
                      }`}
                    />
                    <span className="text-xs font-bold leading-snug">
                      {step.label}
                    </span>
                  </div>
                </div>
                {idx < activeFlow.steps.length - 1 && (
                  <ArrowLeft
                    size={15}
                    className={`hidden md:block shrink-0 ${
                      isPositive ? 'text-emerald-500' : 'text-rose-400'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
