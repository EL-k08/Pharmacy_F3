import React, { useState, useRef } from 'react';
import { Globe, Smartphone, Share2, MessageSquare, Zap, ArrowLeft, BarChart2, Layers } from 'lucide-react';
import { DIGITAL_CHANNELS, DigitalChannelNode } from '../../data/phase3DossierData';
import { ArchifyCanvasShell } from './ArchifyCanvasShell';

const CHANNEL_ICON: Record<DigitalChannelNode['iconName'], React.FC<{ size?: number; className?: string }>> = {
  globe: Globe,
  smartphone: Smartphone,
  share2: Share2,
  message: MessageSquare,
};

const CHANNEL_METRICS: Record<
  DigitalChannelNode['id'],
  { speed: string; reach: string; priority: string; scores: { label: string; value: number }[]; x: number; shortLines: string[] }
> = {
  website: {
    speed: 'زیر ۶۰ ثانیه',
    reach: 'QR و جستجو',
    priority: 'درگاه اصلی',
    scores: [
      { label: 'سرعت ثبت نسخه', value: 96 },
      { label: 'بدون نیاز به نصب', value: 100 },
      { label: 'تایید آنی قیمت', value: 92 },
    ],
    x: 745,
    shortLines: ['وب‌سایت و وب‌اپ', '(Web / PWA)'],
  },
  mobile_app: {
    speed: 'تمدید ۱ کلیکی',
    reach: 'بیماران مزمن',
    priority: 'وفادارسازی',
    scores: [
      { label: 'تکرار نسخه ماهانه', value: 94 },
      { label: 'اعلان زنده', value: 90 },
      { label: 'مدیریت اقساط', value: 88 },
    ],
    x: 535,
    shortLines: ['اپلیکیشن موبایل', 'نسخه بیمار و پیگیری'],
  },
  social: {
    speed: 'ریلز ۶۰ ثانیه',
    reach: 'مخاطب بومی تفت',
    priority: 'جذب و اعتماد',
    scores: [
      { label: 'اثبات اجتماعی', value: 91 },
      { label: 'آموزش کوتاه', value: 89 },
      { label: 'هدایت به لندینگ', value: 82 },
    ],
    x: 325,
    shortLines: ['شبکه‌های اجتماعی محلی', 'و اینستاگرام'],
  },
  messengers: {
    speed: 'پیامک آنی',
    reach: 'شهر و روستا',
    priority: 'اطلاع‌رسانی',
    scores: [
      { label: 'سهولت سالمندان', value: 98 },
      { label: 'پایداری نت ضعیف', value: 95 },
      { label: 'ارسال کد باجه', value: 100 },
    ],
    x: 115,
    shortLines: ['پیام‌رسان‌ها و', 'اطلاع‌رسانی پیامکی'],
  },
};

export const DigitalPresenceSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<DigitalChannelNode['id']>('website');
  const [activeAspect, setActiveAspect] = useState<'scores' | 'role' | 'flow'>('scores');
  const svgRef = useRef<SVGSVGElement | null>(null);

  const activeChannel = DIGITAL_CHANNELS.find((c) => c.id === selectedId) || DIGITAL_CHANNELS[0];
  const activeMetrics = CHANNEL_METRICS[activeChannel.id];

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right">
      <div className="pb-4 border-b border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between gap-3">
        <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
          نقشه جامع حضور دیجیتال (Digital Presence Map)
        </h3>
        <span className="px-3 py-1 rounded-xl bg-[#faf4f8] dark:bg-[#250918] text-[11px] font-black text-[#7209b7] dark:text-[#f72585] border border-[#ecd3e5] dark:border-[#590d22] shrink-0">
          ۴ کانال متصل
        </span>
      </div>

      {/* Archify Interactive Topology Diagram */}
      <ArchifyCanvasShell
        title="ساختار توپولوژی کانال‌های ارتباطی تفت"
        badge="Ecosystem Map"
        fileSlug="darootaft-digital-presence"
        svgRef={svgRef}
        minHeightClass="min-h-[270px]"
      >
        {(canvasDark) => (
          <svg
            ref={svgRef}
            viewBox="0 0 860 255"
            className="w-full max-w-[860px] h-auto"
          >
            {/* Central Core Node */}
            <rect x="315" y="14" width="230" height="50" rx="16" fill="#7209b7" />
            <text x="430" y="45" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">
              هسته مرکزی نسخه‌یار تفت
            </text>

            {/* Curved Bezier Links + Channel Nodes */}
            {DIGITAL_CHANNELS.map((channel) => {
              const m = CHANNEL_METRICS[channel.id];
              const isSelected = selectedId === channel.id;
              return (
                <g
                  key={channel.id}
                  data-node-interactive="true"
                  onClick={() => setSelectedId(channel.id)}
                  className="cursor-pointer"
                >
                  <path
                    d={`M 430 64 C 430 112, ${m.x} 95, ${m.x} 138`}
                    fill="none"
                    stroke={isSelected ? '#f72585' : canvasDark ? '#590d22' : '#d8b4cc'}
                    strokeWidth={isSelected ? 3.5 : 1.8}
                    strokeDasharray={isSelected ? undefined : '5 4'}
                  />
                  <rect
                    x={m.x - 96}
                    y="138"
                    width="192"
                    height="94"
                    rx="18"
                    fill={isSelected ? '#f72585' : canvasDark ? '#250918' : '#ffffff'}
                    stroke={isSelected ? '#ffffff' : '#7209b7'}
                    strokeWidth={isSelected ? 3 : 1.8}
                  />
                  <text
                    x={m.x}
                    y="167"
                    textAnchor="middle"
                    fill={isSelected || canvasDark ? '#ffffff' : '#38040e'}
                    fontSize="12"
                    fontWeight="900"
                  >
                    <tspan x={m.x} dy="0">{m.shortLines[0]}</tspan>
                    <tspan x={m.x} dy="18">{m.shortLines[1]}</tspan>
                  </text>
                  <text
                    x={m.x}
                    y="214"
                    textAnchor="middle"
                    fill={isSelected ? 'rgba(255,255,255,0.92)' : '#f72585'}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {m.priority} · {m.speed}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </ArchifyCanvasShell>

      {/* Split Selector & Visual Metric Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {DIGITAL_CHANNELS.map((channel) => {
            const Icon = CHANNEL_ICON[channel.iconName];
            const isSelected = selectedId === channel.id;
            const metric = CHANNEL_METRICS[channel.id];
            return (
              <button
                key={channel.id}
                type="button"
                onClick={() => setSelectedId(channel.id)}
                className={`text-right p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 h-full min-h-[124px] ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#fdf0f7] to-white dark:from-[#38040e] dark:to-[#250918] border-[#f72585] shadow-md'
                    : 'bg-[#fcf9f5] dark:bg-[#190510] border-[#ecd3e5] dark:border-[#590d22] hover:border-[#7209b7]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? 'bg-gradient-to-tr from-[#7209b7] to-[#f72585] text-white'
                        : 'bg-white dark:bg-[#2b091f] text-[#7209b7] dark:text-[#f72585] border border-[#ecd3e5] dark:border-[#590d22]'
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="text-[12px] sm:text-[13px] font-black text-[#38040e] dark:text-white leading-snug break-words">
                      {channel.title}
                    </h4>
                    <span className="text-[11px] font-bold text-[#7209b7] dark:text-[#e0b1cb] block leading-snug">
                      {metric.reach}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-[#f3e5f0] dark:border-[#38040e] text-[11px]">
                  <span className="font-bold text-[#6e5564] dark:text-[#d8b4cc]">{metric.speed}</span>
                  <ArrowLeft size={14} className={isSelected ? 'text-[#f72585]' : 'text-[#9e7d91]'} />
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-6 bg-[#faf4f8] dark:bg-[#250918] rounded-3xl p-5 border border-[#ecd3e5] dark:border-[#590d22] flex flex-col justify-between gap-4">
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-white dark:bg-[#1a0511] border border-[#ecd3e5] dark:border-[#590d22]">
            {[
              { id: 'scores' as const, label: 'شاخص‌ها', icon: BarChart2 },
              { id: 'role' as const, label: 'کارکردها', icon: Layers },
              { id: 'flow' as const, label: 'مسیر تبدیل', icon: Zap },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isTabActive = activeAspect === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveAspect(tab.id)}
                  className={`py-2 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    isTabActive
                      ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white'
                      : 'text-[#590d22] dark:text-[#d8b4cc]'
                  }`}
                >
                  <TabIcon size={13} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 flex flex-col justify-center">
            {activeAspect === 'scores' && (
              <div className="space-y-2.5">
                {activeMetrics.scores.map((sc) => (
                  <div
                    key={sc.label}
                    className="p-3.5 rounded-2xl bg-white dark:bg-[#1a0511] border border-[#ecd3e5] dark:border-[#590d22] space-y-2"
                  >
                    <div className="flex justify-between gap-2 text-xs font-black">
                      <span className="text-[#38040e] dark:text-white leading-snug">{sc.label}</span>
                      <span className="tabular-nums text-[#f72585] shrink-0">
                        {sc.value.toLocaleString('fa-IR')}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#faf4f8] dark:bg-[#2b091f] overflow-hidden">
                      <div
                        style={{ width: `${sc.value}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#7209b7] to-[#f72585]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeAspect === 'role' && (
              <div className="space-y-2.5">
                {activeChannel.keyFunctions.map((fn, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white dark:bg-[#1a0511] border border-[#ecd3e5] dark:border-[#590d22] flex items-start gap-3 text-xs font-bold text-[#38040e] dark:text-white leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] tabular-nums font-black flex items-center justify-center shrink-0 mt-0.5">
                      {(idx + 1).toLocaleString('fa-IR')}
                    </span>
                    <span className="break-words">{fn}</span>
                  </div>
                ))}
              </div>
            )}

            {activeAspect === 'flow' && (
              <div className="space-y-2.5">
                {activeChannel.touchpointFlow.split('⟵').map((step, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-white dark:bg-[#1a0511] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between gap-3"
                  >
                    <span className="text-xs font-black text-[#38040e] dark:text-white leading-snug break-words">
                      {step.trim()}
                    </span>
                    <span className="text-[11px] tabular-nums font-black text-[#7209b7] dark:text-[#f72585] shrink-0">
                      گام {(i + 1).toLocaleString('fa-IR')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
