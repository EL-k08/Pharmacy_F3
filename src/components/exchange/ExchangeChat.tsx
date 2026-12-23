import React, { useEffect, useRef, useState } from 'react';
import { Send, AlertTriangle, Lock, Pencil, Trash2, Check, X } from 'lucide-react';
import { ExchangeListing, ExchangeMessage } from '../../types/exchange';
import { clientSanitizeExchangeText } from '../../data/exchangeData';

interface ExchangeChatProps {
  listing: ExchangeListing;
  currentUserCode: string;
  messages: ExchangeMessage[];
  onSendMessage: (msg: ExchangeMessage) => void;
  onEditMessage?: (msgId: string, content: string, wasFiltered: boolean) => void;
  onDeleteMessage?: (msgId: string) => void;
  onMarkRead?: (listingId: string) => void;
  onConfirmStatus: (listingId: string, actor: 'owner' | 'requester') => void;
  fullHeight?: boolean;
}

const QUICK_SUGGESTIONS = [
  'سلام وقتتون بخیر',
  'من محصول شما رو میخوام',
  'ممنون میشم زمان و مکان مورد نظرتون رو برای تحویل، اطلاع بدید',
];

export const ExchangeChat: React.FC<ExchangeChatProps> = ({
  listing,
  currentUserCode,
  messages,
  onSendMessage,
  onEditMessage,
  onDeleteMessage,
  onMarkRead,
  fullHeight = false,
}) => {
  const [text, setText] = useState<string>('');
  const [sending, setSending] = useState<boolean>(false);
  const [filterNotice, setFilterNotice] = useState<boolean>(false);
  const [editingMsgId, setEditingMsgId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [savingEdit, setSavingEdit] = useState<boolean>(false);
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const isOwner = currentUserCode === listing.ownerCode;
  const thread = messages.filter((m) => m.listingId === listing.id);

  // Auto-scroll to the latest message whenever the chat opens or a new message arrives
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const container = messagesContainerRef.current;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [listing.id, thread.length]);

  // Mark incoming messages as read when chat is open
  useEffect(() => {
    if (!onMarkRead) return;
    const hasUnread = thread.some(
      (m) => m.senderCode !== currentUserCode && !m.readByCodes?.includes(currentUserCode)
    );
    if (hasUnread) {
      onMarkRead(listing.id);
    }
  }, [listing.id, currentUserCode, thread, onMarkRead]);

  const sanitizeText = async (raw: string): Promise<{ sanitized: string; wasFiltered: boolean }> => {
    try {
      const res = await fetch('/api/exchange/sanitize-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: raw }),
      });
      if (res.ok) {
        const data = await res.json();
        return {
          sanitized: data.sanitizedContent,
          wasFiltered: Boolean(data.wasFiltered),
        };
      }
    } catch {
      // Fallback to local sanitizer below
    }
    return clientSanitizeExchangeText(raw);
  };

  const handleSend = async (contentToSend?: string) => {
    const raw = (contentToSend ?? text).trim();
    if (!raw || sending) return;
    setSending(true);
    setFilterNotice(false);

    const { sanitized, wasFiltered } = await sanitizeText(raw);

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    onSendMessage({
      id: `MSG-${Date.now()}`,
      listingId: listing.id,
      senderCode: currentUserCode,
      senderRole: isOwner ? 'owner' : 'requester',
      content: sanitized,
      wasFiltered,
      readByCodes: [currentUserCode],
      timestamp: timeStr,
    });

    if (wasFiltered) {
      setFilterNotice(true);
      setTimeout(() => setFilterNotice(false), 5000);
    }

    setText('');
    setSending(false);
  };

  const handleStartEdit = (msg: ExchangeMessage) => {
    setEditingMsgId(msg.id);
    setEditingText(msg.content);
  };

  const handleCancelEdit = () => {
    setEditingMsgId(null);
    setEditingText('');
  };

  const handleSaveEdit = async (msgId: string) => {
    const raw = editingText.trim();
    if (!raw || savingEdit || !onEditMessage) return;
    setSavingEdit(true);
    setFilterNotice(false);

    const { sanitized, wasFiltered } = await sanitizeText(raw);
    onEditMessage(msgId, sanitized, wasFiltered);

    if (wasFiltered) {
      setFilterNotice(true);
      setTimeout(() => setFilterNotice(false), 5000);
    }

    setEditingMsgId(null);
    setEditingText('');
    setSavingEdit(false);
  };

  return (
    <div className="rounded-3xl bg-[#faf4f8] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] p-4 sm:p-5 flex flex-col gap-4 h-full min-h-[260px] text-right">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#ecd3e5] dark:border-[#590d22] shrink-0">
        <div className="flex items-center gap-2 text-xs font-black text-[#38040e] dark:text-white">
          <Lock size={15} className="text-[#7209b7] dark:text-[#f72585]" />
          <span>چت هماهنگی</span>
        </div>
      </div>

      {/* Messages Thread */}
      {thread.length > 0 ? (
        <div
          ref={messagesContainerRef}
          className={`flex-1 min-h-[160px] ${
            fullHeight ? 'max-h-none' : 'max-h-[340px]'
          } overflow-y-auto space-y-2.5 px-1`}
        >
          {thread.map((msg) => {
            const isMe = msg.senderCode === currentUserCode;
            const isEditingThis = editingMsgId === msg.id;

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-start' : 'items-end'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs font-bold leading-relaxed ${
                    isMe
                      ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                      : 'bg-white dark:bg-[#1f0714] text-[#38040e] dark:text-white border border-[#ecd3e5] dark:border-[#590d22]'
                  }`}
                >
                  {isEditingThis ? (
                    <div className="space-y-2 min-w-[200px]">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleSaveEdit(msg.id);
                          } else if (e.key === 'Escape') {
                            handleCancelEdit();
                          }
                        }}
                        autoFocus
                        className="w-full py-1.5 px-2.5 rounded-xl bg-white text-[#2b091f] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#f72585]"
                      />
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={handleCancelEdit}
                          disabled={savingEdit}
                          className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[10px] font-black flex items-center gap-1 cursor-pointer"
                        >
                          <X size={11} />
                          <span>انصراف</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(msg.id)}
                          disabled={savingEdit || !editingText.trim()}
                          className="px-2.5 py-1 rounded-lg bg-[#f72585] hover:opacity-90 text-white text-[10px] font-black flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                        >
                          <Check size={11} />
                          <span>ذخیره</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>{msg.content}</div>
                      {msg.wasFiltered && (
                        <div className="mt-1.5 pt-1 border-t border-white/20 text-[10px] opacity-90 flex items-center gap-1">
                          <AlertTriangle size={11} />
                          <span>داده تماس یا لینک خارجی مخفی شد</span>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Timestamp + optional edited tag + own message actions */}
                <div className="flex items-center gap-2 mt-1 px-1">
                  <span className="text-[10px] text-[#6e5564] dark:text-[#d8b4cc] font-mono flex items-center gap-1.5">
                    <span>{msg.timestamp}</span>
                    {msg.isEdited && (
                      <span className="font-sans opacity-80">ویرایش‌شده</span>
                    )}
                  </span>

                  {isMe && !isEditingThis && (onEditMessage || onDeleteMessage) && (
                    confirmingDeleteId === msg.id && onDeleteMessage ? (
                      <div className="flex items-center gap-1.5 bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 rounded-xl px-2 py-0.5">
                        <span className="text-[10px] font-black text-rose-700 dark:text-rose-200">
                          حذف شود؟
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteMessage(msg.id);
                            setConfirmingDeleteId(null);
                          }}
                          className="px-1.5 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-black cursor-pointer"
                        >
                          بله
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingDeleteId(null)}
                          className="px-1.5 py-0.5 rounded-lg bg-white dark:bg-[#1f0714] border border-rose-200 dark:border-rose-800 text-[#590d22] dark:text-[#d8b4cc] text-[10px] font-bold cursor-pointer"
                        >
                          انصراف
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        {onEditMessage && (
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmingDeleteId(null);
                              handleStartEdit(msg);
                            }}
                            title="ویرایش پیام"
                            aria-label="ویرایش پیام"
                            className="p-1 rounded-lg text-[#6e5564] dark:text-[#d8b4cc] hover:text-[#7209b7] dark:hover:text-[#f72585] hover:bg-white/70 dark:hover:bg-[#1f0714] transition-colors cursor-pointer"
                          >
                            <Pencil size={12} />
                          </button>
                        )}
                        {onDeleteMessage && (
                          <button
                            type="button"
                            onClick={() => setConfirmingDeleteId(msg.id)}
                            title="حذف پیام"
                            aria-label="حذف پیام"
                            className="p-1 rounded-lg text-[#6e5564] dark:text-[#d8b4cc] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-white/70 dark:hover:bg-[#1f0714] transition-colors cursor-pointer"
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex-1" />
      )}

      {filterNotice && (
        <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-[11px] font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1.5">
          <AlertTriangle size={14} className="shrink-0" />
          <span>شماره تماس یا لینک خارجی جهت حفظ حریم خصوصی کاربران به صورت خودکار مخفی شد.</span>
        </div>
      )}

      {/* Quick Chips — visible only to the requester (not the listing owner) */}
      {!isOwner && (
        <div className="flex flex-wrap gap-1.5">
          {QUICK_SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleSend(s)}
              className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] text-[10px] font-bold text-[#7209b7] dark:text-[#e0b1cb] hover:border-[#f72585] cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="پیام خود را برای هماهنگی تحویل وارد کنید"
          className="flex-1 py-2.5 px-3.5 rounded-xl border border-[#dfc2d7] dark:border-[#590d22] bg-white dark:bg-[#1f0714] text-xs font-bold text-[#2b091f] dark:text-white focus:outline-none focus:border-[#f72585]"
        />
        <button
          type="submit"
          disabled={sending || !text.trim()}
          className="px-4 py-2.5 rounded-xl bg-[#f72585] text-white text-xs font-black flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
        >
          <Send size={14} />
          <span>ارسال</span>
        </button>
      </form>
    </div>
  );
};
