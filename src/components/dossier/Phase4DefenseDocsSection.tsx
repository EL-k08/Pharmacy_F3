import React, { useState, useEffect } from 'react';
import {
  FileText,
  CheckSquare,
  Square,
  ShieldCheck,
  FolderGit2,
  BookOpen,
  Bot,
} from 'lucide-react';
import { DEFENSE_CHECKLIST } from '../../data/phase4DossierData';

const STORAGE_KEY = 'darootaft_phase4_defense_checks_v1';

const DOC_ARTIFACTS = [
  {
    path: 'README.md',
    title: 'راهنمای جامع اجرا، معماری و حساب‌های دمو',
    summary: 'نصب، متغیرهای محیطی، معرفی نقش‌های RBAC و جمع‌بندی فازهای ۱ تا ۴.',
    icon: BookOpen,
  },
  {
    path: 'AI_DISCLOSURE.md',
    title: 'گزارش شفافیت استفاده از هوش مصنوعی',
    summary: 'تفکیک دقیق کمک هوش مصنوعی در کدنویسی، مستندسازی و موتور OCR نسخه.',
    icon: Bot,
  },
  {
    path: 'docs/ARCHITECTURE.md',
    title: 'مستندات معماری فنی و جریان داده',
    summary: 'لایه‌های React/Express، خط لوله CV + Vision، امنیت توکن و پالایش چت.',
    icon: FolderGit2,
  },
  {
    path: 'docs/SCENARIOS_AND_ROLES.md',
    title: 'مستند ۱۰ سناریوی تجاری و ماتریس دسترسی',
    summary: 'جزئیات پیش‌شرط، خروجی مورد انتظار و تفکیک نقش بیمار، داروخانه و مدیر.',
    icon: ShieldCheck,
  },
  {
    path: 'docs/METRICS_AND_ROADMAP.md',
    title: 'سنجه‌های کارایی وب، اقتصاد واحد و نقشه راه',
    summary: 'تحلیل CAC، LTV، Core Web Vitals و برنامه پایلوت ۳ و ۶ ماهه.',
    icon: FileText,
  },
];

export const Phase4DefenseDocsSection: React.FC = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore storage read error
    }
    return { 'def-1': true, 'def-2': true, 'def-7': true };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore storage write error
    }
  }, [checked]);

  const completed = DEFENSE_CHECKLIST.filter((i) => checked[i.id]).length;
  const pct = Math.round((completed / DEFENSE_CHECKLIST.length) * 100);

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0">
            <FileText size={19} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
              آمادگی دفاع زنده و مستندات فنی پروژه
            </h3>
            <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
              چک‌لیست اجرای زنده در جلسه دفاع و فهرست فایل‌های مستندات مخزن
            </span>
          </div>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-3">
          <div className="w-24 h-2 rounded-full bg-white dark:bg-[#190510] overflow-hidden">
            <div
              style={{ width: `${pct}%` }}
              className="h-full bg-gradient-to-r from-[#7209b7] to-emerald-500 transition-all duration-300"
            />
          </div>
          <span className="font-mono text-xs font-black text-[#f72585]">
            {completed}/{DEFENSE_CHECKLIST.length}
          </span>
        </div>
      </div>

      {/* Live Defense Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {DEFENSE_CHECKLIST.map((item) => {
          const isDone = Boolean(checked[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
              className={`p-3.5 rounded-2xl border-2 text-right flex items-center justify-between gap-3 cursor-pointer transition-all ${
                isDone
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-900'
                  : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {isDone ? (
                  <CheckSquare size={18} className="text-emerald-600 shrink-0" />
                ) : (
                  <Square size={18} className="text-[#9e7d91] shrink-0" />
                )}
                <span className="text-xs font-black text-[#38040e] dark:text-white leading-snug">
                  {item.title}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[10px] font-black text-[#7209b7] dark:text-[#f72585] shrink-0">
                {item.group}
              </span>
            </button>
          );
        })}
      </div>

      {/* Repository Docs Index */}
      <div className="space-y-3">
        <h4 className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white">
          فایل‌های مستندات تکمیل‌شده در مخزن پروژه
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DOC_ARTIFACTS.map((doc) => {
            const Icon = doc.icon;
            return (
              <div
                key={doc.path}
                className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#590d22] to-[#7209b7] text-white flex items-center justify-center shrink-0">
                    <Icon size={15} />
                  </div>
                  <span
                    className="font-mono text-[10px] font-black text-[#f72585] bg-white dark:bg-[#1f0714] px-2 py-0.5 rounded-lg border border-[#ecd3e5] dark:border-[#590d22]"
                    dir="ltr"
                  >
                    {doc.path}
                  </span>
                </div>
                <div className="text-xs font-black text-[#38040e] dark:text-white">{doc.title}</div>
                <p className="text-[11px] font-medium text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                  {doc.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
