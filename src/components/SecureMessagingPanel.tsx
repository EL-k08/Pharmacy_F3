import React, { useState } from 'react';
import {
  MessageSquareLock,
  Send,
  ShieldAlert,
  Store,
  User,
} from 'lucide-react';
import { PrescriptionOrder, SecureChatMessage } from '../types/pharmacy';

interface SecureMessagingPanelProps {
  role: 'patient' | 'pharmacy';
  authToken: string;
  orders: PrescriptionOrder[];
  messages: SecureChatMessage[];
  onSendMessage: (msg: SecureChatMessage) => void;
}

/**
 * In-Platform Anti-Circumvention Messaging Panel.
 * Sanitizes outgoing messages via `/api/chat/sanitize` to mask phone numbers
 * and external links so transactions stay protected inside the platform.
 */
export const SecureMessagingPanel: React.FC<SecureMessagingPanelProps> = ({
  role,
  authToken,
  orders,
  messages,
  onSendMessage,
}) => {
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');
  const [draft, setDraft] = useState<string>('');
  const [warningNotice, setWarningNotice] = useState<string | null>(null);
  const [isSending, setIsSending] = useState<boolean>(false);

  const activeOrder = orders.find((o) => o.id === selectedOrderId) || orders[0] || null;
  const threadMessages = activeOrder
    ? messages.filter((m) => m.orderId === activeOrder.id)
    : [];

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrder || !draft.trim()) return;

    setWarningNotice(null);
    setIsSending(true);
    try {
      const res = await fetch('/api/chat/sanitize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ content: draft.trim() }),
      });

      const data = await res.json();
      const finalContent = data.success ? data.sanitizedContent : draft.trim();

      if (data.wasFiltered) {
        setWarningNotice(
          'هشدار ضد دور زدن پلتفرم: شماره تماس شخصی یا لینک خارجی جهت حفظ امنیت تراکنش و پوشش بیمه‌ای به‌صورت خودکار مخفی شد.'
        );
      }

      const newMsg: SecureChatMessage = {
        id: `msg-${Date.now()}`,
        orderId: activeOrder.id,
        trackingCode: activeOrder.trackingCode,
        senderRole: role,
        senderLabel:
          role === 'patient'
            ? `بیمار (#${activeOrder.patientCode})`
            : `${activeOrder.pharmacyName}`,
        content: finalContent,
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
        wasFiltered: Boolean(data.wasFiltered),
      };

      onSendMessage(newMsg);
      setDraft('');
    } finally {
      setIsSending(false);
    }
  };

  if (!activeOrder) {
    return (
      <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-8 border-2 border-dashed border-[#dfc2d7] dark:border-[#590d22] text-center space-y-2">
        <MessageSquareLock size={28} className="mx-auto text-[#7209b7]" />
        <h4 className="text-sm font-black text-[#38040e] dark:text-white">گفت‌وگوی امنی فعال نیست</h4>
        <p className="text-xs text-[#6e5564] dark:text-[#d8b4cc]">
          برای شروع ارتباط امن با داروساز، ابتدا یک سفارش ثبت شده لازم است.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 sm:p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-md space-y-4 text-right">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] flex items-center justify-center">
            <MessageSquareLock size={20} />
          </div>
          <div>
            <h4 className="text-sm font-black text-[#38040e] dark:text-white">
              کانال ارتباط امن پلتفرم
            </h4>
          </div>
        </div>

        <select
          value={activeOrder.id}
          onChange={(e) => setSelectedOrderId(e.target.value)}
          className="text-xs font-bold py-2 px-3 rounded-xl bg-[#FCF9F5] dark:bg-[#2b091f] border border-[#dfc2d7] dark:border-[#590d22] text-[#590d22] dark:text-white"
        >
          {orders.map((o) => (
            <option key={o.id} value={o.id}>
              سفارش {o.trackingCode} — {o.pharmacyName}
            </option>
          ))}
        </select>
      </div>

      {/* Messages */}
      <div className="space-y-3 max-h-64 overflow-y-auto p-3 rounded-2xl bg-[#FCF9F5] dark:bg-[#14030d] border border-[#ecd3e5] dark:border-[#590d22]">
        {threadMessages.length === 0 ? (
          <div className="text-center py-6 text-xs text-[#6e5564] dark:text-[#d8b4cc]">
            هنوز پیامی برای سفارش {activeOrder.trackingCode} ثبت نشده است.
          </div>
        ) : (
          threadMessages.map((msg) => {
            const isMine = msg.senderRole === role;
            return (
              <div key={msg.id} className={`flex flex-col ${isMine ? 'items-start' : 'items-end'}`}>
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs space-y-1 ${
                    isMine
                      ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                      : 'bg-white dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] text-[#2b091f] dark:text-white'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] opacity-85 font-bold">
                    {msg.senderRole === 'patient' ? (
                      <User size={11} />
                    ) : (
                      <Store size={11} />
                    )}
                    <span>{msg.senderLabel}</span>
                    <span>•</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <p className="leading-relaxed">{msg.content}</p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {warningNotice && (
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs font-bold flex items-center gap-2">
          <ShieldAlert size={15} className="shrink-0" />
          <span>{warningNotice}</span>
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSend} className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="پیام خود را بنویسید (برای تست فیلتر، می‌توانید شماره موبایل وارد کنید)..."
          className="flex-1 py-3 px-4 rounded-2xl border-2 border-[#dfc2d7] dark:border-[#590d22] bg-[#FCF9F5] dark:bg-[#2b091f] text-xs font-bold text-[#2b091f] dark:text-white focus:border-[#7209b7] focus:outline-none"
        />
        <button
          type="submit"
          disabled={isSending || !draft.trim()}
          className="py-3 px-5 rounded-2xl bg-[#f72585] hover:bg-[#590d22] disabled:opacity-50 text-white font-black text-xs flex items-center gap-1.5 cursor-pointer"
        >
          <span>ارسال</span>
          <Send size={14} className="rotate-45" />
        </button>
      </form>
    </div>
  );
};
