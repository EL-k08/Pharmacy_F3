import React, { useState } from 'react';
import {
  Handshake,
  Cog,
  Database,
  Gem,
  Heart,
  Share2,
  Users,
  Receipt,
  Coins,
  Store,
  CheckCircle2,
  Smartphone,
  QrCode,
  MessageSquare,
  ShieldCheck,
  Clock,
  CreditCard,
  HeartHandshake,
  Server,
  ScanLine,
  Building2,
} from 'lucide-react';

interface BmcPoint {
  text: string;
  icon: React.ElementType;
}

interface BmcBlockDetail {
  id: string;
  title: string;
  category: string;
  icon: React.ElementType;
  iconBg: string;
  accentText: string;
  points: BmcPoint[];
  metric: string;
  isCenterHighlight?: boolean;
  strategicAnalysis: string;
  taftEcosystemRole: string;
  fullBullets: string[];
  connectedIds: string[];
}

export const BMC_BLOCKS: BmcBlockDetail[] = [
  {
    id: 'partners',
    title: 'شرکای کلیدی',
    category: 'شبکه همکاران',
    icon: Handshake,
    iconBg: 'bg-[#7209b7]',
    accentText: 'text-[#7209b7] dark:text-[#f72585]',
    points: [
      { text: '۶ داروخانه منتخب تفت', icon: Store },
      { text: 'درگاه پرداخت و اقساط BNPL', icon: CreditCard },
      { text: 'صندوق‌های خیریه سلامت', icon: HeartHandshake },
    ],
    metric: '۶ داروخانه فعال در تفت',
    strategicAnalysis:
      'اتصال رسمی داروخانه‌های منتخب شهر و مراکز شبانه‌روزی به همراه سرویس اعتباری سلامت جهت پوشش کامل شهرستان تفت.',
    taftEcosystemRole: 'تضمین پایداری زنجیره تأمین دارو و رفع خلأ پلتفرم‌های کشوری.',
    fullBullets: [
      'داروخانه‌های منتخب شهرستان تفت و استان یزد',
      'درگاه‌های پرداخت شاپرک و سرویس اعتباری سلامت (BNPL)',
      'مراکز خیریه سلامت و حامیان نیکوکار محلی',
    ],
    connectedIds: ['activities', 'resources', 'costs'],
  },
  {
    id: 'activities',
    title: 'فعالیت‌های کلیدی',
    category: 'عملیات پلتفرم',
    icon: Cog,
    iconBg: 'bg-[#7209b7]',
    accentText: 'text-[#7209b7] dark:text-[#f72585]',
    points: [
      { text: 'خوانش OCR و استعلام کد نسخه', icon: ScanLine },
      { text: 'رزرو آنلاین موجودی و قیمت', icon: CheckCircle2 },
      { text: 'پیامک نوبت و باجه اکسپرس', icon: MessageSquare },
    ],
    metric: 'پردازش میانگین ۳ دقیقه‌ای',
    strategicAnalysis:
      'راستی‌آزمایی برخط نسخه‌های بیمه، کنترل موجودی قفسه پیش از مراجعه بیمار و مدیریت باجه تحویل ۲ دقیقه‌ای.',
    taftEcosystemRole: 'صفر کردن صف‌های انتظار و خطای نسخه‌خوانی.',
    fullBullets: [
      'دریافت و پردازش تصویر دست‌خط (OCR) و کد نسخه الکترونیک',
      'استعلام زنده موجودی انبار و قیمت‌گذاری شفاف قبل مراجعه',
      'اطلاع‌رسانی لحظه‌ای وضعیت آماده‌سازی از طریق پیامک',
    ],
    connectedIds: ['value', 'partners', 'resources'],
  },
  {
    id: 'resources',
    title: 'منابع کلیدی',
    category: 'زیرساخت و دارایی‌ها',
    icon: Database,
    iconBg: 'bg-[#590d22]',
    accentText: 'text-[#590d22] dark:text-[#f72585]',
    points: [
      { text: 'زیرساخت ابری و وب‌اپ PWA', icon: Server },
      { text: 'پایگاه داده دارویی تفت', icon: Database },
      { text: 'کادر فنی داروخانه‌های عضو', icon: Building2 },
    ],
    metric: 'پایداری ۹۹.۹٪ سامانه',
    strategicAnalysis:
      'سرورهای سریع استعلام بیمه، موتور هوشمند خوانش نسخه و متصدیان آموزش‌دیده در داروخانه‌های بومی تفت.',
    taftEcosystemRole: 'زیرساخت بومی مستقل و سریع با پوشش مناطق حومه تفت.',
    fullBullets: [
      'زیرساخت ابری امن و وب‌اپلیکیشن واکنش‌گرا بدون نیاز به نصب',
      'پایگاه داده دارویی و کدگذاری محرمانه نسخه‌ها',
      'شبکه متصدیان و دکتر داروسازان همکار در تفت',
    ],
    connectedIds: ['activities', 'value', 'partners'],
  },
  {
    id: 'value',
    title: 'ارزش‌های پیشنهادی',
    category: 'هسته ارزش‌آفرینی',
    icon: Gem,
    iconBg: 'bg-[#f72585]',
    accentText: 'text-[#f72585]',
    isCenterHighlight: true,
    points: [
      { text: 'تحویل ۲ دقیقه‌ای و حذف صف', icon: Clock },
      { text: 'شفافیت قیمت قبل از مراجعه', icon: Receipt },
      { text: 'اقساط ۲ تا ۱۲ ماه بدون ضامن', icon: CreditCard },
      { text: 'حمایت مهربانی دارویی تفت', icon: Heart },
    ],
    metric: 'صرفه‌جویی ۴۳ دقیقه‌ای زمان',
    strategicAnalysis:
      'پایان به ۴۵ دقیقه معطلی صف، ارائه پیش‌فاکتور شفاف و امکان خرید اقساطی داروهای مزمن.',
    taftEcosystemRole: 'تبدیل تفت به شهر پایلوت دریافت داروی بدون صف در استان یزد.',
    fullBullets: [
      'حذف کامل صف: تحویل ۲ دقیقه‌ای در باجه اکسپرس با کد عددی',
      'شفافیت مالی: استعلام موجودی و سهم بیمار پیش از خروج از منزل',
      'تسهیلات اقساطی: تقسیط ۲ تا ۱۲ ماهه داروهای گران‌قیمت',
      'مسئولیت اجتماعی: مشارکت مستقیم خیرین در نسخه نیازمندان',
    ],
    connectedIds: ['activities', 'resources', 'relationships', 'channels', 'segments', 'revenue'],
  },
  {
    id: 'relationships',
    title: 'ارتباط با مشتریان',
    category: 'تعامل و وفاداری',
    icon: Heart,
    iconBg: 'bg-[#38040e]',
    accentText: 'text-[#590d22] dark:text-[#f72585]',
    points: [
      { text: 'رهگیری زنده و چت امن بیمار', icon: ShieldCheck },
      { text: 'پیامک خودکار وضعیت آماده‌سازی', icon: MessageSquare },
      { text: 'حفظ محرمانگی با کد عددی', icon: Users },
    ],
    metric: 'رضایت ۹۴٪ مراجعان',
    strategicAnalysis:
      'ارتباط مبتنی بر احترام به وقت بیمار، حفظ محرمانگی نام با کد عددی اختصاصی و پیگیری لحظه‌ای.',
    taftEcosystemRole: 'کسب اعتماد کامل شهروندان و سالمندان شهرستان تفت.',
    fullBullets: [
      'داشبورد پایش زنده مراحل آماده شدن نسخه',
      'گفت‌وگوی امن بیمار و داروخانه با مسدودسازی شماره تماس',
      'ارسال پیامک خودکار به همراه کد تحویل باجه',
    ],
    connectedIds: ['value', 'segments', 'channels'],
  },
  {
    id: 'channels',
    title: 'کانال‌های دسترسی',
    category: 'کانال‌های ارتباطی',
    icon: Share2,
    iconBg: 'bg-[#c9883b]',
    accentText: 'text-[#9a6324] dark:text-[#e0a96d]',
    points: [
      { text: 'وب‌اپلیکیشن بدون نیاز به نصب', icon: Smartphone },
      { text: 'استندهای QR در مطب‌ها', icon: QrCode },
      { text: 'اطلاع‌رسانی پیامکی سریع', icon: MessageSquare },
    ],
    metric: 'دسترسی ۱۰۰٪ تحت وب',
    strategicAnalysis:
      'دسترسی فوری از مرورگر گوشی بدون نیاز به نصب برنامه همراه با استندهای QR در مطب‌ها.',
    taftEcosystemRole: 'پوشش اقشار مختلف حتی بدون گوشی‌های پیشرفته.',
    fullBullets: [
      'وب‌اپلیکیشن موبایل نسخه‌یار (PWA بدون نیاز به دانلود)',
      'استندهای QR در ورودی مطب‌ها و داروخانه‌های تفت',
      'سامانه پیامک اطلاع‌رسانی سریع و پیگیری کد',
    ],
    connectedIds: ['value', 'segments', 'relationships'],
  },
  {
    id: 'segments',
    title: 'بخش مشتریان',
    category: 'مخاطبان هدف',
    icon: Users,
    iconBg: 'bg-[#2b091f]',
    accentText: 'text-[#38040e] dark:text-white',
    points: [
      { text: 'خانواده‌های شهر تفت و حومه', icon: Users },
      { text: 'سالمندان و بیماران مزمن', icon: Heart },
      { text: 'داروخانه‌های خواهان نظم صف', icon: Store },
    ],
    metric: '۳۵,۰۰۰+ جمعیت تحت پوشش',
    strategicAnalysis:
      'جامعه هدف شامل شهروندان تفت، بخش‌های اسلامیه و نصرآباد، بیماران مزمن و داروخانه‌های همکار.',
    taftEcosystemRole: 'عدالت دسترسی دارویی برای ساکنان شهر و روستاهای تفت.',
    fullBullets: [
      'بیماران و خانواده‌های ساکن تفت و مناطق حومه',
      'سالمندان و بیماران مبتلا به بیماری‌های مزمن و خاص',
      'داروخانه‌های بومی برای مدیریت هوشمند صف و پیش‌سفارش',
    ],
    connectedIds: ['value', 'channels', 'relationships', 'revenue'],
  },
  {
    id: 'costs',
    title: 'ساختار هزینه‌ها',
    category: 'مدیریت هزینه‌ها',
    icon: Receipt,
    iconBg: 'bg-[#d81159]',
    accentText: 'text-[#d81159]',
    points: [
      { text: 'سرور ابری و پیامک خدماتی', icon: Server },
      { text: 'پشتیبانی و تیم پایش بومی', icon: Users },
      { text: 'انبارداری فیزیکی: ۰ تومان', icon: Store },
    ],
    metric: 'ساختار هزینه سبک',
    strategicAnalysis:
      'مدل بدون انبارداری دارو؛ پلتفرم بر بستر انبار داروخانه‌های عضو کار می‌کند.',
    taftEcosystemRole: 'مدل اقتصادی به‌صرفه و کاملاً مناسب شهرهای متوسط.',
    fullBullets: [
      'هزینه‌های سرور ابری، زیرساخت امنیت و پنل پیامک',
      'حقوق تیم پشتیبانی، بازبینی OCR و نظارت بومی',
      'چاپ و نصب استندهای QR در مطب‌ها',
    ],
    connectedIds: ['partners', 'activities', 'resources'],
  },
  {
    id: 'revenue',
    title: 'جریان‌های درآمدی',
    category: 'درآمدزایی پایدار',
    icon: Coins,
    iconBg: 'bg-[#2b8a3e]',
    accentText: 'text-[#2b8a3e] dark:text-emerald-400',
    points: [
      { text: 'اشتراک نرم‌افزار داروخانه‌ها', icon: Store },
      { text: 'حق سرویس ۴٪ و اقساط BNPL', icon: CreditCard },
      { text: 'پورسانت اجاره تجهیزات پزشکی', icon: Coins },
    ],
    metric: '۴ جریان درآمدی مکمل',
    strategicAnalysis:
      'درآمد ترکیبی از آبونمان ماهانه داروخانه‌ها، حق سرویس شفاف (۴٪) و کارمزد تسهیلات BNPL.',
    taftEcosystemRole: 'خودکفایی مالی پلتفرم و قابلیت توسعه به کل استان یزد.',
    fullBullets: [
      'حق اشتراک ماهانه نرم‌افزاری داروخانه‌های عضو شبکه تفت',
      'حق سرویس شفاف پلتفرم (سقف ۱۸ هزار تومان)',
      'کارمزد پرونده‌های تسهیلات اقساطی سلامت (BNPL)',
    ],
    connectedIds: ['value', 'segments', 'costs'],
  },
];

const GRAPH_COORDS: Record<string, { x: number; y: number }> = {
  value: { x: 420, y: 215 },
  partners: { x: 690, y: 90 },
  activities: { x: 690, y: 215 },
  resources: { x: 690, y: 340 },
  segments: { x: 150, y: 90 },
  relationships: { x: 150, y: 215 },
  channels: { x: 150, y: 340 },
  costs: { x: 560, y: 390 },
  revenue: { x: 280, y: 390 },
};

export const BmcCanvas: React.FC = () => {
  const [activeGraphId, setActiveGraphId] = useState<string>('value');

  const getBlock = (id: string) => BMC_BLOCKS.find((b) => b.id === id)!;
  const activeGraphBlock = getBlock(activeGraphId);

  return (
    <div className="space-y-5 text-right">
      {/* Header */}
      <div className="pb-4 border-b border-[#ebd4e5] dark:border-[#590d22]">
        <h2 className="text-xl sm:text-2xl font-black text-[#38040e] dark:text-white">
          بوم تعاملی مدل کسب‌وکار نسخه‌یار تفت (BMC)
        </h2>
      </div>

      {/* INTERACTIVE RELATIONSHIP MIND-MAP GRAPH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive SVG Network Map (7 Cols) */}
        <div className="lg:col-span-7 rounded-3xl p-4 sm:p-6 bg-gradient-to-br from-[#faf4f8] via-white to-[#f5eaf2] dark:from-[#190510] dark:via-[#230816] dark:to-[#17040e] border border-[#ecd3e5] dark:border-[#590d22]">
          <div className="relative w-full aspect-[16/10] min-h-[300px]">
            <svg viewBox="0 0 840 460" className="w-full h-full overflow-visible">
              {/* Connection Bezier Edges */}
              {BMC_BLOCKS.flatMap((src) =>
                src.connectedIds.map((targetId) => {
                  if (src.id > targetId) return null;
                  const p1 = GRAPH_COORDS[src.id];
                  const p2 = GRAPH_COORDS[targetId];
                  const isHighlighted =
                    activeGraphId === src.id || activeGraphId === targetId;
                  const midX = (p1.x + p2.x) / 2;
                  const midY = (p1.y + p2.y) / 2 - 22;

                  return (
                    <path
                      key={`${src.id}-${targetId}`}
                      d={`M ${p1.x} ${p1.y} Q ${midX} ${midY} ${p2.x} ${p2.y}`}
                      fill="none"
                      stroke={isHighlighted ? '#f72585' : '#d8b4cc'}
                      strokeWidth={isHighlighted ? 3 : 1.5}
                      strokeDasharray={isHighlighted ? undefined : '5 4'}
                      opacity={isHighlighted ? 0.95 : 0.4}
                      className="transition-all duration-300"
                    />
                  );
                })
              )}
            </svg>

            {/* Interactive Clickable Nodes Overlaid on Exact Coordinates */}
            {BMC_BLOCKS.map((block) => {
              const pos = GRAPH_COORDS[block.id];
              const isSelected = activeGraphId === block.id;
              const isNeighbor = activeGraphBlock.connectedIds.includes(block.id);
              const Icon = block.icon;

              return (
                <button
                  key={block.id}
                  type="button"
                  onClick={() => setActiveGraphId(block.id)}
                  style={{
                    left: `${(pos.x / 840) * 100}%`,
                    top: `${(pos.y / 460) * 100}%`,
                    transform: `translate(-50%, -50%) scale(${isSelected ? 1.12 : isNeighbor ? 1.03 : 0.95})`,
                  }}
                  className={`absolute z-10 px-2.5 py-2 rounded-2xl border-2 flex items-center gap-1.5 transition-all duration-300 cursor-pointer shadow-sm ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#590d22] to-[#f72585] text-white border-white shadow-lg'
                      : isNeighbor
                      ? 'bg-white dark:bg-[#2b091f] text-[#38040e] dark:text-white border-[#f72585]'
                      : 'bg-white/90 dark:bg-[#1f0714]/90 text-[#6e5564] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22] opacity-80'
                  }`}
                >
                  <Icon size={14} className="shrink-0" />
                  <span className="text-[10px] sm:text-xs font-black whitespace-nowrap">
                    {block.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Graph Node Live Inspector — Full Details Displayed Directly (5 Cols) */}
        <div className="lg:col-span-5 bg-[#faf4f8] dark:bg-[#250918] rounded-3xl p-5 sm:p-6 border border-[#ecd3e5] dark:border-[#590d22] space-y-4">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#ecd3e5] dark:border-[#590d22]">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${activeGraphBlock.iconBg} text-white flex items-center justify-center shrink-0`}>
                <activeGraphBlock.icon size={18} />
              </div>
              <div>
                <h4 className="text-base font-black text-[#38040e] dark:text-white">
                  {activeGraphBlock.title}
                </h4>
                <span className="text-[11px] font-bold text-[#f72585]">
                  {activeGraphBlock.category}
                </span>
              </div>
            </div>
            <span className="text-[11px] font-black text-[#7209b7] dark:text-[#f72585] text-left">
              {activeGraphBlock.metric}
            </span>
          </div>

          <div className="space-y-2">
            {activeGraphBlock.points.map((pt, idx) => {
              const PtIcon = pt.icon;
              return (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-white dark:bg-[#1f0714] border border-[#ecd3e5] dark:border-[#590d22] flex items-center gap-2 text-xs font-bold text-[#38040e] dark:text-white"
                >
                  <PtIcon size={14} className={`${activeGraphBlock.accentText} shrink-0`} />
                  <span>{pt.text}</span>
                </div>
              );
            })}
          </div>

          <div className="bg-white dark:bg-[#2b091f]/60 p-4 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] space-y-1.5">
            <span className="text-xs font-black text-[#590d22] dark:text-[#f72585] block">
              تحلیل استراتژیک:
            </span>
            <p className="text-xs text-[#2b091f] dark:text-[#e0b1cb] leading-relaxed">
              {activeGraphBlock.strategicAnalysis}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
