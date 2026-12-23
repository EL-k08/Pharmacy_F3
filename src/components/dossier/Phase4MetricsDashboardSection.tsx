import React, { useState } from 'react';
import {
  Gauge,
  TrendingUp,
  Coins,
  Users,
  Repeat,
  RotateCcw,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { WEB_PERFORMANCE_METRICS } from '../../data/phase4DossierData';

export const Phase4MetricsDashboardSection: React.FC = () => {
  const [cac, setCac] = useState<number>(48000);
  const [ordersPerYear, setOrdersPerYear] = useState<number>(11);
  const [marginPerOrder, setMarginPerOrder] = useState<number>(28000);
  const [conversionRate, setConversionRate] = useState<number>(14);
  const [monthlyChurn, setMonthlyChurn] = useState<number>(6);

  const ltv = ordersPerYear * marginPerOrder;
  const ltvCacRatio = +(ltv / Math.max(1, cac)).toFixed(1);
  const paybackOrders = Math.max(1, Math.ceil(cac / Math.max(1, marginPerOrder)));
  const isHealthy = ltvCacRatio >= 3;

  const resetMetrics = () => {
    setCac(48000);
    setOrdersPerYear(11);
    setMarginPerOrder(28000);
    setConversionRate(14);
    setMonthlyChurn(6);
  };

  const maxBar = Math.max(ltv, cac * 3, 1);

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0">
            <Gauge size={19} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
              داشبورد سنجه‌های کسب‌وکار و کارایی وب
            </h3>
            <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
              تحلیل تعاملی CAC، LTV، نرخ تبدیل و شاخص‌های کلیدی عملکرد فنی
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={resetMetrics}
          className="self-start sm:self-auto px-3 py-1.5 rounded-xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] text-xs font-black text-[#7209b7] dark:text-[#f72585] flex items-center gap-1.5 hover:border-[#f72585] cursor-pointer"
        >
          <RotateCcw size={13} />
          <span>بازنشانی پیش‌فرض</span>
        </button>
      </div>

      {/* 4 Core Business KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
            <Users size={13} className="text-[#f72585]" />
            <span>هزینه جذب (CAC)</span>
          </div>
          <div className="text-lg font-black text-[#38040e] dark:text-white tabular-nums">
            {cac.toLocaleString('fa-IR')} ت
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
            <Coins size={13} className="text-[#7209b7]" />
            <span>ارزش طول عمر (LTV)</span>
          </div>
          <div className="text-lg font-black text-[#38040e] dark:text-white tabular-nums">
            {ltv.toLocaleString('fa-IR')} ت
          </div>
        </div>

        <div
          className={`p-4 rounded-2xl border space-y-1 ${
            isHealthy
              ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
              : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900'
          }`}
        >
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
            <TrendingUp size={13} />
            <span>نسبت LTV به CAC</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black font-mono tabular-nums text-[#38040e] dark:text-white">
              {ltvCacRatio}×
            </span>
            <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400">
              {isHealthy ? 'سالم' : 'نیاز به اصلاح'}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#590d22] to-[#7209b7] text-white space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-white/85">
            <Repeat size={13} />
            <span>بازگشت سرمایه</span>
          </div>
          <div className="text-lg font-black tabular-nums">{paybackOrders} سفارش</div>
          <div className="text-[10px] text-white/80 font-bold">
            تبدیل {conversionRate}% · ریزش {monthlyChurn}%
          </div>
        </div>
      </div>

      {/* Interactive Unit Economics Simulator */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-6 p-5 rounded-3xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-4">
          <h4 className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white flex items-center gap-2">
            <Sparkles size={15} className="text-[#f72585]" />
            <span>شبیه‌ساز حساسیت اقتصاد واحد</span>
          </h4>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-black mb-1">
                <span>هزینه جذب مشتری (CAC)</span>
                <span className="font-mono text-[#f72585]">{cac.toLocaleString('fa-IR')} ت</span>
              </div>
              <input
                type="range"
                min={20000}
                max={150000}
                step={2000}
                value={cac}
                onChange={(e) => setCac(Number(e.target.value))}
                className="w-full accent-[#f72585] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-black mb-1">
                <span>تعداد سفارش هر بیمار در سال</span>
                <span className="font-mono text-[#7209b7] dark:text-[#f72585]">{ordersPerYear} سفارش</span>
              </div>
              <input
                type="range"
                min={2}
                max={24}
                step={1}
                value={ordersPerYear}
                onChange={(e) => setOrdersPerYear(Number(e.target.value))}
                className="w-full accent-[#7209b7] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-black mb-1">
                <span>حاشیه سود خالص هر سفارش</span>
                <span className="font-mono text-emerald-700 dark:text-emerald-400">
                  {marginPerOrder.toLocaleString('fa-IR')} ت
                </span>
              </div>
              <input
                type="range"
                min={10000}
                max={65000}
                step={1000}
                value={marginPerOrder}
                onChange={(e) => setMarginPerOrder(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <div className="flex justify-between font-black mb-1">
                  <span>نرخ تبدیل</span>
                  <span className="font-mono">{conversionRate}%</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={35}
                  step={1}
                  value={conversionRate}
                  onChange={(e) => setConversionRate(Number(e.target.value))}
                  className="w-full accent-[#b5179e] cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between font-black mb-1">
                  <span>ریزش ماهانه</span>
                  <span className="font-mono">{monthlyChurn}%</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  step={1}
                  value={monthlyChurn}
                  onChange={(e) => setMonthlyChurn(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Visual Comparison Bars */}
        <div className="xl:col-span-6 p-5 rounded-3xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] flex flex-col justify-between gap-4">
          <h4 className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white">
            مقایسه بصری LTV با هزینه جذب و آستانه استاندارد (۳×)
          </h4>

          <div className="space-y-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-black">
                <span>ارزش طول عمر مشتری (LTV)</span>
                <span className="font-mono text-[#7209b7] dark:text-[#f72585]">
                  {ltv.toLocaleString('fa-IR')} ت
                </span>
              </div>
              <div className="h-5 rounded-xl bg-white dark:bg-[#1a0511] overflow-hidden border border-[#ecd3e5] dark:border-[#590d22]">
                <div
                  style={{ width: `${Math.min(100, Math.round((ltv / maxBar) * 100))}%` }}
                  className="h-full bg-gradient-to-l from-[#f72585] to-[#7209b7] rounded-xl transition-all duration-300"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-black">
                <span>آستانه سلامت اقتصادی (3× CAC)</span>
                <span className="font-mono text-emerald-700 dark:text-emerald-400">
                  {(cac * 3).toLocaleString('fa-IR')} ت
                </span>
              </div>
              <div className="h-5 rounded-xl bg-white dark:bg-[#1a0511] overflow-hidden border border-[#ecd3e5] dark:border-[#590d22]">
                <div
                  style={{ width: `${Math.min(100, Math.round(((cac * 3) / maxBar) * 100))}%` }}
                  className="h-full bg-emerald-500 rounded-xl transition-all duration-300"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-black">
                <span>هزینه جذب تک‌مشتری (CAC)</span>
                <span className="font-mono text-rose-600">{cac.toLocaleString('fa-IR')} ت</span>
              </div>
              <div className="h-5 rounded-xl bg-white dark:bg-[#1a0511] overflow-hidden border border-[#ecd3e5] dark:border-[#590d22]">
                <div
                  style={{ width: `${Math.max(6, Math.round((cac / maxBar) * 100))}%` }}
                  className="h-full bg-rose-500 rounded-xl transition-all duration-300"
                />
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between text-xs font-black">
            <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 size={15} />
              <span>هدف‌گذاری بومی تفت</span>
            </span>
            <span className="font-mono">LTV:CAC ≥ 3.0×</span>
          </div>
        </div>
      </div>

      {/* Web Performance Metrics (Core Web Vitals) */}
      <div className="space-y-3">
        <h4 className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white">
          سنجه‌های کارایی وب (Web Performance Metrics)
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {WEB_PERFORMANCE_METRICS.map((metric) => {
            const radius = 26;
            const circ = 2 * Math.PI * radius;
            const offset = circ - (metric.score / 100) * circ;
            return (
              <div
                key={metric.id}
                className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] flex flex-col items-center text-center gap-2"
              >
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r={radius} fill="none" stroke="currentColor" strokeWidth="6" className="text-[#ecd3e5] dark:text-[#38040e]" />
                    <circle
                      cx="32"
                      cy="32"
                      r={radius}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={circ}
                      strokeDashoffset={offset}
                    />
                  </svg>
                  <span className="absolute font-mono text-xs font-black text-[#38040e] dark:text-white">
                    {metric.value}
                  </span>
                </div>
                <div className="font-mono text-xs font-black text-[#7209b7] dark:text-[#f72585]">
                  {metric.code}
                </div>
                <div className="text-[11px] font-bold text-[#38040e] dark:text-white leading-snug">
                  {metric.title}
                </div>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                  آستانه: {metric.target}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
