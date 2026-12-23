import React, { useState } from 'react';
import {
  Award,
  RotateCcw,
  Clock,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';

type PolicyStageId = 'before_pack' | 'during_pack' | 'after_delivery';

const POLICY_STAGES: Record<
  PolicyStageId,
  {
    label: string;
    statusTitle: string;
    refundPct: number;
    refundLabel: string;
    timeframe: string;
    ruleBadge: string;
    badgeTone: 'emerald' | 'amber' | 'rose';
    highlights: string[];
  }
> = {
  before_pack: {
    label: '۱. پیش از تایید و بسته‌بندی',
    statusTitle: 'انصراف آزاد و بدون کسر کارمزد',
    refundPct: 100,
    refundLabel: '۱۰۰٪ عودت کامل وجه',
    timeframe: 'آنی تا حداکثر ۲ ساعت کاری',
    ruleBadge: 'لغو فوری با یک کلیک',
    badgeTone: 'emerald',
    highlights: [
      'بازگشت کامل مبلغ نسخه و حق سرویس',
      'آزادسازی فوری سهمیه اقساط سلامت (BNPL)',
      'عدم نیاز به تماس یا مراجعه حضوری',
    ],
  },
  during_pack: {
    label: '۲. حین چیدمان در داروخانه',
    statusTitle: 'لغو مشروط یا اصلاح اقلام پیش‌فاکتور',
    refundPct: 96,
    refundLabel: 'عودت مبلغ دارو (۹۶٪ تا ۱۰۰٪)',
    timeframe: 'حداکثر ۲۴ ساعت کاری به کارت مبدأ',
    ruleBadge: 'تایید دیجیتال انصراف',
    badgeTone: 'amber',
    highlights: [
      'حذف رایگان قلم ناموجود یا دارای مشابه داخلی',
      'امکان انتقال نسخه به داروخانه دیگر تفت',
      'تسویه شفاف ما‌به‌التفاوت بیمه پیش از تحویل',
    ],
  },
  after_delivery: {
    label: '۳. پس از تحویل در باجه اکسپرس',
    statusTitle: 'مشمول ضوابط بهداشتی عودت دارو',
    refundPct: 100,
    refundLabel: 'عودت ۱۰۰٪ فقط در خطای داروخانه/انقضا',
    timeframe: 'تعویض فوری در باجه یا عودت زیر ۲۴ ساعت',
    ruleBadge: 'تضمین اصالت و تاریخ انقضا',
    badgeTone: 'rose',
    highlights: [
      'در مغایرت دوز یا مخدوش بودن پلمپ: عودت ۱۰۰٪ بدون شرط',
      'اقلام آرایشی و تجهیزات پلمپ‌نشده: تا ۴۸ ساعت قابل عودت',
      'اقلام دارویی بازشده (به دلایل ایمنی سلامت): غیرقابل عودت',
    ],
  },
};

export const QualityPolicySection: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<PolicyStageId>('before_pack');
  const stage = POLICY_STAGES[selectedStage];

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] to-[#f72585] text-white flex items-center justify-center shrink-0">
            <Award size={19} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
            سند رسمی سیاست‌های تضمین کیفیت، انصراف و عودت وجه
          </h3>
        </div>
        <span className="px-3 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 text-xs font-black self-start">
          تضمین حقوق بیمار
        </span>
      </div>

      {/* Interactive Cancellation & Refund Matrix */}
      <div className="bg-[#faf4f8] dark:bg-[#250918] rounded-3xl p-5 sm:p-6 border border-[#ecd3e5] dark:border-[#590d22] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-black text-[#38040e] dark:text-white">
            <RotateCcw size={15} className="text-[#f72585]" />
            <span>وضعیت سفارش را برای مشاهده ضابطه انصراف و عودت انتخاب کنید:</span>
          </div>
        </div>

        {/* 3 Stage Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {(Object.keys(POLICY_STAGES) as PolicyStageId[]).map((stageId) => {
            const isSelected = selectedStage === stageId;
            return (
              <button
                key={stageId}
                type="button"
                onClick={() => setSelectedStage(stageId)}
                className={`p-3 rounded-2xl border-2 text-xs font-black transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white border-transparent shadow-sm'
                    : 'bg-white dark:bg-[#1f0714] text-[#590d22] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                }`}
              >
                {POLICY_STAGES[stageId].label}
              </button>
            );
          })}
        </div>

        {/* Visual Policy Outcome Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-5 p-4 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-[#38040e] dark:text-white">{stage.statusTitle}</span>
              <span
                className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
                  stage.badgeTone === 'emerald'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                    : stage.badgeTone === 'amber'
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
              >
                {stage.ruleBadge}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-black">
                <span className="text-[#6e5564] dark:text-[#d8b4cc]">سقف عودت وجه:</span>
                <span className="text-[#f72585]">{stage.refundLabel}</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#faf4f8] dark:bg-[#250918] overflow-hidden">
                <div
                  style={{ width: `${stage.refundPct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#7209b7] to-emerald-500 transition-all duration-300"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-bold text-[#7209b7] dark:text-[#e0b1cb]">
              <Clock size={13} />
              <span>زمان واریز: {stage.timeframe}</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2">
            {stage.highlights.map((hl, i) => (
              <div
                key={i}
                className="p-3 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-2.5 text-xs font-bold text-[#2b091f] dark:text-white"
              >
                {selectedStage === 'after_delivery' && i === 2 ? (
                  <ShieldAlert size={16} className="text-rose-600 shrink-0" />
                ) : (
                  <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                <span>{hl}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
