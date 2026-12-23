import React, { useMemo, useState } from 'react';
import {
  GitCompare,
  PlusCircle,
  Trash2,
  ArrowLeft,
  ChevronsDownUp,
  GraduationCap,
  CheckCircle,
} from 'lucide-react';
import {
  SCENARIO_EVOLUTION_LOG,
  type ScenarioChangeType,
} from '../../data/phase4DossierData';

type EvoFilter = 'all' | ScenarioChangeType;

const CHANGE_META: Record<
  ScenarioChangeType,
  {
    label: string;
    icon: React.FC<{ className?: string }>;
    accentText: string;
    accentBg: string;
    accentBorder: string;
    dotBg: string;
  }
> = {
  modified: {
    label: 'بازطراحی‌شده',
    icon: GitCompare,
    accentText: 'text-[#7209b7] dark:text-[#e879f9]',
    accentBg: 'bg-purple-50 dark:bg-purple-950/40',
    accentBorder: 'border-purple-200 dark:border-purple-800/60',
    dotBg: 'bg-[#7209b7]',
  },
  added: {
    label: 'اضافه‌شده',
    icon: PlusCircle,
    accentText: 'text-emerald-700 dark:text-emerald-400',
    accentBg: 'bg-emerald-50 dark:bg-emerald-950/40',
    accentBorder: 'border-emerald-200 dark:border-emerald-800/60',
    dotBg: 'bg-emerald-500',
  },
  removed: {
    label: 'حذف‌شده',
    icon: Trash2,
    accentText: 'text-rose-700 dark:text-rose-400',
    accentBg: 'bg-rose-50 dark:bg-rose-950/40',
    accentBorder: 'border-rose-200 dark:border-rose-800/60',
    dotBg: 'bg-rose-500',
  },
};

export const Phase4ScenarioEvolutionSection: React.FC = () => {
  const [filter, setFilter] = useState<EvoFilter>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    SCENARIO_EVOLUTION_LOG.map((e) => e.id)
  );

  const counts = useMemo(
    () => ({
      modified: SCENARIO_EVOLUTION_LOG.filter((e) => e.changeType === 'modified').length,
      added: SCENARIO_EVOLUTION_LOG.filter((e) => e.changeType === 'added').length,
      removed: SCENARIO_EVOLUTION_LOG.filter((e) => e.changeType === 'removed').length,
    }),
    []
  );

  const items = useMemo(() => {
    if (filter === 'all') return SCENARIO_EVOLUTION_LOG;
    return SCENARIO_EVOLUTION_LOG.filter((e) => e.changeType === filter);
  }, [filter]);

  const allExpanded = items.length > 0 && items.every((e) => expandedIds.includes(e.id));

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAllVisible = () => {
    if (allExpanded) {
      const visibleIds = new Set(items.map((e) => e.id));
      setExpandedIds((prev) => prev.filter((id) => !visibleIds.has(id)));
    } else {
      setExpandedIds((prev) => Array.from(new Set([...prev, ...items.map((e) => e.id)])));
    }
  };

  return (
    <div className="space-y-5 text-right" dir="rtl">
      {/* Compact Header & 3 Filter Tiles */}
      <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#faf4f8] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-center shrink-0">
              <GitCompare className="w-5 h-5 text-[#7209b7] dark:text-[#f72585]" />
            </div>
            <h2 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white leading-snug">
              سیر تحول سناریوها
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAllVisible}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#faf4f8] dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[#590d22] dark:text-[#d8b4cc] hover:border-[#7209b7] transition-colors cursor-pointer shrink-0"
          >
            <ChevronsDownUp className="w-3.5 h-3.5" />
            <span>{allExpanded ? 'بستن همه' : 'بازکردن همه'}</span>
          </button>
        </div>

        {/* Only 3 Mode Tiles (no 'همه' box, no 3-color bar) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {(['modified', 'added', 'removed'] as ScenarioChangeType[]).map((type) => {
            const meta = CHANGE_META[type];
            const Icon = meta.icon;
            const active = filter === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setFilter(active ? 'all' : type)}
                className={`rounded-2xl p-3 border text-right transition-all cursor-pointer flex items-center justify-between ${
                  active
                    ? `${meta.accentBg} ${meta.accentBorder} ring-2 ring-[#7209b7]/40`
                    : 'bg-[#faf4f8] dark:bg-[#1f0714] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${meta.accentText}`} />
                  <span className="text-xs font-extrabold text-[#38040e] dark:text-white">{meta.label}</span>
                </div>
                <span className={`text-lg font-black tabular-nums ${meta.accentText}`}>
                  {counts[type].toLocaleString('fa-IR')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Vertical Timeline View Only */}
      <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5">
        <div className="relative pr-6 space-y-3 before:content-[''] before:absolute before:right-[9px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[#ecd3e5] dark:before:bg-[#590d22]">
          {items.map((entry) => {
            const meta = CHANGE_META[entry.changeType];
            const isOpen = expandedIds.includes(entry.id);
            return (
              <div key={entry.id} className="relative">
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 border-white dark:border-[#250918] absolute -right-[21px] top-4 ${meta.dotBg}`}
                />
                <button
                  type="button"
                  onClick={() => toggleItem(entry.id)}
                  className={`w-full rounded-2xl border p-3.5 text-right transition-all cursor-pointer ${
                    isOpen
                      ? `${meta.accentBg} ${meta.accentBorder}`
                      : 'bg-[#faf4f8] dark:bg-[#1f0714] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <span className="text-[11px] font-black text-[#7209b7] dark:text-[#f72585] tabular-nums">
                        {entry.phaseShift}
                      </span>
                      <span className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white leading-snug">
                        {entry.title}
                      </span>
                    </div>
                    <span className={`text-[11px] font-extrabold shrink-0 ${meta.accentText}`}>
                      {meta.label}
                    </span>
                  </div>

                  {isOpen && (
                    <div className="mt-3 pt-2.5 border-t border-[#ecd3e5]/80 dark:border-[#590d22] space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={
                            entry.changeType === 'removed'
                              ? 'line-through text-rose-700 dark:text-rose-400'
                              : 'text-[#6e5564] dark:text-[#d8b4cc]'
                          }
                        >
                          {entry.before}
                        </span>
                        <ArrowLeft className="w-3.5 h-3.5 text-[#7209b7] shrink-0" />
                        <span className="font-bold text-[#38040e] dark:text-white">{entry.after}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                        <span className="inline-flex items-center gap-1">
                          <GraduationCap className="w-3.5 h-3.5 text-[#7209b7] dark:text-[#f72585] shrink-0" />
                          {entry.classLearning}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          {entry.decisionReason}
                        </span>
                      </div>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
