import React, { useState } from 'react';
import { 
  Stethoscope, 
  Send, 
  SearchCheck, 
  Boxes, 
  Receipt, 
  Zap, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  CheckCircle2, 
  Clock
} from 'lucide-react';
import { MiniCharacter, MiniCharacterType } from './MiniCharacter';

const STEP_CHARACTERS: Record<number, MiniCharacterType> = {
  1: 'pharmacist',
  2: 'patient',
  3: 'pill',
  4: 'capsule',
  5: 'heart',
  6: 'courier',
};

export const JOURNEY_STEPS = [
  {
    step: 1,
    title: 'گام اول: ویزیت پزشک و دریافت کد رهگیری',
    shortTitle: '۱. ویزیت و کد رهگیری',
    icon: Stethoscope,
    badge: 'شروع سفر سلامت',
    time: 'در مطب یا درمانگاه تفت',
    desc: 'بیمار پس از ویزیت توسط پزشک معالج در مطب یا درمانگاه‌های تفت، پیامک حاوی کد رهگیری الکترونیک (بیمه سلامت یا تأمین اجتماعی) را دریافت می‌کند یا عکس نسخه کاغذی را مهیا می‌سازد.',
    perk: 'عدم نیاز به برگه کاغذی نسخه',
    kpi: '۱۰۰٪ دیجیتال و مستند',
    heroImage: '/assets/aistudio/______24ae3ccd.jpg',
    characterLabel: 'دکتر داروساز و متخصص داخلی',
    accentTag: 'مطب دکتر در تفت',
  },
  {
    step: 2,
    title: 'گام دوم: ثبت آنلاین و انتخاب داروخانه محلی تفت',
    shortTitle: '۲. ثبت و انتخاب داروخانه',
    icon: Send,
    badge: 'انتخاب آگاهانه',
    time: 'زیر ۶۰ ثانیه از هر نقطه تفت',
    desc: 'بیمار بدون خروج از منزل یا بلافاصله پس از ترک مطب، وارد سامانه داروتفت شده و داروخانه معتمد محلی (دکتر محمودی، دکتر حسینی بیوکی، دکتر دوانی یا دکتر دهقانی) را متناسب با موقعیت مکانی خود برمی‌گزیند.',
    perk: 'پوشش تمام مناطق تفت و حومه',
    kpi: 'دسترسی فوری بدون نصب اپ',
    heroImage: '/assets/aistudio/_______________jpg_6fd56172.jpg',
    characterLabel: 'ثبت دیجیتال نسخه با گوشی',
    accentTag: 'خیابان ساحلی و بلوار بهشتی',
  },
  {
    step: 3,
    title: 'گام سوم: استعلام آنلاین، کنترل تداخل و رزرو موجودی',
    shortTitle: '۳. استعلام برخط و رزرو',
    icon: SearchCheck,
    badge: 'تضمین صددرصدی',
    time: 'ظرف کمتر از ۱ دقیقه',
    desc: 'سامانه داروتفت با انبار مکانیزه داروخانه منتخب ارتباط هوشمند برقرار کرده و تمامی اقلام نسخه را از نظر دوز، تداخلات دارویی و موجودی قطعی بررسی و به صورت اختصاصی برای بیمار رزرو می‌نماید.',
    perk: 'پایان سرگردانی در داروخانه‌ها',
    kpi: 'تضمین قطعی موجودی دارو',
    heroImage: '/assets/aistudio/________fa037500.jpg',
    characterLabel: 'انبار مکانیزه و رزرو سیستمی',
    accentTag: 'عدم کسری دارو در تفت',
  },
  {
    step: 4,
    title: 'گام چهارم: چیدمان فیزیکی و بسته‌بندی در تریاژ داروخانه',
    shortTitle: '۴. چیدمان در باجه تریاژ',
    icon: Boxes,
    badge: 'آماده‌سازی محرمانه',
    time: 'پیش از حضور بیمار',
    desc: 'پرسنل مجرب داروخانه اقلام را از قفسه‌ها چیدمان کرده و در کیسه بهداشتی و پلمپ‌شده با برچسب کد عددی اختصاصی بیمار (بدون درج نام جهت حفظ محرمانگی) در باجه ویژه داروتفت قرار می‌دهند.',
    perk: 'حفظ ۱۰۰٪ حریم خصوصی بیمار',
    kpi: 'برچسب‌گذاری با کد عددی',
    heroImage: '/assets/aistudio/_______________5a3ba072.webp',
    characterLabel: 'تیم تریاژ و بسته‌بندی محرمانه',
    accentTag: 'باجه اختصاصی شماره ۱',
  },
  {
    step: 5,
    title: 'گام پنجم: ارسال پیش‌فاکتور شفاف و انتخاب شیوه تسویه',
    shortTitle: '۵. فاکتور شفاف و اقساط',
    icon: Receipt,
    badge: 'انعطاف‌پذیری مالی',
    time: 'اطلاع‌رسانی لحظه‌ای پیامکی',
    desc: 'پیش‌فاکتور شفاف با تفکیک دقیق سهم سازمان‌های بیمه‌گر و سهم پرداختی بیمار صادر شده و پیامک به همراه بارکد ارسال می‌شود. بیمار می‌تواند وجه را نقداً پرداخت کرده یا از تسهیلات اقساطی سلامت (۲ تا ۱۲ ماه بدون ضامن) بهره‌مند شود.',
    perk: 'طرح اقساط سلامت ۲ تا ۱۲ ماهه',
    kpi: 'شفافیت ریالی قبل از حرکت',
    heroImage: '/assets/aistudio/____________60fcf1f0.jpg',
    characterLabel: 'فاکتور شفاف و وام قرض‌الحسنه',
    accentTag: 'طرح رفاه سلامت تفت',
  },
  {
    step: 6,
    title: 'گام ششم: تحویل اکسپرس ۲ دقیقه‌ای در باجه اختصاصی بدون صف',
    shortTitle: '۶. تحویل فوری در باجه',
    icon: Zap,
    badge: 'مقصد نهایی و رهایی از صف',
    time: 'کمتر از ۲ دقیقه در داروخانه',
    desc: 'بیمار در زمان تعیین‌شده به باجه اکسپرس داروتفت در داروخانه منتخب مراجعه نموده و صرفاً با ارائه کد عددی اختصاصی، بسته آماده خود را بدون ایستادن در صف‌های طولانی و بدون کوچک‌ترین معطلی تحویل می‌گیرد.',
    perk: 'کاهش زمان انتظار از ۴۵ به ۲ دقیقه',
    kpi: '۰ دقیقه معطلی در صف',
    heroImage: '/assets/aistudio/6-___________6ccf8aad.jpg',
    characterLabel: 'بیمار در حال دریافت ۲ دقیقه‌ای',
    accentTag: 'باجه اکسپرس بدون صف',
  },
];

interface PatientJourney3DProps {
  lang?: 'fa' | 'en';
}

export const PatientJourney3D: React.FC<PatientJourney3DProps> = ({ lang = 'fa' }) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const activeStep = JOURNEY_STEPS[activeStepIndex];

  return (
    <section className="py-16 bg-gradient-to-b from-[#fff8fc] to-[#FCF9F5] dark:from-[#1f0714] dark:to-[#14030d] text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#38040e] dark:text-white">
            {lang === 'fa' ? (
              <>
                سفر <span className="text-[#f72585]">۶ گام</span> بیمار؛ از خانه تا باجه تحویل{' '}
                <span className="text-[#7209b7] dark:text-[#c77dff]">۲ دقیقه‌ای</span>
              </>
            ) : (
              '6-Step Patient Journey: Home to 2-Min Pickup'
            )}
          </h2>
          <p className="text-xs sm:text-sm text-[#6e5564] dark:text-[#d8b4cc] font-medium leading-relaxed">
            {lang === 'fa'
              ? 'فرآیند بازطراحی شده دریافت دارو در شهرستان تفت؛ چگونه با حذف واسطه‌ها و اتصال هوشمند به داروخانه‌های بومی، ۴۵ دقیقه معطلی کلافه‌کننده صف به صفر می‌رسد.'
              : 'Redesigned medicine pickup in Taft county; direct connection to local pharmacies turns 45-minute lines into 2-minute express pickup.'}
          </p>
        </div>

        {/* 6 Steps Selector Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-9">
          {JOURNEY_STEPS.map((step, idx) => {
            const isSelected = activeStepIndex === idx;
            const Icon = step.icon;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className={`py-3.5 px-3 rounded-2xl border-2 transition-all duration-200 text-center flex flex-col items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] border-[#f72585] text-white shadow-lg shadow-[#f72585]/25'
                    : 'bg-white dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22] text-[#38040e] dark:text-[#f7eef7] hover:border-[#f72585]'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585]'
                  }`}
                >
                  <Icon size={16} />
                </div>
                <span className="text-[11px] sm:text-xs font-black truncate w-full tabular-nums">
                  {step.step.toLocaleString('fa-IR')}. {step.shortTitle.replace(/^[۰-۹0-9]+\.\s*/, '')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Showcase Card (Clean 2D Layout) */}
        <div className="bg-white dark:bg-[#1f0714] rounded-[36px] p-6 sm:p-8 lg:p-10 shadow-2xl border-2 border-[#ecd3e5] dark:border-[#590d22]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Right: Step Details (7 Cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white font-black">
                    {activeStep.badge}
                  </span>
                  <span className="font-bold text-[#7209b7] dark:text-[#f72585] flex items-center gap-1.5">
                    <Clock size={14} />
                    {activeStep.time}
                  </span>
                </div>
                <MiniCharacter type={STEP_CHARACTERS[activeStep.step] || 'capsule'} size="sm" />
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-[#38040e] dark:text-white leading-snug">
                {activeStep.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed font-medium">
                {activeStep.desc}
              </p>

              {/* 2 Key Value Sub-boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-[#fdf0f7] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 size={17} />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#6e5564] dark:text-[#d8b4cc] font-bold block">
                      مزیت کلیدی
                    </span>
                    <strong className="text-xs font-black text-[#38040e] dark:text-white">
                      {activeStep.perk}
                    </strong>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#fdf0f7] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#f72585] text-white flex items-center justify-center shrink-0">
                    <Sparkles size={17} />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#6e5564] dark:text-[#d8b4cc] font-bold block">
                      شاخص عملکرد
                    </span>
                    <strong className="text-xs font-black text-[#38040e] dark:text-white">
                      {activeStep.kpi}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="pt-4 border-t border-[#f3e5f0] dark:border-[#590d22] flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeStepIndex === 0}
                  className="py-2.5 px-4 rounded-full bg-[#fdf0f7] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] text-[#590d22] dark:text-white font-bold text-xs disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#f72585] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronRight size={16} />
                  <span>گام قبل</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveStepIndex((prev) => Math.min(JOURNEY_STEPS.length - 1, prev + 1))}
                  disabled={activeStepIndex === JOURNEY_STEPS.length - 1}
                  className="py-2.5 px-5 rounded-full bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] text-white font-black text-xs shadow-md disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
                >
                  <span>گام بعدی</span>
                  <ChevronLeft size={16} />
                </button>
              </div>
            </div>

            {/* Left: Visual Scene Card (Clean image without bottom caption or overlay) */}
            <div className="lg:col-span-5">
              <div className="group relative rounded-3xl overflow-hidden shadow-2xl border-2 border-[#ecd3e5] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#2b091f] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-12px_rgba(114,9,183,0.35)] motion-reduce:transform-none">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {!failedImages[activeStep.step] ? (
                    <img
                      src={activeStep.heroImage}
                      alt={activeStep.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [activeStep.step]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none will-change-transform"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#590d22] via-[#7209b7] to-[#f72585] text-white p-6 text-center gap-3 transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none">
                      <activeStep.icon size={40} className="transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
