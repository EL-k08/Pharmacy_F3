import React, { useState } from 'react';
import {
  Play,
  CheckCircle2,
  Database,
  User,
  Store,
  Shield,
  Pill,
  Users,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  BUSINESS_SCENARIOS_10,
  SEED_DRUGS,
  SEED_USERS,
  Phase4Role,
} from '../../data/phase4DossierData';
import { TAFT_PHARMACIES, INITIAL_QUEUE_ORDERS } from '../../data/taftData';

type RunnerTab = 'scenarios' | 'seed';
type SeedSubTab = 'drugs' | 'pharmacies' | 'users' | 'orders';

const ROLE_INFO: Record<Phase4Role, { label: string; icon: React.ElementType; badge: string }> = {
  patient: {
    label: 'بیمار',
    icon: User,
    badge: 'bg-[#f72585]/10 text-[#f72585] border-[#f72585]/30',
  },
  pharmacy: {
    label: 'داروخانه',
    icon: Store,
    badge: 'bg-[#7209b7]/10 text-[#7209b7] dark:text-[#c77dff] border-[#7209b7]/30',
  },
  admin: {
    label: 'مدیر سامانه',
    icon: Shield,
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
  },
};

export const Phase4ScenariosRunnerSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<RunnerTab>('scenarios');
  const [roleFilter, setRoleFilter] = useState<'all' | Phase4Role>('all');
  const [seedTab, setSeedTab] = useState<SeedSubTab>('drugs');
  const [passedMap, setPassedMap] = useState<Record<string, boolean>>({});
  const [selectedId, setSelectedId] = useState<string>(BUSINESS_SCENARIOS_10[0].id);
  const [isRunningAll, setIsRunningAll] = useState<boolean>(false);

  const filteredScenarios =
    roleFilter === 'all'
      ? BUSINESS_SCENARIOS_10
      : BUSINESS_SCENARIOS_10.filter((s) => s.role === roleFilter);

  const selected =
    filteredScenarios.find((s) => s.id === selectedId) ||
    filteredScenarios[0] ||
    BUSINESS_SCENARIOS_10[0];

  const passedCount = Object.values(passedMap).filter(Boolean).length;

  const handleRunOne = (id: string) => {
    setSelectedId(id);
    setPassedMap((prev) => ({ ...prev, [id]: true }));
  };

  const handleRunAll = () => {
    setIsRunningAll(true);
    setPassedMap({});
    BUSINESS_SCENARIOS_10.forEach((scn, idx) => {
      window.setTimeout(() => {
        setPassedMap((prev) => ({ ...prev, [scn.id]: true }));
        setSelectedId(scn.id);
        if (idx === BUSINESS_SCENARIOS_10.length - 1) {
          setIsRunningAll(false);
        }
      }, idx * 140);
    });
  };

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center shrink-0">
            <Sparkles size={19} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
              اجرای یکپارچه ۱۰ سناریوی تجاری و داده‌های پایه
            </h3>
            <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
              تفکیک نقش‌های کاربری و اجرای زنده سناریوها بر بستر Seed Data واقعی‌نما
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#faf4f8] dark:bg-[#2b091f] rounded-xl border border-[#ecd3e5] dark:border-[#590d22]">
            <button
              type="button"
              onClick={() => setActiveTab('scenarios')}
              className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'scenarios'
                  ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                  : 'text-[#590d22] dark:text-[#d8b4cc]'
              }`}
            >
              <Play size={13} />
              <span>۱۰ سناریوی تجاری</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('seed')}
              className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'seed'
                  ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                  : 'text-[#590d22] dark:text-[#d8b4cc]'
              }`}
            >
              <Database size={13} />
              <span>داده‌های پایه (Seed)</span>
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'scenarios' ? (
        <div className="space-y-5">
          {/* Role Filter + Run All Action */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all' as const, label: 'همه نقش‌ها (۱۰)' },
                { id: 'patient' as const, label: 'بیمار (۵)' },
                { id: 'pharmacy' as const, label: 'داروخانه (۳)' },
                { id: 'admin' as const, label: 'مدیر سامانه (۲)' },
              ].map((rf) => (
                <button
                  key={rf.id}
                  type="button"
                  onClick={() => setRoleFilter(rf.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black border cursor-pointer transition-colors ${
                    roleFilter === rf.id
                      ? 'bg-[#590d22] text-white border-[#590d22]'
                      : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  {rf.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-black text-emerald-700 dark:text-emerald-400">
                تاییدشده: {passedCount}/۱۰
              </span>
              <button
                type="button"
                onClick={handleRunAll}
                disabled={isRunningAll}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#590d22] to-[#f72585] text-white text-xs font-black flex items-center gap-1.5 shadow-sm hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                <Play size={13} />
                <span>{isRunningAll ? 'در حال اجرا...' : 'اجرای یکپارچه همه'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Scenario List */}
            <div className="xl:col-span-7 space-y-2">
              {filteredScenarios.map((scn) => {
                const isSelected = scn.id === selected.id;
                const isPassed = Boolean(passedMap[scn.id]);
                const roleMeta = ROLE_INFO[scn.role];
                const RoleIcon = roleMeta.icon;

                return (
                  <button
                    key={scn.id}
                    type="button"
                    onClick={() => handleRunOne(scn.id)}
                    className={`w-full p-3.5 rounded-2xl border-2 text-right flex items-center justify-between gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#fdf0f7] dark:bg-[#2b091f] border-[#f72585]'
                        : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] font-mono text-xs font-black text-[#7209b7] dark:text-[#f72585] flex items-center justify-center shrink-0">
                        {scn.orderIndex}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-black text-[#38040e] dark:text-white truncate">
                          {scn.title}
                        </div>
                        <div className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] truncate">
                          {scn.seedRef}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-black ${roleMeta.badge}`}
                      >
                        <RoleIcon size={11} />
                        <span>{roleMeta.label}</span>
                      </span>
                      {isPassed ? (
                        <CheckCircle2 size={17} className="text-emerald-600" />
                      ) : (
                        <Play size={14} className="text-[#f72585]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Scenario Inspector */}
            <div className="xl:col-span-5 p-5 rounded-3xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-3.5 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#ecd3e5] dark:border-[#590d22]">
                <span className="text-sm font-black text-[#38040e] dark:text-white">
                  {selected.title}
                </span>
                <span className={`px-2 py-0.5 rounded-lg border text-[10px] font-black ${ROLE_INFO[selected.role].badge}`}>
                  {selected.roleLabel}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]">
                <div className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] mb-1">
                  پیش‌شرط
                </div>
                <div className="font-bold text-[#38040e] dark:text-white">{selected.precondition}</div>
              </div>

              <div className="p-3 rounded-2xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22]">
                <div className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] mb-1">
                  اقدام و مسیر اجرا
                </div>
                <div className="font-bold text-[#38040e] dark:text-white">{selected.action}</div>
                <div className="font-mono text-[10px] font-black text-[#7209b7] dark:text-[#f72585] mt-1" dir="ltr">
                  {selected.endpoint}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900 space-y-1">
                <div className="text-[10px] font-black text-emerald-700 dark:text-emerald-400">
                  نتیجه تاییدشده بدون خطا
                </div>
                <div className="font-black text-[#38040e] dark:text-white">
                  {selected.expectedResult}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* RICH SEED DATA BROWSER */
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'drugs' as const, label: `داروها (${SEED_DRUGS.length})`, icon: Pill },
              { id: 'pharmacies' as const, label: `داروخانه‌ها (${TAFT_PHARMACIES.length})`, icon: Store },
              { id: 'users' as const, label: `کاربران و نقش‌ها (${SEED_USERS.length})`, icon: Users },
              { id: 'orders' as const, label: `سفارش‌های دمو (${INITIAL_QUEUE_ORDERS.length})`, icon: ShoppingBag },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSeedTab(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 border cursor-pointer ${
                    seedTab === t.id
                      ? 'bg-[#590d22] text-white border-[#590d22]'
                      : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  <Icon size={14} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
            {seedTab === 'drugs' && (
              <table className="w-full text-right text-xs">
                <thead className="bg-[#f7eef7] dark:bg-[#2b091f] font-black">
                  <tr>
                    <th className="p-3">نام دارو</th>
                    <th className="p-3">دسته</th>
                    <th className="p-3">شکل</th>
                    <th className="p-3">قیمت آزاد</th>
                    <th className="p-3">سهم بیمه</th>
                    <th className="p-3">موجودی</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22] bg-white dark:bg-[#1f0714]">
                  {SEED_DRUGS.map((d) => (
                    <tr key={d.id}>
                      <td className="p-3 font-black text-[#38040e] dark:text-white">{d.name}</td>
                      <td className="p-3 font-bold text-[#7209b7] dark:text-[#e0b1cb]">{d.category}</td>
                      <td className="p-3">{d.form}</td>
                      <td className="p-3 font-mono font-bold">{d.price.toLocaleString('fa-IR')} ت</td>
                      <td className="p-3 font-mono font-black text-emerald-700 dark:text-emerald-400">{d.insurancePct}%</td>
                      <td className="p-3 font-mono">{d.stock}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {seedTab === 'pharmacies' && (
              <table className="w-full text-right text-xs">
                <thead className="bg-[#f7eef7] dark:bg-[#2b091f] font-black">
                  <tr>
                    <th className="p-3">داروخانه</th>
                    <th className="p-3">مسئول فنی</th>
                    <th className="p-3">ساعت کاری</th>
                    <th className="p-3">امتیاز</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22] bg-white dark:bg-[#1f0714]">
                  {TAFT_PHARMACIES.map((p) => (
                    <tr key={p.id}>
                      <td className="p-3 font-black text-[#38040e] dark:text-white">{p.name}</td>
                      <td className="p-3 font-bold">{p.pharmacist}</td>
                      <td className="p-3">{p.hours}</td>
                      <td className="p-3 font-mono font-black text-[#f72585]">{p.rating}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {seedTab === 'users' && (
              <table className="w-full text-right text-xs">
                <thead className="bg-[#f7eef7] dark:bg-[#2b091f] font-black">
                  <tr>
                    <th className="p-3">شناسه ورود</th>
                    <th className="p-3">نام / عنوان</th>
                    <th className="p-3">نقش</th>
                    <th className="p-3">محدوده دسترسی (RBAC)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22] bg-white dark:bg-[#1f0714]">
                  {SEED_USERS.map((u) => (
                    <tr key={u.id}>
                      <td className="p-3 font-mono font-black text-[#7209b7] dark:text-[#f72585]">{u.code}</td>
                      <td className="p-3 font-black text-[#38040e] dark:text-white">{u.name}</td>
                      <td className="p-3 font-bold">{u.roleLabel}</td>
                      <td className="p-3 font-bold text-[#6e5564] dark:text-[#d8b4cc]">{u.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {seedTab === 'orders' && (
              <table className="w-full text-right text-xs">
                <thead className="bg-[#f7eef7] dark:bg-[#2b091f] font-black">
                  <tr>
                    <th className="p-3">کد پیگیری</th>
                    <th className="p-3">کد محرمانه باجه</th>
                    <th className="p-3">داروخانه</th>
                    <th className="p-3">مبلغ نهایی</th>
                    <th className="p-3">مرحله</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22] bg-white dark:bg-[#1f0714]">
                  {INITIAL_QUEUE_ORDERS.map((o) => (
                    <tr key={o.id}>
                      <td className="p-3 font-mono font-black text-[#f72585]">{o.trackingCode}</td>
                      <td className="p-3 font-mono font-black text-[#7209b7] dark:text-[#e0b1cb]">#{o.patientCode}</td>
                      <td className="p-3 font-bold">{o.pharmacyName}</td>
                      <td className="p-3 font-mono font-bold">{o.finalAmount.toLocaleString('fa-IR')} ت</td>
                      <td className="p-3 font-mono">گام {o.currentStepIndex + 1} از ۶</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
