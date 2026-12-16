import React from 'react';
import {
  CheckCircle2,
  ArrowLeft,
  CreditCard,
  ArrowRight,
  Home,
} from 'lucide-react';
import { PrescriptionOrder } from '../types/pharmacy';

interface OrderSuccessPageProps {
  order: PrescriptionOrder;
  onGoToTracking: () => void;
  onOpenInstallment: (order: PrescriptionOrder) => void;
  onStartNewOrder: () => void;
  onBackToHome: () => void;
}

export const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({
  order,
  onGoToTracking,
  onOpenInstallment,
  onStartNewOrder,
  onBackToHome,
}) => {
  const isDirectPurchase = order.type === 'direct_purchase';

  return (
    <section className="min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-right flex flex-col justify-center animate-fade-in">
      {/* Top Minimal Navigation */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={onStartNewOrder}
          className="py-2 px-4 rounded-xl bg-white dark:bg-[#1f0714] text-xs font-black text-[#7209b7] dark:text-[#f72585] border border-[#e0b1cb] dark:border-[#7209b7] flex items-center gap-1.5 hover:opacity-90 cursor-pointer shadow-xs"
        >
          <ArrowRight size={14} />
          <span>{isDirectPurchase ? 'بازگشت به داروخانه آنلاین' : 'ثبت نسخه جدید'}</span>
        </button>

        <button
          type="button"
          onClick={onBackToHome}
          className="py-2 px-4 rounded-xl bg-[#faf4f8] dark:bg-[#38040e] text-xs font-black text-[#590d22] dark:text-[#f72585] border border-[#e0b1cb] dark:border-[#7209b7] flex items-center gap-1.5 hover:opacity-90 cursor-pointer shadow-xs"
        >
          <Home size={14} />
          <span>صفحه اصلی</span>
        </button>
      </div>

      {/* Dedicated Order Confirmation Card */}
      <div className="bg-white dark:bg-[#1f0714] rounded-[32px] p-6 sm:p-10 border-2 border-emerald-500/60 dark:border-emerald-500/70 shadow-2xl space-y-7">
        {/* Green Success Hero */}
        <div className="bg-[#f0fdf4] dark:bg-[#062512]/90 border-2 border-emerald-600/50 dark:border-emerald-500 rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-2 flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-200 text-xs font-black">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>وضعیت زنده: در انتظار تایید متصدی</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black text-emerald-900 dark:text-emerald-200">
              {isDirectPurchase
                ? 'سفارش شما با موفقیت به سیستم داروخانه تفت منتقل شد!'
                : 'نسخه شما با موفقیت به سیستم داروخانه تفت منتقل شد!'}
            </h1>

            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 font-medium leading-relaxed">
              کد پیگیری اختصاصی:{' '}
              <span className="font-mono font-black text-emerald-900 dark:text-emerald-100 bg-emerald-100/80 dark:bg-emerald-900/60 px-2.5 py-0.5 rounded-lg">
                {order.trackingCode}
              </span>{' '}
              |{' '}
              {isDirectPurchase
                ? 'سفارش شما جهت آماده‌سازی و تحویل'
                : 'نسخه شما جهت کنترل موجودی و تایید دوز'}{' '}
              به کارتابل <strong>{order.pharmacyName}</strong> ارسال گردید.
            </p>
          </div>

          <div className="w-16 h-16 rounded-3xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-emerald-600/25">
            <CheckCircle2 size={36} />
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="pt-4 border-t border-[#f3e5f0] dark:border-[#590d22] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onGoToTracking}
            className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#800f2f] hover:opacity-95 text-white font-black text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.01] cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>مشاهده وضعیت سفارش در پایش نوبت</span>
          </button>

          {order.paymentMethod === 'installment' && (
            <button
              type="button"
              onClick={() => onOpenInstallment(order)}
              className="w-full sm:w-auto py-3.5 px-5 rounded-2xl bg-[#7209b7] hover:bg-[#590d22] text-white font-black text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <CreditCard size={15} />
              <span>مشاهده پیش‌فاکتور و تنظیم اقساط سلامت (۲ الی ۱۲ ماه)</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
