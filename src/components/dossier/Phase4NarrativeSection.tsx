import React, { useMemo, useState } from 'react';
import {
  Compass,
  FlaskConical,
  HelpCircle,
  AlertTriangle,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  CheckCircle2,
  Eye,
  Scale,
  ChevronsDownUp,
} from 'lucide-react';
import {
  SEMESTER_TIMELINE,
  CRITICAL_EVIDENCE_CARDS,
  type ScientificStatus,
} from '../../data/phase4DossierData';

type EvidenceFilter = 'all' | ScientificStatus;
type FlowStage = 'initial' | 'challenge' | 'pivot';

export const Phase4NarrativeSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [activeStage, setActiveStage] = useState<FlowStage>('pivot');
  const [showUncertainty, setShowUncertainty] = useState<boolean>(false);
  const [evidenceFilter, setEvidenceFilter] = useState<EvidenceFilter>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>([CRITICAL_EVIDENCE_CARDS[0].id]);

  const selectedMilestone = SEMESTER_TIMELINE[selectedIndex];

  const counts = useMemo(() => {
    const empirical = CRITICAL_EVIDENCE_CARDS.filter((c) => c.kind === 'empirical').length;
    const assumption = CRITICAL_EVIDENCE_CARDS.filter((c) => c.kind === 'assumption').length;
    return { all: CRITICAL_EVIDENCE_CARDS.length, empirical, assumption };
  }, []);

  const filteredEvidence = useMemo(() => {
    if (evidenceFilter === 'all') return CRITICAL_EVIDENCE_CARDS;
    return CRITICAL_EVIDENCE_CARDS.filter((c) => c.kind === evidenceFilter);
  }, [evidenceFilter]);

  const empiricalShare = Math.round((counts.empirical / Math.max(counts.all, 1)) * 100);

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleAllVisible = () => {
    const allOpen = filteredEvidence.every((c) => expandedIds.includes(c.id));
    setExpandedIds(allOpen ? [] : filteredEvidence.map((c) => c.id));
  };

  const handleSelectPhase = (idx: number) => {
    setSelectedIndex(idx);
    setShowUncertainty(false);
  };

  const stages: {
    id: FlowStage;
    label: string;
    icon: React.FC<{ className?: string }>;
    text: string;
    activeRing: string;
    iconColor: string;
  }[] = [
    {
      id: 'initial',
      label: 'تصور اولیه',
      icon: Lightbulb,
      text: selectedMilestone.initialThought,
      activeRing: 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/30',
      iconColor: 'text-amber-500',
    },
    {
      id: 'challenge',
      label: 'چالش نقادانه',
      icon: AlertTriangle,
      text: selectedMilestone.challenge,
      activeRing: 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30',
      iconColor: 'text-rose-500',
    },
    {
      id: 'pivot',
      label: 'چرخش نهایی',
      icon: CheckCircle2,
      text: selectedMilestone.pivot,
      activeRing: 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30',
      iconColor: 'text-emerald-500',
    },
  ];

  const activeStageData = stages.find((s) => s.id === activeStage) || stages[2];

  return (
    <div className="space-y-5 text-right" dir="rtl">
      {/* Compact Visual Header */}
      <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-[#faf4f8] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-center shrink-0">
          <Compass className="w-5 h-5 text-[#7209b7] dark:text-[#f72585]" />
        </div>
        <h2 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white leading-snug">
          روایت مسیر توسعه
        </h2>
      </div>

      {/* Interactive 4-Phase Stepper + Clickable Diagram */}
      <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-[#7209b7] dark:text-[#f72585] tabular-nums">
              {selectedMilestone.phase}
            </span>
            <span className="text-[#ecd3e5] dark:text-[#590d22]">•</span>
            <span className="text-sm font-black text-[#38040e] dark:text-white">{selectedMilestone.title}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectPhase(Math.max(0, selectedIndex - 1))}
              disabled={selectedIndex === 0}
              aria-label="فاز قبلی"
              className="w-8 h-8 rounded-xl border border-[#ecd3e5] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#1f0714] flex items-center justify-center text-[#38040e] dark:text-white disabled:opacity-35 cursor-pointer hover:border-[#7209b7]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectPhase(Math.min(SEMESTER_TIMELINE.length - 1, selectedIndex + 1))}
              disabled={selectedIndex === SEMESTER_TIMELINE.length - 1}
              aria-label="فاز بعدی"
              className="w-8 h-8 rounded-xl border border-[#ecd3e5] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#1f0714] flex items-center justify-center text-[#38040e] dark:text-white disabled:opacity-35 cursor-pointer hover:border-[#7209b7]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Node Bar */}
        <div className="grid grid-cols-4 gap-2 relative">
          {SEMESTER_TIMELINE.map((item, idx) => {
            const isActive = idx === selectedIndex;
            const isPast = idx <= selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPhase(idx)}
                className={`rounded-2xl p-3 border text-center transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#590d22] text-white border-[#590d22] dark:bg-[#7209b7] dark:border-[#f72585] scale-[1.02]'
                    : isPast
                    ? 'bg-[#faf4f8] dark:bg-[#2b091f] text-[#38040e] dark:text-white border-[#f72585]/50'
                    : 'bg-[#faf4f8]/60 dark:bg-[#1f0714] text-[#6e5564] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                }`}
              >
                <div className="text-xs font-black tabular-nums">{item.phase}</div>
                <div className="h-1 rounded-full bg-black/10 dark:bg-white/10 mt-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isActive ? 'bg-pink-300' : isPast ? 'bg-[#f72585]' : 'bg-transparent'
                    }`}
                    style={{ width: isPast ? '100%' : '0%' }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive 3-Node Transformation Switcher */}
        <div className="rounded-2xl bg-[#faf4f8] dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] p-4 space-y-3">
          <div className="grid grid-cols-3 gap-2 relative">
            {stages.map((st, idx) => {
              const Icon = st.icon;
              const active = activeStage === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveStage(st.id)}
                  className={`relative rounded-xl px-3 py-2.5 border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    active
                      ? `${st.activeRing} text-[#38040e] dark:text-white font-black`
                      : 'bg-white dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22] text-[#6e5564] dark:text-[#d8b4cc] font-bold hover:border-[#7209b7]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${st.iconColor}`} />
                  <span className="text-[11px] sm:text-xs">{st.label}</span>
                  {idx < 2 && (
                    <ArrowLeft className="hidden sm:block w-3.5 h-3.5 text-[#7209b7] dark:text-[#f72585] absolute -left-2.5 top-1/2 -translate-y-1/2 z-10 bg-[#faf4f8] dark:bg-[#1f0714] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 flex items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-bold text-[#38040e] dark:text-white leading-relaxed">
              {activeStageData.text}
            </p>
          </div>

          {/* Clickable Hedging Chip */}
          <button
            type="button"
            onClick={() => setShowUncertainty((v) => !v)}
            className="w-full rounded-xl bg-white dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] px-3.5 py-2.5 flex items-center justify-between gap-2 text-right cursor-pointer hover:border-[#7209b7] transition-colors"
          >
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#7209b7] dark:text-[#f72585]">
              <Scale className="w-4 h-4 shrink-0" />
              <span>مرز تردید علمی</span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#6e5564] dark:text-[#d8b4cc] transition-transform ${
                showUncertainty ? 'rotate-180 text-[#7209b7]' : ''
              }`}
            />
          </button>

          {showUncertainty && (
            <div className="px-3.5 py-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs font-medium text-[#38040e] dark:text-white">
              {selectedMilestone.uncertaintyNote}
            </div>
          )}
        </div>
      </div>

      {/* Standalone Empirical vs Assumption Section */}
      <div className="pt-4 mt-2 border-t-2 border-dashed border-[#ecd3e5] dark:border-[#590d22] space-y-4">
        <div className="flex items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#faf4f8] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-center shrink-0">
              <FlaskConical className="w-4 h-4 text-[#7209b7] dark:text-[#f72585]" />
            </div>
            <h3 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white">
              بخش تجربی و فرضیه
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold tabular-nums">
            <span className="text-emerald-700 dark:text-emerald-400">
              {counts.empirical.toLocaleString('fa-IR')} شاهد تجربی
            </span>
            <span className="text-[#ecd3e5] dark:text-[#590d22]">·</span>
            <span className="text-amber-700 dark:text-amber-400">
              {counts.assumption.toLocaleString('fa-IR')} فرضیه
            </span>
          </div>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `همه (${counts.all.toLocaleString('fa-IR')})` },
                { id: 'empirical', label: `تجربی (${counts.empirical.toLocaleString('fa-IR')})` },
                { id: 'assumption', label: `فرضیه (${counts.assumption.toLocaleString('fa-IR')})` },
              ] as { id: EvidenceFilter; label: string }[]
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setEvidenceFilter(btn.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer tabular-nums ${
                  evidenceFilter === btn.id
                    ? 'bg-[#590d22] text-white border-[#590d22] dark:bg-[#f72585] dark:border-[#f72585]'
                    : 'bg-[#faf4f8] dark:bg-[#1f0714] text-[#38040e] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleAllVisible}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold bg-[#faf4f8] dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[#6e5564] dark:text-[#d8b4cc] hover:border-[#7209b7] cursor-pointer"
          >
            <ChevronsDownUp className="w-3.5 h-3.5" />
            {filteredEvidence.every((c) => expandedIds.includes(c.id)) ? 'بستن همه' : 'باز کردن همه'}
          </button>
        </div>

        {/* Clickable Ratio Bar */}
        <div className="h-2.5 rounded-full overflow-hidden flex bg-[#faf4f8] dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]">
          <button
            type="button"
            onClick={() => setEvidenceFilter(evidenceFilter === 'empirical' ? 'all' : 'empirical')}
            className="bg-emerald-500 hover:bg-emerald-600 h-full transition-all duration-300 cursor-pointer"
            style={{ width: `${empiricalShare}%` }}
            aria-label="فیلتر شواهد تجربی"
          />
          <button
            type="button"
            onClick={() => setEvidenceFilter(evidenceFilter === 'assumption' ? 'all' : 'assumption')}
            className="bg-amber-400 hover:bg-amber-500 h-full transition-all duration-300 cursor-pointer"
            style={{ width: `${100 - empiricalShare}%` }}
            aria-label="فیلتر فرضیات ذهنی"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {filteredEvidence.map((card) => {
            const isOpen = expandedIds.includes(card.id);
            const isEmpirical = card.kind === 'empirical';
            return (
              <div
                key={card.id}
                className={`rounded-2xl border transition-all overflow-hidden self-start ${
                  isOpen
                    ? 'border-[#7209b7] dark:border-[#f72585] bg-[#faf4f8] dark:bg-[#1f0714]'
                    : 'border-[#ecd3e5] dark:border-[#590d22] bg-white dark:bg-[#250918]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  className="w-full p-3.5 text-right cursor-pointer space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isEmpirical
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
                        }`}
                      >
                        {isEmpirical ? <FlaskConical className="w-4 h-4" /> : <HelpCircle className="w-4 h-4" />}
                      </div>
                      <span className="text-xs font-extrabold text-[#38040e] dark:text-white leading-snug">
                        {card.claim}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6e5564] shrink-0 mt-0.5 transition-transform ${
                        isOpen ? 'rotate-180 text-[#7209b7] dark:text-[#f72585]' : ''
                      }`}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-[#ecd3e5] dark:bg-[#2b091f] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${isEmpirical ? 'bg-emerald-500' : 'bg-amber-400'}`}
                        style={{ width: `${card.confidence}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-black tabular-nums text-[#6e5564] dark:text-[#d8b4cc] shrink-0">
                      {card.confidence.toLocaleString('fa-IR')}%
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-3.5 pb-3.5 pt-2 border-t border-[#ecd3e5] dark:border-[#590d22] space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold">
                      <Eye className="w-3.5 h-3.5 text-[#7209b7] dark:text-[#f72585] shrink-0" />
                      <span className="text-[#38040e] dark:text-white">{card.source}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold">
                      <Scale className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="text-[#6e5564] dark:text-[#d8b4cc]">{card.realityNote}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </div>
      </div>
    </div>
  );
};
