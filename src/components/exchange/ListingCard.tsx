import React from 'react';
import { CalendarClock, ArrowLeft, Package, Gift, Tag } from 'lucide-react';
import { ExchangeListing } from '../../types/exchange';
import {
  CATEGORY_LABELS,
  EXCHANGE_TYPE_LABELS,
  getExpiryUrgency,
} from '../../data/exchangeData';

interface ListingCardProps {
  listing: ExchangeListing;
  unreadCount?: number;
  onSelect: (listing: ExchangeListing) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing, unreadCount = 0, onSelect }) => {
  const urgency = getExpiryUrgency(listing.expiryDate);

  const TypeIcon = listing.exchangeType === 'donation' ? Gift : Tag;

  return (
    <div
      onClick={() => onSelect(listing)}
      className="group cursor-pointer bg-white dark:bg-[#1f0714] rounded-3xl border border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585] hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between text-right"
    >
      <div>
        {/* Thumbnail + Exchange Type Badge */}
        <div className="relative aspect-[4/3] bg-[#faf4f8] dark:bg-[#250918] overflow-hidden">
          {listing.images[0] ? (
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#c095b3]">
              <Package size={36} />
            </div>
          )}

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-black/55 backdrop-blur-xs text-white text-[10px] font-black flex items-center gap-1">
            <TypeIcon size={11} />
            <span>{EXCHANGE_TYPE_LABELS[listing.exchangeType]}</span>
          </span>

          {unreadCount > 0 && (
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-xl bg-[#f72585] text-white text-[10px] font-black shadow-md animate-pulse">
              {unreadCount} پیام جدید
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[10px] font-black text-[#7209b7] dark:text-[#f72585] bg-[#fdf0f7] dark:bg-[#2b091f] px-2 py-0.5 rounded-lg">
              {CATEGORY_LABELS[listing.category]}
            </span>
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] font-black ${urgency.badgeClass}`}>
              <span className={`w-2 h-2 rounded-full ${urgency.dotClass}`} />
              <CalendarClock size={11} />
              <span>{urgency.label}</span>
            </div>
          </div>

          <h4 className="text-base sm:text-lg font-black text-[#38040e] dark:text-white group-hover:text-[#f72585] transition-colors line-clamp-1">
            {listing.title}
          </h4>

          {listing.exchangeType === 'symbolic' && listing.symbolicPrice && (
            <div className="pt-1 flex justify-end">
              <span className="font-black text-[22px] leading-tight text-[#7209b7] dark:text-[#f72585]">
                {listing.symbolicPrice.toLocaleString('fa-IR')} ت
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 py-3 border-t border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between text-xs font-black text-[#f72585]">
        <span>مشاهده جزئیات و هماهنگی</span>
        <ArrowLeft size={14} className="group-hover:translate-x-[-3px] transition-transform" />
      </div>
    </div>
  );
};
