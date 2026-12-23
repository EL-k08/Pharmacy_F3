import React, { useState } from 'react';
import { User, Stethoscope, Clock, Target, AlertCircle, Tv, Sparkles, ArrowLeft } from 'lucide-react';
import { CUSTOMER_PERSONAS } from '../../data/phase3DossierData';

type PersonaTab = 'radar' | 'pain_goals' | 'profile';

export const CustomerPersonaSection: React.FC = () => {
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>(CUSTOMER_PERSONAS[0].id);
  const [activeSubTab, setActiveSubTab] = useState<PersonaTab>('radar');
  const [hoveredMetricIdx, setHoveredMetricIdx] = useState<number | null>(null);

  const persona = CUSTOMER_PERSONAS.find((p) => p.id === selectedPersonaId) || CUSTOMER_PERSONAS[0];

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
          پرسونای مشتری (Customer Persona)
        </h3>

        <div className="flex items-center gap-1.5 p-1 bg-[#faf4f8] dark:bg-[#2b091f] rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] self-start">
          {CUSTOMER_PERSONAS.map((item) => {
            const isSelected = item.id === persona.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedPersonaId(item.id)}
                className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap shrink-0 flex items-center gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white shadow-sm'
                    : 'text-[#590d22] dark:text-[#d8b4cc] hover:bg-white dark:hover:bg-[#1f0714]'
                }`}
              >
                {item.id === 'patient_family' ? <User size={14} /> : <Stethoscope size={14} />}
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Compact Visual Emblem Card (4 Cols) */}
        <div className="lg:col-span-4 bg-gradient-to-br from-[#faf4f8] to-white dark:from-[#250918] dark:to-[#1a0511] rounded-3xl p-5 border border-[#ecd3e5] dark:border-[#590d22] flex flex-col justify-between gap-4">
          <div className="flex flex-col items-center text-center gap-3 pt-2">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shadow-lg">
              {persona.id === 'patient_family' ? <User size={30} /> : <Stethoscope size={30} />}
            </div>
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#fdf0f7] dark:bg-[#38040e] text-[10px] font-black text-[#f72585]">
                {persona.segmentTag}
              </span>
              <h4 className="text-base sm:text-lg font-black text-[#38040e] dark:text-white">
                {persona.name}
              </h4>
              <p className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                {persona.ageAndLocation}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[11px] font-bold text-[#38040e] dark:text-[#f7eef7] leading-relaxed text-center">
            «{persona.quote}»
          </div>
        </div>

        {/* Visual Dimensions Workspace (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-4">
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'radar' as const, label: 'شاخص‌های رفتاری', icon: Sparkles },
              { id: 'pain_goals' as const, label: 'درد ⟵ راه‌حل', icon: Target },
              { id: 'profile' as const, label: 'مشخصات و کانال', icon: Tv },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isSelected = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSubTab(tab.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 border transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#590d22] text-white border-[#590d22] shadow-sm'
                      : 'bg-[#fcf9f5] dark:bg-[#190510] text-[#590d22] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585]'
                  }`}
                >
                  <TabIcon size={13} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeSubTab === 'radar' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {persona.metrics.map((metric, idx) => {
                const isHovered = hoveredMetricIdx === idx;
                const radius = 38;
                const circumference = 2 * Math.PI * radius;
                const dashOffset = circumference - (metric.score / 100) * circumference;

                return (
                  <div
                    key={metric.label}
                    onMouseEnter={() => setHoveredMetricIdx(idx)}
                    onMouseLeave={() => setHoveredMetricIdx(null)}
                    className={`p-5 rounded-3xl border transition-all duration-200 flex flex-col items-center text-center gap-3 cursor-pointer ${
                      isHovered
                        ? 'bg-[#fdf0f7] dark:bg-[#2b091f] border-[#f72585] -translate-y-1 shadow-md'
                        : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22]'
                    }`}
                  >
                    <div className="relative w-24 h-24 flex items-center justify-center">
                      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="8"
                          className="text-[#ecd3e5] dark:text-[#38040e]"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="none"
                          stroke="url(#personaGaugeGrad)"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={dashOffset}
                          className="transition-all duration-500"
                        />
                        <defs>
                          <linearGradient id="personaGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#7209b7" />
                            <stop offset="100%" stopColor="#f72585" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span className="absolute text-base font-mono tabular-nums font-black text-[#38040e] dark:text-white">
                        {metric.score}%
                      </span>
                    </div>
                    <span className="text-xs font-black text-[#38040e] dark:text-[#f7eef7] leading-snug">
                      {metric.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {activeSubTab === 'pain_goals' && (
            <div className="space-y-2.5">
              {persona.painPoints.map((pain, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 sm:grid-cols-11 gap-2 items-center p-2.5 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]"
                >
                  <div className="sm:col-span-5 p-2.5 rounded-xl bg-[#fff5f7] dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 flex items-center gap-2 text-[11px] font-bold text-rose-800 dark:text-rose-200">
                    <AlertCircle size={14} className="text-rose-600 shrink-0" />
                    <span>{pain}</span>
                  </div>
                  <div className="hidden sm:flex sm:col-span-1 justify-center text-[#7209b7] dark:text-[#f72585]">
                    <ArrowLeft size={16} />
                  </div>
                  <div className="sm:col-span-5 p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 flex items-center gap-2 text-[11px] font-bold text-emerald-900 dark:text-emerald-200">
                    <Target size={14} className="text-emerald-600 shrink-0" />
                    <span>{persona.goals[i]}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSubTab === 'profile' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {persona.demographics.slice(0, 2).map((item) => (
                <div
                  key={item.label}
                  className="p-3.5 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]"
                >
                  <span className="text-[10px] font-bold text-[#7209b7] dark:text-[#f72585] block">
                    {item.label}
                  </span>
                  <strong className="text-xs font-black text-[#38040e] dark:text-white">
                    {item.value}
                  </strong>
                </div>
              ))}

              <div className="p-3.5 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-black text-[#f72585]">
                  <Clock size={13} />
                  <span>ساعت اوج</span>
                </div>
                <div className="text-xs font-black text-[#38040e] dark:text-white tabular-nums">
                  {persona.contentHabits.peakTime}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-black text-[#7209b7] dark:text-[#f72585]">
                  <Tv size={13} />
                  <span>کانال‌های فعال</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {persona.contentHabits.channels.map((ch) => (
                    <span
                      key={ch}
                      className="px-2 py-0.5 rounded-lg bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[10px] font-black text-[#38040e] dark:text-white"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
