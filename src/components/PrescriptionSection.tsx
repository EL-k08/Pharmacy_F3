import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  Camera, 
  Upload, 
  CheckCircle2, 
  Building2, 
  CreditCard, 
  Phone, 
  Clock, 
  ScanLine, 
  AlertCircle, 
  Table as TableIcon, 
  HelpCircle, 
  ChevronRight,
  Send,
  Eye,
  FileCheck,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Pharmacy, PrescriptionOrder, PrescriptionType, PaymentMethod, OcrResult } from '../types/pharmacy';
import { TAFT_PHARMACIES } from '../data/taftData';

interface PrescriptionSectionProps {
  patientCode: string;
  initialRxMode?: PrescriptionType;
  navigationNonce?: number;
  prefilledMedications?: import('../types/pharmacy').MedicationItem[] | null;
  prefilledTotal?: number | null;
  onClearPrefilled?: () => void;
  onOrderCreated: (newOrder: PrescriptionOrder, triggerInstallmentModal?: boolean) => void;
  onOpenInstallmentForOrder?: (order: PrescriptionOrder) => void;
  onNavigateToTracking?: () => void;
  onBackToEstimator?: () => void;
}

export const PrescriptionSection: React.FC<PrescriptionSectionProps> = ({
  patientCode,
  initialRxMode = 'electronic_code',
  navigationNonce = 0,
  prefilledMedications = null,
  prefilledTotal = null,
  onClearPrefilled,
  onOrderCreated,
  onOpenInstallmentForOrder,
  onNavigateToTracking,
  onBackToEstimator,
}) => {
  const isDirectPurchase = Boolean(prefilledMedications && prefilledMedications.length > 0);
  // Mode: electronic tracking code vs. paper image upload
  const [rxMode, setRxMode] = useState<PrescriptionType>(initialRxMode);

  useEffect(() => {
    setRxMode(initialRxMode);
  }, [initialRxMode, navigationNonce]);

  // Form states
  const [nationalId, setNationalId] = useState('4430541234');
  const [trackingCode, setTrackingCode] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('09131234567');
  const [pickupTime, setPickupTime] = useState('امروز - عصر (ساعت ۱۸ الی ۲۰)');
  
  // Selected Pharmacy - DEFAULT to Mahmoudi or first in list, NOT hardcoded Biuki!
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<string>('mahmoudi');
  const [showAllPharmacies, setShowAllPharmacies] = useState<boolean>(false);
  
  // Payment Preference
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('installment');

  // Image & OCR States (Requirement 4)
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isScanningOcr, setIsScanningOcr] = useState(false);
  const [ocrResult, setOcrResult] = useState<OcrResult | null>(null);
  const [ocrError, setOcrError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [errorKey, setErrorKey] = useState<number>(0);
  const [isValidatingSubmit, setIsValidatingSubmit] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const errorBannerRef = useRef<HTMLDivElement>(null);

  const showValidationError = (message: string) => {
    setFormError(message);
    setErrorKey((prev) => prev + 1);
    setTimeout(() => {
      errorBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 30);
  };

  // Success Message state declared above for isDirectPurchase awareness

  // Handle image upload and trigger real Ketab OCR
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setImagePreview(null);
      setOcrResult(null);
      setOcrError('فایل انتخاب‌شده یک تصویر معتبر نیست. لطفاً تصویر با فرمت JPG یا PNG انتخاب کنید.');
      e.target.value = '';
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setImagePreview(null);
      setOcrResult(null);
      setOcrError('حجم تصویر نباید بیشتر از ۱۵ مگابایت باشد.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setImagePreview(base64);
      setOcrError(null);
      await performOcr(base64, file.type);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const performOcr = async (base64Data: string, mimeType: string) => {
    setIsScanningOcr(true);
    setOcrResult(null);
    setOcrError(null);

    try {
      const res = await fetch('/api/ocr-prescription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64Data, mimeType }),
      });

      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.success || !json?.data) {
        throw new Error(
          json?.error || 'کیفیت تصویر برای استخراج متن کافی نیست. لطفاً تصویر واضح‌تری بارگذاری کنید.'
        );
      }

      setOcrResult({
        ...json.data,
        engine: json.engine || 'Vision OCR + پیش‌پردازش تصویر',
      });
    } catch (err: any) {
      setOcrResult(null);
      setOcrError(
        err?.message || 'خطا در پردازش تصویر نسخه. لطفاً تصویر واضح‌تری را مجدداً امتحان کنید.'
      );
    } finally {
      setIsScanningOcr(false);
    }
  };

  const normalizeDigits = (val: string) => {
    const fa = '۰۱۲۳۴۵۶۷۸۹';
    const ar = '٠١٢٣٤٥٦٧٨٩';
    return val
      .replace(/[۰-۹]/g, (d) => String(fa.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String(ar.indexOf(d)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const normNat = normalizeDigits(nationalId.trim());
    const normPhone = normalizeDigits(phoneNumber.trim());
    const normTrack = normalizeDigits(trackingCode.trim());

    const effectiveRxMode: PrescriptionType = isDirectPurchase ? 'direct_purchase' : rxMode;

    // Client-side validation (blocks letters in numeric fields)
    if (!isDirectPurchase && !/^\d{10}$/.test(normNat)) {
      showValidationError('خطای اعتبارسنجی: کد ملی بیمار باید دقیقاً ۱۰ رقم عددی باشد (ورود حروف مجاز نیست).');
      return;
    }

    if (!/^09\d{9}$/.test(normPhone)) {
      showValidationError('خطای اعتبارسنجی: شماره همراه باید ۱۱ رقم عددی و با ۰۹ شروع شود.');
      return;
    }

    if (!isDirectPurchase && effectiveRxMode === 'electronic_code' && !/^\d{4,10}$/.test(normTrack)) {
      showValidationError('خطای اعتبارسنجی: کد رهگیری نسخه الکترونیک باید ۴ تا ۱۰ رقم عددی باشد (حروف وارد نکنید).');
      return;
    }

    if (!isDirectPurchase && effectiveRxMode === 'paper_image' && ocrError) {
      showValidationError('تصویر نسخه بارگذاری‌شده کیفیت قابل قبول ندارد؛ لطفاً ابتدا تصویر واضح‌تری آپلود کنید.');
      return;
    }

    if (!isDirectPurchase && effectiveRxMode === 'paper_image' && !ocrResult) {
      showValidationError('لطفاً ابتدا تصویر نسخه را بارگذاری کنید تا متن آن به صورت خودکار استخراج شود.');
      return;
    }

    setIsValidatingSubmit(true);
    try {
      const valRes = await fetch('/api/validate/prescription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nationalId: normNat,
          phoneNumber: normPhone,
          trackingCode: isDirectPurchase ? undefined : normTrack,
          rxMode: effectiveRxMode,
          pharmacyId: selectedPharmacyId,
        }),
      });
      const valData = await valRes.json();
      if (!valRes.ok || !valData.success) {
        showValidationError(valData.error || 'خطای اعتبارسنجی اطلاعات در سرور.');
        return;
      }
      setFormError(null);
    } catch {
      // Proceed if offline validation already passed
      setFormError(null);
    } finally {
      setIsValidatingSubmit(false);
    }

    const selectedPharmacy = TAFT_PHARMACIES.find(p => p.id === selectedPharmacyId) || TAFT_PHARMACIES[0];
    const generatedTrackingCode = 'DFT-' + Math.floor(1000 + Math.random() * 9000);

    // Medication items: prioritize OCR result, then prefilled estimator cart, then default
    const items = ocrResult?.medications && ocrResult.medications.length > 0
      ? ocrResult.medications
      : prefilledMedications && prefilledMedications.length > 0
      ? prefilledMedications
      : [
          { name: 'داروی تجویز شده الکترونیک', dosage: 'دوز استاندارد', form: 'قرص/کپسول', quantity: 'دوره درمانی', instructions: 'طبق دستور پزشک', priceEstimate: 160000, inStock: true },
          { name: 'مکمل دارویی واجد شرایط', dosage: 'روزی یک عدد', form: 'کپسول', quantity: '۳۰ عدد', instructions: 'بعد از صبحانه', priceEstimate: 95000, inStock: true },
        ];

    const totalAmount = ocrResult?.estimatedTotal || prefilledTotal || 255000;
    const insuranceShare = Math.round(totalAmount * 0.65);
    const serviceFee = Math.min(18000, Math.round(totalAmount * 0.04));
    const patientShare = (totalAmount - insuranceShare) + serviceFee;

    const newOrder: PrescriptionOrder = {
      id: generatedTrackingCode,
      trackingCode: generatedTrackingCode,
      patientCode,
      patientPhone: normPhone,
      patientNationalId: normNat,
      pharmacyId: selectedPharmacy.id,
      pharmacyName: selectedPharmacy.name,
      type: effectiveRxMode,
      prescriptionCode: isDirectPurchase ? undefined : (normTrack || undefined),
      imageUrl: isDirectPurchase ? undefined : (imagePreview || undefined),
      pickupTime,
      paymentMethod,
      status: 'doctor_review',
      currentStepIndex: 1,
      createdAt: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      estimatedWaitMinutes: 2,
      items,
      finalAmount: totalAmount,
      insuranceShare,
      patientShare,
      installmentMonths: paymentMethod === 'installment' ? 4 : undefined,
      monthlyInstallment: paymentMethod === 'installment' ? Math.round(patientShare / 4) : undefined,
    };

    onOrderCreated(newOrder, false);
  };

  const selectedPharmacy = TAFT_PHARMACIES.find(p => p.id === selectedPharmacyId) || TAFT_PHARMACIES[0];

  return (
    <section id="core-rx" className={`${isDirectPurchase ? 'py-6' : 'py-10'} bg-white dark:bg-[#14030d] relative text-right rounded-3xl`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clean Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-[#38040e] dark:text-white">
            {isDirectPurchase ? 'ثبت سفارش داروخانه آنلاین' : 'ثبت نسخه پزشکی'}
          </h2>
        </div>

        {/* Prescription Box */}
        <div className="bg-[#FCF9F5] dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border-2 border-[#ecd3e5] dark:border-[#590d22]">
          
          {/* Mode Switcher (only shown when NOT buying directly from Drug Search cart) */}
          {!isDirectPurchase ? (
            <div className="flex flex-wrap gap-3 mb-8">
              <button
                type="button"
                onClick={() => setRxMode('electronic_code')}
                className={`flex-1 min-w-[200px] py-3.5 px-5 rounded-2xl font-black text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
                  rxMode === 'electronic_code'
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white shadow-lg shadow-[#590d22]/25 scale-[1.01]'
                    : 'bg-white dark:bg-[#2b091f] text-[#2b091f] dark:text-[#d8b4cc] border-2 border-[#ecd3e5] dark:border-[#590d22] hover:bg-[#f7eef7] dark:hover:bg-[#38040e]'
                }`}
              >
                <FileCheck size={18} />
                نسخه الکترونیکی
              </button>

              <button
                type="button"
                onClick={() => setRxMode('paper_image')}
                className={`flex-1 min-w-[200px] py-3.5 px-5 rounded-2xl font-black text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
                  rxMode === 'paper_image'
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white shadow-lg shadow-[#590d22]/25 scale-[1.01]'
                    : 'bg-white dark:bg-[#2b091f] text-[#2b091f] dark:text-[#d8b4cc] border-2 border-[#ecd3e5] dark:border-[#590d22] hover:bg-[#f7eef7] dark:hover:bg-[#38040e]'
                }`}
              >
                <Camera size={18} />
                تصویر نسخه کاغذی
              </button>
            </div>
          ) : (
            <div className="mb-8 p-5 rounded-2xl bg-gradient-to-l from-[#fdf0f7] to-white dark:from-[#2b091f] dark:to-[#1f0714] border-2 border-[#f72585]/40 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <h3 className="text-sm font-black text-[#38040e] dark:text-white">
                    خرید آنلاین بدون نیاز به نسخه ({(prefilledMedications || []).length} قلم)
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-black text-[#f72585]">
                    مبلغ برآوردی: {(prefilledTotal ?? 0).toLocaleString('fa-IR')} تومان
                  </span>
                  {onBackToEstimator ? (
                    <button
                      type="button"
                      onClick={onBackToEstimator}
                      className="text-[11px] font-bold text-[#7209b7] dark:text-[#e0b1cb] hover:underline cursor-pointer"
                    >
                      بازگشت به جستجوی دارو
                    </button>
                  ) : onClearPrefilled ? (
                    <button
                      type="button"
                      onClick={onClearPrefilled}
                      className="text-[11px] font-bold text-[#7209b7] dark:text-[#e0b1cb] hover:underline cursor-pointer"
                    >
                      بازگشت به ثبت نسخه
                    </button>
                  ) : null}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {(prefilledMedications || []).map((m, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-xs font-bold text-[#590d22] dark:text-[#f7eef7]"
                  >
                    {m.name} ({m.quantity})
                  </span>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* National Code & Tracking Code Fields (hidden for direct OTC purchase without prescription) */}
            {!isDirectPurchase && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-right">
              
              <div>
                <label className="block text-xs font-black text-[#38040e] dark:text-white mb-2 flex items-center gap-1.5">
                  <i className="fa-solid fa-id-card text-[#7209b7] dark:text-[#f72585]"></i>
                  کد ملی بیمار:
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  placeholder="مثال: ۴۴۳۰۵۴۱۲۳۴"
                  className="w-full text-center text-sm font-bold py-3.5 px-4 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-white dark:bg-[#2b091f] text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none focus:ring-4 focus:ring-[#7209b7]/10"
                />
              </div>

              {rxMode === 'electronic_code' ? (
                <div>
                  <label className="block text-xs font-black text-[#38040e] dark:text-white mb-2 flex items-center gap-1.5">
                    <i className="fa-solid fa-receipt text-[#f72585]"></i>
                    کد رهگیری نسخه الکترونیک:
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    placeholder="کد عددی ۵ یا ۶ رقمی پیامک‌شده از بیمه"
                    className="w-full text-center text-sm font-bold py-3.5 px-4 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-white dark:bg-[#2b091f] text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none focus:ring-4 focus:ring-[#7209b7]/10"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-black text-[#38040e] dark:text-white mb-2 flex items-center gap-1.5">
                    <ScanLine size={16} className="text-[#f72585]" />
                    موتور OCR پزشکی:
                  </label>
                  <div className="text-xs bg-[#fdf0f7] dark:bg-[#2b091f] p-3.5 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] text-[#590d22] dark:text-[#f72585] font-medium leading-relaxed">
                    تصویر را بارگذاری کنید؛ هوش مصنوعی نسخه را به صورت خودکار به متن و جدول اقلام دارویی تبدیل می‌کند.
                  </div>
                </div>
              )}

            </div>
            )}

            {/* DYNAMIC KETAB OCR IMAGE UPLOAD SECTION */}
            {!isDirectPurchase && rxMode === 'paper_image' && (
              <div className="space-y-4">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-3 border-dashed border-[#9d4edd] hover:border-[#f72585] rounded-3xl p-8 text-center bg-[#f7eef7]/70 dark:bg-[#2b091f]/70 hover:bg-[#fff0f5] dark:hover:bg-[#38040e]/70 cursor-pointer transition-all duration-300 relative group overflow-hidden"
                >
                  {isScanningOcr && (
                    <div className="absolute inset-0 bg-white/85 dark:bg-[#1f0714]/90 backdrop-blur-xs flex flex-col items-center justify-center z-10">
                      <div className="w-12 h-12 rounded-full border-4 border-[#7209b7] border-t-transparent animate-spin mb-3" />
                      <p className="text-sm font-black text-[#590d22] dark:text-[#f7eef7] animate-pulse">
                        در حال پیش‌پردازش تصویر (Grayscale، افزایش کنتراست، حذف نویز، بزرگ‌نمایی) و خوانش متون چاپی و دست‌نویس...
                      </p>
                    </div>
                  )}

                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-[#1f0714] shadow-md text-[#7209b7] group-hover:text-[#f72585] flex items-center justify-center mx-auto mb-3 transition-colors">
                    <Camera size={30} />
                  </div>
                  <h4 className="text-base font-black text-[#590d22] dark:text-white mb-1">
                    برای آپلود عکس نسخه کلیک کنید یا عکس را اینجا رها کنید
                  </h4>
                  <p className="text-xs text-[#6e5564] dark:text-[#d8b4cc]">
                    پشتیبانی از متون چاپی و دست‌نویس در تمام رنگ‌ها (مشکی، سبز، آبی، قرمز) همراه با پیش‌پردازش هوشمند تصویر
                  </p>
                </div>

                {/* OCR Error Banner (Low quality / blurry / unreadable / invalid image) */}
                {ocrError && !isScanningOcr && (
                  <div
                    role="alert"
                    className="bg-rose-50 dark:bg-rose-950/60 border-2 border-rose-500 rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in text-right"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                        <AlertCircle size={20} />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-sm font-black text-rose-900 dark:text-rose-100">
                          خطا در خوانش تصویر نسخه
                        </h5>
                        <p className="text-xs font-bold text-rose-800 dark:text-rose-200 leading-relaxed">
                          {ocrError}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shrink-0 flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Upload size={14} />
                      <span>انتخاب تصویر واضح‌تر</span>
                    </button>
                  </div>
                )}

                {/* Uploaded Image Preview & Real Enhanced Vision OCR Output */}
                {imagePreview && ocrResult && !ocrError && !isScanningOcr && (
                  <div className="bg-white dark:bg-[#2b091f] p-5 rounded-3xl border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-5 animate-fade-in text-right">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
                      <div className="flex items-center gap-2">
                        <TableIcon size={18} className="text-[#7209b7] dark:text-[#f72585]" />
                        <h5 className="text-sm font-black text-[#38040e] dark:text-white">
                          نتیجه استخراج هوشمند تصویر نسخه
                        </h5>
                      </div>
                      <span className="text-xs font-bold px-3 py-1 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 rounded-lg">
                        تشخیص موفقیت‌آمیز ✓
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                      {/* Image Thumbnail */}
                      <div className="md:col-span-4 rounded-2xl overflow-hidden border border-[#dfc2d7] dark:border-[#590d22] shadow-xs relative">
                        <img src={imagePreview} alt="پیش‌نمایش نسخه" className="w-full h-48 object-cover" />
                        <div className="p-2 bg-[#fdf0f7] dark:bg-[#1f0714] text-[11px] text-center font-bold text-[#590d22] dark:text-[#f7eef7]">
                          تصویر بارگذاری شده بیمار
                          {ocrResult.preprocessing && (
                            <span className="block text-[10px] font-medium text-[#7209b7] dark:text-[#e0b1cb] mt-0.5">
                              بهینه‌سازی تصویر: {ocrResult.preprocessing.processedWidth}×{ocrResult.preprocessing.processedHeight} پیکسل
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Extracted Line-by-Line Text with Type, Location & Ink Color */}
                      <div className="md:col-span-8 space-y-2">
                        <label className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">
                          متن استخراج‌شده خط‌به‌خط (چاپی و دست‌نویس در تمام رنگ‌ها):
                        </label>
                        <div className="bg-[#fcf9f5] dark:bg-[#1f0714] p-3.5 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] text-xs text-[#2b091f] dark:text-[#f7eef7] leading-relaxed whitespace-pre-line max-h-56 overflow-y-auto space-y-1.5">
                          {ocrResult.lines && ocrResult.lines.length > 0 ? (
                            ocrResult.lines.map((line) => (
                              <div
                                key={line.lineNumber}
                                className="flex flex-wrap items-center justify-between gap-2 py-1.5 border-b border-[#f3e5f0]/70 dark:border-[#590d22]/70 last:border-none"
                              >
                                <span className="font-bold leading-relaxed">{line.text}</span>
                                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                  {line.textType && (
                                    <span
                                      className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                                        line.textType === 'دست‌نویس'
                                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                          : line.textType === 'ترکیبی'
                                          ? 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                                          : 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300'
                                      }`}
                                    >
                                      {line.textType}
                                    </span>
                                  )}
                                  {line.location && (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#f7eef7] dark:bg-[#2b091f] text-[#590d22] dark:text-[#e0b1cb]">
                                      {line.location}
                                    </span>
                                  )}
                                  {line.inkColor && (
                                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] text-[#6e5564] dark:text-[#d8b4cc]">
                                      جوهر {line.inkColor}
                                    </span>
                                  )}
                                  <span className="text-[10px] font-mono text-[#7209b7] dark:text-[#f72585]">
                                    خط {line.lineNumber}
                                  </span>
                                </div>
                              </div>
                            ))
                          ) : (
                            <span>{ocrResult.rawText}</span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs font-bold text-[#7209b7] dark:text-[#f72585]">
                          {ocrResult.doctorName && <span>پزشک / مرکز: {ocrResult.doctorName}</span>}
                          {ocrResult.date && <span>تاریخ نسخه: {ocrResult.date}</span>}
                        </div>
                      </div>
                    </div>

                    {/* Structured Table of Medications: نام دارو | دوز | تعداد | نوع متن | محل در نسخه */}
                    <div className="space-y-2 pt-2">
                      <label className="text-xs font-black text-[#590d22] dark:text-white block">
                        جدول ساختاریافته اقلام استخراج‌شده از نسخه:
                      </label>
                      {ocrResult.medications && ocrResult.medications.length > 0 ? (
                        <div className="overflow-x-auto rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
                          <table className="w-full text-right text-xs">
                            <thead className="bg-[#f7eef7] dark:bg-[#1f0714] text-[#38040e] dark:text-white font-black border-b border-[#dfc2d7] dark:border-[#590d22]">
                              <tr>
                                <th className="p-3.5">نام دارو</th>
                                <th className="p-3.5">دوز</th>
                                <th className="p-3.5">تعداد</th>
                                <th className="p-3.5">نوع متن</th>
                                <th className="p-3.5">محل در نسخه</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22] bg-white dark:bg-[#2b091f]">
                              {ocrResult.medications.map((med, idx) => (
                                <tr key={idx} className="hover:bg-[#fcf9f5] dark:hover:bg-[#38040e]/40">
                                  <td className="p-3.5 font-black text-[#590d22] dark:text-white">{med.name}</td>
                                  <td className="p-3.5 font-bold text-[#2b091f] dark:text-[#f7eef7]">{med.dosage || '—'}</td>
                                  <td className="p-3.5 font-bold text-[#7209b7] dark:text-[#f72585]">{med.quantity || '—'}</td>
                                  <td className="p-3.5 font-bold text-[#2b091f] dark:text-[#f7eef7]">
                                    {med.textType || 'چاپی'}
                                  </td>
                                  <td className="p-3.5 font-medium text-[#6e5564] dark:text-[#d8b4cc]">
                                    {med.location || 'بدنه نسخه'}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs font-bold text-amber-900 dark:text-amber-200">
                          مورد دارویی مشخصی در خطوط استخراج‌شده تفکیک نشد.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Phone & Pickup Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-right">
              <div>
                <label className="block text-xs font-black text-[#38040e] dark:text-white mb-2 flex items-center gap-1.5">
                  <Phone size={15} className="text-[#7209b7] dark:text-[#f72585]" />
                  شماره همراه بیمار:
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="مثال: ۰۹۱۳۱۲۳۴۵۶۷"
                  className="w-full text-center text-sm font-bold py-3.5 px-4 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-white dark:bg-[#2b091f] text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#38040e] dark:text-white mb-2 flex items-center gap-1.5">
                  <Clock size={15} className="text-[#f72585]" />
                  زمان ترجیحی شما برای تحویل در باجه:
                </label>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full text-sm font-bold py-3.5 px-4 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-white dark:bg-[#2b091f] text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none"
                >
                  <option value="فوری (در کوتاه‌ترین زمان ممکن - آماده ظرف چند دقیقه)">فوری (در کوتاه‌ترین زمان ممکن)</option>
                  <option value="امروز - عصر (ساعت ۱۸ الی ۲۰)">امروز - عصر (ساعت ۱۸ الی ۲۰)</option>
                  <option value="امروز - شب (ساعت ۲۰ الی ۲۲)">امروز - شب (ساعت ۲۰ الی ۲۲)</option>
                  <option value="فردا - صبح (ساعت ۹ الی ۱۲)">فردا - صبح (ساعت ۹ الی ۱۲)</option>
                </select>
              </div>
            </div>

            {/* PHARMACY SELECTOR (Requirement 2 - User selection, NEVER hardcoded Biuki!) */}
            <div className="text-right pt-2">
              <label className="block text-xs font-black text-[#38040e] dark:text-white mb-3 flex items-center gap-2">
                <Building2 size={16} className="text-[#f72585]" />
                داروخانه همکار موردنظر خود را جهت آماده‌سازی انتخاب کنید:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {(showAllPharmacies ? TAFT_PHARMACIES : TAFT_PHARMACIES.slice(0, 4)).map((pharmacy) => {
                  const isSelected = selectedPharmacyId === pharmacy.id;
                  return (
                    <div
                      key={pharmacy.id}
                      onClick={() => setSelectedPharmacyId(pharmacy.id)}
                      className={`cursor-pointer rounded-2xl p-4 border-2 transition-all duration-200 relative ${
                        isSelected
                          ? 'bg-white dark:bg-[#2b091f] border-[#f72585] shadow-lg shadow-[#f72585]/15 scale-[1.02]'
                          : 'bg-[#faf4f8] dark:bg-[#250918]/60 border-[#ecd3e5] dark:border-[#590d22] hover:bg-white dark:hover:bg-[#2b091f] hover:border-[#dfc2d7]'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-[#f72585] text-white' : 'bg-white dark:bg-[#1f0714] text-[#7209b7] dark:text-[#f72585] border border-[#dfc2d7] dark:border-[#590d22]'
                        }`}>
                          <i className="fa-solid fa-mortar-pestle text-sm"></i>
                        </div>
                        <div className="min-w-0">
                          <h6 className="text-xs font-black text-[#38040e] dark:text-white truncate">{pharmacy.name}</h6>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] line-clamp-2 leading-relaxed mb-2">
                        {pharmacy.address}
                      </p>
                      <div className="flex items-center justify-between text-[10px] pt-2 border-t border-[#f3e5f0] dark:border-[#590d22]">
                        <span className="font-bold text-[#7209b7] dark:text-[#f72585]">{pharmacy.hours}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {TAFT_PHARMACIES.length > 4 && (
                <div className="mt-3 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllPharmacies((prev) => !prev)}
                    className="px-4 py-2 rounded-xl border border-[#e0b1cb] dark:border-[#7209b7] bg-[#fdf0f7] dark:bg-[#2b091f] text-xs font-black text-[#7209b7] dark:text-[#f72585] hover:bg-[#7209b7] hover:text-white transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {showAllPharmacies
                        ? 'نمایش کمتر (۴ داروخانه برتر)'
                        : `مشاهده همه داروخانه‌ها (${TAFT_PHARMACIES.length})`}
                    </span>
                    {showAllPharmacies ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>
              )}
            </div>

            {/* PAYMENT METHOD SELECTOR (Requirement 3) */}
            <div className="text-right pt-2">
              <label className="block text-xs font-black text-[#38040e] dark:text-white mb-2 flex items-center gap-2">
                <CreditCard size={16} className="text-[#7209b7] dark:text-[#f72585]" />
                شیوه تسویه و پرداخت هزینه دارو:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div
                  onClick={() => setPaymentMethod('installment')}
                  className={`cursor-pointer rounded-2xl p-4 border-2 text-right transition-all ${
                    paymentMethod === 'installment'
                      ? 'bg-white dark:bg-[#2b091f] border-[#7209b7] dark:border-[#f72585] shadow-md ring-2 ring-[#7209b7]/20'
                      : 'bg-[#faf4f8] dark:bg-[#250918]/60 border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  <span className="text-xs font-black text-[#7209b7] dark:text-[#f72585] block mb-1">پرداخت اقساطی سلامت</span>
                  <p className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                    تنظیم اقساط ۲ تا ۱۲ ماهه پس از مشاهده فاکتور نهایی در پنل داروخانه (بدون ضامن)
                  </p>
                </div>

                <div
                  onClick={() => setPaymentMethod('online')}
                  className={`cursor-pointer rounded-2xl p-4 border-2 text-right transition-all ${
                    paymentMethod === 'online'
                      ? 'bg-white dark:bg-[#2b091f] border-[#7209b7] dark:border-[#f72585] shadow-md ring-2 ring-[#7209b7]/20'
                      : 'bg-[#faf4f8] dark:bg-[#250918]/60 border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  <span className="text-xs font-black text-[#590d22] dark:text-white block mb-1">پرداخت آنلاین نقدی</span>
                  <p className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                    تسویه مستقیم از طریق کلیه کارت‌های عضو شتاب پس از صدور پیش‌فاکتور شفاف
                  </p>
                </div>

                <div
                  onClick={() => setPaymentMethod('counter')}
                  className={`cursor-pointer rounded-2xl p-4 border-2 text-right transition-all ${
                    paymentMethod === 'counter'
                      ? 'bg-white dark:bg-[#2b091f] border-[#7209b7] dark:border-[#f72585] shadow-md ring-2 ring-[#7209b7]/20'
                      : 'bg-[#faf4f8] dark:bg-[#250918]/60 border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  <span className="text-xs font-black text-[#590d22] dark:text-white block mb-1">تسویه حضوری در باجه</span>
                  <p className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] leading-relaxed">
                    پرداخت پای کارتخوان اختصاصی هنگام دریافت بسته در داروخانه تفت
                  </p>
                </div>
              </div>
            </div>

            {/* Inline Validation Error Banner (re-mounts and shakes/flashes on every error submit) */}
            {formError && (
              <div
                key={errorKey}
                ref={errorBannerRef}
                role="alert"
                className="animate-validation-shake p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/70 border-2 border-rose-500 dark:border-rose-500 text-rose-900 dark:text-rose-100 text-xs sm:text-sm font-black flex items-center gap-3 shadow-md"
              >
                <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <AlertCircle size={18} />
                </div>
                <span className="leading-relaxed">{formError}</span>
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                disabled={isValidatingSubmit}
                className="w-full sm:max-w-md mx-auto py-4 px-8 rounded-full bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] hover:opacity-95 disabled:opacity-60 text-white font-black text-sm sm:text-base shadow-xl shadow-[#590d22]/25 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>
                  {isValidatingSubmit
                    ? 'در حال اعتبارسنجی...'
                    : isDirectPurchase
                    ? 'ثبت نهایی سفارش در داروخانه آنلاین'
                    : 'ثبت نسخه'}
                </span>
                <Send size={18} className="rotate-45" />
              </button>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
};
