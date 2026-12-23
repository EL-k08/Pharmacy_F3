import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ShieldAlert,
  Search,
  PlusCircle,
  Package,
  AlertCircle,
  CheckCircle2,
  Repeat,
  Inbox,
  Send,
  MessageCircle,
  Bell,
  ArrowLeft,
  ChevronDown,
  Check,
} from 'lucide-react';
import {
  ExchangeCategory,
  ExchangeListing,
  ExchangeMessage,
  ExchangeRequest,
  ExchangeType,
} from '../../types/exchange';
import {
  CATEGORY_LABELS,
  EXCHANGE_STATUS_LABELS,
  EXCHANGE_TYPE_LABELS,
  buildEffectiveExchangeRequests,
  getDaysUntilExpiry,
  hasProhibitedContent,
} from '../../data/exchangeData';
import { ListingCard } from './ListingCard';
import { ListingDetail } from './ListingDetail';
import { ImageUploader } from './ImageUploader';
import { ExchangeMessagesInbox } from './ExchangeMessagesInbox';
import { MiniCharacter } from '../MiniCharacter';

type ExchangeSubTab = 'browse' | 'create' | 'mine' | 'messages';

interface MedicineExchangeProps {
  listings: ExchangeListing[];
  requests: ExchangeRequest[];
  messages: ExchangeMessage[];
  currentUserCode: string;
  isVerifiedAccount: boolean;
  initialSubTab?: ExchangeSubTab;
  onCreateListing: (listing: ExchangeListing) => void;
  onRequestExchange: (listing: ExchangeListing, note: string) => void;
  onSendMessage: (msg: ExchangeMessage) => void;
  onEditMessage?: (msgId: string, content: string, wasFiltered: boolean) => void;
  onDeleteMessage?: (msgId: string) => void;
  onMarkMessagesRead?: (listingId: string) => void;
  onConfirmStatus: (listingId: string, actor: 'owner' | 'requester') => void;
  onReportListing: (listingId: string, reason: string) => void;
  onRequireAuth?: (returnSubTab?: ExchangeSubTab) => void;
  onSuccessViewChange?: (isVisible: boolean) => void;
}

export const MedicineExchange: React.FC<MedicineExchangeProps> = ({
  listings,
  requests,
  messages,
  currentUserCode,
  isVerifiedAccount,
  initialSubTab = 'browse',
  onCreateListing,
  onRequestExchange,
  onSendMessage,
  onEditMessage,
  onDeleteMessage,
  onMarkMessagesRead,
  onConfirmStatus,
  onReportListing,
  onRequireAuth,
  onSuccessViewChange,
}) => {
  const [subTab, setSubTab] = useState<ExchangeSubTab>(initialSubTab);
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
  const [inboxInitialListingId, setInboxInitialListingId] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ExchangeCategory>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | ExchangeType>('all');
  const [openFilterMenu, setOpenFilterMenu] = useState<'category' | 'type' | null>(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (filtersRef.current && !filtersRef.current.contains(e.target as Node)) {
        setOpenFilterMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const CATEGORY_FILTER_OPTIONS: { value: 'all' | ExchangeCategory; label: string }[] = [
    { value: 'all', label: 'همه دسته‌بندی‌ها' },
    { value: 'medicine', label: 'داروی مجاز' },
    { value: 'supplement', label: 'مکمل و ویتامین' },
    { value: 'hygiene', label: 'محصولات بهداشتی' },
    { value: 'cosmetic', label: 'مراقبتی و آرایشی' },
  ];

  const TYPE_FILTER_OPTIONS: { value: 'all' | ExchangeType; label: string }[] = [
    { value: 'all', label: 'همه انواع تبادل' },
    { value: 'donation', label: 'اهدای کالا' },
    { value: 'symbolic', label: 'فروش' },
  ];

  // Create Listing Form State
  const [title, setTitle] = useState<string>('');
  const [category, setCategory] = useState<ExchangeCategory>('supplement');
  const [expiryDate, setExpiryDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 90);
    return d.toISOString().slice(0, 10);
  });
  const [quantity, setQuantity] = useState<number>(1);
  const [description, setDescription] = useState<string>('');
  const [neighborhood, setNeighborhood] = useState<string>('');
  const [exchangeType, setExchangeType] = useState<ExchangeType>('donation');
  const [symbolicPrice, setSymbolicPrice] = useState<string>('');
  const [images, setImages] = useState<string[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [createdListing, setCreatedListing] = useState<ExchangeListing | null>(null);

  useEffect(() => {
    if (isVerifiedAccount) {
      setFormError(null);
    }
  }, [isVerifiedAccount]);

  useEffect(() => {
    if (onSuccessViewChange) {
      onSuccessViewChange(Boolean(createdListing));
    }
    return () => {
      if (onSuccessViewChange) onSuccessViewChange(false);
    };
  }, [createdListing, onSuccessViewChange]);

  const clearFormError = () => {
    if (formError) setFormError(null);
  };

  const selectedListing = listings.find((l) => l.id === selectedListingId) || null;
  const activeListings = useMemo(
    () => listings.filter((item) => item.status === 'active'),
    [listings]
  );

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...activeListings]
      .filter((item) => {
        if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
        if (typeFilter !== 'all' && item.exchangeType !== typeFilter) return false;
        if (q && !item.title.toLowerCase().includes(q) && !item.neighborhood.toLowerCase().includes(q)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate));
  }, [activeListings, searchQuery, categoryFilter, typeFilter]);

  const effectiveRequests = useMemo(
    () => buildEffectiveExchangeRequests(listings, requests, messages),
    [listings, requests, messages]
  );

  const myListings = listings.filter((l) => l.ownerCode === currentUserCode);
  const sentRequests = effectiveRequests.filter((r) => r.fromCode === currentUserCode);
  const receivedRequests = effectiveRequests.filter((r) => r.toCode === currentUserCode);

  // Compute unread message counts for listings the current user participates in
  const { unreadByListing, totalUnread, unreadListings } = useMemo(() => {
    const participatedIds = new Set<string>();
    listings.forEach((l) => {
      if (l.ownerCode === currentUserCode) participatedIds.add(l.id);
    });
    requests.forEach((r) => {
      if (r.fromCode === currentUserCode || r.toCode === currentUserCode) {
        participatedIds.add(r.listingId);
      }
    });
    messages.forEach((m) => {
      if (m.senderCode === currentUserCode) participatedIds.add(m.listingId);
    });

    const counts: Record<string, number> = {};
    let total = 0;
    messages.forEach((m) => {
      if (
        participatedIds.has(m.listingId) &&
        m.senderCode !== currentUserCode &&
        !m.readByCodes?.includes(currentUserCode)
      ) {
        counts[m.listingId] = (counts[m.listingId] || 0) + 1;
        total += 1;
      }
    });

    const list = listings.filter((l) => (counts[l.id] || 0) > 0);
    return { unreadByListing: counts, totalUnread: total, unreadListings: list };
  }, [listings, requests, messages, currentUserCode]);

  const prohibitedMatch = hasProhibitedContent(`${title} ${description}`);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!isVerifiedAccount) {
      setFormError('برای ثبت آگهی، ابتدا وارد حساب کاربری خود شوید.');
      return;
    }
    if (title.trim().length < 3) {
      setFormError('نام محصول باید حداقل ۳ کاراکتر باشد.');
      return;
    }
    if (prohibitedMatch) {
      setFormError(
        `ثبت این محصول مجاز نیست (مورد ممنوعه شناسایی شد: «${prohibitedMatch}»). محصولات بازشده، تزریقی، یخچالی و مخدر مجاز نیستند.`
      );
      return;
    }
    const daysLeft = getDaysUntilExpiry(expiryDate);
    if (daysLeft < 30) {
      setFormError('تاریخ انقضا باید حداقل ۳۰ روز در آینده باشد.');
      return;
    }
    if (quantity < 1) {
      setFormError('تعداد باید حداقل ۱ عدد باشد.');
      return;
    }
    if (!neighborhood.trim()) {
      setFormError('لطفاً نام محل سکونت را وارد کنید.');
      return;
    }
    if (images.length === 0) {
      setFormError('لطفاً حداقل یک تصویر واضح از بسته پلمپ محصول آپلود کنید.');
      return;
    }
    if (exchangeType === 'symbolic' && (!Number(symbolicPrice) || Number(symbolicPrice) <= 0)) {
      setFormError('لطفاً قیمت پیشنهادی معتبر به تومان وارد کنید.');
      return;
    }

    const newListing: ExchangeListing = {
      id: `EX-${Date.now().toString().slice(-4)}`,
      title: title.trim(),
      category,
      expiryDate,
      quantity,
      condition: 'new_sealed',
      description: description.trim() || 'محصول کاملاً نو، بازنشده و نگهداری‌شده در شرایط استاندارد.',
      city: 'تفت',
      neighborhood: neighborhood.trim(),
      exchangeType,
      symbolicPrice: exchangeType === 'symbolic' ? Number(symbolicPrice) : undefined,
      images,
      status: 'active',
      ownerCode: currentUserCode,
      ownerLabel: `کاربر #${currentUserCode}`,
      createdAt: 'لحظاتی پیش',
      reportCount: 0,
    };

    onCreateListing(newListing);
    setCreatedListing(newListing);
    setTitle('');
    setDescription('');
    setNeighborhood('');
    setQuantity(1);
    setSymbolicPrice('');
    setImages([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-[32px] p-5 sm:p-8 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-sm space-y-6 text-right">
      {/* Safety Banner (hidden on listing-created success screen) */}
      {!createdListing && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/35 border-2 border-amber-300 dark:border-amber-800 flex items-start gap-3">
          <ShieldAlert size={22} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h4 className="text-xs sm:text-sm font-black text-amber-900 dark:text-amber-200">
              بیانیه ایمنی و قوانین تبادل دارو و محصولات سلامت
            </h4>
            <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300 leading-relaxed">
              صرفاً محصولات نو، پلمپ و با حداقل ۳۰ روز تاریخ انقضا مجاز هستند. ثبت اقلام بازشده، تزریقی، یخچالی و مخدر اکیداً ممنوع است. هماهنگی نهایی بین کاربران است و پلتفرم صرفاً واسطه امن ارتباطی می‌باشد.
            </p>
          </div>
        </div>
      )}

      {/* Unread Exchange Messages Notification Banner */}
      {totalUnread > 0 && !createdListing && (
        <div className="p-3.5 sm:p-4 rounded-2xl bg-[#fdf0f7] dark:bg-[#2b091f] border-2 border-[#f72585]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-2.5 text-xs font-black text-[#590d22] dark:text-white">
            <span className="w-8 h-8 rounded-xl bg-[#f72585] text-white flex items-center justify-center shrink-0">
              <Bell size={16} />
            </span>
            <span>
              شما <strong className="text-[#f72585]">{totalUnread}</strong> پیام خوانده‌نشده در چت هماهنگی دارید.
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {unreadListings.slice(0, 3).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCreatedListing(null);
                  setInboxInitialListingId(item.id);
                  setSubTab('messages');
                }}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#1f0714] border border-[#f72585]/60 text-[11px] font-black text-[#7209b7] dark:text-[#f72585] hover:bg-[#f72585] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span className="truncate max-w-[140px]">{item.title}</span>
                <span className="px-1.5 py-0.5 rounded-md bg-[#f72585] text-white text-[10px]">
                  {unreadByListing[item.id]}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sub-Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-[#faf4f8] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22]">
          {[
            { id: 'browse' as const, label: `مرور آگهی‌ها (${activeListings.length})`, icon: Search, badge: 0 },
            { id: 'create' as const, label: 'ثبت آگهی جدید', icon: PlusCircle, badge: 0 },
            { id: 'mine' as const, label: `تبادل‌های من (${myListings.length})`, icon: Repeat, badge: 0 },
            { id: 'messages' as const, label: 'پیام‌ها', icon: MessageCircle, badge: totalUnread },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCreatedListing(null);
                  setSubTab(tab.id);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white shadow-sm'
                    : 'text-[#590d22] dark:text-[#d8b4cc] hover:bg-white dark:hover:bg-[#1f0714]'
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
                {tab.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#f72585] text-white text-[10px] font-black leading-none">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <MiniCharacter type="exchange" size="sm" className="hidden sm:inline-flex" />
      </div>

      {/* SUB-TAB 1: BROWSE & FILTER */}
      {subTab === 'browse' && (
        <div className="space-y-5">
          <div ref={filtersRef} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="relative">
              <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9e7d91]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو نام محصول یا محله تفت..."
                className="w-full py-2.5 pr-9 pl-3 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] text-xs font-bold text-[#2b091f] dark:text-white focus:outline-none focus:border-[#f72585]"
              />
            </div>

            {/* Category Dropdown (custom menu to preserve Vazirmatn font identically) */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenFilterMenu((prev) => (prev === 'category' ? null : 'category'))
                }
                className="w-full py-2.5 px-3 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] text-xs font-bold text-[#2b091f] dark:text-white flex items-center justify-between gap-2 focus:outline-none focus:border-[#f72585] hover:border-[#f72585] cursor-pointer"
              >
                <span>
                  {CATEGORY_FILTER_OPTIONS.find((opt) => opt.value === categoryFilter)?.label}
                </span>
                <ChevronDown
                  size={15}
                  className={`text-[#9e7d91] transition-transform ${
                    openFilterMenu === 'category' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFilterMenu === 'category' && (
                <div className="absolute z-30 top-full mt-1.5 w-full rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-white dark:bg-[#1f0714] shadow-lg overflow-hidden py-1">
                  {CATEGORY_FILTER_OPTIONS.map((opt) => {
                    const selected = categoryFilter === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setCategoryFilter(opt.value);
                          setOpenFilterMenu(null);
                        }}
                        className={`w-full px-3 py-2 text-right text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
                          selected
                            ? 'bg-[#fdf0f7] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585]'
                            : 'text-[#2b091f] dark:text-white hover:bg-[#faf4f8] dark:hover:bg-[#2b091f]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {selected && <Check size={14} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Exchange Type Dropdown (custom menu to preserve Vazirmatn font identically) */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenFilterMenu((prev) => (prev === 'type' ? null : 'type'))
                }
                className="w-full py-2.5 px-3 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] text-xs font-bold text-[#2b091f] dark:text-white flex items-center justify-between gap-2 focus:outline-none focus:border-[#f72585] hover:border-[#f72585] cursor-pointer"
              >
                <span>
                  {TYPE_FILTER_OPTIONS.find((opt) => opt.value === typeFilter)?.label}
                </span>
                <ChevronDown
                  size={15}
                  className={`text-[#9e7d91] transition-transform ${
                    openFilterMenu === 'type' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFilterMenu === 'type' && (
                <div className="absolute z-30 top-full mt-1.5 w-full rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-white dark:bg-[#1f0714] shadow-lg overflow-hidden py-1">
                  {TYPE_FILTER_OPTIONS.map((opt) => {
                    const selected = typeFilter === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setTypeFilter(opt.value);
                          setOpenFilterMenu(null);
                        }}
                        className={`w-full px-3 py-2 text-right text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
                          selected
                            ? 'bg-[#fdf0f7] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585]'
                            : 'text-[#2b091f] dark:text-white hover:bg-[#faf4f8] dark:hover:bg-[#2b091f]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {selected && <Check size={14} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc] flex flex-wrap items-center justify-between gap-2">
            <span>مرتب‌سازی پیش‌فرض: نزدیک‌ترین تاریخ انقضا</span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-orange-500 inline-block" /> زیر ۶۰ روز</span>
              <span className="flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> ۶۰ تا ۱۲۰ روز</span>
              <span className="flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> بیش از ۱۲۰ روز</span>
            </div>
          </div>

          {filteredListings.length === 0 ? (
            <div className="py-12 px-4 rounded-3xl border-2 border-dashed border-[#ecd3e5] dark:border-[#590d22] text-center space-y-3 bg-[#faf4f8] dark:bg-[#250918]">
              <div className="flex justify-center">
                <MiniCharacter type="leaf" size="md" />
              </div>
              <div className="text-sm font-black text-[#38040e] dark:text-white">
                آگهی مطابقی با فیلتر انتخاب‌شده یافت نشد
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                  setTypeFilter('all');
                }}
                className="px-4 py-2 rounded-xl bg-[#7209b7] text-white text-xs font-black cursor-pointer"
              >
                پاک کردن فیلترها
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredListings.map((item) => (
                <ListingCard
                  key={item.id}
                  listing={item}
                  unreadCount={unreadByListing[item.id] || 0}
                  onSelect={(l) => setSelectedListingId(l.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: CREATE LISTING / DEDICATED SUCCESS PAGE */}
      {subTab === 'create' && createdListing ? (
        <div className="max-w-2xl mx-auto py-6 sm:py-10 animate-fade-in">
          <div className="bg-[#f0fdf4] dark:bg-[#062512]/80 border-2 border-emerald-500/60 rounded-[32px] p-6 sm:p-10 text-center space-y-6 shadow-xl">
            <div className="flex items-center justify-center gap-3">
              <MiniCharacter type="success" size="lg" />
              <div className="w-16 h-16 rounded-3xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/25">
                <CheckCircle2 size={36} />
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-black text-emerald-900 dark:text-emerald-200">
                آگهی شما با موفقیت ثبت شد!
              </h3>
              <p className="text-xs sm:text-sm font-bold text-emerald-800/85 dark:text-emerald-300/90">
                آگهی شما هم‌اکنون در لیست مرور آگهی‌ها قابل مشاهده و هماهنگی است.
              </p>
            </div>

            {/* Compact summary of created listing */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#1f0714] border border-emerald-200 dark:border-emerald-800 flex items-center gap-4 text-right">
              {createdListing.images[0] && (
                <img
                  src={createdListing.images[0]}
                  alt={createdListing.title}
                  className="w-20 h-20 rounded-xl object-contain bg-[#faf4f8] dark:bg-[#250918] p-1 border border-[#ecd3e5] dark:border-[#590d22] shrink-0"
                />
              )}
              <div className="min-w-0 flex-1 space-y-1.5">
                <h4 className="text-sm font-black text-[#38040e] dark:text-white truncate">
                  {createdListing.title}
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span className="px-2 py-0.5 rounded-lg bg-[#fdf0f7] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585]">
                    {CATEGORY_LABELS[createdListing.category]}
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    {EXCHANGE_TYPE_LABELS[createdListing.exchangeType]}
                  </span>
                  <span className="text-[#6e5564] dark:text-[#d8b4cc]">
                    {createdListing.city} · {createdListing.neighborhood}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setCreatedListing(null);
                  setSubTab('browse');
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-lg hover:opacity-95 cursor-pointer"
              >
                <ArrowLeft size={16} />
                <span>مشاهده آگهی‌ها</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreatedListing(null);
                  setSubTab('mine');
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white dark:bg-[#1f0714] border-2 border-[#ecd3e5] dark:border-[#7209b7] text-[#590d22] dark:text-[#f72585] text-xs sm:text-sm font-black flex items-center justify-center gap-2 hover:border-[#f72585] cursor-pointer"
              >
                <Repeat size={15} />
                <span>تبادل‌های من</span>
              </button>
            </div>
          </div>
        </div>
      ) : subTab === 'create' && (
        <form onSubmit={handleCreateSubmit} className="space-y-5 max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="font-black text-[#38040e] dark:text-white block">نام محصول *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  clearFormError();
                }}
                placeholder="مثلاً: قرص ویتامین D3 50000 پلمپ"
                className="w-full py-2.5 px-3.5 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] font-bold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-black text-[#38040e] dark:text-white block">نوع محصول *</label>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as ExchangeCategory);
                  clearFormError();
                }}
                className="w-full py-2.5 px-3.5 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] font-bold"
              >
                <option value="medicine">داروی مجاز</option>
                <option value="supplement">مکمل و ویتامین</option>
                <option value="hygiene">محصولات بهداشتی</option>
                <option value="cosmetic">مراقبتی و آرایشی</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-black text-[#38040e] dark:text-white block">
                تاریخ انقضا (حداقل ۳۰ روز آینده) *
              </label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => {
                  setExpiryDate(e.target.value);
                  clearFormError();
                }}
                className="w-full py-2.5 px-3.5 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] font-mono font-bold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-black text-[#38040e] dark:text-white block">تعداد *</label>
              <input
                type="number"
                min={1}
                max={20}
                value={quantity}
                onChange={(e) => {
                  setQuantity(Math.max(1, Number(e.target.value)));
                  clearFormError();
                }}
                className="w-full py-2.5 px-3.5 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] font-mono font-bold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-black text-[#38040e] dark:text-white block">وضعیت بسته</label>
              <input
                type="text"
                disabled
                value="نو و پلمپ (استفاده‌نشده)"
                className="w-full py-2.5 px-3.5 rounded-xl border border-[#ecd3e5] dark:border-[#590d22] bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 font-black"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="font-black text-[#38040e] dark:text-white block">محل سکونت *</label>
              <input
                type="text"
                value={neighborhood}
                onChange={(e) => {
                  setNeighborhood(e.target.value);
                  clearFormError();
                }}
                placeholder="مثلاً: خیابان ساحلی"
                className="w-full py-2.5 px-3.5 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] font-bold"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="font-black text-[#38040e] dark:text-white block">نوع تبادل *</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(['donation', 'symbolic'] as ExchangeType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setExchangeType(t);
                      clearFormError();
                    }}
                    className={`py-2.5 px-3 rounded-xl border-2 text-xs font-black cursor-pointer transition-all ${
                      exchangeType === t
                        ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white border-transparent'
                        : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                    }`}
                  >
                    {EXCHANGE_TYPE_LABELS[t]}
                  </button>
                ))}
              </div>
            </div>

            {exchangeType === 'symbolic' && (
              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-black text-[#38040e] dark:text-white block">
                  قیمت پیشنهادی (تومان) *
                </label>
                <input
                  type="number"
                  dir="ltr"
                  value={symbolicPrice}
                  onChange={(e) => {
                    setSymbolicPrice(e.target.value);
                    clearFormError();
                  }}
                  placeholder="مثلاً: 40000"
                  className="w-full py-2.5 px-3.5 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] font-mono font-bold text-center"
                />
              </div>
            )}

            <div className="space-y-1.5 sm:col-span-2">
              <label className="font-black text-[#38040e] dark:text-white block">توضیحات</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  clearFormError();
                }}
                placeholder="شرایط نگهداری و محدوده پیشنهادی تحویل..."
                className="w-full py-2.5 px-3.5 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-[#faf4f8] dark:bg-[#250918] font-bold"
              />
            </div>
          </div>

          {prohibitedMatch && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-xs font-black text-rose-800 dark:text-rose-200 flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>
                هشدار ایمنی: عبارت «{prohibitedMatch}» مجاز نیست. ثبت محصولات بازشده، تزریقی، یخچالی و مخدر مسدود است.
              </span>
            </div>
          )}

          {/* Image Uploader */}
          <ImageUploader
            images={images}
            onChange={(next) => {
              setImages(next);
              clearFormError();
            }}
            maxImages={4}
          />

          {formError && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-xs font-black text-rose-800 dark:text-rose-200 flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <MiniCharacter type="guide" size="xs" />
                <span>{formError}</span>
              </span>
              {!isVerifiedAccount && onRequireAuth && (
                <button
                  type="button"
                  onClick={() => onRequireAuth('create')}
                  className="px-3.5 py-2 rounded-xl bg-[#f72585] hover:bg-[#d91e74] text-white font-black text-xs cursor-pointer shrink-0 transition-colors"
                >
                  ورود به حساب
                </button>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={Boolean(prohibitedMatch)}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] text-white font-black text-sm shadow-lg hover:opacity-95 disabled:opacity-50 cursor-pointer"
          >
            ثبت آگهی
          </button>
        </form>
      )}

      {/* SUB-TAB 3: MY LISTINGS, REQUESTS & HISTORY */}
      {subTab === 'mine' && (
        <div className="space-y-6">
          {/* My Posted Listings */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-[#38040e] dark:text-white flex items-center gap-2">
              <Package size={16} className="text-[#f72585]" />
              <span>آگهی‌های ثبت‌شده من ({myListings.length})</span>
            </h4>
            {myListings.length === 0 ? (
              <div className="p-6 rounded-2xl border border-dashed border-[#ecd3e5] dark:border-[#590d22] text-center text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                هنوز آگهی‌ای با کد #{currentUserCode} ثبت نکرده‌اید.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {myListings.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedListingId(item.id)}
                    className="p-3 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585] flex items-center gap-3 text-right cursor-pointer"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-16 h-14 rounded-xl object-cover shrink-0 border border-[#ecd3e5]"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="text-xs font-black text-[#38040e] dark:text-white truncate">
                        {item.title}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold">
                        <span className="text-[#7209b7] dark:text-[#f72585]">
                          {CATEGORY_LABELS[item.category]}
                        </span>
                        <span className="text-emerald-700 dark:text-emerald-400">
                          {EXCHANGE_STATUS_LABELS[item.status]}
                        </span>
                        {(unreadByListing[item.id] || 0) > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-[#f72585] text-white font-black">
                            {unreadByListing[item.id]} پیام جدید
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sent & Received Requests */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-3">
              <div className="text-xs font-black text-[#38040e] dark:text-white flex items-center gap-1.5">
                <Send size={14} className="text-[#7209b7]" />
                <span>درخواست‌های ارسالی ({sentRequests.length})</span>
              </div>
              {sentRequests.length === 0 ? (
                <div className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                  درخواستی ارسال نشده است.
                </div>
              ) : (
                sentRequests.map((req) => (
                  <div
                    key={req.id}
                    onClick={() => setSelectedListingId(req.listingId)}
                    className="p-3 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-2.5 cursor-pointer hover:border-[#f72585]"
                  >
                    <img src={req.listingImage} alt={req.listingTitle} className="w-11 h-11 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-black text-[#38040e] dark:text-white truncate">{req.listingTitle}</div>
                      <div className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] truncate">{req.note}</div>
                    </div>
                    {(unreadByListing[req.listingId] || 0) > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-[#f72585] text-white text-[10px] font-black shrink-0">
                        {unreadByListing[req.listingId]}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-3">
              <div className="text-xs font-black text-[#38040e] dark:text-white flex items-center gap-1.5">
                <Inbox size={14} className="text-[#f72585]" />
                <span>درخواست‌های دریافتی ({receivedRequests.length})</span>
              </div>
              {receivedRequests.length === 0 ? (
                <div className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                  درخواستی دریافت نشده است.
                </div>
              ) : (
                receivedRequests.map((req) => (
                  <div
                    key={req.id}
                    onClick={() => setSelectedListingId(req.listingId)}
                    className="p-3 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-2.5 cursor-pointer hover:border-[#f72585]"
                  >
                    <img src={req.listingImage} alt={req.listingTitle} className="w-11 h-11 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-black text-[#38040e] dark:text-white truncate">{req.listingTitle}</div>
                      <div className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] truncate">از #{req.fromCode} · {req.note}</div>
                    </div>
                    {(unreadByListing[req.listingId] || 0) > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-[#f72585] text-white text-[10px] font-black shrink-0">
                        {unreadByListing[req.listingId]}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: MESSAGES INBOX */}
      {subTab === 'messages' && (
        <ExchangeMessagesInbox
          listings={listings}
          requests={effectiveRequests}
          messages={messages}
          currentUserCode={currentUserCode}
          initialListingId={inboxInitialListingId}
          onClearInitialListingId={() => setInboxInitialListingId(null)}
          onSendMessage={onSendMessage}
          onEditMessage={onEditMessage}
          onDeleteMessage={onDeleteMessage}
          onMarkMessagesRead={onMarkMessagesRead}
          onConfirmStatus={onConfirmStatus}
        />
      )}

      {/* Detail Modal */}
      {selectedListing && (
        <ListingDetail
          listing={selectedListing}
          currentUserCode={currentUserCode}
          isVerifiedAccount={isVerifiedAccount}
          messages={messages}
          onClose={() => setSelectedListingId(null)}
          onRequestExchange={onRequestExchange}
          onSendMessage={onSendMessage}
          onEditMessage={onEditMessage}
          onDeleteMessage={onDeleteMessage}
          onMarkMessagesRead={onMarkMessagesRead}
          onConfirmStatus={onConfirmStatus}
          onReportListing={onReportListing}
          onRequireAuth={onRequireAuth ? () => onRequireAuth(subTab) : undefined}
        />
      )}
    </div>
  );
};
