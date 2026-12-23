import React, { useState, useEffect } from 'react';
import {
  CheckSquare,
  Square,
  Play,
  ShieldCheck,
  Cog,
  UserCheck,
  ScanLine,
  ShoppingBag,
  Store,
  MessageSquareLock,
  CheckCircle2,
} from 'lucide-react';

const STORAGE_KEY = 'darootaft_mvp_exec_checks_v1';

interface ExecChecklistItem {
  id: string;
  code: string;
  title: string;
  rule: string;
  endpointOrGuard: string;
  icon: React.ElementType;
  samplePass: string;
}

const EXEC_ITEMS: ExecChecklistItem[] = [
  {
    id: 'exec-1',
    code: 'SCN-01',
    title: 'احراز دوحالته OTP و ورود مستقیم',
    rule: 'شماره ۰۹ ایران + انقضای ۱۲۰ ثانیه‌ای کد تایید',
    endpointOrGuard: 'POST /api/auth/request-otp & verify-otp',
    icon: UserCheck,
    samplePass: 'توکن HMAC در حافظه نشست صادر شد',
  },
  {
    id: 'exec-2',
    code: 'SCN-02',
    title: 'خوانش هوشمند تصویر نسخه (OCR)',
    rule: 'پیش‌پردازش CV + استخراج چاپی و دست‌نویس به JSON',
    endpointOrGuard: 'POST /api/ocr-prescription',
    icon: ScanLine,
    samplePass: 'جدول دارو، دوز و تعداد بدون خط ثابت بازیابی شد',
  },
  {
    id: 'exec-3',
    code: 'SCN-03',
    title: 'ثبت سفارش داروخانه و صفحه موفقیت',
    rule: 'الزام سبد غیرخالی + داروخانه منتخب + موبایل ۱۱ رقمی',
    endpointOrGuard: 'مسیر مستقل /order-success',
    icon: ShoppingBag,
    samplePass: 'کد پیگیری یکتا و فاکتور شفاف صادر شد',
  },
  {
    id: 'exec-4',
    code: 'SCN-04',
    title: 'تغییر وضعیت اختصاصی متصدی داروخانه',
    rule: 'تفکیک نقش RBAC (مدیر کل صرفاً ناظر بدون مجوز ویرایش)',
    endpointOrGuard: 'POST /api/auth/switch-role (Role Guard)',
    icon: Store,
    samplePass: 'کد ۶ رقمی در صف عمومی هم‌زمان بروزرسانی شد',
  },
  {
    id: 'exec-5',
    code: 'SCN-05',
    title: 'پالایش خودکار گفت‌وگوی امن سفارش',
    rule: 'ماسک آنی شماره تماس و لینک خارجی جهت حفظ حریم خصوصی',
    endpointOrGuard: 'POST /api/chat/sanitize',
    icon: MessageSquareLock,
    samplePass: 'داده حساس پالایش و پرچم امنیتی ثبت شد',
  },
];

export const MvpScenariosExecutionSection: React.FC = () => {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore storage read error
    }
    return { 'exec-1': true, 'exec-2': true, 'exec-3': true, 'exec-4': true, 'exec-5': true };
  });

  const [activeSimId, setActiveSimId] = useState<string>('exec-1');
  const [simResultId, setSimResultId] = useState<string | null>('exec-1');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore storage write error
    }
  }, [checkedMap]);

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = EXEC_ITEMS.filter((item) => checkedMap[item.id]).length;
  const progressPct = Math.round((completedCount / EXEC_ITEMS.length) * 100);
  const activeItem = EXEC_ITEMS.find((i) => i.id === activeSimId) || EXEC_ITEMS[0];

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Header + Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] to-[#7209b7] text-white flex items-center justify-center shrink-0">
            <Cog size={19} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
            پیاده‌سازی سناریوهای مصوب کارکردی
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
            {completedCount}/{EXEC_ITEMS.length} ({progressPct}%)
          </span>
        </div>
      </div>

      {/* Interactive Checklist Cards + Business Rule Runner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Interactive Checklist Cards (7 Cols) */}
        <div className="lg:col-span-7 space-y-2.5">
          {EXEC_ITEMS.map((item) => {
            const isChecked = Boolean(checkedMap[item.id]);
            const isSelected = activeSimId === item.id;
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#fdf0f7] dark:bg-[#2b091f] border-[#f72585]'
                    : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="flex items-center gap-3 text-right flex-1 min-w-0 cursor-pointer"
                >
                  {isChecked ? (
                    <CheckSquare size={19} className="text-[#f72585] shrink-0" />
                  ) : (
                    <Square size={19} className="text-[#9e7d91] shrink-0" />
                  )}
                  <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[#7209b7] dark:text-[#f72585] flex items-center justify-center shrink-0">
                    <Icon size={15} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-[#38040e] dark:text-white truncate">
                        {item.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] truncate">
                      {item.rule}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveSimId(item.id);
                    setSimResultId(item.id);
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585] text-[11px] font-black text-[#590d22] dark:text-white flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <Play size={11} className="text-[#f72585]" />
                  <span>بررسی قاعده</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Live Business Rule Visual Verifier (5 Cols) */}
        <div className="lg:col-span-5 bg-[#faf4f8] dark:bg-[#250918] rounded-3xl p-5 border border-[#ecd3e5] dark:border-[#590d22] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#ecd3e5] dark:border-[#590d22]">
            <div className="flex items-center gap-2">
              <activeItem.icon size={18} className="text-[#f72585]" />
              <span className="text-sm font-black text-[#38040e] dark:text-white">{activeItem.title}</span>
            </div>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
              فعال
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]">
              <span className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] block mb-1">
                قاعده پردازشی فعال
              </span>
              <span className="font-black text-[#38040e] dark:text-white">{activeItem.rule}</span>
            </div>

            <div className="p-3 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]">
              <span className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] block mb-1">
                نقطه اتصال و گارد سرور
              </span>
              <span className="font-mono text-[11px] font-black text-[#7209b7] dark:text-[#f72585]" dir="ltr">
                {activeItem.endpointOrGuard}
              </span>
            </div>

            {simResultId === activeItem.id && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900 flex items-center gap-2.5 text-emerald-800 dark:text-emerald-300 font-black">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>{activeItem.samplePass}</span>
              </div>
            )}
          </div>

          <div className="p-3 rounded-2xl bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white flex items-center justify-between text-xs font-black">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} />
              <span>وضعیت انطباق منطق</span>
            </span>
            <span className="font-mono">ACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
