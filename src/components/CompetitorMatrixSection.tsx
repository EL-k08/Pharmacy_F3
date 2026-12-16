import React, { useState } from 'react';
import { Scale, Check, X } from 'lucide-react';
import { COMPETITOR_MATRIX_ROWS } from '../data/phase2Data';

interface ScoreMetric {
  label: string;
  noskheYar: number;
  traditional: number;
  national: number;
}

const SCORE_METRICS: ScoreMetric[] = [
  { label: 'پوشش تفت', noskheYar: 100, traditional: 65, national: 10 },
  { label: 'سرعت تحویل', noskheYar: 96, traditional: 30, national: 15 },
  { label: 'شفافیت قیمت', noskheYar: 98, traditional: 25, national: 40 },
  { label: 'اقساط و حمایت', noskheYar: 95, traditional: 15, national: 20 },
  { label: 'محرمانگی بیمار', noskheYar: 100, traditional: 40, national: 55 },
];

/**
 * Standalone Interactive Competitor Matrix & Visual Comparison Bar Chart
 */
export const CompetitorMatrixSection: React.FC = () => {
  const [competitorFilter, setCompetitorFilter] = useState<'all' | 'national' | 'traditional'>('all');

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right animate-fade-in">
      {/* Header & Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white flex items-center gap-2">
          <Scale size={20} className="text-[#7209b7]" />
          <span>ماتریس تحلیل رقبا در شهرستان تفت</span>
        </h3>

        <div className="flex gap-1.5 text-xs">
          {[
            { id: 'all' as const, label: 'همه' },
            { id: 'national' as const, label: 'سکوهای کشوری' },
            { id: 'traditional' as const, label: 'مدل سنتی' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setCompetitorFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-xl font-black cursor-pointer transition-all ${
                competitorFilter === f.id
                  ? 'bg-[#7209b7] text-white shadow-sm'
                  : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Score Comparison Chart */}
      <div className="p-5 rounded-3xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-black">
          <span className="text-[#38040e] dark:text-white">نمودار امتیاز شاخص‌های کلیدی (از ۱۰۰)</span>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#f72585]" /> نسخه‌یار تفت
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#7209b7]/50" /> داروخانه سنتی
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-rose-400/70" /> رقبای کشوری
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {SCORE_METRICS.map((m) => (
            <div
              key={m.label}
              className="p-3 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] space-y-2 text-xs"
            >
              <strong className="block text-center font-black text-[#38040e] dark:text-white">
                {m.label}
              </strong>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-[#faf4f8] dark:bg-[#2b091f] overflow-hidden">
                    <div className="h-full bg-[#f72585] rounded-full" style={{ width: `${m.noskheYar}%` }} />
                  </div>
                  <span className="font-mono font-black text-[#f72585] text-[10px] w-6">{m.noskheYar}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-[#faf4f8] dark:bg-[#2b091f] overflow-hidden">
                    <div className="h-full bg-[#7209b7]/60 rounded-full" style={{ width: `${m.traditional}%` }} />
                  </div>
                  <span className="font-mono text-[10px] text-[#6e5564] dark:text-[#d8b4cc] w-6">{m.traditional}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-[#faf4f8] dark:bg-[#2b091f] overflow-hidden">
                    <div className="h-full bg-rose-400/80 rounded-full" style={{ width: `${m.national}%` }} />
                  </div>
                  <span className="font-mono text-[10px] text-rose-500 w-6">{m.national}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Matrix Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
        <table className="w-full text-right text-xs">
          <thead className="bg-[#f7eef7] dark:bg-[#2b091f] text-[#38040e] dark:text-white font-black">
            <tr>
              <th className="p-3.5">معیار ارزیابی</th>
              <th className="p-3.5 bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585]">نسخه‌یار تفت</th>
              {(competitorFilter === 'all' || competitorFilter === 'traditional') && (
                <th className="p-3.5">مدل سنتی تفت</th>
              )}
              {(competitorFilter === 'all' || competitorFilter === 'national') && (
                <>
                  <th className="p-3.5">تپسی‌دارو</th>
                  <th className="p-3.5">اسنپ‌دکتر</th>
                  <th className="p-3.5">پلتفرم‌های پستی</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22]">
            {COMPETITOR_MATRIX_ROWS.map((row) => (
              <tr key={row.criterion} className="hover:bg-[#FCF9F5] dark:hover:bg-[#250918]">
                <td className="p-3.5 font-black text-[#38040e] dark:text-white">{row.criterion}</td>
                <td className="p-3.5 font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/20">
                  <span className="inline-flex items-center gap-1">
                    <Check size={14} className="shrink-0" />
                    {row.noskheYar}
                  </span>
                </td>
                {(competitorFilter === 'all' || competitorFilter === 'traditional') && (
                  <td className="p-3.5 text-[#6e5564] dark:text-[#d8b4cc]">{row.traditionalTaft}</td>
                )}
                {(competitorFilter === 'all' || competitorFilter === 'national') && (
                  <>
                    <td className="p-3.5 text-rose-700 dark:text-rose-300 font-bold">
                      <span className="inline-flex items-center gap-1">
                        <X size={13} className="shrink-0" />
                        {row.tapsiDaroo}
                      </span>
                    </td>
                    <td className="p-3.5 text-rose-700 dark:text-rose-300 font-bold">
                      <span className="inline-flex items-center gap-1">
                        <X size={13} className="shrink-0" />
                        {row.snappDoctor}
                      </span>
                    </td>
                    <td className="p-3.5 text-amber-800 dark:text-amber-300">{row.postalPharmacies}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
