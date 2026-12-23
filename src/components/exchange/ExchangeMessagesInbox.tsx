import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ExchangeListing, ExchangeMessage, ExchangeRequest } from '../../types/exchange';
import { EXCHANGE_TYPE_LABELS } from '../../data/exchangeData';
import { ExchangeChat } from './ExchangeChat';

interface ExchangeMessagesInboxProps {
  listings: ExchangeListing[];
  requests: ExchangeRequest[];
  messages: ExchangeMessage[];
  currentUserCode: string;
  initialListingId?: string | null;
  onClearInitialListingId?: () => void;
  onSendMessage: (msg: ExchangeMessage) => void;
  onEditMessage?: (msgId: string, content: string, wasFiltered: boolean) => void;
  onDeleteMessage?: (msgId: string) => void;
  onMarkMessagesRead?: (listingId: string) => void;
  onConfirmStatus: (listingId: string, actor: 'owner' | 'requester') => void;
}

interface ConversationSummary {
  listing: ExchangeListing;
  roleLabel: 'آگهی شما' | 'کالای درخواستی';
  lastMessageText: string;
  lastMessageTime: string;
  unreadCount: number;
  messageCount: number;
}

export const ExchangeMessagesInbox: React.FC<ExchangeMessagesInboxProps> = ({
  listings,
  requests,
  messages,
  currentUserCode,
  initialListingId = null,
  onClearInitialListingId,
  onSendMessage,
  onEditMessage,
  onDeleteMessage,
  onMarkMessagesRead,
  onConfirmStatus,
}) => {
  const [activeListingId, setActiveListingId] = useState<string | null>(initialListingId);

  useEffect(() => {
    if (initialListingId) {
      setActiveListingId(initialListingId);
      if (onClearInitialListingId) onClearInitialListingId();
    }
  }, [initialListingId, onClearInitialListingId]);

  const conversations = useMemo<ConversationSummary[]>(() => {
    const map = new Map<string, ConversationSummary>();

    listings.forEach((listing) => {
      const thread = messages.filter((m) => m.listingId === listing.id);
      const isOwner = listing.ownerCode === currentUserCode;
      const hasOtherMessage = thread.some((m) => m.senderCode !== listing.ownerCode);
      const hasMyMessage = thread.some((m) => m.senderCode === currentUserCode);
      const relatedRequest = requests.find(
        (r) =>
          r.listingId === listing.id &&
          (r.fromCode === currentUserCode || r.toCode === currentUserCode)
      );

      // Show if: user is owner with incoming chat/request, OR user sent a message/request
      const shouldInclude = isOwner
        ? hasOtherMessage || Boolean(relatedRequest)
        : hasMyMessage || Boolean(relatedRequest);

      if (!shouldInclude) return;

      const lastMsg = thread[thread.length - 1];
      const unreadCount = thread.filter(
        (m) => m.senderCode !== currentUserCode && !m.readByCodes?.includes(currentUserCode)
      ).length;

      map.set(listing.id, {
        listing,
        roleLabel: isOwner ? 'آگهی شما' : 'کالای درخواستی',
        lastMessageText:
          lastMsg?.content || relatedRequest?.note || 'هنوز پیامی ارسال نشده است.',
        lastMessageTime: lastMsg?.timestamp || relatedRequest?.createdAt || '',
        unreadCount,
        messageCount: thread.length,
      });
    });

    return Array.from(map.values()).sort((a, b) => {
      if (b.unreadCount !== a.unreadCount) return b.unreadCount - a.unreadCount;
      return b.messageCount - a.messageCount;
    });
  }, [listings, requests, messages, currentUserCode]);

  const activeListing = activeListingId
    ? listings.find((l) => l.id === activeListingId) || null
    : null;

  if (activeListing) {
    return (
      <div className="space-y-4 flex flex-col min-h-[65vh] text-right">
        <div className="p-3.5 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={activeListing.images[0]}
              alt={activeListing.title}
              className="w-12 h-12 rounded-xl object-contain bg-white dark:bg-[#1f0714] p-0.5 border border-[#ecd3e5] dark:border-[#590d22] shrink-0"
            />
            <div className="min-w-0">
              <h4 className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white truncate">
                {activeListing.title}
              </h4>
              <span className="text-[11px] font-bold text-[#7209b7] dark:text-[#f72585]">
                {EXCHANGE_TYPE_LABELS[activeListing.exchangeType]}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveListingId(null)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-[#1f0714] border border-[#e0b1cb] dark:border-[#7209b7] text-xs font-black text-[#590d22] dark:text-[#f72585] hover:border-[#f72585] flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <ArrowRight size={14} />
            <span>بازگشت به لیست پیام‌ها</span>
          </button>
        </div>

        <div className="flex-1 flex flex-col min-h-[50vh]">
          <ExchangeChat
            listing={activeListing}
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
    );
  }

  return (
    <div className="space-y-4 text-right">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-black text-[#38040e] dark:text-white flex items-center gap-2">
          <MessageCircle size={17} className="text-[#f72585]" />
          <span>پیام‌ها ({conversations.length})</span>
        </h4>
      </div>

      {conversations.length === 0 ? (
        <div className="p-10 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-dashed border-[#dfc2d7] dark:border-[#590d22] text-center space-y-2">
          <MessageCircle size={28} className="mx-auto text-[#9e7d91]" />
          <p className="text-xs font-black text-[#590d22] dark:text-white">
            هنوز پیامی برای شما ثبت نشده است.
          </p>
          <p className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
            پس از شروع چت برای یک کالا یا دریافت پیام روی آگهی شما، گفتگوها اینجا نمایش داده می‌شوند.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {conversations.map(({ listing, roleLabel, lastMessageText, lastMessageTime, unreadCount }) => (
            <button
              key={listing.id}
              type="button"
              onClick={() => setActiveListingId(listing.id)}
              className={`w-full p-3.5 rounded-2xl border transition-all flex items-center gap-3 text-right cursor-pointer ${
                unreadCount > 0
                  ? 'bg-[#fdf0f7] dark:bg-[#2b091f] border-[#f72585]/60 hover:border-[#f72585]'
                  : 'bg-[#faf4f8] dark:bg-[#250918] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585]'
              }`}
            >
              <img
                src={listing.images[0]}
                alt={listing.title}
                className="w-14 h-14 rounded-xl object-contain bg-white dark:bg-[#1f0714] p-0.5 border border-[#ecd3e5] dark:border-[#590d22] shrink-0"
              />

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <h5 className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white truncate">
                      {listing.title}
                    </h5>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-black shrink-0 ${
                        roleLabel === 'آگهی شما'
                          ? 'bg-[#fdf0f7] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585]'
                          : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {roleLabel}
                    </span>
                  </div>
                  {lastMessageTime && (
                    <span className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] font-mono shrink-0">
                      {lastMessageTime}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc] truncate">
                    {lastMessageText}
                  </p>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#f72585] text-white text-[10px] font-black shrink-0">
                      {unreadCount} پیام جدید
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
