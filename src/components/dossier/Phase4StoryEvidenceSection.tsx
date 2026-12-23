import React, { useState } from 'react';
import {
  Megaphone,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  HelpCircle,
  FlaskConical,
  Sparkles,
} from 'lucide-react';
import {
  PROMOTION_STORY_SLIDES,
  EVIDENCE_VS_ASSUMPTIONS,
  EvidenceKind,
} from '../../data/phase4DossierData';

export const Phase4StoryEvidenceSection: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [evidenceFilter, setEvidenceFilter] = useState<'all' | EvidenceKind>('all');

  const slide = PROMOTION_STORY_SLIDES[slideIdx];
  const filteredItems =
    evidenceFilter === 'all'
      ? EVIDENCE_VS_ASSUMPTIONS
      : EVIDENCE_VS_ASSUMPTIONS.filter((e) => e.kind === evidenceFilter);

  const empiricalCount = EVIDENCE_VS_ASSUMPTIONS.filter((e) => e.kind === 'empirical').length;
  const assumptionCount = EVIDENCE_VS_ASSUMPTIONS.filter((e) => e.kind === 'assumption').length;

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0">
            <Megaphone size={19} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
              داستان کسب‌وکار و تفکیک شواهد از فرضیات
            </h3>
            <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
              روایت ترفیعی ارائه نهایی در کنار مرزبندی شفاف داده‌های میدانی و فرضیات
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Promotion Storytelling Carousel */}
      <div className="rounded-3xl bg-gradient-to-br from-[#38040e] via-[#590d22] to-[#7209b7] text-white p-6 sm:p-7 space-y-5 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {PROMOTION_STORY_SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                className={`px-3 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  idx === slideIdx
                    ? 'bg-white text-[#590d22] shadow-sm'
                    : 'bg-white/15 text-white/85 hover:bg-white/25'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <span className="px-2.5 py-1 rounded-lg bg-[#f72585] text-[10px] font-black flex items-center gap-1">
            <Sparkles size={12} />
            <span>{slide.tag}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-9 space-y-2.5">
            <h4 className="text-lg sm:text-xl font-black leading-snug">{slide.headline}</h4>
            <p className="text-xs sm:text-sm text-white/85 font-medium leading-relaxed">
              {slide.copy}
            </p>
          </div>
          <div className="md:col-span-3 p-4 rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 text-center">
            <div className="text-[10px] font-bold text-white/80 mb-1">نکته کلیدی</div>
            <div className="text-xl sm:text-2xl font-black font-mono tabular-nums">
              {slide.metric}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/15">
          <span className="text-[11px] font-bold text-white/75">
            اسلاید {slideIdx + 1} از {PROMOTION_STORY_SLIDES.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
              disabled={slideIdx === 0}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-40 cursor-pointer"
              title="قبلی"
            >
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              onClick={() =>
                setSlideIdx((i) => Math.min(PROMOTION_STORY_SLIDES.length - 1, i + 1))
              }
              disabled={slideIdx === PROMOTION_STORY_SLIDES.length - 1}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-40 cursor-pointer"
              title="بعدی"
            >
              <ChevronLeft size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Empirical Evidence vs Subjective Assumptions Board */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-black text-[#38040e] dark:text-white">
            <FlaskConical size={16} className="text-[#f72585]" />
            <span>تفکیک شواهد تجربی از فرضیات ذهنی</span>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#faf4f8] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22]">
            {[
              { id: 'all' as const, label: `همه (${EVIDENCE_VS_ASSUMPTIONS.length})` },
              { id: 'empirical' as const, label: `شواهد تجربی (${empiricalCount})` },
              { id: 'assumption' as const, label: `فرضیات (${assumptionCount})` },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setEvidenceFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer transition-colors ${
                  evidenceFilter === f.id
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                    : 'text-[#590d22] dark:text-[#d8b4cc]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredItems.map((item) => {
            const isEmpirical = item.kind === 'empirical';
            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border-2 space-y-2 transition-colors ${
                  isEmpirical
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900'
                    : 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black flex items-center gap-1 ${
                      isEmpirical
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 text-white'
                    }`}
                  >
                    {isEmpirical ? <CheckCircle2 size={11} /> : <HelpCircle size={11} />}
                    <span>{isEmpirical ? 'شاهد تجربی' : 'فرضیه نیازمند پایلوت'}</span>
                  </span>
                  <span className="text-[11px] font-black text-[#38040e] dark:text-white">
                    {item.value}
                  </span>
                </div>

                <h4 className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white">
                  {item.title}
                </h4>
                <div className="text-[11px] font-bold text-[#7209b7] dark:text-[#f72585]">
                  منبع: {item.source}
                </div>
                <p className="text-[11px] font-medium text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                  {item.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
