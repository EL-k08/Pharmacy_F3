import React, { useState } from 'react';
import {
  GitCompareArrows,
  History,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  RefreshCcw,
} from 'lucide-react';
import {
  PHASE1_VS_REALITY,
  SCENARIO_REVISIONS,
} from '../../data/phase4DossierData';

export const Phase4AssumptionsEvolutionSection: React.FC = () => {
  const [activeView, setActiveView] = useState<'compare' | 'revisions'>('compare');
  const [selectedRevId, setSelectedRevId] = useState<string>(SCENARIO_REVISIONS[0].id);

  const activeRev =
    SCENARIO_REVISIONS.find((r) => r.id === selectedRevId) || SCENARIO_REVISIONS[0];

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Header & Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0">
            <GitCompareArrows size={19} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
              روایت نقادانه، تطبیق فرضیات و تحول سناریوها
            </h3>
            <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
              مقایسه فرضیات اولیه با واقعیت پایان ترم و ثبت مستند بازنگری‌های معماری
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#faf4f8] dark:bg-[#2b091f] rounded-xl border border-[#ecd3e5] dark:border-[#590d22] self-start">
          <button
            type="button"
            onClick={() => setActiveView('compare')}
            className={`px-3.5 py-2 rounded-lg text-xs font-black cursor-pointer flex items-center gap-1.5 ${
              activeView === 'compare'
                ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                : 'text-[#590d22] dark:text-[#d8b4cc]'
            }`}
          >
            <GitCompareArrows size={14} />
            <span>تطبیق فرضیات</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('revisions')}
            className={`px-3.5 py-2 rounded-lg text-xs font-black cursor-pointer flex items-center gap-1.5 ${
              activeView === 'revisions'
                ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                : 'text-[#590d22] dark:text-[#d8b4cc]'
            }`}
          >
            <History size={14} />
            <span>سیر تحول سناریوها</span>
          </button>
        </div>
      </div>

      {/* Critical Development Narrative Callout */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#fdf0f7] dark:bg-[#2b091f] border border-[#f72585]/30 flex items-start gap-3 text-xs leading-relaxed">
        <AlertTriangle size={18} className="text-[#f72585] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-black text-[#38040e] dark:text-white">
            نقد صادقانه مسیر توسعه
          </div>
          <p className="font-bold text-[#6e5564] dark:text-[#d8b4cc]">
            در نسخه اولیه تصور می‌شد ورود ساده و ارسال مستقیم تصویر نسخه کافی است؛ اما در تست‌های واقعی مشخص شد بدون گارد نقش‌محور (RBAC)، پیش‌پردازش تصویر (CV) و مخفی‌سازی نام بیمار در صف عمومی، سامانه در شهر کوچکی مانند تفت دچار ریسک امنیتی و خطای خوانش می‌شود.
          </p>
        </div>
      </div>

      {activeView === 'compare' ? (
        <div className="space-y-3">
          {PHASE1_VS_REALITY.map((row) => (
            <div
              key={row.id}
              className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white">
                  {row.area}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-lg text-[10px] font-black ${
                    row.shiftType === 'تاییدشده'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                      : row.shiftType === 'اصلاح‌شده'
                      ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                      : 'bg-[#f72585]/15 text-[#f72585]'
                  }`}
                >
                  {row.shiftType}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-11 gap-2 items-center text-xs">
                <div className="md:col-span-5 p-3 rounded-xl bg-white dark:bg-[#1f0714] border border-rose-200 dark:border-rose-900">
                  <div className="text-[10px] font-bold text-rose-600 mb-1">فرضیه فاز اول</div>
                  <div className="font-bold text-[#38040e] dark:text-white">
                    {row.phase1Assumption}
                  </div>
                </div>
                <div className="hidden md:flex md:col-span-1 justify-center text-[#7209b7] dark:text-[#f72585]">
                  <ArrowLeft size={16} />
                </div>
                <div className="md:col-span-5 p-3 rounded-xl bg-white dark:bg-[#1f0714] border border-emerald-200 dark:border-emerald-900">
                  <div className="text-[10px] font-bold text-emerald-600 mb-1">واقعیت پایان ترم</div>
                  <div className="font-black text-[#38040e] dark:text-white">
                    {row.finalReality}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#7209b7] dark:text-[#e0b1cb]">
                <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                <span>درس‌آموخته: {row.lesson}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {SCENARIO_REVISIONS.map((rev) => {
              const isSelected = rev.id === activeRev.id;
              return (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setSelectedRevId(rev.id)}
                  className={`p-3.5 rounded-2xl border-2 text-right transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#590d22] to-[#7209b7] text-white border-transparent shadow-md'
                      : 'bg-[#faf4f8] dark:bg-[#250918] text-[#38040e] dark:text-white border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-black">
                    <span className={isSelected ? 'text-white/85' : 'text-[#f72585]'}>
                      {rev.phase}
                    </span>
                    <RefreshCcw size={12} />
                  </div>
                  <div className="text-xs font-black leading-snug">{rev.title}</div>
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-3xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-4">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#ecd3e5] dark:border-[#590d22]">
              <h4 className="text-sm font-black text-[#38040e] dark:text-white">
                {activeRev.title}
              </h4>
              <span className="px-2.5 py-0.5 rounded-lg bg-[#7209b7] text-white text-[10px] font-black">
                {activeRev.phase}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 space-y-1">
                <span className="text-[10px] font-black text-rose-700 dark:text-rose-300">
                  نسخه قبلی
                </span>
                <p className="font-bold text-[#38040e] dark:text-white">{activeRev.before}</p>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 space-y-1">
                <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-300">
                  نسخه اصلاح‌شده نهایی
                </span>
                <p className="font-black text-[#38040e] dark:text-white">{activeRev.after}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-xs font-bold text-[#7209b7] dark:text-[#f72585]">
              دلیل بازنگری: {activeRev.reason}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
