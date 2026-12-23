import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  User,
  Store,
  Crown,
  Lock,
  Smartphone,
  AlertCircle,
  ArrowRight,
  LogIn,
  Eye,
  EyeOff,
  MessageSquare,
  Timer,
  RefreshCw,
  X,
} from 'lucide-react';
import { AuthSession, UserRole } from '../types/pharmacy';
import { TAFT_PHARMACIES } from '../data/taftData';

interface DemoLoginProps {
  onLoginSuccess: (session: AuthSession) => void;
  onBackToHome: () => void;
  lang?: 'fa' | 'en';
}

const ROLE_OPTIONS: { role: UserRole; label: string; icon: React.ElementType }[] = [
  { role: 'patient', label: 'کاربر / بیمار', icon: User },
  { role: 'pharmacy', label: 'داروخانه', icon: Store },
  { role: 'admin', label: 'مدیر کل', icon: Crown },
];

const REMEMBER_LOGIN_KEY = 'taft_remember_login';
const REMEMBERED_ACCOUNTS_KEY = 'taft_remembered_accounts';

interface SavedAccount {
  phoneNumber: string;
  password: string;
  role: UserRole;
  pharmacyId?: string;
}

const normalizeDigitsHelper = (val: string) => {
  const fa = '۰۱۲۳۴۵۶۷۸۹';
  const ar = '٠١٢٣٤٥٦٧٨٩';
  return val
    .replace(/[۰-۹]/g, (d) => String(fa.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ar.indexOf(d)));
};

function loadSavedAccounts(): SavedAccount[] {
  const list: SavedAccount[] = [];
  const pushUnique = (entry: SavedAccount) => {
    const normPhone = normalizeDigitsHelper(entry.phoneNumber.trim());
    if (!normPhone || !entry.password.trim()) return;
    if (!list.some((item) => normalizeDigitsHelper(item.phoneNumber.trim()) === normPhone && item.role === entry.role)) {
      list.push({ ...entry, phoneNumber: normPhone, password: entry.password.trim() });
    }
  };

  try {
    const rawList = localStorage.getItem(REMEMBERED_ACCOUNTS_KEY);
    if (rawList) {
      const parsed = JSON.parse(rawList);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (item && typeof item.phoneNumber === 'string' && typeof item.password === 'string') {
            const savedRole: UserRole =
              item.role === 'pharmacy' || item.role === 'admin' ? item.role : 'patient';
            pushUnique({
              phoneNumber: item.phoneNumber,
              password: item.password,
              role: savedRole,
              pharmacyId: typeof item.pharmacyId === 'string' ? item.pharmacyId : undefined,
            });
          }
        }
      }
    }
  } catch {
    // Ignore storage errors
  }

  // Migrate legacy single saved entry if present
  try {
    const raw = localStorage.getItem(REMEMBER_LOGIN_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.phoneNumber === 'string' && typeof parsed.password === 'string') {
        const savedRole: UserRole =
          parsed.role === 'pharmacy' || parsed.role === 'admin' ? parsed.role : 'patient';
        pushUnique({
          phoneNumber: parsed.phoneNumber,
          password: parsed.password,
          role: savedRole,
          pharmacyId: typeof parsed.pharmacyId === 'string' ? parsed.pharmacyId : undefined,
        });
      }
    }
  } catch {
    // Ignore storage errors
  }

  return list;
}

function persistSavedAccounts(accounts: SavedAccount[]) {
  try {
    localStorage.setItem(REMEMBERED_ACCOUNTS_KEY, JSON.stringify(accounts));
    if (accounts.length > 0) {
      localStorage.setItem(REMEMBER_LOGIN_KEY, JSON.stringify(accounts[0]));
    } else {
      localStorage.removeItem(REMEMBER_LOGIN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export const DemoLogin: React.FC<DemoLoginProps> = ({
  onLoginSuccess,
  onBackToHome,
  lang = 'fa',
}) => {
  const initialAccounts = loadSavedAccounts();
  const initialSaved = initialAccounts[0] || {
    phoneNumber: '',
    password: '',
    role: 'patient' as UserRole,
    pharmacyId: undefined,
  };
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialSaved.role);
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<string>(
    initialSaved.pharmacyId || TAFT_PHARMACIES[0].id
  );

  const [phoneNumber, setPhoneNumber] = useState<string>(initialSaved.phoneNumber);
  const [password, setPassword] = useState<string>(initialSaved.password);
  const [rememberMe, setRememberMe] = useState<boolean>(initialAccounts.length > 0);
  const [savedAccounts, setSavedAccounts] = useState<SavedAccount[]>(initialAccounts);
  const [otpCode, setOtpCode] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const [challengeId, setChallengeId] = useState<string>('');
  const [otpPreview, setOtpPreview] = useState<string>('');
  const [maskedPhone, setMaskedPhone] = useState<string>('');
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (step !== 'otp' || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [step, secondsLeft]);

  const normalizeDigits = (val: string) => {
    const fa = '۰۱۲۳۴۵۶۷۸۹';
    const ar = '٠١٢٣٤٥٦٧٨٩';
    return val
      .replace(/[۰-۹]/g, (d) => String(fa.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String(ar.indexOf(d)));
  };

  const validateCredentials = (): string | null => {
    const normPhone = normalizeDigits(phoneNumber.trim());
    const trimmedPass = password.trim();

    if (!normPhone) {
      return lang === 'fa' ? 'شماره موبایل نمی‌تواند خالی باشد.' : 'Mobile number is required.';
    }
    if (!/^09\d{9}$/.test(normPhone)) {
      return lang === 'fa'
        ? 'شماره موبایل باید ۱۱ رقم عددی و با ۰۹ شروع شود (ورود حروف مجاز نیست).'
        : 'Mobile must be 11 numeric digits starting with 09.';
    }
    if (!trimmedPass || trimmedPass.length < 6) {
      return lang === 'fa'
        ? 'رمز عبور باید حداقل ۶ کاراکتر باشد.'
        : 'Password must be at least 6 characters.';
    }
    if (!(/[A-Za-z]/.test(trimmedPass) && /\d/.test(trimmedPass))) {
      return lang === 'fa'
        ? 'رمز عبور باید ترکیبی از حروف انگلیسی و عدد باشد.'
        : 'Password must combine English letters and numbers.';
    }
    return null;
  };

  const matchedSavedAccount = savedAccounts.find(
    (acc) =>
      normalizeDigitsHelper(acc.phoneNumber) === normalizeDigits(phoneNumber.trim()) &&
      acc.password === password.trim()
  );

  const isDirectLoginReady = Boolean(matchedSavedAccount);

  const upsertSavedAccount = (entry: SavedAccount) => {
    const normPhone = normalizeDigits(entry.phoneNumber.trim());
    const next = [
      { ...entry, phoneNumber: normPhone, password: entry.password.trim() },
      ...savedAccounts.filter(
        (acc) => !(normalizeDigits(acc.phoneNumber) === normPhone && acc.role === entry.role)
      ),
    ];
    setSavedAccounts(next);
    persistSavedAccounts(next);
  };

  const removeSavedAccount = (target: SavedAccount) => {
    const normPhone = normalizeDigits(target.phoneNumber);
    const next = savedAccounts.filter(
      (acc) => !(normalizeDigits(acc.phoneNumber) === normPhone && acc.role === target.role)
    );
    setSavedAccounts(next);
    persistSavedAccounts(next);
  };

  const handleDirectLogin = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/direct-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: selectedRole,
          pharmacyId: selectedRole === 'pharmacy' ? selectedPharmacyId : undefined,
          phoneNumber: normalizeDigits(phoneNumber.trim()),
          password: password.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setValidationError(data.error || 'خطا در ورود مستقیم به سامانه.');
        return;
      }
      if (rememberMe) {
        upsertSavedAccount({
          phoneNumber: phoneNumber.trim(),
          password: password.trim(),
          role: selectedRole,
          pharmacyId: selectedRole === 'pharmacy' ? selectedPharmacyId : undefined,
        });
      } else if (matchedSavedAccount) {
        removeSavedAccount(matchedSavedAccount);
      }
      onLoginSuccess(data.session);
    } catch {
      setValidationError('خطا در ارتباط با سرور احراز هویت.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRequestOtp = async (e?: React.FormEvent, forceOtp = false) => {
    if (e) e.preventDefault();
    setValidationError(null);

    const err = validateCredentials();
    if (err) {
      setValidationError(err);
      return;
    }

    // If credentials were previously saved via "مرا به خاطر بسپار" and still match, skip OTP and enter directly
    if (!forceOtp && isDirectLoginReady) {
      await handleDirectLogin();
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: selectedRole,
          pharmacyId: selectedRole === 'pharmacy' ? selectedPharmacyId : undefined,
          phoneNumber: phoneNumber.trim(),
          password: password.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setValidationError(data.error || 'خطا در ارسال کد تایید.');
        return;
      }

      if (!rememberMe && matchedSavedAccount) {
        removeSavedAccount(matchedSavedAccount);
      }

      setChallengeId(data.challengeId);
      setOtpPreview(data.otpPreview);
      setMaskedPhone(data.maskedPhone);
      setSecondsLeft(data.expiresInSeconds || 120);
      setOtpCode(''); // Ensure OTP box always starts completely empty
      setStep('otp');
    } catch {
      setValidationError('خطا در ارتباط با سرور احراز هویت.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const normOtp = normalizeDigits(otpCode.trim());
    if (!/^\d{6}$/.test(normOtp)) {
      setValidationError('کد تایید پیامکی باید دقیقاً ۶ رقم عددی باشد.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeId,
          otp: normOtp,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setValidationError(data.error || 'کد تایید معتبر نیست.');
        return;
      }

      if (rememberMe) {
        upsertSavedAccount({
          phoneNumber: phoneNumber.trim(),
          password: password.trim(),
          role: selectedRole,
          pharmacyId: selectedRole === 'pharmacy' ? selectedPharmacyId : undefined,
        });
      } else {
        removeSavedAccount({
          phoneNumber: phoneNumber.trim(),
          password: password.trim(),
          role: selectedRole,
          pharmacyId: selectedRole === 'pharmacy' ? selectedPharmacyId : undefined,
        });
      }

      onLoginSuccess(data.session);
    } catch {
      setValidationError('خطا در ارتباط با سرور احراز هویت.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="py-10 px-4 sm:px-6 max-w-lg mx-auto text-right">
      {/* Compact Header Action */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#590d22] to-[#7209b7] text-white flex items-center justify-center shadow-md">
            <ShieldCheck size={20} />
          </div>
          <h2 className="text-base sm:text-lg font-black text-[#38040e] dark:text-white">
            {lang === 'fa' ? 'ورود به سامانه نسخه‌یار تفت' : 'NoskheYar Taft Sign In'}
          </h2>
        </div>

        <button
          type="button"
          onClick={onBackToHome}
          className="py-2 px-3.5 rounded-xl bg-white dark:bg-[#1f0714] text-xs font-black text-[#590d22] dark:text-[#f72585] border border-[#e0b1cb] dark:border-[#7209b7] flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
        >
          <ArrowRight size={14} />
          <span>{lang === 'fa' ? 'صفحه اصلی' : 'Home'}</span>
        </button>
      </div>

      {/* Main Clean Auth Card */}
      <div className="bg-white dark:bg-[#160510] rounded-[28px] p-6 sm:p-8 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-xl space-y-6">
        {step === 'credentials' ? (
          <form onSubmit={handleRequestOtp} className="space-y-5" autoComplete="off">
            <div className="text-center pb-2 border-b border-[#f3e5f0] dark:border-[#590d22]">
              <h3 className="text-lg font-black text-[#38040e] dark:text-white">
                {lang === 'fa' ? 'ورود به حساب کاربری' : 'Account Sign In'}
              </h3>
            </div>

            {/* Clean Role Selector Tabs */}
            <div className="grid grid-cols-3 gap-2">
              {ROLE_OPTIONS.map((item) => {
                const IconComp = item.icon;
                const isSelected = selectedRole === item.role;
                return (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => {
                      setSelectedRole(item.role);
                      setValidationError(null);
                    }}
                    className={`py-2.5 px-2 rounded-xl border-2 text-xs font-black flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#590d22] to-[#7209b7] text-white border-transparent shadow-md'
                        : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                    }`}
                  >
                    <IconComp size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Pharmacy Picker (only when pharmacy role is selected) */}
            {selectedRole === 'pharmacy' && (
              <div>
                <label className="block text-xs font-black text-[#38040e] dark:text-white mb-1.5 flex items-center gap-1.5">
                  <Store size={14} className="text-[#f72585]" />
                  <span>انتخاب داروخانه:</span>
                </label>
                <select
                  value={selectedPharmacyId}
                  onChange={(e) => setSelectedPharmacyId(e.target.value)}
                  className="w-full py-3 px-4 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-xs font-bold text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none"
                >
                  {TAFT_PHARMACIES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Saved Accounts Quick Select Chips */}
            {savedAccounts.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc] block">
                  شماره‌های ذخیره‌شده (ورود مستقیم بدون پیامک):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {savedAccounts.map((acc) => {
                    const isSelected =
                      normalizeDigits(phoneNumber.trim()) === normalizeDigits(acc.phoneNumber) &&
                      selectedRole === acc.role;
                    const roleLabel =
                      acc.role === 'pharmacy' ? 'داروخانه' : acc.role === 'admin' ? 'مدیر' : 'بیمار';
                    return (
                      <div
                        key={`${acc.role}-${acc.phoneNumber}`}
                        className={`inline-flex items-center gap-1 rounded-xl border text-[11px] font-bold transition-all ${
                          isSelected
                            ? 'bg-[#fdf0f7] dark:bg-[#38040e] border-[#f72585] text-[#590d22] dark:text-white'
                            : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22] text-[#6e5564] dark:text-[#d8b4cc]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setPhoneNumber(acc.phoneNumber);
                            setPassword(acc.password);
                            setSelectedRole(acc.role);
                            if (acc.pharmacyId) setSelectedPharmacyId(acc.pharmacyId);
                            setRememberMe(true);
                            setValidationError(null);
                          }}
                          className="px-2.5 py-1.5 flex items-center gap-1.5 cursor-pointer"
                        >
                          <span className="font-mono" dir="ltr">{acc.phoneNumber}</span>
                          <span className="text-[10px] text-[#7209b7] dark:text-[#f72585]">({roleLabel})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeSavedAccount(acc)}
                          className="pl-2 pr-0.5 py-1.5 text-stone-400 hover:text-rose-600 cursor-pointer"
                          title="حذف از ذخیره‌شده‌ها"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Empty Mobile Input */}
            <div>
              <label className="block text-xs font-black text-[#38040e] dark:text-white mb-1.5 flex items-center gap-1.5">
                <Smartphone size={14} className="text-[#7209b7] dark:text-[#f72585]" />
                <span>شماره موبایل:</span>
              </label>
              <input
                type="tel"
                name="taft_mobile_entry"
                dir="ltr"
                autoComplete="off"
                data-lpignore="true"
                data-form-type="other"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="09xxxxxxxxx"
                className="w-full text-center font-mono text-sm font-bold py-3 px-4 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none"
              />
            </div>

              {/* Password Input */}
            <div>
              <label className="block text-xs font-black text-[#38040e] dark:text-white mb-1.5 flex items-center gap-1.5">
                <Lock size={14} className="text-[#f72585]" />
                <span>گذرواژه:</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="taft_pass_entry"
                  dir="ltr"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="••••••••"
                  className="w-full text-center font-mono text-sm font-bold py-3 px-11 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#f72585] cursor-pointer"
                  aria-label="نمایش گذرواژه"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <label className="flex items-center gap-2.5 text-xs font-bold text-[#38040e] dark:text-[#e0b1cb] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setRememberMe(checked);
                  if (!checked && matchedSavedAccount) {
                    removeSavedAccount(matchedSavedAccount);
                  }
                }}
                className="w-4 h-4 rounded border-[#dfc2d7] accent-[#7209b7] cursor-pointer"
              />
              <span>ذخیره شماره موبایل و رمز عبور (مرا به خاطر بسپار)</span>
            </label>

            {validationError && (
              <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-200 text-xs font-bold flex items-start gap-2">
                <AlertCircle size={16} className="shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <span>{validationError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] hover:opacity-95 disabled:opacity-60 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {isDirectLoginReady ? <LogIn size={17} /> : <MessageSquare size={17} />}
              <span>
                {isSubmitting
                  ? isDirectLoginReady
                    ? 'در حال ورود...'
                    : 'در حال ارسال کد...'
                  : isDirectLoginReady
                  ? 'ورود'
                  : 'دریافت کد تایید'}
              </span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-5 animate-fade-in" autoComplete="off">
            <div className="text-center pb-2 border-b border-[#f3e5f0] dark:border-[#590d22]">
              <h3 className="text-lg font-black text-[#38040e] dark:text-white">
                تایید کد یک‌بارمصرف
              </h3>
              <span className="text-xs font-mono text-[#6e5564] dark:text-[#d8b4cc] block mt-1" dir="ltr">
                {maskedPhone}
              </span>
            </div>

            {/* Simulated SMS Notification Toast */}
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <MessageSquare size={15} />
                </div>
                <div className="text-xs">
                  <span className="text-emerald-900 dark:text-emerald-200 font-bold block">
                    پیامک حاوی کد تایید ارسال شد:
                  </span>
                  <strong className="font-mono text-sm tracking-widest text-emerald-700 dark:text-emerald-300">
                    {otpPreview}
                  </strong>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs font-mono font-black text-emerald-800 dark:text-emerald-300">
                <Timer size={14} />
                <span>{formatTimer(secondsLeft)}</span>
              </div>
            </div>

            {/* Empty 6-Digit OTP Input */}
            <div>
              <label className="block text-xs font-black text-[#38040e] dark:text-white mb-1.5">
                کد ۶ رقمی دریافتی را وارد کنید:
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                dir="ltr"
                autoComplete="one-time-code"
                value={otpCode}
                onChange={(e) => {
                  setOtpCode(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="------"
                className="w-full text-center font-mono text-xl tracking-[0.5em] font-black py-3.5 px-4 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none"
              />
            </div>

            {validationError && (
              <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-200 text-xs font-bold flex items-start gap-2">
                <AlertCircle size={16} className="shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <span>{validationError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || secondsLeft === 0}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] hover:opacity-95 disabled:opacity-60 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <LogIn size={17} />
              <span>{isSubmitting ? 'در حال بررسی...' : 'تایید و ورود به پنل'}</span>
            </button>

            <div className="flex items-center justify-between pt-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setStep('credentials');
                  setOtpCode('');
                  setValidationError(null);
                }}
                className="font-bold text-[#6e5564] dark:text-[#d8b4cc] hover:text-[#f72585] cursor-pointer"
              >
                ویرایش شماره / نقش
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleRequestOtp(undefined, true)}
                className="font-black text-[#7209b7] dark:text-[#f72585] flex items-center gap-1 hover:opacity-80 cursor-pointer"
              >
                <RefreshCw size={13} />
                <span>ارسال مجدد کد</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
