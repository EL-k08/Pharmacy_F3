import React, { useState } from 'react';
import { Coins, Store, Truck, CreditCard } from 'lucide-react';

/**
 * Standalone Interactive Revenue Model & Unit Economics Simulator
 * Includes interactive SVG Donut proportion chart + unit sliders + breakdown table.
 */
export const RevenueModelSection: React.FC = () => {
  const [dailyOrders, setDailyOrders] = useState<number>(60);
  const [avgBasket, setAvgBasket] = useState<number>(280000);
  const [deliveryRatio, setDeliveryRatio] = useState<number>(30);
  const [bnplRatio, setBnplRatio] = useState<number>(25);

  const monthlyOrders = dailyOrders * 30;
  const serviceFeeRev = Math.round(monthlyOrders * Math.min(18000, avgBasket * 0.04));
  const deliveryMarginRev = Math.round(monthlyOrders * (deliveryRatio / 100) * 12000);
  const bnplFeeRev = Math.round(monthlyOrders * (bnplRatio / 100) * avgBasket * 0.03);
  const pharmacySaasRev = 6 * 1850000;
  const totalMonthlyRev = serviceFeeRev + deliveryMarginRev + bnplFeeRev + pharmacySaasRev;

  const revenueStreams = [
    {
      id: 'service',
      title: 'حق سرویس بیمار (۴٪ / سقف ۱۸ ت)',
      monthly: serviceFeeRev,
      color: '#f72585',
      icon: Coins,
    },
    {
      id: 'delivery',
      title: 'حاشیه ارسال پیک بومی',
      monthly: deliveryMarginRev,
      color: '#10b981',
      icon: Truck,
    },
    {
      id: 'saas',
      title: 'اشتراک داروخانه‌ها (۶ شعبه)',
      monthly: pharmacySaasRev,
      color: '#7209b7',
      icon: Store,
    },
    {
      id: 'bnpl',
      title: 'کارمزد تسهیلات اقساط (BNPL)',
      monthly: bnplFeeRev,
      color: '#b5179e',
      icon: CreditCard,
    },
  ];

  // SVG Donut segments calculation (r = 56, circumference ≈ 351.86)
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
          مدل درآمدی و شبیه‌ساز اقتصاد واحد تفت
        </h3>
        <div className="px-4 py-2 rounded-2xl bg-[#fdf0f7] dark:bg-[#38040e] border border-[#e0b1cb] dark:border-[#7209b7] text-xs font-black text-[#7209b7] dark:text-[#f72585]">
          درآمد ماهانه: {(totalMonthlyRev / 1000000).toFixed(1)} میلیون تومان
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-[#FCF9F5] dark:bg-[#250918] p-4 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] text-xs">
        <div>
          <div className="flex justify-between font-black mb-1.5">
            <span>نسخ روزانه</span>
            <span className="text-[#f72585] font-mono">{dailyOrders}</span>
          </div>
          <input
            type="range"
            min={20}
            max={200}
            step={10}
            value={dailyOrders}
            onChange={(e) => setDailyOrders(Number(e.target.value))}
            className="w-full accent-[#f72585] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-black mb-1.5">
            <span>میانگین سبد نسخه</span>
            <span className="text-[#7209b7] dark:text-[#f72585] font-mono">
              {(avgBasket / 1000).toFixed(0)}k
            </span>
          </div>
          <input
            type="range"
            min={150000}
            max={800000}
            step={50000}
            value={avgBasket}
            onChange={(e) => setAvgBasket(Number(e.target.value))}
            className="w-full accent-[#7209b7] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-black mb-1.5">
            <span>نرخ پیک بومی</span>
            <span className="text-emerald-600 font-mono">{deliveryRatio}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={70}
            step={5}
            value={deliveryRatio}
            onChange={(e) => setDeliveryRatio(Number(e.target.value))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-black mb-1.5">
            <span>نرخ اقساطی BNPL</span>
            <span className="text-[#b5179e] font-mono">{bnplRatio}%</span>
          </div>
          <input
            type="range"
            min={5}
            max={60}
            step={5}
            value={bnplRatio}
            onChange={(e) => setBnplRatio(Number(e.target.value))}
            className="w-full accent-[#b5179e] cursor-pointer"
          />
        </div>
      </div>

      {/* Visual Chart + Table Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Interactive SVG Donut Chart */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-5 rounded-3xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
          <svg viewBox="0 0 160 160" className="w-48 h-48 -rotate-90">
            {revenueStreams.map((stream) => {
              const fraction = totalMonthlyRev > 0 ? stream.monthly / totalMonthlyRev : 0;
              const dashLength = fraction * circumference;
              const strokeDasharray = `${dashLength} ${circumference - dashLength}`;
              const strokeDashoffset = -cumulativeOffset;
              cumulativeOffset += dashLength;

              return (
                <circle
                  key={stream.id}
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="transparent"
                  stroke={stream.color}
                  strokeWidth="22"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-300"
                />
              );
            })}
            <circle cx="80" cy="80" r="42" className="fill-[#FCF9F5] dark:fill-[#250918]" />
          </svg>
          <div className="mt-2 text-center">
            <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc] block">
              سفارش ماهانه کل
            </span>
            <strong className="text-lg font-black text-[#38040e] dark:text-white font-mono">
              {monthlyOrders.toLocaleString('fa-IR')} Rx
            </strong>
          </div>
        </div>

        {/* Clean Revenue Breakdown Table & Bars */}
        <div className="lg:col-span-7 space-y-3">
          {revenueStreams.map((item) => {
            const Icon = item.icon;
            const sharePct = totalMonthlyRev > 0 ? Math.round((item.monthly / totalMonthlyRev) * 100) : 0;
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#250918] space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-xl text-white flex items-center justify-center shrink-0"
                      style={{ backgroundColor: item.color }}
                    >
                      <Icon size={15} />
                    </div>
                    <h5 className="font-black text-[#38040e] dark:text-white">{item.title}</h5>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 font-mono">
                    <span className="font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                      {item.monthly.toLocaleString('fa-IR')} ت
                    </span>
                    <strong className="font-black text-[#f72585]">{sharePct}%</strong>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-white dark:bg-[#1f0714] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(4, sharePct)}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
