import React, { useState } from 'react';
import {
  Crown,
  TrendingUp,
  Store,
  Coins,
  Eye,
  CreditCard,
  Truck,
  Percent,
  PieChart,
} from 'lucide-react';
import { PrescriptionOrder } from '../types/pharmacy';
import { TAFT_PHARMACIES } from '../data/taftData';

interface AdminDashboardProps {
  orders: PrescriptionOrder[];
  onInspectPharmacy?: (pharmacyId?: string) => void;
  successfulExchangesCount?: number;
}

/**
 * Dedicated Site Admin Dashboard (Role-Isolated).
 * Displays Taft network macro KPIs, visually redesigned Revenue Model breakdown,
 * and per-pharmacy performance chart.
 */
export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  orders,
  onInspectPharmacy,
}) => {
  const [selectedMetric, setSelectedMetric] = useState<'orders' | 'revenue'>('revenue');
  const [activeStreamId, setActiveStreamId] = useState<string>('saas');

  // Revenue model aggregates across active orders + monthly SaaS baseline
  const totalGrossVolume = orders.reduce((sum, o) => sum + o.finalAmount, 0);
  const serviceFeeRevenue = Math.round(totalGrossVolume * 0.04);
  const bnplFeeRevenue = orders
    .filter((o) => o.paymentMethod === 'installment')
    .reduce((sum, o) => sum + Math.round(o.patientShare * 0.03), 0);
  const saasSubscriptionRevenue = TAFT_PHARMACIES.length * 1850000; // 1.85M Toman/month per pharmacy
  const deliveryMarginRevenue = Math.max(1, Math.floor(orders.length / 2)) * 12000;
  const totalEstimatedMonthlyRevenue = Math.max(
    1,
    serviceFeeRevenue + bnplFeeRevenue + saasSubscriptionRevenue + deliveryMarginRevenue
  );

  const revenueStreams = [
    {
      id: 'saas',
      label: 'اشتراک نرم‌افزاری داروخانه‌ها (SaaS)',
      shortLabel: 'اشتراک داروخانه‌ها',
      amount: saasSubscriptionRevenue,
      color: '#7209b7',
      bgLight: 'bg-purple-50 dark:bg-purple-950/40',
      borderLight: 'border-purple-200 dark:border-purple-800',
      icon: Store,
      desc: `${TAFT_PHARMACIES.length} مرکز × ۱,۸۵۰,۰۰۰ ت ماهانه`,
    },
    {
      id: 'service',
      label: 'حق سرویس شفاف پلتفرم (۴٪)',
      shortLabel: 'حق سرویس ۴٪',
      amount: serviceFeeRevenue,
      color: '#f72585',
      bgLight: 'bg-pink-50 dark:bg-pink-950/40',
      borderLight: 'border-pink-200 dark:border-pink-800',
      icon: Percent,
      desc: 'کارمزد شفاف تراکنش‌های شبکه تفت',
    },
    {
      id: 'delivery',
      label: 'حاشیه ارسال پیک بومی تفت',
      shortLabel: 'پیک بومی تفت',
      amount: deliveryMarginRevenue,
      color: '#10b981',
      bgLight: 'bg-emerald-50 dark:bg-emerald-950/40',
      borderLight: 'border-emerald-200 dark:border-emerald-800',
      icon: Truck,
      desc: 'سهم لجستیک تحویل درون‌شهری',
    },
    {
      id: 'bnpl',
      label: 'کارمزد تسویه اقساطی (BNPL)',
      shortLabel: 'تسویه اقساطی',
      amount: bnplFeeRevenue,
      color: '#f59e0b',
      bgLight: 'bg-amber-50 dark:bg-amber-950/40',
      borderLight: 'border-amber-200 dark:border-amber-800',
      icon: CreditCard,
      desc: 'کارمزد سرویس تسهیلات ۲ تا ۱۲ ماهه',
    },
  ].map((s) => {
    const exactShare = (s.amount / totalEstimatedMonthlyRevenue) * 100;
    return {
      ...s,
      exactShare,
      percentLabel: exactShare < 1 && s.amount > 0 ? exactShare.toFixed(1) : String(Math.round(exactShare)),
    };
  });

  // Compute SVG Donut segments with minimum visible slice so minor streams remain inspectable
  const visualWeights = revenueStreams.map((s) => Math.max(4, s.exactShare));
  const visualWeightSum = visualWeights.reduce((acc, w) => acc + w, 0);
  const donutRadius = 54;
  const donutCircumference = 2 * Math.PI * donutRadius;

  let cumulativeFraction = 0;
  const donutSegments = revenueStreams.map((stream, idx) => {
    const fraction = visualWeights[idx] / visualWeightSum;
    const strokeLength = fraction * donutCircumference;
    const offset = -cumulativeFraction * donutCircumference;
    cumulativeFraction += fraction;
    return {
      ...stream,
      strokeLength,
      offset,
    };
  });

  const activeStream =
    revenueStreams.find((s) => s.id === activeStreamId) || revenueStreams[0];

  const pharmacyPerf = TAFT_PHARMACIES.map((p) => {
    const pOrders = orders.filter((o) => o.pharmacyId === p.id);
    const vol = pOrders.reduce((s, o) => s + o.finalAmount, 0);
    return {
      ...p,
      orderCount: pOrders.length,
      volume: vol,
      readyCount: pOrders.filter((o) => o.currentStepIndex >= 5).length,
    };
  });

  const maxOrders = Math.max(1, ...pharmacyPerf.map((p) => p.orderCount));
  const maxVolume = Math.max(1, ...pharmacyPerf.map((p) => p.volume));

  return (
    <div className="space-y-6 text-right">
      {/* Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">ارزش کل نسخ شبکه تفت</span>
            <strong className="text-xl font-black text-[#38040e] dark:text-white mt-1 block">
              {totalGrossVolume.toLocaleString('fa-IR')} ت
            </strong>
          </div>
          <TrendingUp size={24} className="text-[#f72585]" />
        </div>

        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">درآمد ماهانه پلتفرم</span>
            <strong className="text-xl font-black text-[#7209b7] dark:text-[#f72585] mt-1 block">
              {totalEstimatedMonthlyRevenue.toLocaleString('fa-IR')} ت
            </strong>
          </div>
          <Coins size={24} className="text-[#7209b7]" />
        </div>

        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">داروخانه‌های فعال تفت</span>
            <strong className="text-xl font-black text-[#38040e] dark:text-white mt-1 block">
              {TAFT_PHARMACIES.length} مرکز معتمد
            </strong>
          </div>
          <Store size={24} className="text-emerald-600" />
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Interactive Pharmacy Bar Chart */}
        <div className="xl:col-span-6 bg-white dark:bg-[#1f0714] rounded-3xl p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <h3 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white flex items-center gap-2">
              <Crown size={17} className="text-[#f72585]" />
              <span>نمودار عملکرد داروخانه‌های شهرستان تفت</span>
            </h3>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {onInspectPharmacy && (
                <button
                  type="button"
                  onClick={() => onInspectPharmacy()}
                  className="px-3 py-1 rounded-xl font-black bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] border border-[#ecd3e5] dark:border-[#7209b7] hover:bg-[#f72585] hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Eye size={13} />
                  <span>مشاهده وضعیت داروخانه‌ها</span>
                </button>
              )}
              <button
                onClick={() => setSelectedMetric('revenue')}
                className={`px-3 py-1 rounded-xl font-bold cursor-pointer ${
                  selectedMetric === 'revenue'
                    ? 'bg-[#7209b7] text-white'
                    : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc]'
                }`}
              >
                حجم ریالی
              </button>
              <button
                onClick={() => setSelectedMetric('orders')}
                className={`px-3 py-1 rounded-xl font-bold cursor-pointer ${
                  selectedMetric === 'orders'
                    ? 'bg-[#7209b7] text-white'
                    : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc]'
                }`}
              >
                تعداد نسخه
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {pharmacyPerf.map((item) => {
              const ratio =
                selectedMetric === 'revenue'
                  ? Math.max(8, Math.round((item.volume / maxVolume) * 100))
                  : Math.max(8, Math.round((item.orderCount / maxOrders) * 100));

              return (
                <div
                  key={item.id}
                  onClick={() => onInspectPharmacy && onInspectPharmacy(item.id)}
                  className={`space-y-1 ${onInspectPharmacy ? 'cursor-pointer group' : ''}`}
                >
                  <div className="flex justify-between text-xs font-bold text-[#38040e] dark:text-white">
                    <span className="flex items-center gap-1.5 group-hover:text-[#f72585] transition-colors">
                      <span>{item.name}</span>
                      {onInspectPharmacy && <Eye size={12} className="text-[#7209b7] dark:text-[#f72585] opacity-70 group-hover:opacity-100" />}
                    </span>
                    <span className="text-[#f72585]">
                      {selectedMetric === 'revenue'
                        ? `${item.volume.toLocaleString('fa-IR')} تومان`
                        : `${item.orderCount} سفارش`}
                    </span>
                  </div>
                  <div className="w-full h-3.5 rounded-full bg-[#faf4f8] dark:bg-[#2b091f] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] transition-all duration-500"
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visually Redesigned Revenue Model Streams Breakdown */}
        <div className="xl:col-span-6 bg-white dark:bg-[#1f0714] rounded-3xl p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <h3 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white flex items-center gap-2">
              <PieChart size={18} className="text-[#7209b7]" />
              <span>تفکیک جریان‌های درآمدی مدل کسب‌وکار</span>
            </h3>
            <span className="px-3 py-1 rounded-xl bg-[#fdf0f7] dark:bg-[#2b091f] text-[#7209b7] dark:text-[#f72585] text-[11px] font-black">
              ۴ منبع درآمد فعال
            </span>
          </div>

          {/* Interactive Visual Donut + Spotlight */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#FCF9F5] dark:bg-[#250918] p-4 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
            <div className="sm:col-span-5 flex items-center justify-center relative">
              <svg viewBox="0 0 140 140" className="w-36 h-36 -rotate-90">
                <circle
                  cx="70"
                  cy="70"
                  r={donutRadius}
                  fill="none"
                  stroke="currentColor"
                  className="text-[#f3e5f0] dark:text-[#38040e]"
                  strokeWidth="16"
                />
                {donutSegments.map((seg) => {
                  const isActive = seg.id === activeStream.id;
                  return (
                    <circle
                      key={seg.id}
                      cx="70"
                      cy="70"
                      r={donutRadius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={isActive ? 20 : 15}
                      strokeDasharray={`${Math.max(2, seg.strokeLength - 2)} ${donutCircumference}`}
                      strokeDashoffset={seg.offset}
                      strokeLinecap="round"
                      onMouseEnter={() => setActiveStreamId(seg.id)}
                      onClick={() => setActiveStreamId(seg.id)}
                      className="cursor-pointer transition-all duration-300"
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
                <span className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">سهم فعال</span>
                <strong className="text-base font-black text-[#38040e] dark:text-white">
                  {activeStream.percentLabel}٪
                </strong>
                <span className="text-[10px] font-black truncate max-w-[78px]" style={{ color: activeStream.color }}>
                  {activeStream.shortLabel}
                </span>
              </div>
            </div>

            <div className="sm:col-span-7 space-y-2.5 text-right">
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: activeStream.color }}
                />
                <span className="text-xs font-black text-[#38040e] dark:text-white">
                  {activeStream.label}
                </span>
              </div>
              <div className="text-lg sm:text-xl font-black" style={{ color: activeStream.color }}>
                {activeStream.amount.toLocaleString('fa-IR')} تومان
              </div>
              <p className="text-[11px] font-medium text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                {activeStream.desc}
              </p>
              <div className="pt-1 flex items-center justify-between text-[11px] font-bold text-[#38040e] dark:text-[#e0b1cb] border-t border-[#ecd3e5] dark:border-[#590d22]">
                <span>مجموع درآمد ماهانه:</span>
                <span>{totalEstimatedMonthlyRevenue.toLocaleString('fa-IR')} تومان</span>
              </div>
            </div>
          </div>

          {/* Interactive Stream Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {revenueStreams.map((stream) => {
              const Icon = stream.icon;
              const isSelected = stream.id === activeStream.id;
              return (
                <button
                  key={stream.id}
                  type="button"
                  onClick={() => setActiveStreamId(stream.id)}
                  onMouseEnter={() => setActiveStreamId(stream.id)}
                  className={`text-right p-3.5 rounded-2xl border-2 transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-white dark:bg-[#2b091f] shadow-md scale-[1.01]'
                      : 'bg-[#FCF9F5] dark:bg-[#250918]/70 border-[#ecd3e5] dark:border-[#590d22] hover:bg-white dark:hover:bg-[#2b091f]'
                  }`}
                  style={{ borderColor: isSelected ? stream.color : undefined }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
                        style={{ backgroundColor: stream.color }}
                      >
                        <Icon size={15} />
                      </div>
                      <span className="text-xs font-black text-[#38040e] dark:text-white truncate">
                        {stream.shortLabel}
                      </span>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded-lg text-[10px] font-black text-white shrink-0"
                      style={{ backgroundColor: stream.color }}
                    >
                      {stream.percentLabel}٪
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white">
                      {stream.amount.toLocaleString('fa-IR')} تومان
                    </strong>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-[#f3e5f0] dark:bg-[#1f0714] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(8, Math.round(stream.exactShare))}%`,
                        backgroundColor: stream.color,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
