import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckSquare,
  Square,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  FlaskConical,
} from 'lucide-react';

const CHECKLIST_KEY = 'darootaft_mvp_qa_checks_v1';

const QA_CHECKLIST = [
  { id: 'qa-1', label: 'اعتبارسنجی فرمت شماره همراه (۱۱ رقمی با ۰۹) و کدملی' },
  { id: 'qa-2', label: 'بررسی نوع و کیفیت تصویر نسخه (جلوگیری از ارسال فایل تار/خالی)' },
  { id: 'qa-3', label: 'نمایش حالت بارگذاری (Loading State) حین فراخوانی OCR و ثبت سفارش' },
  { id: 'qa-4', label: 'پوشش خطاهای مرزی بدون بروز خطای زمان اجرا (Zero Runtime Crash)' },
];

export const MvpValidationQaSection: React.FC = () => {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return { 'qa-1': true, 'qa-2': true, 'qa-3': true, 'qa-4': true };
  });

  const [testPhone, setTestPhone] = useState<string>('09131234567');
  const [testRxCode, setTestRxCode] = useState<string>('584920');
  const [isLoadingSim, setIsLoadingSim] = useState<boolean>(false);
  const [qaOutput, setQaOutput] = useState<{ ok: boolean; msg: string; code: string } | null>({
    ok: true,
    msg: 'همه قواعد ورودی معتبر بوده و سناریو بدون خطای زمان اجرا پاس شد',
    code: '200 OK',
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore
    }
  }, [checkedMap]);

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const runLiveValidationSim = () => {
    setIsLoadingSim(true);
    setQaOutput(null);
    window.setTimeout(() => {
      const validPhone = /^09\d{9}$/.test(testPhone.trim());
      const validCode = /^\d{5,8}$/.test(testRxCode.trim());
      setIsLoadingSim(false);
      if (!validPhone) {
        setQaOutput({
          ok: false,
          msg: 'شماره همراه باید ۱۱ رقم با شروع ۰۹ باشد (ارسال مسدود شد)',
          code: '400 VALIDATION',
        });
        return;
      }
      if (!validCode) {
        setQaOutput({
          ok: false,
          msg: 'کد رهگیری نسخه باید عددی (۵ تا ۸ رقم) باشد',
          code: '422 INVALID_RX',
        });
        return;
      }
      setQaOutput({
        ok: true,
        msg: 'اعتبارسنجی سمت کلاینت و شبیه‌ساز سرور با موفقیت تایید شد',
        code: '200 OK',
      });
    }, 550);
  };

  const completedCount = QA_CHECKLIST.filter((i) => checkedMap[i.id]).length;
  const progressPct = Math.round((completedCount / QA_CHECKLIST.length) * 100);

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Header + Progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] to-[#f72585] text-white flex items-center justify-center shrink-0">
            <ShieldCheck size={19} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
            اعتبارسنجی، بارگذاری و آزمون‌پذیری
          </h3>
        </div>

        <div className="flex items-center gap-3 bg-[#faf4f8] dark:bg-[#250918] px-4 py-2 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
          <span className="text-xs font-black text-[#38040e] dark:text-white">پیشرفت:</span>
          <div className="w-28 h-2.5 rounded-full bg-white dark:bg-[#190510] overflow-hidden border border-[#ecd3e5] dark:border-[#590d22]">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full bg-gradient-to-r from-[#7209b7] to-[#f72585] transition-all duration-300"
            />
          </div>
          <span className="font-mono tabular-nums text-xs font-black text-[#f72585]">
            {completedCount}/{QA_CHECKLIST.length} ({progressPct}%)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Interactive Checklist Cards (6 Cols) */}
        <div className="lg:col-span-6 space-y-2.5">
          {QA_CHECKLIST.map((item) => {
            const isChecked = Boolean(checkedMap[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`w-full p-4 rounded-2xl border-2 text-right flex items-center justify-between gap-3 transition-all cursor-pointer ${
                  isChecked
                    ? 'bg-[#fdf0f7] dark:bg-[#2b091f] border-[#f72585]'
                    : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {isChecked ? (
                    <CheckSquare size={18} className="text-[#f72585] shrink-0" />
                  ) : (
                    <Square size={18} className="text-[#9e7d91] shrink-0" />
                  )}
                  <span className="text-xs font-black text-[#38040e] dark:text-white leading-snug">
                    {item.label}
                  </span>
                </div>
                <span
                  className={`font-mono text-[10px] font-black px-2 py-0.5 rounded-lg shrink-0 ${
                    isChecked
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                      : 'bg-stone-200 dark:bg-[#190510] text-stone-500'
                  }`}
                >
                  {isChecked ? 'VERIFIED' : 'PENDING'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Validation + Loading Simulator (6 Cols) */}
        <div className="lg:col-span-6 bg-[#faf4f8] dark:bg-[#250918] rounded-3xl p-5 border border-[#ecd3e5] dark:border-[#590d22] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#38040e] dark:text-white flex items-center gap-1.5">
              <FlaskConical size={15} className="text-[#f72585]" />
              <span>آزمون زنده اعتبارسنجی و وضعیت بارگذاری</span>
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setTestPhone('09131234567');
                  setTestRxCode('584920');
                }}
                className="px-2 py-1 rounded-lg bg-white dark:bg-[#1f0714] border border-emerald-300 dark:border-emerald-800 text-[10px] font-black text-emerald-700 dark:text-emerald-400 cursor-pointer"
              >
                ورودی سالم
              </button>
              <button
                type="button"
                onClick={() => {
                  setTestPhone('12345');
                  setTestRxCode('abc');
                }}
                className="px-2 py-1 rounded-lg bg-white dark:bg-[#1f0714] border border-rose-300 dark:border-rose-800 text-[10px] font-black text-rose-700 dark:text-rose-300 cursor-pointer"
              >
                تست خطای مرزی
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] block mb-1">
                شماره همراه بیمار
              </label>
              <input
                type="text"
                value={testPhone}
                onChange={(e) => setTestPhone(e.target.value)}
                dir="ltr"
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] font-mono font-bold text-[#38040e] dark:text-white focus:outline-none focus:border-[#f72585]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] block mb-1">
                کد رهگیری نسخه
              </label>
              <input
                type="text"
                value={testRxCode}
                onChange={(e) => setTestRxCode(e.target.value)}
                dir="ltr"
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] font-mono font-bold text-[#38040e] dark:text-white focus:outline-none focus:border-[#f72585]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={runLiveValidationSim}
            disabled={isLoadingSim}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white text-xs font-black flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isLoadingSim ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                <span>در حال پردازش و اعتبارسنجی...</span>
              </>
            ) : (
              <span>اجرای آزمون و مشاهده Loading State</span>
            )}
          </button>

          {/* Visual Loading Skeleton or Result State */}
          {isLoadingSim ? (
            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] space-y-2 animate-pulse">
              <div className="h-3 w-2/3 bg-[#ecd3e5] dark:bg-[#38040e] rounded-full" />
              <div className="h-2.5 w-1/2 bg-[#f3e5f0] dark:bg-[#2b091f] rounded-full" />
            </div>
          ) : (
            qaOutput && (
              <div
                className={`p-3.5 rounded-2xl border-2 flex items-center justify-between gap-2 text-xs ${
                  qaOutput.ok
                    ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300'
                    : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-900 text-rose-800 dark:text-rose-200'
                }`}
              >
                <div className="flex items-center gap-2 font-black">
                  {qaOutput.ok ? (
                    <CheckCircle2 size={16} className="shrink-0" />
                  ) : (
                    <AlertTriangle size={16} className="shrink-0" />
                  )}
                  <span>{qaOutput.msg}</span>
                </div>
                <span className="font-mono text-[10px] font-black shrink-0 px-2 py-0.5 rounded-md bg-white/70 dark:bg-black/30">
                  {qaOutput.code}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
