import React, { useState } from 'react';
import {
  User,
  PackageCheck,
  CheckCircle2,
  AlertCircle,
  Edit3,
  Save,
  ShieldCheck,
  Activity,
} from 'lucide-react';
import { PatientProfile, PrescriptionOrder } from '../types/pharmacy';

interface PatientDashboardProps {
  authToken: string;
  profile: PatientProfile;
  onUpdateProfile: (nextProfile: PatientProfile) => void;
  orders: PrescriptionOrder[];
  activeOrder?: PrescriptionOrder | null;
  onTrackOrder?: (order: PrescriptionOrder) => void;
  onOpenInstallment?: (order: PrescriptionOrder) => void;
  onGoToEstimator?: () => void;
  onGoToPrescription?: () => void;
}

/**
 * Dedicated Patient Profile Dashboard:
 * - Patient Health Summary KPIs
 * - Editable Profile & Health Insurance Management with Server Validation (`/api/profile/update`)
 */
export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  authToken,
  profile,
  onUpdateProfile,
  orders,
}) => {
  const myOrders = orders.filter((o) => o.patientCode === profile.patientCode);

  // Profile Edit state
  const [isEditing, setIsEditing] = useState(false);
  const [formState, setFormState] = useState<PatientProfile>(profile);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSavedToast, setProfileSavedToast] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const normalizeDigits = (val: string) => {
    const fa = '۰۱۲۳۴۵۶۷۸۹';
    const ar = '٠١٢٣٤٥٦٧٨٩';
    return val
      .replace(/[۰-۹]/g, (d) => String(fa.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String(ar.indexOf(d)));
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);
    setProfileSavedToast(false);

    const trimmedName = formState.fullName.trim();
    const normNat = normalizeDigits(formState.nationalId.trim());
    const normPhone = normalizeDigits(formState.phoneNumber.trim());

    // Client-side validation
    if (trimmedName.length < 3 || /\d/.test(trimmedName)) {
      setProfileError('نام و نام خانوادگی باید حداقل ۳ حرف باشد و نباید شامل عدد باشد.');
      return;
    }
    if (!/^\d{10}$/.test(normNat)) {
      setProfileError('کد ملی باید دقیقاً ۱۰ رقم عددی باشد (حروف وارد نکنید).');
      return;
    }
    if (!/^09\d{9}$/.test(normPhone)) {
      setProfileError('شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود (حروف وارد نکنید).');
      return;
    }
    if (!formState.neighborhood.trim()) {
      setProfileError('آدرس محله تفت نمی‌تواند خالی باشد.');
      return;
    }

    setIsSaving(true);
    try {
      const res = await fetch('/api/profile/update', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          fullName: trimmedName,
          nationalId: normNat,
          phoneNumber: normPhone,
          neighborhood: formState.neighborhood.trim(),
          insuranceType: formState.insuranceType,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setProfileError(data.error || 'خطا در اعتبارسنجی سرور');
        return;
      }

      onUpdateProfile({
        ...formState,
        ...data.profile,
      });
      setIsEditing(false);
      setProfileSavedToast(true);
      setTimeout(() => setProfileSavedToast(false), 3000);
    } catch {
      setProfileError('خطا در اتصال به سرور برای ذخیره پروفایل.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 text-right">
      {/* Top KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">کد محرمانه سلامت:</span>
            <strong className="text-2xl font-black font-mono text-[#7209b7] dark:text-[#f72585]">
              #{profile.patientCode}
            </strong>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] flex items-center justify-center">
            <ShieldCheck size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">تعداد کل نسخ ثبت‌شده:</span>
            <strong className="text-2xl font-black text-[#38040e] dark:text-white">
              {myOrders.length} سفارش
            </strong>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center">
            <PackageCheck size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">پوشش بیمه فعال:</span>
            <strong className="text-sm font-black text-[#590d22] dark:text-white mt-1 block">
              {profile.insuranceType === 'tamin'
                ? 'تأمین اجتماعی (۷۰٪)'
                : profile.insuranceType === 'salamat'
                ? 'بیمه سلامت همگانی'
                : 'تعرفه آزاد'}
            </strong>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#f3e5f5] dark:bg-[#2b091f] text-[#7209b7] flex items-center justify-center">
            <Activity size={24} />
          </div>
        </div>
      </div>

      {/* Profile Management */}
      <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <h3 className="text-base font-black text-[#38040e] dark:text-white flex items-center gap-2">
              <User size={18} className="text-[#7209b7]" />
              <span>مدیریت پروفایل و بیمه سلامت</span>
            </h3>
            {!isEditing && (
              <button
                onClick={() => {
                  setFormState(profile);
                  setIsEditing(true);
                  setProfileError(null);
                }}
                className="py-1.5 px-3 rounded-xl bg-[#faf4f8] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585] text-xs font-black flex items-center gap-1 cursor-pointer"
              >
                <Edit3 size={13} />
                <span>ویرایش</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
            <div>
              <label className="block font-black text-[#590d22] dark:text-white mb-1">نام و نام خانوادگی:</label>
              <input
                type="text"
                disabled={!isEditing}
                value={isEditing ? formState.fullName : profile.fullName}
                onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                className="w-full py-2.5 px-3 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-[#2b091f] dark:text-white font-bold disabled:opacity-75"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-black text-[#590d22] dark:text-white mb-1">کد ملی (۱۰ رقم):</label>
                <input
                  type="text"
                  dir="ltr"
                  disabled={!isEditing}
                  value={isEditing ? formState.nationalId : profile.nationalId}
                  onChange={(e) => setFormState({ ...formState, nationalId: e.target.value })}
                  className="w-full text-center font-mono py-2.5 px-3 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-[#2b091f] dark:text-white font-bold disabled:opacity-75"
                />
              </div>
              <div>
                <label className="block font-black text-[#590d22] dark:text-white mb-1">شماره همراه (۰۹...):</label>
                <input
                  type="text"
                  dir="ltr"
                  disabled={!isEditing}
                  value={isEditing ? formState.phoneNumber : profile.phoneNumber}
                  onChange={(e) => setFormState({ ...formState, phoneNumber: e.target.value })}
                  className="w-full text-center font-mono py-2.5 px-3 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-[#2b091f] dark:text-white font-bold disabled:opacity-75"
                />
              </div>
            </div>

            <div>
              <label className="block font-black text-[#590d22] dark:text-white mb-1">محله / آدرس در تفت:</label>
              <input
                type="text"
                disabled={!isEditing}
                value={isEditing ? formState.neighborhood : profile.neighborhood}
                onChange={(e) => setFormState({ ...formState, neighborhood: e.target.value })}
                className="w-full py-2.5 px-3 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-[#2b091f] dark:text-white font-bold disabled:opacity-75"
              />
            </div>

            <div>
              <label className="block font-black text-[#590d22] dark:text-white mb-1">بیمه پایه پیش‌فرض:</label>
              <select
                disabled={!isEditing}
                value={isEditing ? formState.insuranceType : profile.insuranceType}
                onChange={(e) =>
                  setFormState({ ...formState, insuranceType: e.target.value as PatientProfile['insuranceType'] })
                }
                className="w-full py-2.5 px-3 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-[#2b091f] dark:text-white font-bold disabled:opacity-75"
              >
                <option value="tamin">تأمین اجتماعی</option>
                <option value="salamat">بیمه سلامت همگانی</option>
                <option value="none">بدون بیمه (آزاد)</option>
              </select>
            </div>

            {profileError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 text-rose-800 dark:text-rose-200 font-bold flex items-center gap-2">
                <AlertCircle size={15} className="shrink-0" />
                <span>{profileError}</span>
              </div>
            )}

            {profileSavedToast && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 text-emerald-800 dark:text-emerald-200 font-bold flex items-center gap-2">
                <CheckCircle2 size={15} className="shrink-0" />
                <span>پروفایل با اعتبارسنجی سرور با موفقیت ذخیره شد.</span>
              </div>
            )}

            {isEditing && (
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white font-black flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save size={14} />
                  <span>{isSaving ? 'در حال بررسی...' : 'ذخیره تغییرات'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setProfileError(null);
                  }}
                  className="py-2.5 px-4 rounded-xl bg-stone-100 dark:bg-[#2b091f] text-[#590d22] dark:text-white font-bold cursor-pointer"
                >
                  انصراف
                </button>
              </div>
            )}
          </form>
      </div>
    </div>
  );
};
