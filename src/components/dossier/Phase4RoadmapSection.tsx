import React, { useEffect, useMemo, useState } from 'react';
import {
  Map,
  Target,
  Check,
  Gauge,
  ShieldAlert,
  Radar,
  Wrench,
  CalendarClock,
  RotateCcw,
  CheckCheck,
  Store,
  QrCode,
  ScanLine,
  ShieldCheck,
  Bell,
  Wallet,
  BarChart3,
  Link2,
  ArrowLeft,
} from 'lucide-react';
import { PHASE4_ROADMAP_DATA } from '../../data/phase4DossierData';

const STORAGE_KEY = 'darootaft_p4_roadmap_checks_v1';

const GOAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'g3-1': Store,
  'g3-2': QrCode,
  'g3-3': ScanLine,
  'g3-4': ShieldCheck,
  'g6-1': Link2,
  'g6-2': Wallet,
  'g6-3': BarChart3,
  'g6-4': Bell,
};

const SeverityGauge: React.FC<{ value: number; isHigh: boolean }> = ({ value, isHigh }) => {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-black/8 dark:text-white/10"
        />
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke={isHigh ? '#e11d48' : '#d97706'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-300"
        />
      </svg>
      <span
        className={`absolute text-xs font-black tabular-nums ${
          isHigh ? 'text-rose-700 dark:text-rose-400' : 'text-amber-700 dark:text-amber-400'
        }`}
      >
        {value.toLocaleString('fa-IR')}٪
      </span>
    </div>
  );
};

export const Phase4RoadmapSection: React.FC = () => {
  const [horizon, setHorizon] = useState<'3m' | '6m'>('3m');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [activeBottleneckId, setActiveBottleneckId] = useState<string>(
    PHASE4_ROADMAP_DATA[0].bottlenecks[0].id
  );
  const [riskTabById, setRiskTabById] = useState<Record<string, 'signal' | 'mitigation'>>({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [checkedIds]);

  const currentData = useMemo(
    () => PHASE4_ROADMAP_DATA.find((d) => d.horizon === horizon) || PHASE4_ROADMAP_DATA[0],
    [horizon]
  );

  const toggleGoal = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const completedCount = currentData.goals.filter((g) => checkedIds.includes(g.id)).length;
  const allCurrentDone = completedCount === currentData.goals.length;

  const toggleAllHorizonGoals = () => {
    const ids = currentData.goals.map((g) => g.id);
    if (allCurrentDone) {
      setCheckedIds((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      setCheckedIds((prev) => Array.from(new Set([...prev, ...ids])));
    }
  };

  const handleSwitchHorizon = (next: '3m' | '6m') => {
    setHorizon(next);
    const nextData = PHASE4_ROADMAP_DATA.find((d) => d.horizon === next);
    if (nextData?.bottlenecks[0]) setActiveBottleneckId(nextData.bottlenecks[0].id);
  };

  return (
    <div className="space-y-5 text-right" dir="rtl">
      {/* Compact Header & Horizon Switcher (no progress strip box) */}
      <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#faf4f8] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-center shrink-0">
            <Map className="w-5 h-5 text-[#7209b7] dark:text-[#f72585]" />
          </div>
          <h2 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white leading-snug">
            نقشه راه توسعه آتی
          </h2>
        </div>

        <div className="flex items-center gap-1 bg-[#faf4f8] dark:bg-[#1f0714] p-1 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] self-start sm:self-center">
          {PHASE4_ROADMAP_DATA.map((item) => {
            const active = horizon === item.horizon;
            return (
              <button
                key={item.horizon}
                type="button"
                onClick={() => handleSwitchHorizon(item.horizon)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#590d22] text-white dark:bg-[#f72585]'
                    : 'text-[#38040e] dark:text-[#d8b4cc] hover:text-[#7209b7]'
                }`}
              >
                <CalendarClock className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Interactive Visual Goals Grid */}
      <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#f72585]" />
            <h3 className="text-sm font-black text-[#38040e] dark:text-white">اهداف کلیدی</h3>
            <span className="text-xs font-black text-[#7209b7] dark:text-[#f72585] tabular-nums">
              ({completedCount.toLocaleString('fa-IR')}/{currentData.goals.length.toLocaleString('fa-IR')})
            </span>
          </div>
          <button
            type="button"
            onClick={toggleAllHorizonGoals}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold bg-[#faf4f8] dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[#6e5564] dark:text-[#d8b4cc] hover:border-[#7209b7] cursor-pointer"
          >
            {allCurrentDone ? <RotateCcw className="w-3.5 h-3.5" /> : <CheckCheck className="w-3.5 h-3.5" />}
            {allCurrentDone ? 'بازنشانی' : 'تکمیل همه'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {currentData.goals.map((goal, idx) => {
            const done = checkedIds.includes(goal.id);
            const GoalIcon = GOAL_ICONS[goal.id] || Target;
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => toggleGoal(goal.id)}
                className={`group rounded-2xl border p-4 text-right flex flex-col justify-between gap-4 transition-colors cursor-pointer ${
                  done
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-400 dark:border-emerald-700'
                    : 'bg-[#faf4f8] dark:bg-[#1f0714] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white dark:bg-[#2b091f] text-[#7209b7] dark:text-[#f72585]'
                    }`}
                  >
                    {done ? <Check className="w-5 h-5" /> : <GoalIcon className="w-5 h-5" />}
                  </div>
                  <span className="text-xs font-black tabular-nums text-[#6e5564] dark:text-[#d8b4cc]">
                    {(idx + 1).toLocaleString('fa-IR')}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div
                    className={`text-xs sm:text-[13px] font-black leading-snug ${
                      done
                        ? 'text-emerald-900 dark:text-emerald-200 line-through decoration-emerald-500/60'
                        : 'text-[#38040e] dark:text-white'
                    }`}
                  >
                    {goal.title}
                  </div>
                  <div
                    className={`text-[11px] font-bold ${
                      done
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-[#7209b7] dark:text-[#f72585]'
                    }`}
                  >
                    {goal.impact}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2 & 3. Graphic Bottleneck Gauges + Interactive Risk Flow Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* Bottlenecks with Interactive SVG Radial Gauges */}
        <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-black text-[#38040e] dark:text-white">گلوگاه‌های مقیاس‌پذیری</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentData.bottlenecks.map((bn) => {
              const isHigh = bn.levelLabel === 'بالا';
              const isSelected = activeBottleneckId === bn.id;
              return (
                <button
                  key={bn.id}
                  type="button"
                  onClick={() => setActiveBottleneckId(bn.id)}
                  className={`rounded-2xl border p-4 flex flex-col items-center text-center gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? isHigh
                        ? 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-400 dark:border-rose-700'
                        : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-400 dark:border-amber-700'
                      : 'bg-[#faf4f8] dark:bg-[#1f0714] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                  }`}
                >
                  <SeverityGauge value={bn.severity} isHigh={isHigh} />
                  <div className="space-y-1">
                    <span className="text-xs font-black text-[#38040e] dark:text-white block leading-snug">
                      {bn.title}
                    </span>
                    <span
                      className={`text-[11px] font-black block ${
                        isHigh ? 'text-rose-700 dark:text-rose-400' : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      شدت {bn.levelLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Gauge Explanation */}
          {(() => {
            const activeBn =
              currentData.bottlenecks.find((b) => b.id === activeBottleneckId) ||
              currentData.bottlenecks[0];
            if (!activeBn) return null;
            return (
              <div className="mt-auto rounded-2xl bg-[#faf4f8] dark:bg-[#1f0714] p-3.5 text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                <span className="text-[#38040e] dark:text-white font-black">{activeBn.title}: </span>
                {activeBn.detail}
              </div>
            );
          })()}
        </div>

        {/* Operational Risks as Interactive Signal -> Mitigation Flow */}
        <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-500" />
            <h3 className="text-sm font-black text-[#38040e] dark:text-white">ریسک‌های عملیاتی</h3>
          </div>

          <div className="space-y-3 flex-1">
            {currentData.risks.map((item) => {
              const mode = riskTabById[item.id] || 'mitigation';
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#faf4f8] dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] p-4 space-y-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                      <ShieldAlert className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black text-[#38040e] dark:text-white leading-snug">
                      {item.risk}
                    </span>
                  </div>

                  {/* Interactive Visual Switch: Warning Signal <-> Mitigation */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setRiskTabById((prev) => ({ ...prev, [item.id]: 'signal' }))
                      }
                      className={`flex-1 px-3 py-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        mode === 'signal'
                          ? 'bg-amber-500 text-white'
                          : 'bg-white dark:bg-[#250918] text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                      }`}
                    >
                      <Radar className="w-3.5 h-3.5 shrink-0" />
                      <span>نشانه هشدار</span>
                    </button>

                    <ArrowLeft className="w-3.5 h-3.5 text-[#6e5564] dark:text-[#d8b4cc] shrink-0" />

                    <button
                      type="button"
                      onClick={() =>
                        setRiskTabById((prev) => ({ ...prev, [item.id]: 'mitigation' }))
                      }
                      className={`flex-1 px-3 py-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        mode === 'mitigation'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white dark:bg-[#250918] text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                      }`}
                    >
                      <Wrench className="w-3.5 h-3.5 shrink-0" />
                      <span>راهکار کنترل</span>
                    </button>
                  </div>

                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-bold leading-relaxed ${
                      mode === 'signal'
                        ? 'bg-amber-50/90 dark:bg-amber-950/35 text-amber-950 dark:text-amber-100'
                        : 'bg-emerald-50/90 dark:bg-emerald-950/35 text-emerald-950 dark:text-emerald-100'
                    }`}
                  >
                    {mode === 'signal' ? item.signal : item.mitigation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
