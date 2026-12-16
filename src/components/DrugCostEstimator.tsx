import React, { useState, useEffect } from 'react';
import {
  Search,
  Calculator,
  Plus,
  Minus,
  Trash2,
  AlertCircle,
  ShoppingCart,
  Sparkles,
  ArrowLeft,
  Pill,
  Truck,
  Store,
  SearchX,
  HeartPulse,
  Sparkle,
  Stethoscope,
  LayoutGrid,
} from 'lucide-react';
import { CartDrugItem, DrugCatalogItem, MedicationItem } from '../types/pharmacy';
import { TAFT_DRUG_CATALOG } from '../data/phase2Data';

interface DrugCostEstimatorProps {
  onTransferToPrescription: (medications: MedicationItem[], estimatedTotal: number) => void;
}

/**
 * Interactive Online Drug Search + Live Prescription Cost Estimator & Cart.
 * Connects to `/api/drugs/search` with client+server validation and includes
 * transparent revenue model fees (Service Fee, Delivery vs Express Counter) and Empty States.
 */
export const DrugCostEstimator: React.FC<DrugCostEstimatorProps> = ({
  onTransferToPrescription,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSection, setActiveSection] = useState<'all' | 'medications' | 'hygiene' | 'supplements' | 'equipment'>('all');
  const [searchResults, setSearchResults] = useState<DrugCatalogItem[]>(TAFT_DRUG_CATALOG);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  const [cart, setCart] = useState<CartDrugItem[]>([]);
  const [insuranceType, setInsuranceType] = useState<'tamin' | 'salamat' | 'none'>('tamin');
  const [deliveryMode, setDeliveryMode] = useState<'express_counter' | 'local_courier'>('express_counter');

  const STORE_SECTIONS: {
    id: 'all' | 'medications' | 'hygiene' | 'supplements' | 'equipment';
    label: string;
    icon: React.ElementType;
  }[] = [
    { id: 'all', label: 'همه اقلام', icon: LayoutGrid },
    { id: 'medications', label: 'اقلام دارویی', icon: Pill },
    { id: 'hygiene', label: 'لوازم بهداشتی و پوست', icon: Sparkle },
    { id: 'supplements', label: 'مکمل و ویتامین', icon: HeartPulse },
    { id: 'equipment', label: 'تجهیزات پزشکی', icon: Stethoscope },
  ];

  const sectionCounts = {
    all: searchResults.length,
    medications: searchResults.filter((d) => (d.section || 'medications') === 'medications').length,
    hygiene: searchResults.filter((d) => d.section === 'hygiene').length,
    supplements: searchResults.filter((d) => d.section === 'supplements').length,
    equipment: searchResults.filter((d) => d.section === 'equipment').length,
  };

  const displayedResults =
    activeSection === 'all'
      ? searchResults
      : searchResults.filter((d) => (d.section || 'medications') === activeSection);

  // Query server `/api/drugs/search` with validation
  useEffect(() => {
    const controller = new AbortController();
    const trimmed = searchQuery.trim();

    // Client-side validation: forbid pure numbers or dangerous symbols
    if (/[<>{};$]/.test(trimmed)) {
      setSearchError('کاراکترهای غیرمجاز در جستجو مجاز نیست.');
      return;
    }
    const normDigits = trimmed
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
    if (normDigits && /^\d+$/.test(normDigits)) {
      setSearchError('برای جستجوی دارو، نام فارسی یا لاتین دارو را با حروف وارد کنید (عددِ تنها معتبر نیست).');
      setSearchResults([]);
      return;
    }

    setSearchError(null);
    const timeout = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/drugs/search?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        if (!res.ok) {
          setSearchError(data.error || 'خطا در اعتبارسنجی جستجو');
          setSearchResults([]);
        } else {
          setSearchResults(data.items || []);
        }
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          // Local fallback filter if network transient
          const lower = trimmed.toLowerCase();
          setSearchResults(
            TAFT_DRUG_CATALOG.filter(
              (item) =>
                item.brandNameFa.includes(trimmed) ||
                item.genericNameEn.toLowerCase().includes(lower) ||
                item.category.includes(trimmed)
            )
          );
        }
      } finally {
        setIsSearching(false);
      }
    }, 200);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [searchQuery]);

  const addToCart = (drug: DrugCatalogItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.drug.id === drug.id);
      if (existing) {
        return prev.map((c) => (c.drug.id === drug.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { drug, quantity: 1 }];
    });
  };

  const updateQty = (drugId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.drug.id === drugId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  // Financial & Revenue Model Calculation
  const grossDrugTotal = cart.reduce((sum, item) => sum + item.drug.unitPrice * item.quantity, 0);
  const insuranceFactor = insuranceType === 'tamin' ? 1 : insuranceType === 'salamat' ? 0.9 : 0;
  const insuranceDiscount = cart.reduce(
    (sum, item) =>
      sum + Math.round(item.drug.unitPrice * item.quantity * item.drug.insuranceCoverageRate * insuranceFactor),
    0
  );
  const netDrugCost = Math.max(0, grossDrugTotal - insuranceDiscount);

  // Transparent Platform Service Fee (4% capped at 18,000 Toman)
  const platformServiceFee = cart.length === 0 ? 0 : Math.min(18000, Math.round(grossDrugTotal * 0.04));
  const deliveryFee = cart.length === 0 ? 0 : deliveryMode === 'local_courier' ? 35000 : 0;
  const finalEstimatedPayable = netDrugCost + platformServiceFee + deliveryFee;

  const handleProceedToPrescription = () => {
    if (cart.length === 0) return;
    const meds: MedicationItem[] = cart.map((item) => ({
      name: item.drug.brandNameFa,
      dosage: item.drug.dosage,
      form: item.drug.form,
      quantity: `${item.quantity} بسته`,
      instructions: item.drug.requiresRx ? 'مطابق دستور پزشک و تایید داروساز' : 'مصرف استاندارد OTC',
      priceEstimate: item.drug.unitPrice * item.quantity,
      inStock: true,
    }));
    onTransferToPrescription(meds, finalEstimatedPayable);
  };

  return (
    <section className="space-y-6 text-right">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Right 7 Cols: Search & Drug Catalog */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1f0714] rounded-3xl p-5 sm:p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-5">
          {/* Search Bar with Validation */}
          <div className="space-y-3">
            <label className="block text-xs font-black text-[#38040e] dark:text-white">
              داروخانه آنلاین تفت — جستجوی دارو، لوازم بهداشتی، مکمل و تجهیزات:
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="مثال: ضدآفتاب، آموکسی‌سیلین، ویتامین D3، سرم شستشو..."
                className="w-full py-3 pr-10 pl-4 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-xs sm:text-sm font-bold text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none"
              />
              <Search size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7209b7]" />
            </div>

            {/* Online Pharmacy Multi-Section Tabs */}
            <div className="flex flex-wrap gap-2 pt-1">
              {STORE_SECTIONS.map((sec) => {
                const Icon = sec.icon;
                const isSelected = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveSection(sec.id)}
                    className={`px-3 py-2 rounded-2xl text-xs font-black flex items-center gap-1.5 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white border-transparent shadow-md'
                        : 'bg-[#FCF9F5] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585]'
                    }`}
                  >
                    <Icon size={13} />
                    <span>{sec.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-lg text-[10px] ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#f3e5f0] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585]'
                      }`}
                    >
                      {sectionCounts[sec.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {searchError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-200 text-xs font-bold flex items-center gap-2">
                <AlertCircle size={15} className="shrink-0" />
                <span>{searchError}</span>
              </div>
            )}
          </div>

          {/* Catalog List or Empty State */}
          {isSearching ? (
            <div className="p-10 text-center text-xs font-bold text-[#7209b7]">در حال استعلام از پایگاه دارویی تفت...</div>
          ) : displayedResults.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border-2 border-dashed border-[#dfc2d7] dark:border-[#590d22] text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#1f0714] text-[#f72585] flex items-center justify-center mx-auto shadow-xs">
                <SearchX size={24} />
              </div>
              <h4 className="text-sm font-black text-[#38040e] dark:text-white">
                محصولی در این بخش یافت نشد
              </h4>
              <p className="text-xs text-[#6e5564] dark:text-[#d8b4cc]">
                پیشنهاد جستجوی سریع در داروخانه آنلاین تفت:
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {['ضدآفتاب', 'آموکسی‌سیلین', 'ویتامین', 'پانسمان'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setActiveSection('all');
                      setSearchQuery(tag);
                    }}
                    className="px-3 py-1 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#7209b7] text-xs font-bold text-[#7209b7] dark:text-[#f72585] hover:border-[#f72585] cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
              {displayedResults.map((drug) => (
                <div
                  key={drug.id}
                  className="p-4 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#250918]/60 hover:bg-white dark:hover:bg-[#2b091f] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Pill size={14} className="text-[#f72585]" />
                      <h5 className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white">
                        {drug.brandNameFa}
                      </h5>
                      <span className="text-[10px] font-mono text-[#7209b7] dark:text-[#f72585] font-bold">
                        ({drug.genericNameEn})
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-[#6e5564] dark:text-[#d8b4cc]">
                      <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[10px] font-bold text-[#7209b7] dark:text-[#e0b1cb]">
                        {drug.category}
                      </span>
                      <span>{drug.form}</span>
                      <span>•</span>
                      <span>
                        {drug.insuranceCoverageRate > 0
                          ? `پوشش بیمه: ${Math.round(drug.insuranceCoverageRate * 100)}٪`
                          : 'بدون نیاز به نسخه'}
                      </span>
                      <span>•</span>
                      <span className={drug.stockStatus === 'in_stock' ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'text-amber-700 dark:text-amber-400 font-bold'}>
                        {drug.stockStatus === 'in_stock' ? 'موجود در تفت' : 'موجودی محدود'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <div className="text-left">
                      <strong className="text-sm font-black text-[#590d22] dark:text-[#f72585] block">
                        {drug.unitPrice.toLocaleString('fa-IR')} تومان
                      </strong>
                      <span className="text-[10px] text-stone-400">تعرفه مصوب</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(drug)}
                      className="py-2 px-3.5 rounded-xl bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white text-xs font-black flex items-center gap-1 hover:opacity-95 cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>افزودن</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 5 Cols: Live Cost Estimator & Revenue Breakdown */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1f0714] rounded-3xl p-5 sm:p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-md space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <h3 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white flex items-center gap-2">
              <ShoppingCart size={17} className="text-[#f72585]" />
              <span>پیش‌فاکتور زنده و محاسبه شفاف</span>
            </h3>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={() => setCart([])}
                className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
              >
                خالی کردن سبد
              </button>
            )}
          </div>

          {/* Empty Cart State */}
          {cart.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border-2 border-dashed border-[#dfc2d7] dark:border-[#590d22] text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#1f0714] text-[#7209b7] flex items-center justify-center mx-auto">
                <ShoppingCart size={24} />
              </div>
              <h4 className="text-sm font-black text-[#38040e] dark:text-white">
                سبد تخمین نسخه شما خالی است
              </h4>
            </div>
          ) : (
            <div className="space-y-3 max-h-56 overflow-y-auto">
              {cart.map((c) => (
                <div
                  key={c.drug.id}
                  className="p-3 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <h6 className="font-black text-[#38040e] dark:text-white truncate">{c.drug.brandNameFa}</h6>
                    <span className="text-[11px] text-[#7209b7] dark:text-[#f72585] font-bold">
                      {(c.drug.unitPrice * c.quantity).toLocaleString('fa-IR')} تومان
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateQty(c.drug.id, -1)}
                      className="w-7 h-7 rounded-lg bg-white dark:bg-[#1f0714] border border-[#dfc2d7] dark:border-[#590d22] flex items-center justify-center cursor-pointer"
                    >
                      {c.quantity === 1 ? <Trash2 size={12} className="text-rose-500" /> : <Minus size={12} />}
                    </button>
                    <span className="w-6 text-center font-black">{c.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(c.drug.id, 1)}
                      className="w-7 h-7 rounded-lg bg-white dark:bg-[#1f0714] border border-[#dfc2d7] dark:border-[#590d22] flex items-center justify-center cursor-pointer"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Insurance & Delivery Selectors */}
          <div className="space-y-3 pt-2 border-t border-[#f3e5f0] dark:border-[#590d22]">
            <div>
              <label className="block text-[11px] font-black text-[#590d22] dark:text-white mb-1.5">
                نوع پوشش بیمه پایه:
              </label>
              <div className="grid grid-cols-3 gap-2 text-[11px]">
                {[
                  { id: 'tamin' as const, label: 'تأمین اجتماعی' },
                  { id: 'salamat' as const, label: 'بیمه سلامت' },
                  { id: 'none' as const, label: 'تعرفه آزاد' },
                ].map((ins) => (
                  <button
                    key={ins.id}
                    type="button"
                    onClick={() => setInsuranceType(ins.id)}
                    className={`py-2 px-2 rounded-xl font-bold border transition-all cursor-pointer ${
                      insuranceType === ins.id
                        ? 'bg-[#7209b7] text-white border-transparent'
                        : 'bg-[#faf4f8] dark:bg-[#250918] text-[#2b091f] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                    }`}
                  >
                    {ins.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#590d22] dark:text-white mb-1.5">
                شیوه تحویل (منطق هزینه و مدل درآمدی):
              </label>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={() => setDeliveryMode('express_counter')}
                  className={`p-2.5 rounded-xl font-bold border flex items-center justify-center gap-1.5 cursor-pointer ${
                    deliveryMode === 'express_counter'
                      ? 'bg-[#f72585] text-white border-transparent'
                      : 'bg-[#faf4f8] dark:bg-[#250918] text-[#2b091f] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  <Store size={13} />
                  <span>باجه ۲ دقیقه‌ای (رایگان)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMode('local_courier')}
                  className={`p-2.5 rounded-xl font-bold border flex items-center justify-center gap-1.5 cursor-pointer ${
                    deliveryMode === 'local_courier'
                      ? 'bg-[#f72585] text-white border-transparent'
                      : 'bg-[#faf4f8] dark:bg-[#250918] text-[#2b091f] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  <Truck size={13} />
                  <span>پیک سریع تفت (+۳۵ ت)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Transparent Breakdown */}
          <div className="bg-[#FCF9F5] dark:bg-[#250918] p-4 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] space-y-2 text-xs">
            <div className="flex justify-between text-[#6e5564] dark:text-[#d8b4cc]">
              <span>جمع ناخالص اقلام دارویی:</span>
              <strong className="text-[#2b091f] dark:text-white">{grossDrugTotal.toLocaleString('fa-IR')} تومان</strong>
            </div>
            <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
              <span>کسورات پوشش بیمه:</span>
              <strong>{insuranceDiscount.toLocaleString('fa-IR')} تومان-</strong>
            </div>
            <div className="flex justify-between text-[#7209b7] dark:text-[#e0b1cb]">
              <span>حق سرویس پلتفرم (اعتبارسنجی و رزرو ۴٪):</span>
              <strong>{platformServiceFee.toLocaleString('fa-IR')} تومان</strong>
            </div>
            <div className="flex justify-between text-[#6e5564] dark:text-[#d8b4cc]">
              <span>هزینه تحویل / لجستیک:</span>
              <strong>{deliveryFee === 0 ? 'رایگان' : `${deliveryFee.toLocaleString('fa-IR')} تومان`}</strong>
            </div>
            <div className="pt-2 border-t border-[#dfc2d7] dark:border-[#590d22] flex justify-between items-center text-sm font-black text-[#590d22] dark:text-[#f72585]">
              <span>برآورد مبلغ نهایی بیمار:</span>
              <span>{finalEstimatedPayable.toLocaleString('fa-IR')} تومان</span>
            </div>
          </div>

          {/* Seamless Step to Standalone Online Pharmacy Checkout Page */}
          <button
            type="button"
            disabled={cart.length === 0}
            onClick={handleProceedToPrescription}
            className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] disabled:opacity-40 text-white font-black text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
          >
            <Sparkles size={15} />
            <span>ثبت سفارش</span>
            <ArrowLeft size={15} />
          </button>
        </div>
      </div>
    </section>
  );
};
