import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  Clock,
  Store,
  FileCheck2,
  Boxes,
  BellRing,
  BadgeCheck,
  Sparkles,
  ShieldCheck,
  UserCheck,
  PackageX,
  ArrowLeft,
  Receipt,
  X,
  CreditCard,
} from 'lucide-react';
import { PrescriptionOrder } from '../types/pharmacy';

interface LiveTrackingSectionProps {
  activeOrder: PrescriptionOrder | null;
  patientCode: string;
  onSelectOrder?: (order: PrescriptionOrder) => void;
  allOrders?: PrescriptionOrder[];
  onGoToPrescription?: () => void;
}

export const TRACKING_STEPS = [
  {
    index: 0,
    title: '۱. ثبت نسخه',
    subtitle: 'دریافت آنلاین و صدور شناسه',
    icon: FileCheck2,
    desc: 'نسخه با کد رهگیری یا عکس در سامانه ثبت و به کارتابل داروساز ارجاع داده شد.',
    tag: 'مرحله ۱: دریافت سیستم',
  },
  {
    index: 1,
    title: '۲. بررسی دکتر داروساز',
    subtitle: 'کنترل اصالت و دوز درمانی',
    icon: ShieldCheck,
    desc: 'دکتر داروساز دوزهای دارویی، دستورات مصرف و بیمه سلامت را صحه‌گذاری نمود.',
    tag: 'مرحله ۲: تأیید بالینی',
  },
  {
    index: 2,
    title: '۳. استعلام موجودی',
    subtitle: 'انبارگردانی و رزرو قطعی',
    icon: Store,
    desc: 'موجودی انبار داروخانه منتخب تفت بررسی و تمامی اقلام نسخه به صورت اختصاصی رزرو شدند.',
    tag: 'مرحله ۳: تضمین اقلام',
  },
  {
    index: 3,
    title: '۴. چیدمان و آماده‌سازی',
    subtitle: 'بسته‌بندی در باجه اختصاصی',
    icon: Boxes,
    desc: 'اقلام دارویی در سبد اختصاصی با برچسب کد عددی بیمار چیدمان و مهر و موم شدند.',
    tag: 'مرحله ۴: تریاژ و چیدمان',
  },
  {
    index: 4,
    title: '۵. فاکتور و پیامک اطلاع',
    subtitle: 'ارسال پیامک با بارکد تحویل',
    icon: BellRing,
    desc: 'پیش‌فاکتور شفاف صادر و پیامک حاوی بارکد تحویل به شماره بیمار مخابره گردید.',
    tag: 'مرحله ۵: اطلاع‌رسانی',
  },
  {
    index: 5,
    title: '۶. تحویل باجه اکسپرس',
    subtitle: 'تحویل ۲ دقیقه‌ای بدون صف',
    icon: BadgeCheck,
    desc: 'بسته دارویی در باجه اختصاصی بدون صف آماده است؛ با اعلام کد عددی در ۲ دقیقه تحویل بگیرید.',
    tag: 'مرحله نهایی: تحویل آنی',
  },
];

/**
 * STRICT READ-ONLY LIVE TRACKER FOR PATIENT
 * Per Phase 2 rules: Patients CANNOT manually advance, reset, or click steps.
 * Step progression updates exclusively when the Pharmacist approves steps in PharmacyAdminPanel.
 */
export const LiveTrackingSection: React.FC<LiveTrackingSectionProps> = ({
  activeOrder,
  patientCode,
  onGoToPrescription,
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(45);
  const [showInvoiceModal, setShowInvoiceModal] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!showInvoiceModal) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [showInvoiceModal]);

  // Empty State when patient has no active order selected/found
  if (!activeOrder) {
    return (
      <section id="live-tracking" className="py-10 bg-white dark:bg-[#1f0714] rounded-3xl p-8 border-2 border-dashed border-[#dfc2d7] dark:border-[#590d22] text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] flex items-center justify-center mx-auto">
          <PackageX size={32} />
        </div>
        <h3 className="text-lg font-black text-[#38040e] dark:text-white">
          هیچ سفارش فعالی برای رهگیری یافت نشد
        </h3>
        <p className="text-xs sm:text-sm text-[#6e5564] dark:text-[#d8b4cc] max-w-md mx-auto leading-relaxed">
          پس از ثبت نسخه یا انتخاب اقلام از ماشین‌حساب هزینه، وضعیت زنده نسخه شما در این بخش نمایش داده می‌شود.
        </p>
        {onGoToPrescription && (
          <button
            onClick={onGoToPrescription}
            className="py-3 px-6 rounded-2xl bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white font-black text-xs inline-flex items-center gap-2 shadow-md cursor-pointer"
          >
            <span>ثبت نسخه جدید</span>
            <ArrowLeft size={15} />
          </button>
        )}
      </section>
    );
  }

  // Derived strictly from Pharmacy-approved order state (NO local step mutation!)
  const rawStep = Math.max(activeOrder.currentStepIndex, 0);
  const isDelivered = rawStep >= TRACKING_STEPS.length;
  const currentStep = Math.min(rawStep, TRACKING_STEPS.length - 1);
  const currentStepData = TRACKING_STEPS[currentStep] || TRACKING_STEPS[0];
  const progressPercent = isDelivered
    ? 100
    : currentStep === 5
    ? 92
    : ((currentStep + 1) / TRACKING_STEPS.length) * 100;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section id="live-tracking" className="py-8 bg-gradient-to-b from-[#FCF9F5] to-[#fcf0f7] dark:from-[#14030d] dark:to-[#1a050f] rounded-3xl relative text-right">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#38040e] dark:text-white">
            پایش زنده وضعیت نسخه
          </h2>
        </div>

        {/* Main Tracker Card */}
        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-[#ecd3e5] dark:border-[#590d22] relative overflow-hidden">
          {/* Top Bar: Order & Patient Info */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-[#fdf0f7] dark:bg-[#2b091f] border border-[#dfc2d7] dark:border-[#590d22] px-4 py-2 rounded-2xl">
                <span className="text-xs text-[#6e5564] dark:text-[#d8b4cc] font-bold block">شماره سفارش:</span>
                <strong className="text-base font-black text-[#590d22] dark:text-[#f72585] tracking-wider">
                  {activeOrder.trackingCode}
                </strong>
              </div>

              <div className="bg-[#f3e5f5] dark:bg-[#38040e] border border-[#d8b4cc] dark:border-[#7209b7] px-4 py-2 rounded-2xl">
                <span className="text-xs text-[#6e5564] dark:text-[#e0b1cb] font-bold flex items-center gap-1">
                  <UserCheck size={12} className="text-[#7209b7] dark:text-[#f72585]" />
                  کد اختصاصی سلامت بیمار:
                </span>
                <strong className="text-base font-black text-[#7209b7] dark:text-[#f72585] tracking-widest">
                  #{activeOrder.patientCode || patientCode}
                </strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-gradient-to-r from-[#fff0f5] to-[#f7eef7] dark:from-[#250918] dark:to-[#38040e] border border-[#e0b1cb] dark:border-[#590d22] px-4 py-2 rounded-2xl text-right">
                <span className="text-xs text-[#6e5564] dark:text-[#d8b4cc] font-bold block">داروخانه منتخب تحویل:</span>
                <span className="text-sm font-black text-[#590d22] dark:text-white flex items-center gap-1.5">
                  <Store size={14} className="text-[#f72585]" />
                  {activeOrder.pharmacyName}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowInvoiceModal(true)}
                className="py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] hover:opacity-95 text-white font-black text-xs shadow-md shadow-[#f72585]/20 flex items-center gap-2 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Receipt size={15} />
                <span>مشاهده فاکتور و نسخه</span>
              </button>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          <div className="mt-8 mb-6">
            <div className="flex justify-between items-center text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] mb-2">
              <span className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full bg-emerald-500 ${isDelivered ? '' : 'animate-pulse'}`} />
                {isDelivered
                  ? 'وضعیت تاییدشده: ۶. تحویل دارو به بیمار (تکمیل کامل فرآیند ✓)'
                  : `وضعیت تاییدشده: ${currentStepData.title} (${currentStepData.subtitle})`}
              </span>
              <span>پیشرفت فرآیند: {Math.round(progressPercent)}٪</span>
            </div>
            <div className="w-full h-3 bg-[#f3e5f0] dark:bg-[#38040e] rounded-full overflow-hidden p-0.5">
              <div
                className="h-full bg-gradient-to-r from-[#7209b7] via-[#b5179e] to-[#f72585] rounded-full transition-all duration-700 ease-out shadow-xs"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* 6 Step Visual Indicators (Strictly Non-Clickable / Read-Only) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 my-6">
            {TRACKING_STEPS.map((step) => {
              const isCompleted = rawStep > step.index;
              const isActive = !isDelivered && step.index === currentStep;
              const IconComp = step.icon;

              return (
                <div
                  key={step.index}
                  aria-readonly="true"
                  className={`rounded-2xl p-3.5 text-center transition-all duration-300 relative border-2 select-none ${
                    isActive
                      ? 'bg-gradient-to-b from-[#fff0f5] to-white dark:from-[#38040e] dark:to-[#1f0714] border-[#f72585] shadow-lg shadow-[#f72585]/15'
                      : isCompleted
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                      : 'bg-[#faf4f8] dark:bg-[#250918]/60 border-stone-200/80 dark:border-[#590d22] opacity-60'
                  }`}
                >
                  <div className="relative mx-auto mb-2 w-11 h-11 flex items-center justify-center">
                    {isCompleted ? (
                      <div className="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/30">
                        <Check size={20} className="stroke-[3]" />
                      </div>
                    ) : isActive ? (
                      <div className="w-11 h-11 rounded-full bg-gradient-to-r from-[#f72585] to-[#7209b7] text-white flex items-center justify-center shadow-lg shadow-[#f72585]/40 animate-pulse">
                        <IconComp size={20} />
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-stone-100 dark:bg-[#38040e] text-stone-500 dark:text-stone-300 border border-stone-300 dark:border-[#590d22] flex items-center justify-center font-bold text-xs">
                        {step.index + 1}
                      </div>
                    )}
                  </div>

                  <h6
                    className={`text-xs font-black leading-tight ${
                      isActive ? 'text-[#f72585]' : isCompleted ? 'text-emerald-800 dark:text-emerald-300' : 'text-[#2b091f] dark:text-[#f7eef7]'
                    }`}
                  >
                    {step.title}
                  </h6>
                  <p className="text-[10px] text-[#6e5564] dark:text-[#d8b4cc] mt-1 font-medium line-clamp-1">
                    {isCompleted
                      ? step.index === 5 && isDelivered
                        ? 'تحویل به بیمار ✓'
                        : 'تأیید داروخانه ✓'
                      : isActive
                      ? 'در حال انجام توسط داروخانه...'
                      : 'در انتظار تأیید'}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Active Step Details Panel */}
          <div className="bg-gradient-to-r from-[#fff9fc] to-[#fbf2ff] dark:from-[#250918] dark:to-[#38040e] p-5 sm:p-6 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] mt-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 text-right">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#7209b7] dark:text-[#f72585] font-bold flex items-center gap-1">
                    <Clock size={13} />
                    زمان پایش فعال: {formatTime(elapsedSeconds)}
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-black text-[#38040e] dark:text-white">
                  {isDelivered
                    ? '۶. تحویل نهایی دارو به بیمار - باجه اکسپرس تفت'
                    : `${currentStepData.title} - ${currentStepData.subtitle}`}
                </h4>
                <p className="text-xs sm:text-sm text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                  {isDelivered
                    ? 'داروی شما با موفقیت در باجه اکسپرس تفت به بیمار تحویل داده شد و فرآیند نسخه به پایان رسید.'
                    : currentStepData.desc}
                </p>
              </div>

              <div
                className={`shrink-0 flex flex-col items-center md:items-start justify-center p-3.5 rounded-xl border shadow-xs ${
                  isDelivered
                    ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700'
                    : 'bg-white dark:bg-[#1a050f] border-[#dfc2d7] dark:border-[#590d22]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-black text-[#590d22] dark:text-[#f72585] mb-1">
                  <Sparkles size={15} className="text-[#f72585]" />
                  <span>وضعیت باجه تحویل تفت:</span>
                </div>
                <p className="text-xs text-[#6e5564] dark:text-[#d8b4cc] font-medium text-center md:text-right">
                  {isDelivered ? (
                    <strong className="text-emerald-700 dark:text-emerald-400 font-black">
                      تحویل دارو به بیمار با موفقیت انجام شد ✓
                    </strong>
                  ) : currentStep === 5 ? (
                    <strong className="text-emerald-700 dark:text-emerald-400 font-black">
                      هم‌اکنون بسته شما در باجه حاضر است! با اعلام کد #{activeOrder.patientCode} تحویل بگیرید.
                    </strong>
                  ) : (
                    <span>
                      زمان تخمینی باقی‌مانده:{' '}
                      <strong className="text-[#f72585]">{(5 - currentStep) * 30} ثانیه</strong>
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Prescription & Invoice Modal (Portaled to body to cover top bar & sidebars and lock scroll) */}
      {showInvoiceModal &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in text-right overflow-y-auto"
            onClick={() => setShowInvoiceModal(false)}
          >
            <div
              className="relative w-full max-w-2xl bg-white dark:bg-[#1a050f] rounded-[32px] p-6 sm:p-8 shadow-2xl border-2 border-[#ecd3e5] dark:border-[#590d22] max-h-[92vh] overflow-y-auto space-y-5 my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowInvoiceModal(false)}
                className="absolute top-5 left-5 p-2 text-stone-400 hover:text-stone-700 dark:hover:text-white rounded-full hover:bg-stone-100 dark:hover:bg-[#38040e] transition-colors cursor-pointer"
                aria-label="بستن فاکتور"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#590d22] to-[#f72585] text-white flex items-center justify-center shadow-lg">
                  <Receipt size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-[#38040e] dark:text-white">
                    جزئیات کامل نسخه و فاکتور ({activeOrder.trackingCode})
                  </h3>
                  <span className="text-xs text-[#6e5564] dark:text-[#d8b4cc] font-medium">
                    کد اختصاصی سلامت: #{activeOrder.patientCode || patientCode}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#FCF9F5] dark:bg-[#250918] p-3 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
                  <span className="text-stone-400 font-bold block mb-0.5">داروخانه تحویل:</span>
                  <strong className="text-[#38040e] dark:text-white font-black block truncate">{activeOrder.pharmacyName}</strong>
                </div>
                <div className="bg-[#FCF9F5] dark:bg-[#250918] p-3 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
                  <span className="text-stone-400 font-bold block mb-0.5">زمان ثبت:</span>
                  <strong className="text-[#38040e] dark:text-white font-black">{activeOrder.createdAt}</strong>
                </div>
                <div className="bg-[#FCF9F5] dark:bg-[#250918] p-3 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
                  <span className="text-stone-400 font-bold block mb-0.5">زمان تحویل:</span>
                  <strong className="text-[#38040e] dark:text-white font-black">{activeOrder.pickupTime}</strong>
                </div>
                <div className="bg-[#FCF9F5] dark:bg-[#250918] p-3 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
                  <span className="text-stone-400 font-bold block mb-0.5">شیوه تسویه:</span>
                  <strong className="text-[#7209b7] dark:text-[#f72585] font-black">
                    {activeOrder.paymentMethod === 'installment'
                      ? 'اقساطی سلامت'
                      : activeOrder.paymentMethod === 'online'
                      ? 'آنلاین شتاب'
                      : 'حضوری در باجه'}
                  </strong>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-black text-[#590d22] dark:text-[#f72585] flex items-center gap-1.5">
                  <FileCheck2 size={14} />
                  <span>لیست اقلام دارویی، دوز و قیمت:</span>
                </h4>
                <div className="overflow-x-auto rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-[#f7eef7] dark:bg-[#38040e] text-[#38040e] dark:text-white font-black border-b border-[#dfc2d7] dark:border-[#590d22]">
                      <tr>
                        <th className="p-2.5">#</th>
                        <th className="p-2.5">نام دارو</th>
                        <th className="p-2.5">دوز / شکل</th>
                        <th className="p-2.5">تعداد</th>
                        <th className="p-2.5">دستور مصرف</th>
                        <th className="p-2.5">قیمت</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22] bg-white dark:bg-[#1f0714]">
                      {activeOrder.items.map((item, idx) => (
                        <tr key={idx} className="hover:bg-[#fcf9f5] dark:hover:bg-[#2b091f]/50">
                          <td className="p-2.5 font-bold text-stone-500">{idx + 1}</td>
                          <td className="p-2.5 font-black text-[#590d22] dark:text-white">{item.name}</td>
                          <td className="p-2.5 text-stone-600 dark:text-stone-300">
                            {item.dosage} {item.form ? `(${item.form})` : ''}
                          </td>
                          <td className="p-2.5 font-bold text-[#7209b7] dark:text-[#f72585]">{item.quantity}</td>
                          <td className="p-2.5 text-stone-500 dark:text-stone-400">{item.instructions}</td>
                          <td className="p-2.5 font-bold text-[#f72585]">
                            {item.priceEstimate.toLocaleString('fa-IR')} ت
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-[#FCF9F5] dark:bg-[#250918] p-4 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] space-y-2 text-xs">
                <div className="flex justify-between items-center text-stone-600 dark:text-stone-300">
                  <span>مبلغ کل نسخه و داروها:</span>
                  <span className="font-bold">{activeOrder.finalAmount.toLocaleString('fa-IR')} تومان</span>
                </div>
                <div className="flex justify-between items-center text-emerald-700 dark:text-emerald-400 font-bold">
                  <span>سهم پوشش بیمه سلامت / تأمین اجتماعی:</span>
                  <span>- {activeOrder.insuranceShare.toLocaleString('fa-IR')} تومان</span>
                </div>
                <div className="pt-2 border-t border-[#e0b1cb] dark:border-[#590d22] flex justify-between items-center text-sm font-black text-[#590d22] dark:text-[#f72585]">
                  <span>مبلغ نهایی سهم بیمار:</span>
                  <span>{activeOrder.patientShare.toLocaleString('fa-IR')} تومان</span>
                </div>
                {activeOrder.paymentMethod === 'installment' && (
                  <div className="pt-2 border-t border-dashed border-[#dfc2d7] dark:border-[#590d22] flex items-center justify-between text-[11px] font-bold text-[#7209b7] dark:text-[#e0b1cb]">
                    <span className="flex items-center gap-1.5">
                      <CreditCard size={13} />
                      <span>طرح تقسیط ({activeOrder.installmentMonths || 4} ماهه)</span>
                    </span>
                    <span>
                      قسط ماهانه: {(activeOrder.monthlyInstallment || Math.round(activeOrder.patientShare / 4)).toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
