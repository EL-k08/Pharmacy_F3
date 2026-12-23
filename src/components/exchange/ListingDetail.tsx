import React, { useEffect, useState } from 'react';
import {
  X,
  MapPin,
  CalendarClock,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { ExchangeListing, ExchangeMessage } from '../../types/exchange';
import {
  CATEGORY_LABELS,
  EXCHANGE_TYPE_LABELS,
  getExpiryUrgency,
} from '../../data/exchangeData';
import { ExchangeChat } from './ExchangeChat';

interface ListingDetailProps {
  listing: ExchangeListing;
  currentUserCode: string;
  isVerifiedAccount: boolean;
  messages: ExchangeMessage[];
  onClose: () => void;
  onRequestExchange: (listing: ExchangeListing, note: string) => void;
  onSendMessage: (msg: ExchangeMessage) => void;
  onEditMessage?: (msgId: string, content: string, wasFiltered: boolean) => void;
  onDeleteMessage?: (msgId: string) => void;
  onMarkMessagesRead?: (listingId: string) => void;
  onConfirmStatus: (listingId: string, actor: 'owner' | 'requester') => void;
  onReportListing: (listingId: string, reason: string) => void;
  onRequireAuth?: () => void;
}

export const ListingDetail: React.FC<ListingDetailProps> = ({
  listing,
  currentUserCode,
  messages,
  onClose,
  onSendMessage,
  onEditMessage,
  onDeleteMessage,
  onMarkMessagesRead,
  onConfirmStatus,
}) => {
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'details' | 'chat'>('details');

  useEffect(() => {
    setViewMode('details');
    setActiveImgIdx(0);
  }, [listing.id]);

  const urgency = getExpiryUrgency(listing.expiryDate);
  const isOwner = currentUserCode === listing.ownerCode;
  const thread = messages.filter((m) => m.listingId === listing.id);
  const hasOtherUserMessage = thread.some((m) => m.senderCode !== listing.ownerCode);
  const showChat = !isOwner || hasOtherUserMessage;
  const hasStartedChat = thread.length > 0;

  // Dedicated full-height chat page view
  if (viewMode === 'chat' && showChat) {
    return (
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
        onClick={onClose}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-5xl bg-white dark:bg-[#1f0714] rounded-3xl border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-2xl overflow-hidden text-right my-auto h-[88vh] min-h-[520px] max-h-[95vh] flex flex-col"
        >
          {/* Compact Top Bar */}
          <div className="px-4 sm:px-5 py-3.5 bg-[#faf4f8] dark:bg-[#250918] border-b border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              {listing.images[0] && (
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="w-11 h-11 rounded-xl object-contain bg-white dark:bg-[#1f0714] p-0.5 border border-[#ecd3e5] dark:border-[#590d22] shrink-0"
                />
              )}
              <div className="min-w-0">
                <span className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white truncate block">
                  {listing.title}
                </span>
                <span className="text-[10px] font-bold text-[#7209b7] dark:text-[#f72585]">
                  {EXCHANGE_TYPE_LABELS[listing.exchangeType]}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('details')}
                className="px-3 py-2 rounded-xl bg-white dark:bg-[#1f0714] border border-[#e0b1cb] dark:border-[#7209b7] text-xs font-black text-[#590d22] dark:text-[#f72585] hover:border-[#f72585] flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowRight size={14} />
                <span className="hidden sm:inline">بازگشت به اطلاعات محصول</span>
                <span className="sm:hidden">بازگشت</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-center text-[#590d22] dark:text-white hover:border-[#f72585] cursor-pointer shrink-0"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Full-Height Dedicated Chat Area */}
          <div className="p-4 sm:p-5 flex-1 min-h-0 flex flex-col">
            <ExchangeChat
              listing={listing}
              currentUserCode={currentUserCode}
              messages={messages}
              onSendMessage={onSendMessage}
              onEditMessage={onEditMessage}
              onDeleteMessage={onDeleteMessage}
              onMarkRead={onMarkMessagesRead}
              onConfirmStatus={onConfirmStatus}
              fullHeight={true}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl bg-white dark:bg-[#1f0714] rounded-3xl border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-2xl overflow-hidden text-right my-auto max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#faf4f8] dark:bg-[#250918] border-b border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <span className="px-3 py-1 rounded-lg bg-[#7209b7] text-white text-[11px] font-black">
              {EXCHANGE_TYPE_LABELS[listing.exchangeType]}
            </span>
            <span className="text-sm sm:text-base font-black text-[#38040e] dark:text-white truncate">
              {listing.title}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-center text-[#590d22] dark:text-white hover:border-[#f72585] cursor-pointer shrink-0"
          >
            <X size={17} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-7 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            {/* Image Gallery (5 cols — uncropped object-contain frame) */}
            <div className="md:col-span-5 space-y-3 flex flex-col justify-center">
              <div className="rounded-2xl overflow-hidden border border-[#ecd3e5] dark:border-[#590d22] h-72 sm:h-80 md:h-[400px] p-3 bg-[#faf4f8] dark:bg-[#250918] flex items-center justify-center">
                {listing.images[activeImgIdx] && (
                  <img
                    src={listing.images[activeImgIdx]}
                    alt={listing.title}
                    className="w-full h-full object-contain rounded-xl"
                  />
                )}
              </div>
              {listing.images.length > 1 && (
                <div className="flex gap-2.5">
                  {listing.images.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImgIdx(i)}
                      className={`w-20 h-16 rounded-xl overflow-hidden border-2 p-0.5 bg-[#faf4f8] dark:bg-[#250918] cursor-pointer ${
                        activeImgIdx === i ? 'border-[#f72585]' : 'border-[#ecd3e5] dark:border-[#590d22] opacity-70'
                      }`}
                    >
                      <img src={src} alt={`تصویر ${i + 1}`} className="w-full h-full object-contain rounded-lg" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specs & Actions (7 cols) */}
            <div className="md:col-span-7 space-y-4 flex flex-col justify-center">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-black ${urgency.badgeClass}`}>
                  <span className={`w-2 h-2 rounded-full ${urgency.dotClass}`} />
                  <CalendarClock size={14} />
                  <span>{urgency.label}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
                  <span className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] block mb-1">دسته‌بندی</span>
                  <strong className="font-black text-[#38040e] dark:text-white">
                    {CATEGORY_LABELS[listing.category]}
                  </strong>
                </div>
                <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
                  <span className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] block mb-1">تعداد و وضعیت</span>
                  <strong className="font-black text-[#38040e] dark:text-white">
                    {listing.quantity} عدد · نو و پلمپ
                  </strong>
                </div>
                <div className="p-4 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] block mb-1">تاریخ انقضا</span>
                  <strong className="font-mono font-black text-[#7209b7] dark:text-[#f72585]">
                    {listing.expiryDate}
                  </strong>
                </div>
              </div>

              {/* Description + Address & Price grouped tightly */}
              <div className="space-y-2">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] text-xs sm:text-sm">
                  <span className="text-[11px] text-[#6e5564] dark:text-[#d8b4cc] block mb-1.5">توضیح محصول</span>
                  <p className="font-bold text-[#38040e] dark:text-[#e9d5e2] leading-relaxed">
                    {listing.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs sm:text-sm font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={16} className="text-[#f72585] shrink-0" />
                    <span>
                      {listing.city} · {listing.neighborhood}
                    </span>
                  </span>
                  {listing.exchangeType === 'symbolic' && listing.symbolicPrice && (
                    <span className="font-black text-[#f72585] text-sm sm:text-base">
                      قیمت: {listing.symbolicPrice.toLocaleString('fa-IR')} تومان
                    </span>
                  )}
                </div>
              </div>

              {showChat && (
                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => setViewMode('chat')}
                    className="w-full py-3 px-5 rounded-2xl bg-[#fde8f3] dark:bg-[#3d0e28] hover:bg-[#fbd0e7] dark:hover:bg-[#4e1435] text-[#9d174d] dark:text-[#ff85b8] border border-[#f5a8cf] dark:border-[#f72585]/60 text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-colors"
                  >
                    <MessageCircle size={17} />
                    <span>{hasStartedChat ? 'صفحه چت' : 'شروع چت'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
