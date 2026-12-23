import React, { useState, useEffect } from 'react';
import {
  Database,
  CheckSquare,
  Square,
  HardDrive,
  RefreshCw,
  PlusCircle,
  Trash2,
  CheckCircle2,
} from 'lucide-react';

const CHECKLIST_KEY = 'darootaft_mvp_persist_checks_v1';
const SANDBOX_KEY = 'darootaft_mvp_sandbox_records_v1';

interface SchemaCard {
  keyName: string;
  title: string;
  fields: string[];
  storageType: string;
}

const APP_SCHEMAS: SchemaCard[] = [
  {
    keyName: 'taft_orders',
    title: 'سفارش‌ها و وضعیت نسخه‌ها',
    fields: ['id', 'patientCode', 'pharmacyId', 'stepIndex', 'totalPrice'],
    storageType: 'JSON Array · LocalStorage',
  },
  {
    keyName: 'taft_patient_code',
    title: 'کد اختصاصی ۶ رقمی باجه',
    fields: ['6-digit Numeric Code'],
    storageType: 'String · LocalStorage',
  },
  {
    keyName: 'taft_theme & taft_lang',
    title: 'تنظیمات رابط کاربری (تم و زبان)',
    fields: ['dark | light', 'fa | en'],
    storageType: 'String · LocalStorage',
  },
  {
    keyName: 'darootaft_mvp_sandbox_records_v1',
    title: 'رکوردهای تست پایداری (زنده)',
    fields: ['id', 'label', 'savedAt'],
    storageType: 'Structured JSON',
  },
];

const PERSIST_CHECKLIST = [
  { id: 'p1', label: 'اسکیمای JSON ساختاریافته برای سفارش‌ها و کد باجه' },
  { id: 'p2', label: 'بازخوانی خودکار وضعیت هنگام بارگذاری مجدد مرورگر' },
  { id: 'p3', label: 'نگهداری ایمن توکن نشست فقط در حافظه (بدون افشای ناامن)' },
  { id: 'p4', label: 'ذخیره‌سازی آنی تغییرات چک‌لیست‌ها و آزمایشگر پایداری' },
];

interface SandboxRecord {
  id: string;
  label: string;
  savedAt: string;
}

export const MvpPersistenceSection: React.FC = () => {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return { p1: true, p2: true, p3: true, p4: true };
  });

  const [sandboxRecords, setSandboxRecords] = useState<SandboxRecord[]>(() => {
    try {
      const raw = localStorage.getItem(SANDBOX_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return [
      { id: 'REC-101', label: 'نسخه آزمایشی دیابت · تایید داروساز', savedAt: 'ذخیره پایدار' },
    ];
  });

  const [selectedSchemaKey, setSelectedSchemaKey] = useState<string>(APP_SCHEMAS[0].keyName);
  const [newLabel, setNewLabel] = useState<string>('');
  const [reloadStatus, setReloadStatus] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore
    }
  }, [checkedMap]);

  useEffect(() => {
    try {
      localStorage.setItem(SANDBOX_KEY, JSON.stringify(sandboxRecords));
    } catch {
      // ignore
    }
  }, [sandboxRecords]);

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const addSandboxRecord = () => {
    const trimmed = newLabel.trim() || `وضعیت نسخه #${Math.floor(100 + Math.random() * 899)}`;
    const next: SandboxRecord = {
      id: `REC-${Math.floor(100 + Math.random() * 899)}`,
      label: trimmed,
      savedAt: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
    };
    setSandboxRecords((prev) => [next, ...prev].slice(0, 4));
    setNewLabel('');
    setReloadStatus('داده با موفقیت در LocalStorage ثبت شد (با رفرش حفظ می‌شود)');
  };

  const verifyFromBrowserStorage = () => {
    try {
      const raw = localStorage.getItem(SANDBOX_KEY);
      const parsed: SandboxRecord[] = raw ? JSON.parse(raw) : [];
      setSandboxRecords(parsed);
      setReloadStatus(`بازخوانی موفق: ${parsed.length} رکورد از حافظه مرورگر بازیابی شد`);
    } catch {
      setReloadStatus('خطا در خوانش حافظه مرورگر');
    }
  };

  const completedCount = PERSIST_CHECKLIST.filter((i) => checkedMap[i.id]).length;
  const progressPct = Math.round((completedCount / PERSIST_CHECKLIST.length) * 100);
  const activeSchema = APP_SCHEMAS.find((s) => s.keyName === selectedSchemaKey) || APP_SCHEMAS[0];

  const liveByteSize = (() => {
    try {
      return new Blob([localStorage.getItem(activeSchema.keyName) || '']).size;
    } catch {
      return 0;
    }
  })();

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      {/* Header + Progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] to-[#7209b7] text-white flex items-center justify-center shrink-0">
            <Database size={19} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
            ذخیره‌سازی پایدار وضعیت‌ها (Persistence)
          </h3>
        </div>

        <div className="flex items-center gap-3 bg-[#faf4f8] dark:bg-[#250918] px-4 py-2 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
          <span className="text-xs font-black text-[#38040e] dark:text-white">پیشرفت:</span>
          <div className="w-28 h-2.5 rounded-full bg-white dark:bg-[#190510] overflow-hidden border border-[#ecd3e5] dark:border-[#590d22]">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full bg-gradient-to-r from-[#7209b7] to-[#f72585] transition-all duration-300"
            />
          </div>
          <span className="font-mono tabular-nums text-xs font-black text-[#f72585]">
            {completedCount}/{PERSIST_CHECKLIST.length} ({progressPct}%)
          </span>
        </div>
      </div>

      {/* Checklist Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PERSIST_CHECKLIST.map((item) => {
          const isChecked = Boolean(checkedMap[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`p-3.5 rounded-2xl border-2 text-right flex items-start gap-2.5 transition-all cursor-pointer ${
                isChecked
                  ? 'bg-[#fdf0f7] dark:bg-[#2b091f] border-[#f72585]'
                  : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22]'
              }`}
            >
              {isChecked ? (
                <CheckSquare size={17} className="text-[#f72585] shrink-0 mt-0.5" />
              ) : (
                <Square size={17} className="text-[#9e7d91] shrink-0 mt-0.5" />
              )}
              <span className="text-xs font-black text-[#38040e] dark:text-white leading-snug">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Schema Cards + Live Persistence Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Schema Architecture Map (6 Cols) */}
        <div className="lg:col-span-6 bg-[#faf4f8] dark:bg-[#250918] rounded-3xl p-5 border border-[#ecd3e5] dark:border-[#590d22] space-y-3">
          <div className="flex items-center justify-between text-xs font-black text-[#38040e] dark:text-white">
            <span className="flex items-center gap-1.5">
              <HardDrive size={15} className="text-[#7209b7]" />
              <span>اسکیمای کلیدهای ذخیره‌سازی سامانه</span>
            </span>
            <span className="font-mono text-[11px] text-[#f72585]">{liveByteSize} B فعال</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {APP_SCHEMAS.map((schema) => {
              const isSelected = schema.keyName === activeSchema.keyName;
              return (
                <button
                  key={schema.keyName}
                  type="button"
                  onClick={() => setSelectedSchemaKey(schema.keyName)}
                  className={`p-3 rounded-2xl border text-right transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-white dark:bg-[#1f0714] border-[#f72585] shadow-sm'
                      : 'bg-white/60 dark:bg-[#190510] border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  <div className="font-mono text-[11px] font-black text-[#7209b7] dark:text-[#f72585] truncate" dir="ltr">
                    {schema.keyName}
                  </div>
                  <div className="text-xs font-black text-[#38040e] dark:text-white truncate">
                    {schema.title}
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {schema.fields.map((f) => (
                      <span
                        key={f}
                        className="px-1.5 py-0.5 rounded-md bg-[#faf4f8] dark:bg-[#250918] font-mono text-[9px] font-bold text-[#6e5564] dark:text-[#d8b4cc]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Reload-Proof Sandbox (6 Cols) */}
        <div className="lg:col-span-6 bg-[#faf4f8] dark:bg-[#250918] rounded-3xl p-5 border border-[#ecd3e5] dark:border-[#590d22] space-y-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#38040e] dark:text-white">
              آزمایشگر زنده پایداری داده (Reload-Proof)
            </span>
            <button
              type="button"
              onClick={verifyFromBrowserStorage}
              className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[11px] font-black text-[#7209b7] dark:text-[#f72585] flex items-center gap-1 cursor-pointer hover:border-[#f72585]"
            >
              <RefreshCw size={12} />
              <span>بازخوانی از حافظه</span>
            </button>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="نام وضعیت تست (مثلاً تایید نسخه ۱۴۰)"
              className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-xs font-bold text-[#38040e] dark:text-white focus:outline-none focus:border-[#f72585]"
            />
            <button
              type="button"
              onClick={addSandboxRecord}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white text-xs font-black flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <PlusCircle size={14} />
              <span>ثبت پایدار</span>
            </button>
          </div>

          <div className="space-y-2">
            {sandboxRecords.map((rec) => (
              <div
                key={rec.id}
                className="p-2.5 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[10px] font-black text-[#f72585]">{rec.id}</span>
                  <span className="font-bold text-[#38040e] dark:text-white truncate">{rec.label}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
                    {rec.savedAt}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSandboxRecords((prev) => prev.filter((item) => item.id !== rec.id))
                    }
                    className="text-stone-400 hover:text-rose-600 cursor-pointer"
                    aria-label="حذف رکورد"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {reloadStatus && (
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900 flex items-center gap-2 text-[11px] font-black text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 size={14} className="shrink-0" />
              <span>{reloadStatus}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
