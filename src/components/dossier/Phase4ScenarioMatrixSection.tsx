import React, { useMemo, useState } from 'react';
import {
  Table2,
  CheckCircle2,
  FlaskConical,
  CircleSlash,
  ChevronDown,
  User,
  Building2,
  ShieldCheck,
  Briefcase,
} from 'lucide-react';
import {
  FINAL_SCENARIO_STATUS_MATRIX,
  type ScenarioDeliveryLabel,
  type Phase4Role,
} from '../../data/phase4DossierData';

type StatusFilter = 'all' | ScenarioDeliveryLabel;

const STATUS_META: Record<
  ScenarioDeliveryLabel,
  {
    label: string;
    icon: React.FC<{ className?: string }>;
    text: string;
    bg: string;
    border: string;
    bar: string;
  }
> = {
  full: {
    label: 'پیاده‌سازی کامل',
    icon: CheckCircle2,
    text: 'text-emerald-700 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    bar: 'bg-emerald-500',
  },
  simulated: {
    label: 'داده‌های شبیه‌سازی‌شده',
    icon: FlaskConical,
    text: 'text-amber-700 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800/60',
    bar: 'bg-amber-400',
  },
  out_of_scope: {
    label: 'خارج از محدوده فعلی',
    icon: CircleSlash,
    text: 'text-slate-700 dark:text-slate-300',
    bg: 'bg-slate-100 dark:bg-slate-800/50',
    border: 'border-slate-300 dark:border-slate-700',
    bar: 'bg-slate-400',
  },
};

export const Phase4ScenarioMatrixSection: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('full');
  const [expandedRowId, setExpandedRowId] = useState<string>(
    FINAL_SCENARIO_STATUS_MATRIX.find((r) => r.status === 'full')?.id || FINAL_SCENARIO_STATUS_MATRIX[0].id
  );

  const counts = useMemo(
    () => ({
      all: FINAL_SCENARIO_STATUS_MATRIX.length,
      full: FINAL_SCENARIO_STATUS_MATRIX.filter((r) => r.status === 'full').length,
      simulated: FINAL_SCENARIO_STATUS_MATRIX.filter((r) => r.status === 'simulated').length,
      out_of_scope: FINAL_SCENARIO_STATUS_MATRIX.filter((r) => r.status === 'out_of_scope').length,
    }),
    []
  );

  const filteredRows = useMemo(() => {
    if (statusFilter === 'all') return FINAL_SCENARIO_STATUS_MATRIX;
    return FINAL_SCENARIO_STATUS_MATRIX.filter((row) => row.status === statusFilter);
  }, [statusFilter]);

  const roleIcon = (role: Phase4Role) => {
    if (role === 'pharmacy') return <Building2 className="w-3.5 h-3.5 shrink-0" />;
    if (role === 'admin') return <ShieldCheck className="w-3.5 h-3.5 shrink-0" />;
    return <User className="w-3.5 h-3.5 shrink-0" />;
  };

  return (
    <div className="space-y-5 text-right" dir="rtl">
      {/* Compact Header & Interactive Distribution */}
      <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#faf4f8] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-center shrink-0">
            <Table2 className="w-5 h-5 text-[#7209b7] dark:text-[#f72585]" />
          </div>
          <h2 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white leading-snug">
            ماتریس نهایی وضعیت سناریوها
          </h2>
        </div>

        {/* Clickable KPI Filter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {(['full', 'simulated', 'out_of_scope'] as ScenarioDeliveryLabel[]).map((status) => {
            const meta = STATUS_META[status];
            const Icon = meta.icon;
            const active = statusFilter === status;
            const pct = Math.round((counts[status] / Math.max(counts.all, 1)) * 100);
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-2xl p-3.5 border text-right transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? `${meta.bg} ${meta.border} ring-2 ring-[#7209b7]/40`
                    : 'bg-[#faf4f8] dark:bg-[#1f0714] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${meta.text}`} />
                  <span className="text-xs font-extrabold text-[#38040e] dark:text-white">{meta.label}</span>
                </div>
                <span className={`text-base font-black tabular-nums ${meta.text}`}>
                  {counts[status].toLocaleString('fa-IR')}
                  <span className="text-[10px] opacity-75 mr-1">({pct.toLocaleString('fa-IR')}%)</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Table View Only */}
      <div className="rounded-3xl bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-3 px-5 py-3 bg-[#faf4f8] dark:bg-[#1f0714] border-b border-[#ecd3e5] dark:border-[#590d22] text-[11px] font-black text-[#6e5564] dark:text-[#d8b4cc]">
          <div className="col-span-1">کد</div>
          <div className="col-span-5">سناریو</div>
          <div className="col-span-2">نقش</div>
          <div className="col-span-3">وضعیت</div>
          <div className="col-span-1" />
        </div>

        <div className="divide-y divide-[#ecd3e5] dark:divide-[#590d22]">
          {filteredRows.map((row) => {
            const meta = STATUS_META[row.status];
            const StatusIcon = meta.icon;
            const isOpen = expandedRowId === row.id;

            return (
              <div key={row.id}>
                <button
                  type="button"
                  onClick={() => setExpandedRowId(isOpen ? '' : row.id)}
                  className={`w-full text-right p-4 md:px-5 md:py-3 transition-colors cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-3 items-center ${
                    isOpen
                      ? 'bg-[#faf4f8] dark:bg-[#2b091f]'
                      : 'hover:bg-[#faf4f8]/60 dark:hover:bg-[#1f0714]/60'
                  }`}
                >
                  <div className="md:col-span-1 flex items-center justify-between md:block">
                    <span className="text-xs font-black text-[#7209b7] dark:text-[#f72585] tabular-nums">
                      {row.code}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 md:hidden text-[#6e5564] transition-transform ${
                        isOpen ? 'rotate-180 text-[#7209b7]' : ''
                      }`}
                    />
                  </div>

                  <div className="md:col-span-5 text-xs sm:text-[13px] font-extrabold text-[#38040e] dark:text-white leading-snug">
                    {row.title}
                  </div>

                  <div className="md:col-span-2 flex items-center gap-1.5 text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                    {roleIcon(row.role)}
                    <span>{row.roleLabel}</span>
                  </div>

                  <div className="md:col-span-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-extrabold ${meta.bg} ${meta.border} ${meta.text}`}
                    >
                      <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                      {meta.label}
                    </span>
                  </div>

                  <div className="hidden md:flex md:col-span-1 justify-end">
                    <ChevronDown
                      className={`w-4 h-4 text-[#6e5564] dark:text-[#d8b4cc] transition-transform ${
                        isOpen ? 'rotate-180 text-[#7209b7] dark:text-[#f72585]' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 md:px-5 pb-3.5 pt-2.5 bg-[#faf4f8] dark:bg-[#1f0714] grid grid-cols-1 md:grid-cols-2 gap-2.5 border-t border-[#ecd3e5]/70 dark:border-[#590d22]/70">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#38040e] dark:text-white">
                      <Briefcase className="w-4 h-4 text-[#7209b7] dark:text-[#f72585] shrink-0" />
                      <span>{row.businessValue}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#6e5564] dark:text-[#d8b4cc]">
                      <StatusIcon className={`w-4 h-4 shrink-0 ${meta.text}`} />
                      <span>{row.verification}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
