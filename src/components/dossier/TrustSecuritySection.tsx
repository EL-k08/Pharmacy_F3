import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Eye,
  EyeOff,
  Lock,
  BadgeCheck,
  FileCheck2,
  CheckCircle2,
  UserCheck,
  SlidersHorizontal,
  GitMerge,
  Store,
  User,
  Monitor,
  KeyRound,
  MessageSquareLock,
  Receipt,
  PackageCheck,
} from 'lucide-react';
import { ArchifyCanvasShell } from './ArchifyCanvasShell';

type PillarId = 'trust' | 'transparency' | 'privacy' | 'boundary_flow';
type RolePreview = 'patient' | 'pharmacy' | 'public_queue';
type AccessLevel = 'full' | 'masked' | 'hidden';
type BoundaryZone = 'all' | 'private' | 'guard' | 'public';

const TRUST_SEALS = [
  {
    id: 'seal-1',
    step: 1,
    icon: BadgeCheck,
    title: 'اصالت داروخانه‌های تفت',
    tag: '۶ مرکز مجاز',
    accent: 'from-emerald-600 to-teal-500',
    ringColor: 'border-emerald-400',
    badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    checks: ['پروانه رسمی', 'مسئول فنی مشخص', 'شیفت دقیق'],
  },
  {
    id: 'seal-2',
    step: 2,
    icon: UserCheck,
    title: 'احراز دوحالته OTP',
    tag: 'توکن سرور',
    accent: 'from-[#7209b7] to-[#f72585]',
    ringColor: 'border-[#f72585]',
    badgeClass: 'bg-[#fdf0f7] text-[#b5179e] dark:bg-[#38040e] dark:text-[#f72585]',
    checks: ['شماره ۰۹ ایران', 'انقضای ۱۲۰ ثانیه', 'ورود سریع بعدی'],
  },
  {
    id: 'seal-3',
    step: 3,
    icon: FileCheck2,
    title: 'دسترسی نقش‌محور',
    tag: 'RBAC',
    accent: 'from-[#590d22] to-[#7209b7]',
    ringColor: 'border-[#7209b7]',
    badgeClass: 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300',
    checks: ['تفکیک بیمار', 'داروساز اختصاصی', 'مدیر فقط‌ناظر'],
  },
];

const PRIVACY_FIELDS: {
  key: string;
  label: string;
  icon: React.ElementType;
  access: Record<RolePreview, { level: AccessLevel; preview: string }>;
}[] = [
  {
    key: 'code',
    label: 'کد تحویل',
    icon: PackageCheck,
    access: {
      patient: { level: 'full', preview: '#۹۸۴۲۱۰' },
      pharmacy: { level: 'full', preview: '#۹۸۴۲۱۰' },
      public_queue: { level: 'full', preview: '#۹۸۴۲۱۰ · آماده تحویل' },
    },
  },
  {
    key: 'name',
    label: 'نام بیمار',
    icon: User,
    access: {
      patient: { level: 'full', preview: 'زهرا رضایی · ۰۹۱۳...' },
      pharmacy: { level: 'masked', preview: 'ز. رضایی (شماره مخفی)' },
      public_queue: { level: 'hidden', preview: '•••••••• (مخفی)' },
    },
  },
  {
    key: 'items',
    label: 'فهرست داروها',
    icon: Receipt,
    access: {
      patient: { level: 'full', preview: 'متفورمین ۵۰۰ · آتورواستاتین' },
      pharmacy: { level: 'full', preview: 'فقط نسخ همین مرکز' },
      public_queue: { level: 'hidden', preview: '•••••••• (پلمپ محرمانه)' },
    },
  },
  {
    key: 'chat',
    label: 'چت داخلی',
    icon: MessageSquareLock,
    access: {
      patient: { level: 'masked', preview: 'فیلتر شماره و لینک' },
      pharmacy: { level: 'masked', preview: 'فیلتر شماره و لینک' },
      public_queue: { level: 'hidden', preview: '•••••••• (بدون دسترسی)' },
    },
  },
  {
    key: 'token',
    label: 'توکن نشست',
    icon: KeyRound,
    access: {
      patient: { level: 'hidden', preview: 'HttpOnly (محفوظ در سرور)' },
      pharmacy: { level: 'hidden', preview: 'HttpOnly (محفوظ در سرور)' },
      public_queue: { level: 'hidden', preview: '•••••••• (غیرمجاز)' },
    },
  },
];

const ROLE_META: Record<RolePreview, { label: string; shortLabel: string; icon: React.ElementType }> = {
  patient: { label: 'بیمار احراز‌شده', shortLabel: 'بیمار', icon: User },
  pharmacy: { label: 'داروساز منتخب', shortLabel: 'داروساز', icon: Store },
  public_queue: { label: 'صف عمومی باجه', shortLabel: 'صف عمومی', icon: Monitor },
};

const LEVEL_UI: Record<
  AccessLevel,
  {
    label: string;
    icon: React.ElementType;
    card: string;
    badge: string;
    dot: string;
  }
> = {
  full: {
    label: 'کامل',
    icon: Eye,
    card: 'bg-emerald-50/75 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-900',
    badge: 'bg-emerald-600 text-white',
    dot: 'bg-emerald-500',
  },
  masked: {
    label: 'پالایش‌شده',
    icon: ShieldAlert,
    card: 'bg-amber-50/75 dark:bg-amber-950/25 border-amber-300 dark:border-amber-900',
    badge: 'bg-amber-500 text-white',
    dot: 'bg-amber-500',
  },
  hidden: {
    label: 'پنهان',
    icon: EyeOff,
    card: 'bg-rose-50/75 dark:bg-rose-950/25 border-rose-300 dark:border-rose-900',
    badge: 'bg-rose-600 text-white',
    dot: 'bg-rose-500',
  },
};

const BOUNDARY_NOTES: Record<BoundaryZone, { title: string; detail: string; accent: string }> = {
  all: {
    title: 'جریان سه‌لایه داده',
    detail: 'داده خصوصی هرگز بدون عبور از گارد RBAC و پالایش سرور به صف عمومی نمی‌رسد.',
    accent: 'text-[#7209b7] dark:text-[#f72585]',
  },
  private: {
    title: 'حریم امن بیمار و داروساز',
    detail: 'نسخه، اقلام و فاکتور بیمه فقط میان بیمار احرازشده و داروخانه منتخب تفت مبادله می‌شود.',
    accent: 'text-emerald-700 dark:text-emerald-400',
  },
  guard: {
    title: 'گارد سرور (RBAC + HMAC)',
    detail: 'بررسی مالکیت نشست، امضای HMAC و حذف خودکار شماره تماس و لینک از پیام‌ها.',
    accent: 'text-[#7209b7] dark:text-purple-300',
  },
  public: {
    title: 'صف عمومی باجه',
    detail: 'فقط کد ۶ رقمی (#۹۸۴۲۱۰) و وضعیت آماده تحویل نمایش داده می‌شود؛ نام بیمار و دارو حذف است.',
    accent: 'text-rose-700 dark:text-rose-400',
  },
};

export const TrustSecuritySection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<PillarId>('trust');
  const [selectedSealId, setSelectedSealId] = useState<string>('seal-1');
  const [invoiceTotal, setInvoiceTotal] = useState<number>(320000);
  const [insurancePct, setInsurancePct] = useState<number>(65);
  const [previewRole, setPreviewRole] = useState<RolePreview>('public_queue');
  const [activeZone, setActiveZone] = useState<BoundaryZone>('all');

  const activeSeal = TRUST_SEALS.find((s) => s.id === selectedSealId) || TRUST_SEALS[0];
  const insuranceAmount = Math.round((invoiceTotal * insurancePct) / 100);
  const rawPatientCoPay = invoiceTotal - insuranceAmount;
  const serviceFee = Math.min(18000, Math.round(rawPatientCoPay * 0.04));
  const netPatientShare = Math.max(0, rawPatientCoPay);

  const totalForChart = Math.max(1, insuranceAmount + netPatientShare + serviceFee);
  const insPct = Math.round((insuranceAmount / totalForChart) * 100);
  const feePct = Math.max(2, Math.round((serviceFee / totalForChart) * 100));
  const patPct = Math.max(0, 100 - insPct - feePct);

  // SVG Donut math
  const r = 60;
  const circumference = 2 * Math.PI * r;
  const insLen = (insPct / 100) * circumference;
  const patLen = (patPct / 100) * circumference;
  const feeLen = Math.max(0, circumference - insLen - patLen);

  const boundaryInfo = BOUNDARY_NOTES[activeZone];

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Compact Visual Header */}
      <div className="flex flex-col gap-4 pb-5 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0 shadow-md">
            <ShieldCheck size={21} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
            اعتماد، امنیت و حریم خصوصی
          </h3>
        </div>

        {/* 4 Clean Visual Pillar Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-[#faf4f8] dark:bg-[#2b091f] rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
          {[
            { id: 'trust' as const, label: 'اعتمادسازی', icon: ShieldCheck },
            { id: 'transparency' as const, label: 'شفافیت مالی', icon: Receipt },
            { id: 'privacy' as const, label: 'حریم خصوصی', icon: Lock },
            { id: 'boundary_flow' as const, label: 'مرزهای اعتماد', icon: GitMerge },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activePillar === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePillar(tab.id)}
                className={`px-3 py-2.5 rounded-xl text-xs font-black whitespace-nowrap flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white shadow-sm'
                    : 'text-[#590d22] dark:text-[#d8b4cc] hover:bg-white dark:hover:bg-[#1f0714]'
                }`}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* PILLAR 1: TRUST SEALS */}
      {activePillar === 'trust' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TRUST_SEALS.map((seal) => {
            const Icon = seal.icon;
            const isSelected = seal.id === activeSeal.id;
            return (
              <button
                key={seal.id}
                type="button"
                onClick={() => setSelectedSealId(seal.id)}
                className={`p-5 rounded-3xl border-2 text-right transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                  isSelected
                    ? `bg-white dark:bg-[#2b091f] ${seal.ringColor} shadow-lg -translate-y-0.5`
                    : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${seal.accent} text-white flex items-center justify-center shadow-sm`}
                  >
                    <Icon size={22} />
                  </div>
                  <span className={`px-2.5 py-1 rounded-xl text-[11px] font-black ${seal.badgeClass}`}>
                    {seal.tag}
                  </span>
                </div>

                <h4 className="text-sm font-black text-[#38040e] dark:text-white">{seal.title}</h4>

                <div className="space-y-2 pt-3 border-t border-[#ecd3e5] dark:border-[#590d22]">
                  {seal.checks.map((chk) => (
                    <div key={chk} className="flex items-center gap-2 text-xs font-bold text-[#2b091f] dark:text-[#e0b1cb]">
                      <CheckCircle2 size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{chk}</span>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* PILLAR 2: VISUAL FINANCIAL TRANSPARENCY (DONUT + SLIDERS) */}
      {activePillar === 'transparency' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Donut Chart */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center">
              <div className="relative w-44 h-44">
                <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r={r}
                    fill="none"
                    stroke="currentColor"
                    className="text-[#ecd3e5]/60 dark:text-[#38040e]"
                    strokeWidth="22"
                  />
                  {/* Insurance */}
                  <circle
                    cx="80"
                    cy="80"
                    r={r}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="22"
                    strokeDasharray={`${insLen} ${circumference}`}
                    strokeDashoffset={0}
                    className="transition-all duration-300"
                  />
                  {/* Patient Share */}
                  <circle
                    cx="80"
                    cy="80"
                    r={r}
                    fill="none"
                    stroke="#7209b7"
                    strokeWidth="22"
                    strokeDasharray={`${patLen} ${circumference}`}
                    strokeDashoffset={-insLen}
                    className="transition-all duration-300"
                  />
                  {/* Service Fee */}
                  <circle
                    cx="80"
                    cy="80"
                    r={r}
                    fill="none"
                    stroke="#f72585"
                    strokeWidth="22"
                    strokeDasharray={`${feeLen} ${circumference}`}
                    strokeDashoffset={-(insLen + patLen)}
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">جمع کل</span>
                  <strong className="text-sm font-mono tabular-nums font-black text-[#38040e] dark:text-white">
                    {invoiceTotal.toLocaleString('fa-IR')}
                  </strong>
                  <span className="text-[9px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">تومان</span>
                </div>
              </div>
            </div>

            {/* Sliders & Breakdown Cards */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-black text-[#38040e] dark:text-white">
                <SlidersHorizontal size={15} className="text-[#f72585]" />
                <span>تفکیک لحظه‌ای فاکتور پیش از مراجعه</span>
              </div>

              <div className="h-4 rounded-full overflow-hidden flex bg-white dark:bg-[#190510] border border-[#ecd3e5] dark:border-[#590d22]">
                <div style={{ width: `${insPct}%` }} className="bg-emerald-500 transition-all duration-300" />
                <div style={{ width: `${patPct}%` }} className="bg-[#7209b7] transition-all duration-300" />
                <div style={{ width: `${feePct}%` }} className="bg-[#f72585] transition-all duration-300" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]">
                  <div className="flex justify-between font-bold text-[#6e5564] dark:text-[#d8b4cc] mb-2">
                    <span>مبلغ نسخه</span>
                    <span className="font-mono tabular-nums font-black text-[#7209b7] dark:text-[#f72585]">
                      {invoiceTotal.toLocaleString('fa-IR')} ت
                    </span>
                  </div>
                  <input
                    type="range"
                    min={100000}
                    max={1500000}
                    step={20000}
                    value={invoiceTotal}
                    onChange={(e) => setInvoiceTotal(Number(e.target.value))}
                    className="w-full accent-[#7209b7] cursor-pointer"
                  />
                </div>

                <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]">
                  <div className="flex justify-between font-bold text-[#6e5564] dark:text-[#d8b4cc] mb-2">
                    <span>پوشش بیمه</span>
                    <span className="font-mono tabular-nums font-black text-emerald-600 dark:text-emerald-400">
                      {insurancePct}٪
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={80}
                    step={5}
                    value={insurancePct}
                    onChange={(e) => setInsurancePct(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] border-2 border-emerald-200 dark:border-emerald-900 space-y-1">
                  <div className="flex items-center justify-center gap-1 text-[10px] font-black text-emerald-700 dark:text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>بیمه ({insPct}٪)</span>
                  </div>
                  <strong className="text-xs sm:text-sm font-mono tabular-nums font-black text-emerald-700 dark:text-emerald-400 block">
                    {insuranceAmount.toLocaleString('fa-IR')}
                  </strong>
                </div>

                <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] border-2 border-purple-200 dark:border-purple-900 space-y-1">
                  <div className="flex items-center justify-center gap-1 text-[10px] font-black text-[#7209b7] dark:text-purple-300">
                    <span className="w-2 h-2 rounded-full bg-[#7209b7]" />
                    <span>بیمار ({patPct}٪)</span>
                  </div>
                  <strong className="text-xs sm:text-sm font-mono tabular-nums font-black text-[#38040e] dark:text-white block">
                    {netPatientShare.toLocaleString('fa-IR')}
                  </strong>
                </div>

                <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] border-2 border-[#f72585]/35 space-y-1">
                  <div className="flex items-center justify-center gap-1 text-[10px] font-black text-[#f72585]">
                    <span className="w-2 h-2 rounded-full bg-[#f72585]" />
                    <span>سرویس ({feePct}٪)</span>
                  </div>
                  <strong className="text-xs sm:text-sm font-mono tabular-nums font-black text-[#f72585] block">
                    {serviceFee.toLocaleString('fa-IR')}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3 border-t border-[#ecd3e5] dark:border-[#590d22] text-[11px] font-black text-[#590d22] dark:text-[#e0b1cb]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600" />
              بدون هزینه پنهان
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600" />
              سقف کارمزد ۱۸,۰۰۰ تومان
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600" />
              تایید پیش از پرداخت
            </span>
          </div>
        </div>
      )}

      {/* PILLAR 3: INTERACTIVE PRIVACY & ROLE VISIBILITY MATRIX */}
      {activePillar === 'privacy' && (
        <div className="space-y-4">
          {/* Role Switcher Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {(Object.keys(ROLE_META) as RolePreview[]).map((roleKey) => {
              const RoleIcon = ROLE_META[roleKey].icon;
              const isSelected = previewRole === roleKey;
              return (
                <button
                  key={roleKey}
                  type="button"
                  onClick={() => setPreviewRole(roleKey)}
                  className={`p-3.5 rounded-2xl border-2 flex items-center gap-3 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white border-transparent shadow-md'
                      : 'bg-[#faf4f8] dark:bg-[#250918] text-[#38040e] dark:text-white border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585]'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-white dark:bg-[#1f0714] text-[#7209b7] dark:text-[#f72585]'
                    }`}
                  >
                    <RoleIcon size={18} />
                  </div>
                  <span className="text-xs font-black">{ROLE_META[roleKey].label}</span>
                </button>
              );
            })}
          </div>

          {/* 5 Data Field Cards for Active Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PRIVACY_FIELDS.map((field) => {
              const FieldIcon = field.icon;
              const entry = field.access[previewRole];
              const ui = LEVEL_UI[entry.level];
              const LevelIcon = ui.icon;
              return (
                <div
                  key={field.key}
                  className={`p-4 rounded-2xl border-2 flex flex-col justify-between gap-3 transition-all ${ui.card}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <FieldIcon size={16} className="text-[#38040e] dark:text-white shrink-0" />
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black flex items-center gap-1 ${ui.badge}`}>
                      <LevelIcon size={11} />
                      {ui.label}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-black text-[#38040e] dark:text-white">
                      {field.label}
                    </div>
                    <div className="text-[11px] font-mono font-bold text-[#2b091f] dark:text-[#f7eef7] break-words">
                      {entry.preview}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact Cross-Role Visual Matrix */}
          <div className="overflow-x-auto rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918]">
            <table className="w-full text-xs text-right">
              <thead>
                <tr className="border-b border-[#ecd3e5] dark:border-[#590d22] text-[#38040e] dark:text-white font-black">
                  <th className="p-3">داده</th>
                  {(Object.keys(ROLE_META) as RolePreview[]).map((rk) => (
                    <th key={rk} className="p-3 text-center">
                      {ROLE_META[rk].shortLabel}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ecd3e5]/70 dark:divide-[#590d22]">
                {PRIVACY_FIELDS.map((field) => (
                  <tr key={field.key} className="bg-white/70 dark:bg-[#1f0714]/60">
                    <td className="p-3 font-black text-[#38040e] dark:text-white whitespace-nowrap">
                      {field.label}
                    </td>
                    {(Object.keys(ROLE_META) as RolePreview[]).map((rk) => {
                      const ui = LEVEL_UI[field.access[rk].level];
                      const DotIcon = ui.icon;
                      return (
                        <td key={rk} className="p-3 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-black ${
                              rk === previewRole ? ui.badge : 'bg-[#faf4f8] dark:bg-[#2b091f] text-[#590d22] dark:text-[#d8b4cc]'
                            }`}
                          >
                            <DotIcon size={11} />
                            <span>{ui.label}</span>
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PILLAR 4: INTERACTIVE TRUST BOUNDARIES DIAGRAM */}
      {activePillar === 'boundary_flow' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all' as const, label: 'همه لایه‌ها', cls: 'bg-[#590d22] text-white' },
              { id: 'private' as const, label: 'حریم امن', cls: 'bg-emerald-600 text-white' },
              { id: 'guard' as const, label: 'گارد سرور', cls: 'bg-[#7209b7] text-white' },
              { id: 'public' as const, label: 'صف عمومی', cls: 'bg-rose-600 text-white' },
            ].map((z) => {
              const isSelected = activeZone === z.id;
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActiveZone(z.id)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-black cursor-pointer transition-all border ${
                    isSelected
                      ? `${z.cls} border-transparent shadow-sm`
                      : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585]'
                  }`}
                >
                  {z.label}
                </button>
              );
            })}
          </div>

          <ArchifyCanvasShell
            title="معماری مرزهای اعتماد و جداسازی دسترسی"
            badge="Trust Boundaries"
            minHeightClass="min-h-[290px]"
          >
            {(canvasDark) => (
              <svg
                viewBox="0 0 820 260"
                className="w-full max-w-[820px] h-auto overflow-visible"
              >
                {/* Zone 1: Public Queue (Left) */}
                <g
                  onClick={() => setActiveZone('public')}
                  className="cursor-pointer transition-opacity"
                  opacity={activeZone === 'all' || activeZone === 'public' ? 1 : 0.35}
                >
                  <rect
                    x="22"
                    y="20"
                    width="220"
                    height="220"
                    rx="20"
                    fill={canvasDark ? 'rgba(225,29,72,0.08)' : 'rgba(225,29,72,0.04)'}
                    stroke="#e11d48"
                    strokeDasharray="6 4"
                    strokeWidth={activeZone === 'public' ? 2.5 : 1.5}
                  />
                  <rect x="44" y="34" width="176" height="24" rx="8" fill="#e11d48" />
                  <text x="132" y="50" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="900">
                    منطقه عمومی باجه
                  </text>

                  <rect
                    x="44"
                    y="76"
                    width="176"
                    height="68"
                    rx="14"
                    fill={canvasDark ? '#250918' : '#ffffff'}
                    stroke="#e11d48"
                    strokeWidth="2"
                  />
                  <text x="132" y="103" textAnchor="middle" fill={canvasDark ? '#ffffff' : '#38040e'} fontSize="12" fontWeight="900">
                    مانیتور کد ۶ رقمی
                  </text>
                  <text x="132" y="125" textAnchor="middle" fill="#e11d48" fontSize="12" fontWeight="900" fontFamily="monospace">
                    #۹۸۴۲۱۰
                  </text>

                  {/* Blocked Data Pills */}
                  <rect x="44" y="162" width="84" height="26" rx="8" fill={canvasDark ? '#4c0519' : '#ffe4e6'} stroke="#e11d48" />
                  <text x="86" y="179" textAnchor="middle" fill={canvasDark ? '#fda4af' : '#9f1239'} fontSize="9.5" fontWeight="900">
                    ✕ بدون نام
                  </text>
                  <rect x="136" y="162" width="84" height="26" rx="8" fill={canvasDark ? '#4c0519' : '#ffe4e6'} stroke="#e11d48" />
                  <text x="178" y="179" textAnchor="middle" fill={canvasDark ? '#fda4af' : '#9f1239'} fontSize="9.5" fontWeight="900">
                    ✕ بدون دارو
                  </text>
                </g>

                {/* Zone 2: RBAC Server Guard (Center) */}
                <g
                  onClick={() => setActiveZone('guard')}
                  className="cursor-pointer transition-opacity"
                  opacity={activeZone === 'all' || activeZone === 'guard' ? 1 : 0.35}
                >
                  <rect
                    x="300"
                    y="20"
                    width="220"
                    height="220"
                    rx="20"
                    fill={canvasDark ? 'rgba(114,9,183,0.12)' : 'rgba(114,9,183,0.05)'}
                    stroke="#7209b7"
                    strokeDasharray="6 4"
                    strokeWidth={activeZone === 'guard' ? 2.5 : 1.5}
                  />
                  <rect x="322" y="34" width="176" height="24" rx="8" fill="#7209b7" />
                  <text x="410" y="50" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="900">
                    گارد امنیتی سرور
                  </text>

                  <rect x="322" y="76" width="176" height="44" rx="12" fill="#590d22" />
                  <text x="410" y="102" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">
                    کنترل نقش RBAC
                  </text>

                  <rect x="322" y="130" width="176" height="40" rx="12" fill={canvasDark ? '#2b091f' : '#ffffff'} stroke="#7209b7" strokeWidth="1.8" />
                  <text x="410" y="154" textAnchor="middle" fill={canvasDark ? '#e9d5ff' : '#590d22'} fontSize="11" fontWeight="900">
                    توکن امضاشده HMAC
                  </text>

                  <rect x="322" y="180" width="176" height="40" rx="12" fill={canvasDark ? '#2b091f' : '#ffffff'} stroke="#f72585" strokeWidth="1.8" />
                  <text x="410" y="204" textAnchor="middle" fill={canvasDark ? '#fbcfe8' : '#b5179e'} fontSize="11" fontWeight="900">
                    پالایش شماره و لینک چت
                  </text>
                </g>

                {/* Zone 3: Private Patient & Pharmacist (Right) */}
                <g
                  onClick={() => setActiveZone('private')}
                  className="cursor-pointer transition-opacity"
                  opacity={activeZone === 'all' || activeZone === 'private' ? 1 : 0.35}
                >
                  <rect
                    x="578"
                    y="20"
                    width="220"
                    height="220"
                    rx="20"
                    fill={canvasDark ? 'rgba(16,185,129,0.09)' : 'rgba(16,185,129,0.05)'}
                    stroke="#059669"
                    strokeDasharray="6 4"
                    strokeWidth={activeZone === 'private' ? 2.5 : 1.5}
                  />
                  <rect x="600" y="34" width="176" height="24" rx="8" fill="#059669" />
                  <text x="688" y="50" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="900">
                    حریم امن بیمار و داروساز
                  </text>

                  <rect
                    x="600"
                    y="76"
                    width="176"
                    height="56"
                    rx="14"
                    fill={canvasDark ? '#250918' : '#ffffff'}
                    stroke="#059669"
                    strokeWidth="2"
                  />
                  <text x="688" y="100" textAnchor="middle" fill={canvasDark ? '#ffffff' : '#38040e'} fontSize="11.5" fontWeight="900">
                    بیمار (ورود OTP)
                  </text>
                  <text x="688" y="119" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="800">
                    نسخه + فاکتور بیمه
                  </text>

                  <rect
                    x="600"
                    y="150"
                    width="176"
                    height="56"
                    rx="14"
                    fill={canvasDark ? '#250918' : '#ffffff'}
                    stroke="#059669"
                    strokeWidth="2"
                  />
                  <text x="688" y="174" textAnchor="middle" fill={canvasDark ? '#ffffff' : '#38040e'} fontSize="11.5" fontWeight="900">
                    داروخانه منتخب تفت
                  </text>
                  <text x="688" y="193" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="800">
                    دسترسی اختصاصی نسخه
                  </text>
                </g>

                {/* Hop 1: Private -> Guard */}
                <g>
                  <line x1="578" y1="112" x2="528" y2="112" stroke="#059669" strokeWidth="3" />
                  <polygon points="520,112 532,106 532,118" fill="#059669" />
                  <circle cx="549" cy="92" r="10" fill="#059669" />
                  <text x="549" y="96" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900">
                    ۱
                  </text>
                </g>

                {/* Hop 2: Guard -> Public */}
                <g>
                  <line x1="300" y1="112" x2="250" y2="112" stroke="#e11d48" strokeWidth="3" strokeDasharray="6 4" />
                  <polygon points="242,112 254,106 254,118" fill="#e11d48" />
                  <circle cx="271" cy="92" r="10" fill="#e11d48" />
                  <text x="271" y="96" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900">
                    ۲
                  </text>
                </g>
              </svg>
            )}
          </ArchifyCanvasShell>

          <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-3 text-xs">
            <ShieldCheck size={18} className={`${boundaryInfo.accent} shrink-0`} />
            <div className="space-y-0.5">
              <div className={`font-black ${boundaryInfo.accent}`}>{boundaryInfo.title}</div>
              <div className="font-bold text-[#2b091f] dark:text-[#e0b1cb]">{boundaryInfo.detail}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
