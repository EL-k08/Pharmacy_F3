import React, { useMemo, useState } from 'react';
import { Repeat, ArrowLeft, PlusCircle, Bell, MessageCircle } from 'lucide-react';
import { ExchangeListing, ExchangeMessage, ExchangeRequest } from '../types/exchange';
import {
  EXCHANGE_STATUS_LABELS,
  EXCHANGE_TYPE_LABELS,
  buildEffectiveExchangeRequests,
  getExpiryUrgency,
} from '../data/exchangeData';
import { ExchangeMessagesInbox } from './exchange/ExchangeMessagesInbox';

interface MyExchangesPanelProps {
  currentUserCode: string;
  exchangeListings: ExchangeListing[];
  exchangeRequests: ExchangeRequest[];
  exchangeMessages: ExchangeMessage[];
  onOpenExchangeHub?: (subTab?: 'browse' | 'create' | 'mine' | 'messages') => void;
  onSendExchangeMessage?: (msg: ExchangeMessage) => void;
  onEditExchangeMessage?: (msgId: string, content: string, wasFiltered: boolean) => void;
  onDeleteExchangeMessage?: (msgId: string) => void;
  onMarkExchangeMessagesRead?: (listingId: string) => void;
  onConfirmExchangeStatus?: (listingId: string, actor: 'owner' | 'requester') => void;
}

export const MyExchangesPanel: React.FC<MyExchangesPanelProps> = ({
  currentUserCode,
  exchangeListings,
  exchangeRequests,
  exchangeMessages,
  onOpenExchangeHub,
  onSendExchangeMessage = () => {},
  onEditExchangeMessage,
  onDeleteExchangeMessage,
  onMarkExchangeMessagesRead,
  onConfirmExchangeStatus = () => {},
}) => {
  const [sectionTab, setSectionTab] = useState<'overview' | 'messages'>('overview');
  const [initialChatListingId, setInitialChatListingId] = useState<string | null>(null);

  const effectiveRequests = useMemo(
    () => buildEffectiveExchangeRequests(exchangeListings, exchangeRequests, exchangeMessages),
    [exchangeListings, exchangeRequests, exchangeMessages]
  );

  const myListings = exchangeListings.filter((l) => l.ownerCode === currentUserCode);
  const mySentRequests = effectiveRequests.filter((r) => r.fromCode === currentUserCode);
  const myReceivedRequests = effectiveRequests.filter((r) => r.toCode === currentUserCode);
  const myCompletedExchanges = exchangeListings.filter(
    (l) =>
      l.status === 'exchanged' &&
      (l.ownerCode === currentUserCode || l.reservedByCode === currentUserCode)
  );

  const { unreadByListing, totalUnread, unreadListings } = useMemo(() => {
    const participatedIds = new Set<string>();
    exchangeListings.forEach((l) => {
      if (l.ownerCode === currentUserCode) participatedIds.add(l.id);
    });
    exchangeRequests.forEach((r) => {
      if (r.fromCode === currentUserCode || r.toCode === currentUserCode) {
        participatedIds.add(r.listingId);
      }
    });
    exchangeMessages.forEach((m) => {
      if (m.senderCode === currentUserCode) participatedIds.add(m.listingId);
    });

    const counts: Record<string, number> = {};
    let total = 0;
    exchangeMessages.forEach((m) => {
      if (
        participatedIds.has(m.listingId) &&
        m.senderCode !== currentUserCode &&
        !m.readByCodes?.includes(currentUserCode)
      ) {
        counts[m.listingId] = (counts[m.listingId] || 0) + 1;
        total += 1;
      }
    });

    const list = exchangeListings.filter((l) => (counts[l.id] || 0) > 0);
    return { unreadByListing: counts, totalUnread: total, unreadListings: list };
  }, [exchangeListings, exchangeRequests, exchangeMessages, currentUserCode]);

  const openConversation = (listingId: string) => {
    setInitialChatListingId(listingId);
    setSectionTab('messages');
  };

  return (
    <div className="space-y-6 text-right">
      <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
          <h3 className="text-base font-black text-[#38040e] dark:text-white flex items-center gap-2">
            <Repeat size={18} className="text-[#f72585]" />
            <span>تبادل‌های من (دارو و محصولات سلامت)</span>
          </h3>
          {onOpenExchangeHub && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenExchangeHub('create')}
                className="py-1.5 px-3 rounded-xl bg-gradient-to-r from-[#7209b7] to-[#f72585] text-white text-xs font-black flex items-center gap-1 cursor-pointer hover:opacity-95"
              >
                <PlusCircle size={13} />
                <span>ثبت آگهی</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenExchangeHub('mine')}
                className="py-1.5 px-3 rounded-xl bg-[#faf4f8] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585] border border-[#e0b1cb] dark:border-[#7209b7] text-xs font-black flex items-center gap-1 cursor-pointer"
              >
                <span>ورود به مرکز تبادل</span>
                <ArrowLeft size={13} />
              </button>
            </div>
          )}
        </div>

        {/* Internal Section Tabs: Overview / Messages */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-[#faf4f8] dark:bg-[#2b091f] border border-[#ecd3e5] dark:border-[#590d22] w-fit">
          <button
            type="button"
            onClick={() => setSectionTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all ${
              sectionTab === 'overview'
                ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white shadow-sm'
                : 'text-[#590d22] dark:text-[#d8b4cc] hover:bg-white dark:hover:bg-[#1f0714]'
            }`}
          >
            <Repeat size={14} />
            <span>خلاصه تبادل‌ها</span>
          </button>
          <button
            type="button"
            onClick={() => setSectionTab('messages')}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all ${
              sectionTab === 'messages'
                ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white shadow-sm'
                : 'text-[#590d22] dark:text-[#d8b4cc] hover:bg-white dark:hover:bg-[#1f0714]'
            }`}
          >
            <MessageCircle size={14} />
            <span>پیام‌ها</span>
            {totalUnread > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#f72585] text-white text-[10px] font-black leading-none">
                {totalUnread}
              </span>
            )}
          </button>
        </div>

        {sectionTab === 'messages' ? (
          <ExchangeMessagesInbox
            listings={exchangeListings}
            requests={effectiveRequests}
            messages={exchangeMessages}
            currentUserCode={currentUserCode}
            initialListingId={initialChatListingId}
            onClearInitialListingId={() => setInitialChatListingId(null)}
            onSendMessage={onSendExchangeMessage}
            onEditMessage={onEditExchangeMessage}
            onDeleteMessage={onDeleteExchangeMessage}
            onMarkMessagesRead={onMarkExchangeMessagesRead}
            onConfirmStatus={onConfirmExchangeStatus}
          />
        ) : (
          <>
            {/* Unread Message Notification Banner */}
            {totalUnread > 0 && (
              <div className="p-3.5 rounded-2xl bg-[#fdf0f7] dark:bg-[#2b091f] border-2 border-[#f72585]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs font-black text-[#590d22] dark:text-white">
                  <span className="w-8 h-8 rounded-xl bg-[#f72585] text-white flex items-center justify-center shrink-0">
                    <Bell size={15} />
                  </span>
                  <span>
                    شما <strong className="text-[#f72585]">{totalUnread}</strong> پیام خوانده‌نشده در تبادل‌های خود دارید.
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {unreadListings.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openConversation(item.id)}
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

            {/* Summary Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
                <strong className="text-lg font-black text-[#38040e] dark:text-white block">
                  {myListings.length}
                </strong>
                <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">آگهی‌های من</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
                <strong className="text-lg font-black text-[#7209b7] dark:text-[#f72585] block">
                  {mySentRequests.length}
                </strong>
                <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">درخواست‌های ارسالی</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22]">
                <strong className="text-lg font-black text-amber-600 dark:text-amber-400 block">
                  {myReceivedRequests.length}
                </strong>
                <span className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">درخواست‌های دریافتی</span>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                <strong className="text-lg font-black text-emerald-700 dark:text-emerald-400 block">
                  {myCompletedExchanges.length}
                </strong>
                <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">تبادل تکمیل‌شده</span>
              </div>
            </div>

            {/* My Listings with thumbnails */}
            {myListings.length > 0 ? (
              <div className="space-y-2.5">
                <h4 className="text-xs font-black text-[#590d22] dark:text-[#e0b1cb]">آخرین آگهی‌های ثبت‌شده شما:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {myListings.slice(0, 4).map((item) => {
                    const urgency = getExpiryUrgency(item.expiryDate);
                    const unread = unreadByListing[item.id] || 0;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openConversation(item.id)}
                        className="p-3 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] hover:border-[#f72585] transition-all flex items-center gap-3 text-right cursor-pointer"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="w-14 h-14 rounded-xl object-contain bg-white dark:bg-[#1f0714] p-0.5 shrink-0 border border-[#ecd3e5] dark:border-[#590d22]"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <h5 className="text-xs font-black text-[#38040e] dark:text-white truncate">
                            {item.title}
                          </h5>
                          <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                            <span className="px-2 py-0.5 rounded-lg bg-[#fdf0f7] dark:bg-[#38040e] text-[#7209b7] dark:text-[#f72585]">
                              {EXCHANGE_TYPE_LABELS[item.exchangeType]}
                            </span>
                            <span className="px-2 py-0.5 rounded-lg bg-stone-100 dark:bg-[#1f0714] text-[#590d22] dark:text-white">
                              {EXCHANGE_STATUS_LABELS[item.status]}
                            </span>
                            <span className={`px-2 py-0.5 rounded-lg border ${urgency.badgeClass}`}>
                              {urgency.daysLeft > 0 ? `${urgency.daysLeft} روز` : 'نزدیک انقضا'}
                            </span>
                            {unread > 0 && (
                              <span className="px-2 py-0.5 rounded-full bg-[#f72585] text-white font-black">
                                {unread} پیام جدید
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-dashed border-[#dfc2d7] dark:border-[#590d22] text-center text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc]">
                هنوز آگهی تبادلی ثبت نکرده‌اید. از طریق بخش «امکانات جامع و مکمل» می‌توانید اولین آگهی خود را ثبت کنید.
              </div>
            )}

            {/* Recent Requests */}
            {(mySentRequests.length > 0 || myReceivedRequests.length > 0) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {mySentRequests.slice(0, 2).map((req) => (
                  <div
                    key={req.id}
                    onClick={() => openConversation(req.listingId)}
                    className="p-3 rounded-2xl bg-[#faf4f8] dark:bg-[#250918]/80 border border-[#ecd3e5] dark:border-[#590d22] text-xs space-y-1 cursor-pointer hover:border-[#f72585]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-[#7209b7] dark:text-[#f72585]">درخواست ارسالی</span>
                      <span className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">{req.createdAt}</span>
                    </div>
                    <p className="font-bold text-[#38040e] dark:text-white truncate">{req.listingTitle}</p>
                  </div>
                ))}
                {myReceivedRequests.slice(0, 2).map((req) => (
                  <div
                    key={req.id}
                    onClick={() => openConversation(req.listingId)}
                    className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs space-y-1 cursor-pointer hover:border-[#f72585]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-amber-700 dark:text-amber-300">درخواست دریافتی</span>
                      <span className="text-[10px] font-bold text-amber-700/80 dark:text-amber-300/80">{req.createdAt}</span>
                    </div>
                    <p className="font-bold text-[#38040e] dark:text-white truncate">{req.listingTitle}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
