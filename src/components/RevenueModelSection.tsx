import React, { useState } from 'react';
import {
  Gift,
  Coins,
  Repeat,
  HeartHandshake,
  BarChart3,
  Store,
  Truck,
  CreditCard,
  UserCheck,
  Building2,
  Search,
  FilePlus2,
  PackageCheck,
  ShoppingBag,
  Sparkles,
  Plus,
  Equal,
  TrendingUp,
  Bell,
  MessageCircle,
  LayoutDashboard,
  Scale,
} from 'lucide-react';

type PillarId = 'free' | 'paid' | 'subscription' | 'social';

interface FormulaTerm {
  id: string;
  label: string;
  pillar: PillarId;
  color: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
}

const FORMULA_TERMS: FormulaTerm[] = [
  {
    id: 'order_fee',
    label: 'کارمزد سفارش‌ها',
    pillar: 'paid',
    color: '#f72585',
    bgClass: 'bg-pink-50 dark:bg-pink-950/40',
    borderClass: 'border-pink-300 dark:border-pink-800/70',
    textClass: 'text-pink-700 dark:text-pink-300',
  },
  {
    id: 'delivery_fee',
    label: 'هزینه ثابت پیک',
    pillar: 'paid',
    color: '#f72585',
    bgClass: 'bg-pink-50 dark:bg-pink-950/40',
    borderClass: 'border-pink-300 dark:border-pink-800/70',
    textClass: 'text-pink-700 dark:text-pink-300',
  },
  {
    id: 'installment_fee',
    label: 'کارمزد فروش اقساطی',
    pillar: 'paid',
    color: '#f72585',
    bgClass: 'bg-pink-50 dark:bg-pink-950/40',
    borderClass: 'border-pink-300 dark:border-pink-800/70',
    textClass: 'text-pink-700 dark:text-pink-300',
  },
  {
    id: 'user_sub',
    label: 'درآمد اشتراک کاربران',
    pillar: 'subscription',
    color: '#7209b7',
    bgClass: 'bg-purple-50 dark:bg-purple-950/40',
    borderClass: 'border-purple-300 dark:border-purple-800/70',
    textClass: 'text-purple-700 dark:text-purple-300',
  },
  {
    id: 'pharmacy_sub',
    label: 'درآمد اشتراک داروخانه‌ها',
    pillar: 'subscription',
    color: '#7209b7',
    bgClass: 'bg-purple-50 dark:bg-purple-950/40',
    borderClass: 'border-purple-300 dark:border-purple-800/70',
    textClass: 'text-purple-700 dark:text-purple-300',
  },
  {
    id: 'social_indirect',
    label: 'درآمد غیرمستقیم از بخش اجتماعی',
    pillar: 'social',
    color: '#d97706',
    bgClass: 'bg-amber-50 dark:bg-amber-950/40',
    borderClass: 'border-amber-300 dark:border-amber-800/70',
    textClass: 'text-amber-700 dark:text-amber-300',
  },
];

export const RevenueModelSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<PillarId | 'all'>('all');
  const [activePaidTab, setActivePaidTab] = useState<'commission' | 'delivery' | 'bnpl'>('commission');

  const isHighlighted = (pillar: PillarId) => activePillar === 'all' || activePillar === pillar;

  const togglePillar = (pillar: PillarId) => {
    setActivePillar((prev) => (prev === pillar ? 'all' : pillar));
  };

  return (
    <div className="space-y-5 text-right" dir="rtl">
      {/* Header */}
      <div className="rounded-3xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] p-5 sm:p-6 flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0">
          <Coins size={20} />
        </div>
        <h2 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
          ساختار مدل درآمدی و بنچمارک‌های بازار
        </h2>
      </div>

      {/* 4 Interactive Pillar Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* PILLAR 1: FREE */}
        <section
          onClick={() => togglePillar('free')}
          className={`rounded-3xl p-5 sm:p-6 border-2 transition-all cursor-pointer flex flex-col justify-between gap-4 bg-white dark:bg-[#1f0714] ${
            activePillar === 'free'
              ? 'border-emerald-500 ring-2 ring-emerald-500/20'
              : isHighlighted('free')
              ? 'border-emerald-200 dark:border-emerald-800/70 hover:border-emerald-400'
              : 'border-[#ecd3e5] dark:border-[#590d22] opacity-45'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <Gift size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-black text-emerald-700 dark:text-emerald-400 block tabular-nums">
                    بخش ۱
                  </span>
                  <h3 className="text-base font-black text-[#38040e] dark:text-white">
                    رایگان · جذب کاربر و ایجاد اعتماد
                  </h3>
                </div>
              </div>
            </div>

            {/* Services chips */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'جستجوی دارو', icon: Search },
                { label: 'ثبت نسخه', icon: FilePlus2 },
                { label: 'رهگیری سفارش', icon: PackageCheck },
                { label: 'سفارش آنلاین بدون نسخه', icon: ShoppingBag },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/50 flex items-center gap-2 text-xs font-bold text-[#38040e] dark:text-white"
                  >
                    <Icon size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="leading-snug">{s.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Logic strip */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] text-xs font-bold text-[#38040e] dark:text-[#e0b1cb]">
              <Scale size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>کاهش هزینه جذب مشتری (CAC) و نگهداری کاربر در قیف فروش</span>
            </div>
          </div>

          {/* Benchmark visual */}
          <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2 text-[11px] font-black text-emerald-800 dark:text-emerald-300">
              <span className="flex items-center gap-1.5">
                <BarChart3 size={14} />
                بنچمارک فریمیوم سلامت
              </span>
              <span className="tabular-nums">تبدیل پولی: ۲٪ تا ۵٪</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden flex bg-white dark:bg-[#1f0714]">
              <div className="bg-emerald-500 h-full" style={{ width: '96%' }} />
              <div className="bg-[#f72585] h-full" style={{ width: '4%' }} />
            </div>
            <div className="flex items-center justify-between text-[10px] font-bold text-emerald-900 dark:text-emerald-200 tabular-nums">
              <span>۹۵٪ تا ۹۸٪ کاربر رایگان</span>
              <span className="text-[#f72585]">۲٪ تا ۵٪ پولی</span>
            </div>
          </div>
        </section>

        {/* PILLAR 2: PAID */}
        <section
          onClick={() => togglePillar('paid')}
          className={`rounded-3xl p-5 sm:p-6 border-2 transition-all cursor-pointer flex flex-col justify-between gap-4 bg-white dark:bg-[#1f0714] ${
            activePillar === 'paid'
              ? 'border-[#f72585] ring-2 ring-[#f72585]/20'
              : isHighlighted('paid')
              ? 'border-pink-200 dark:border-pink-800/70 hover:border-[#f72585]'
              : 'border-[#ecd3e5] dark:border-[#590d22] opacity-45'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#f72585] text-white flex items-center justify-center shrink-0">
                <Coins size={20} />
              </div>
              <div>
                <span className="text-[11px] font-black text-[#f72585] block tabular-nums">
                  بخش ۲
                </span>
                <h3 className="text-base font-black text-[#38040e] dark:text-white">
                  پولی · درآمد از تراکنش و خدمات مستقیم
                </h3>
              </div>
            </div>

            {/* Interactive Sub-Stream Tabs */}
            <div
              className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]"
              onClick={(e) => e.stopPropagation()}
            >
              {[
                { id: 'commission' as const, label: 'کارمزد سفارش', icon: Store },
                { id: 'delivery' as const, label: 'پیک ارسال', icon: Truck },
                { id: 'bnpl' as const, label: 'فروش اقساطی', icon: CreditCard },
              ].map((t) => {
                const Icon = t.icon;
                const active = activePaidTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActivePaidTab(t.id)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#f72585] text-white'
                        : 'text-[#590d22] dark:text-[#d8b4cc] hover:bg-white dark:hover:bg-[#1f0714]'
                    }`}
                  >
                    <Icon size={13} className="shrink-0" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sub-Stream Visual Content */}
            {activePaidTab === 'commission' && (
              <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                <div className="text-[11px] font-black text-[#6e5564] dark:text-[#d8b4cc]">
                  از سمت داروخانه · کارمزد پردازش سفارش
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-2xl bg-pink-50 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-800/60 text-center">
                    <div className="text-lg font-black text-[#f72585] tabular-nums">۵٪ تا ۸٪</div>
                    <div className="text-[11px] font-bold text-[#38040e] dark:text-white mt-0.5">
                      خرید آنلاین (بدون نسخه)
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/60 text-center">
                    <div className="text-lg font-black text-[#7209b7] dark:text-[#c77dff] tabular-nums">
                      ۲٪ تا ۴٪
                    </div>
                    <div className="text-[11px] font-bold text-[#38040e] dark:text-white mt-0.5">
                      داروهای نسخه‌ای
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-pink-50/70 dark:bg-pink-950/40 border border-pink-200 dark:border-pink-800/60 text-[11px] font-bold text-pink-800 dark:text-pink-200">
                  <span className="flex items-center gap-1.5">
                    <BarChart3 size={14} />
                    بنچمارک کمیسیون بازار ایران
                  </span>
                  <strong className="tabular-nums">۵٪ تا ۱۰٪</strong>
                </div>
              </div>
            )}

            {activePaidTab === 'delivery' && (
              <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                <div className="text-[11px] font-black text-[#6e5564] dark:text-[#d8b4cc]">
                  از سمت کاربران · هزینه پیک ارسال
                </div>
                <div className="p-4 rounded-2xl bg-pink-50 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-800/60 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Truck size={20} className="text-[#f72585] shrink-0" />
                    <span className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white">
                      مبلغ ثابت به ازای هر ارسال
                    </span>
                  </div>
                </div>
                <div className="rounded-xl bg-pink-50/70 dark:bg-pink-950/40 border border-pink-200 dark:border-pink-800/60 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-pink-800 dark:text-pink-200">
                    <span className="flex items-center gap-1.5">
                      <BarChart3 size={14} />
                      بنچمارک سهم ارسال فوری/پیک
                    </span>
                    <strong className="tabular-nums">۱۰٪ تا ۲۰٪ سفارش‌ها</strong>
                  </div>
                  <div className="h-2 rounded-full bg-white dark:bg-[#1f0714] overflow-hidden">
                    <div className="bg-[#f72585] h-full rounded-full" style={{ width: '20%' }} />
                  </div>
                </div>
              </div>
            )}

            {activePaidTab === 'bnpl' && (
              <div className="space-y-2.5" onClick={(e) => e.stopPropagation()}>
                <div className="text-[11px] font-black text-[#6e5564] dark:text-[#d8b4cc]">
                  از سمت کاربران · فروش اقساطی داروهای خاص، مکمل تخصصی و بسته‌های درمانی
                </div>
                <div className="p-2.5 rounded-xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] text-xs font-bold text-[#38040e] dark:text-[#e0b1cb] flex items-center gap-2">
                  <Scale size={14} className="text-[#f72585] shrink-0" />
                  <span>کاهش فشار مالی و افزایش قدرت خرید با کارمزد یا همکاری لیزینگ/اعتباری</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-pink-50/80 dark:bg-pink-950/40 border border-pink-200 dark:border-pink-800/60">
                    <div className="text-[10px] font-bold text-pink-800 dark:text-pink-300 flex items-center gap-1">
                      <BarChart3 size={12} />
                      سود / کارمزد سالانه
                    </div>
                    <div className="text-sm font-black text-[#f72585] tabular-nums mt-0.5">۱۵٪ تا ۲۵٪</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60">
                    <div className="text-[10px] font-bold text-purple-800 dark:text-purple-300 flex items-center gap-1">
                      <BarChart3 size={12} />
                      کارمزد فروشنده BNPL
                    </div>
                    <div className="text-sm font-black text-[#7209b7] dark:text-[#c77dff] tabular-nums mt-0.5">
                      ۲٪ تا ۵٪
                    </div>
                  </div>
                </div>
                <div className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                  کارمزد مشتری در مدل BNPL بسته به تعداد اقساط متغیر است.
                </div>
              </div>
            )}
          </div>

          <div className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc] pt-2 border-t border-[#f3e5f0] dark:border-[#590d22]">
            ۳ جریان درآمد مستقیم
          </div>
        </section>

        {/* PILLAR 3: SUBSCRIPTIONS */}
        <section
          onClick={() => togglePillar('subscription')}
          className={`rounded-3xl p-5 sm:p-6 border-2 transition-all cursor-pointer flex flex-col justify-between gap-4 bg-white dark:bg-[#1f0714] ${
            activePillar === 'subscription'
              ? 'border-[#7209b7] ring-2 ring-[#7209b7]/20'
              : isHighlighted('subscription')
              ? 'border-purple-200 dark:border-purple-800/70 hover:border-[#7209b7]'
              : 'border-[#ecd3e5] dark:border-[#590d22] opacity-45'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#7209b7] text-white flex items-center justify-center shrink-0">
                <Repeat size={20} />
              </div>
              <div>
                <span className="text-[11px] font-black text-[#7209b7] dark:text-[#c77dff] block tabular-nums">
                  بخش ۳
                </span>
                <h3 className="text-base font-black text-[#38040e] dark:text-white">
                  اشتراک ماهانه / سالانه · درآمد تکرارشونده
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* User Sub */}
              <div className="rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/60 p-3.5 space-y-3 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-black text-[#7209b7] dark:text-[#e879f9]">
                    <UserCheck size={15} />
                    <span>اشتراک کاربران</span>
                  </div>
                  <div className="space-y-1.5 text-[11px] font-bold text-[#38040e] dark:text-white">
                    <div className="flex items-center gap-1.5">
                      <Truck size={12} className="text-[#7209b7] dark:text-[#c77dff] shrink-0" />
                      <span>ارسال رایگان</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bell size={12} className="text-[#7209b7] dark:text-[#c77dff] shrink-0" />
                      <span>یادآور خودکار</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MessageCircle size={12} className="text-[#7209b7] dark:text-[#c77dff] shrink-0" />
                      <span>مشاوره رایگان</span>
                    </div>
                  </div>
                </div>
                <div className="pt-2 border-t border-purple-200/80 dark:border-purple-800/50 flex items-center justify-between text-[10px] font-bold text-purple-900 dark:text-purple-200">
                  <span className="flex items-center gap-1">
                    <BarChart3 size={12} />
                    بنچمارک Churn
                  </span>
                  <strong className="tabular-nums">۵٪ تا ۸٪ / ماه</strong>
                </div>
              </div>

              {/* Pharmacy Sub */}
              <div className="rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-3.5 space-y-3 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-black text-[#590d22] dark:text-[#f72585]">
                    <Building2 size={15} />
                    <span>اشتراک داروخانه‌ها</span>
                  </div>
                  <div className="flex items-start gap-2 text-[11px] font-bold text-[#38040e] dark:text-white leading-snug">
                    <LayoutDashboard size={13} className="text-[#590d22] dark:text-[#f72585] shrink-0 mt-0.5" />
                    <span>داشبورد تحلیلی پیشرفته با اشتراک ماهانه</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-1 text-[10px] font-bold text-[#590d22] dark:text-[#e0b1cb]">
                  <span className="flex items-center gap-1 shrink-0">
                    <BarChart3 size={12} />
                    بنچمارک SaaS
                  </span>
                  <strong className="tabular-nums text-left">۲۰۰ تا ۵۰۰ ه.ت / ماه</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PILLAR 4: SOCIAL VALUE */}
        <section
          onClick={() => togglePillar('social')}
          className={`rounded-3xl p-5 sm:p-6 border-2 transition-all cursor-pointer flex flex-col justify-between gap-4 bg-white dark:bg-[#1f0714] ${
            activePillar === 'social'
              ? 'border-amber-500 ring-2 ring-amber-500/20'
              : isHighlighted('social')
              ? 'border-amber-200 dark:border-amber-800/70 hover:border-amber-400'
              : 'border-[#ecd3e5] dark:border-[#590d22] opacity-45'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                <HeartHandshake size={20} />
              </div>
              <div>
                <span className="text-[11px] font-black text-amber-700 dark:text-amber-400 block tabular-nums">
                  بخش ۴
                </span>
                <h3 className="text-base font-black text-[#38040e] dark:text-white">
                  ارزش اجتماعی · تبادل دارو و محصولات سلامت
                </h3>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-[11px] font-black text-amber-800 dark:text-amber-300">
              <Sparkles size={13} />
              بدون درآمد مستقیم · اهرم رشد غیرمستقیم
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                'افزایش ترافیک ارگانیک',
                'جذب کاربر جدید',
                'تقویت مسئولیت اجتماعی (CSR)',
                'درآمد غیرمستقیم خدمات جانبی',
              ].map((item) => (
                <div
                  key={item}
                  className="p-2.5 rounded-xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] text-[11px] font-bold text-[#38040e] dark:text-white flex items-center gap-1.5"
                >
                  <TrendingUp size={13} className="text-amber-600 dark:text-amber-400 shrink-0" />
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-black text-amber-900 dark:text-amber-200">
              <span className="flex items-center gap-1.5">
                <BarChart3 size={14} />
                بنچمارک بخش‌های اجتماعی سلامت
              </span>
              <span className="tabular-nums">۱۰٪ تا ۲۰٪ رشد</span>
            </div>
            <div className="h-2.5 rounded-full bg-white dark:bg-[#1f0714] overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full" style={{ width: '20%' }} />
            </div>
            <div className="text-[10px] font-bold text-amber-900/90 dark:text-amber-200/90">
              افزایش ترافیک ارگانیک و وفاداری کاربر
            </div>
          </div>
        </section>
      </div>

      {/* VISUAL TOTAL REVENUE FORMULA FLOW */}
      <div className="rounded-3xl bg-white dark:bg-[#1f0714] border-2 border-[#ecd3e5] dark:border-[#590d22] p-5 sm:p-6 space-y-5">
        <h3 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white">
          فرمول جمع‌بندی درآمد کل
        </h3>

        {/* Visual Flow Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
          <div className="px-4 py-2.5 rounded-2xl bg-gradient-to-l from-[#590d22] to-[#7209b7] text-white text-xs sm:text-sm font-black shrink-0">
            درآمد کل
          </div>

          <Equal size={18} className="text-[#590d22] dark:text-[#f72585] shrink-0" />

          {FORMULA_TERMS.map((term, idx) => {
            const active = activePillar === term.pillar;
            return (
              <React.Fragment key={term.id}>
                <button
                  type="button"
                  onClick={() => togglePillar(term.pillar)}
                  className={`px-3 py-2 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                    term.bgClass
                  } ${term.borderClass} ${term.textClass} ${
                    active ? 'ring-2 ring-[#7209b7]/40 scale-[1.03]' : 'hover:scale-[1.02]'
                  }`}
                >
                  {term.label}
                </button>
                {idx < FORMULA_TERMS.length - 1 && (
                  <Plus size={14} className="text-[#6e5564] dark:text-[#d8b4cc] shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Key Benchmark Strip: LTV / CAC >= 3x */}
        <div className="rounded-2xl bg-gradient-to-l from-[#590d22] via-[#7209b7] to-[#f72585] p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <TrendingUp size={22} />
            </div>
            <div>
              <div className="text-[11px] font-bold text-pink-100">بنچمارک کلیدی پایداری</div>
              <div className="text-sm sm:text-base font-black">
                نسبت ارزش طول عمر مشتری (LTV) به هزینه جذب (CAC)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-white/15 rounded-2xl px-4 py-2.5 border border-white/25">
            <div className="flex items-end gap-1 h-7" aria-hidden="true">
              <span className="w-2 h-2.5 rounded-sm bg-white/60" />
              <span className="w-2 h-7 rounded-sm bg-emerald-300" />
            </div>
            <div className="text-center">
              <div className="text-lg font-black tabular-nums leading-none">حداقل ۳ برابر</div>
              <div className="text-[10px] font-bold text-pink-100 mt-0.5 tabular-nums">LTV / CAC ≥ ۳</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
