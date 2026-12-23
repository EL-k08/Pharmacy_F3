import React, { useState } from 'react';
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  XCircle,
  Map,
  AlertOctagon,
  ShieldCheck,
} from 'lucide-react';
import {
  FINAL_STATUS_MATRIX,
  ROADMAP_ITEMS,
  DeliveryStatus,
} from '../../data/phase4DossierData';

export const Phase4StatusRoadmapSection: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<'all' | DeliveryStatus>('all');
  const [horizon, setHorizon] = useState<'3m' | '6m'>('3m');

  const doneCount = FINAL_STATUS_MATRIX.filter((i) => i.status === 'done').length;
  const partialCount = FINAL_STATUS_MATRIX.filter((i) => i.status === 'partial').length;
  const rejectedCount = FINAL_STATUS_MATRIX.filter((i) => i.status === 'rejected').length;

  const filteredRows =
    statusFilter === 'all'
      ? FINAL_STATUS_MATRIX
      : FINAL_STATUS_MATRIX.filter((i) => i.status === statusFilter);

  const activeRoadmap = ROADMAP_ITEMS.find((r) => r.horizon === horizon) || ROADMAP_ITEMS[0];

  const STATUS_META: Record<DeliveryStatus, { label: string; badge: string; icon: React.ElementType }> = {
    done: {
      label: 'تکمیل‌شده',
      badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800',
      icon: CheckCircle2,
    },
    partial: {
      label: 'ناقص / مشروط به مجوز',
      badge: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800',
      icon: Clock,
    },
    rejected: {
      label: 'رد‌شده',
      badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800',
      icon: XCircle,
    },
  };

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0">
            <ClipboardList size={19} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
              ماتریس نهایی وضعیت و نقشه راه ۳ و ۶ ماهه
            </h3>
            <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
              وضعیت شفاف تحویل‌پذیرها و برنامه توسعه آینده همراه با گلوگاه‌ها و ریسک‌ها
            </span>
          </div>
        </div>
      </div>

      {/* Status Summary Filter Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { key: 'all' as const, label: 'کل موارد', count: FINAL_STATUS_MATRIX.length, cls: 'from-[#590d22] to-[#7209b7]' },
          { key: 'done' as const, label: 'تکمیل‌شده', count: doneCount, cls: 'from-emerald-600 to-teal-600' },
          { key: 'partial' as const, label: 'ناقص / پایلوت', count: partialCount, cls: 'from-amber-500 to-orange-500' },
          { key: 'rejected' as const, label: 'رد‌شده', count: rejectedCount, cls: 'from-rose-600 to-pink-600' },
        ].map((card) => {
          const isActive = statusFilter === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setStatusFilter(card.key)}
              className={`p-3.5 rounded-2xl border-2 text-right transition-all cursor-pointer ${
                isActive
                  ? `bg-gradient-to-br ${card.cls} text-white border-transparent shadow-md`
                  : 'bg-[#faf4f8] dark:bg-[#250918] text-[#38040e] dark:text-white border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585]'
              }`}
            >
              <div className={`text-[11px] font-bold ${isActive ? 'text-white/85' : 'text-[#6e5564] dark:text-[#d8b4cc]'}`}>
                {card.label}
              </div>
              <div className="text-xl font-black font-mono tabular-nums mt-0.5">{card.count}</div>
            </button>
          );
        })}
      </div>

      {/* Final Matrix Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
        <table className="w-full text-right text-xs">
          <thead className="bg-[#f7eef7] dark:bg-[#2b091f] text-[#38040e] dark:text-white font-black border-b border-[#ecd3e5] dark:border-[#590d22]">
            <tr>
              <th className="p-3.5">ماژول / تحویل‌پذیر</th>
              <th className="p-3.5">دسته</th>
              <th className="p-3.5">وضعیت</th>
              <th className="p-3.5">مستند تایید</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22] bg-white dark:bg-[#1f0714]">
            {filteredRows.map((row) => {
              const meta = STATUS_META[row.status];
              const Icon = meta.icon;
              return (
                <tr key={row.id} className="hover:bg-[#fcf9f5] dark:hover:bg-[#2b091f]/40">
                  <td className="p-3.5 font-black text-[#38040e] dark:text-white">{row.module}</td>
                  <td className="p-3.5 font-bold text-[#7209b7] dark:text-[#e0b1cb] whitespace-nowrap">
                    {row.category}
                  </td>
                  <td className="p-3.5 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[10px] font-black ${meta.badge}`}>
                      <Icon size={12} />
                      <span>{meta.label}</span>
                    </span>
                  </td>
                  <td className="p-3.5 font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                    {row.verification}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Interactive 3-Month & 6-Month Roadmap */}
      <div className="bg-[#faf4f8] dark:bg-[#250918] rounded-3xl p-5 sm:p-6 border border-[#ecd3e5] dark:border-[#590d22] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-black text-[#38040e] dark:text-white">
            <Map size={17} className="text-[#f72585]" />
            <span>نقشه راه توسعه آینده</span>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]">
            {[
              { id: '3m' as const, label: 'نقشه راه ۳ ماهه' },
              { id: '6m' as const, label: 'نقشه راه ۶ ماهه' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHorizon(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-black cursor-pointer transition-colors ${
                  horizon === tab.id
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                    : 'text-[#590d22] dark:text-[#d8b4cc]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <h4 className="text-sm font-black text-[#38040e] dark:text-white">
          {activeRoadmap.phaseTitle}
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeRoadmap.goals.map((goal, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-2.5 text-xs font-bold text-[#38040e] dark:text-white"
            >
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              <span>{goal}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 space-y-1">
            <div className="font-black text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <AlertOctagon size={14} />
              <span>گلوگاه کلیدی</span>
            </div>
            <p className="font-bold text-[#38040e] dark:text-white">{activeRoadmap.bottleneck}</p>
          </div>
          <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 space-y-1">
            <div className="font-black text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
              <XCircle size={14} />
              <span>ریسک اصلی</span>
            </div>
            <p className="font-bold text-[#38040e] dark:text-white">{activeRoadmap.risk}</p>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 space-y-1">
            <div className="font-black text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
              <ShieldCheck size={14} />
              <span>راهکار مهار ریسک</span>
            </div>
            <p className="font-bold text-[#38040e] dark:text-white">{activeRoadmap.mitigation}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
