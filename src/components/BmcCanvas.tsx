import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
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
  LayoutGrid,
  Store,
  CheckCircle2,
  X,
  ArrowLeft,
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

type LensType = 'all' | 'patient' | 'pharmacy' | 'finance';

interface BmcPoint {
  text: string;
  icon: React.ElementType;
}

interface BmcBlockDetail {
  id: string;
  order: string;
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
}

export const BMC_BLOCKS: BmcBlockDetail[] = [
  {
    id: 'partners',
    order: '۰۱',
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
      'اتصال رسمی داروخانه‌های دکتر محمودی، دکتر حسینی بیوکی، دکتر دوانی، دکتر دهقانی و مراکز شبانه‌روزی به همراه سرویس اعتباری سلامت جهت پوشش کامل شهرستان تفت.',
    taftEcosystemRole: 'تضمین پایداری زنجیره تأمین دارو و رفع انحصار پلتفرم‌های کشوری.',
    fullBullets: [
      'داروخانه‌های منتخب شهرستان تفت و استان یزد',
      'درگاه‌های پرداخت شاپرک و سرویس اعتباری سلامت (BNPL)',
      'مراکز خیریه سلامت و حامیان نیکوکار محلی',
      'ناوگان پیک بومی شهرستان تفت',
    ],
  },
  {
    id: 'activities',
    order: '۰۲',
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
      'راستی‌آزمایی برخط نسخه‌های بیمه سلامت و تأمین اجتماعی، کنترل موجودی قفسه پیش از مراجعه بیمار و مدیریت باجه تحویل ۲ دقیقه‌ای.',
    taftEcosystemRole: 'صفر کردن صف‌های انتظار و خطای نسخه‌خوانی.',
    fullBullets: [
      'دریافت و پردازش تصویر دست‌خط (OCR) و کد نسخه الکترونیک',
      'استعلام زنده موجودی انبار و قیمت‌گذاری شفاف قبل مراجعه',
      'اطلاع‌رسانی لحظه‌ای وضعیت آماده‌سازی از طریق پیامک',
      'مدیریت درخواست‌های اقساط و صندوق مهربانی',
    ],
  },
  {
    id: 'resources',
    order: '۰۳',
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
      'سرورهای سریع استعلام بیمه، موتور هوشمند خوانش نسخه، و متصدیان آموزش‌دیده در داروخانه‌های بومی شهرستان تفت.',
    taftEcosystemRole: 'زیرساخت بومی مستقل و سریع با پوشش مناطق حومه تفت.',
    fullBullets: [
      'زیرساخت ابری امن و وب‌اپلیکیشن واکنش‌گرا بدون نیاز به نصب',
      'پایگاه داده دارویی و کدگذاری محرمانه نسخه‌ها',
      'شبکه متصدیان و دکتر داروسازان همکار در تفت',
    ],
  },
  {
    id: 'value',
    order: '۰۴',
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
      'بزرگ‌ترین ارزش‌آفرینی نسخه‌یار تفت، پایان کامل به ۴۵ دقیقه معطلی صف در داروخانه، پیش‌فاکتور شفاف و امکان خرید اقساطی داروهای مزمن است.',
    taftEcosystemRole: 'تبدیل تفت به شهر پایلوت دریافت داروی بدون صف در استان یزد.',
    fullBullets: [
      'حذف کامل صف: تحویل ۲ دقیقه‌ای در باجه اکسپرس با کد عددی',
      'شفافیت مالی: استعلام موجودی و سهم بیمار پیش از خروج از منزل',
      'تسهیلات اقساطی: تقسیط ۲ تا ۱۲ ماهه داروهای گران‌قیمت',
      'مسئولیت اجتماعی: مشارکت مستقیم خیرین در نسخه نیازمندان',
    ],
  },
  {
    id: 'relationships',
    order: '۰۵',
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
      'ارتباط مبتنی بر احترام به وقت بیمار، حفظ محرمانگی نام با کد عددی اختصاصی و پیگیری لحظه‌ای مراحل ۶گانه تا باجه تحویل.',
    taftEcosystemRole: 'کسب اعتماد کامل شهروندان و سالمندان شهرستان تفت.',
    fullBullets: [
      'داشبورد پایش زنده مراحل آماده شدن نسخه',
      'گفت‌وگوی امن بیمار و داروخانه با مسدودسازی شماره تماس',
      'ارسال پیامک خودکار به همراه کد تحویل باجه',
      'یادآوری تمدید نسخه‌های دوره‌ای بیماران مزمن',
    ],
  },
  {
    id: 'channels',
    order: '۰۶',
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
      'دسترسی فوری از طریق مرورگر گوشی بدون نیاز به نصب برنامه، همراه با استندهای QR در مطب پزشکان و داروخانه‌های خیابان ساحلی و بلوار بهشتی.',
    taftEcosystemRole: 'پوشش ۱۰۰ درصدی اقشار مختلف حتی بدون گوشی‌های پیشرفته.',
    fullBullets: [
      'وب‌اپلیکیشن موبایل نسخه‌یار (PWA بدون نیاز به دانلود)',
      'استندهای QR در ورودی مطب‌ها و داروخانه‌های تفت',
      'سامانه پیامک اطلاع‌رسانی سریع و پیگیری کد',
    ],
  },
  {
    id: 'segments',
    order: '۰۷',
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
      'جامعه هدف شامل شهروندان تفت، بخش‌های اسلامیه و نصرآباد، بیماران دیابتی و قلبی، و داروخانه‌های متقاضی کاهش ازدحام فیزیکی.',
    taftEcosystemRole: 'عدالت دسترسی دارویی برای ساکنان شهر و روستاهای تفت.',
    fullBullets: [
      'بیماران و خانواده‌های ساکن تفت و مناطق ییلاقی و حومه',
      'سالمندان و بیماران مبتلا به بیماری‌های مزمن و خاص',
      'داروخانه‌های بومی برای مدیریت هوشمند صف و پیش‌سفارش',
    ],
  },
  {
    id: 'costs',
    order: '۰۸',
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
    metric: 'ساختار هزینه سبک (Asset-Light)',
    strategicAnalysis:
      'مدل بدون انبارداری دارو؛ پلتفرم بر بستر انبار داروخانه‌های عضو کار می‌کند و هزینه‌ها به زیرساخت نرم‌افزاری، پیامک و پشتیبانی محدود است.',
    taftEcosystemRole: 'مدل اقتصادی به‌صرفه و کاملاً مناسب شهرهای متوسط.',
    fullBullets: [
      'هزینه‌های سرور ابری، زیرساخت امنیت و پنل پیامک',
      'حقوق تیم پشتیبانی، بازبینی OCR و نظارت بومی',
      'چاپ و نصب استندهای QR و معرفی محلی در مطب‌ها',
    ],
  },
  {
    id: 'revenue',
    order: '۰۹',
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
      'درآمد ترکیبی از آبونمان ماهانه داروخانه‌ها، حق سرویس شفاف (۴٪)، کارمزد تسهیلات BNPL و واسطه‌گری اجاره تجهیزات پزشکی در منزل.',
    taftEcosystemRole: 'خودکفایی مالی پلتفرم و قابلیت توسعه به کل استان یزد.',
    fullBullets: [
      'حق اشتراک ماهانه نرم‌افزاری داروخانه‌های عضو شبکه تفت',
      'حق سرویس شفاف پلتفرم (سقف ۱۸ هزار تومان)',
      'کارمزد پرونده‌های تسهیلات اقساطی سلامت (BNPL)',
      'پورسانت اجاره و تأمین تجهیزات پزشکی در منزل',
    ],
  },
];

export const BmcCanvas: React.FC = () => {
  const [activeLens, setActiveLens] = useState<LensType>('all');
  const [selectedBlock, setSelectedBlock] = useState<BmcBlockDetail | null>(null);

  useEffect(() => {
    if (!selectedBlock) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [selectedBlock]);

  const getBlock = (id: string) => BMC_BLOCKS.find((b) => b.id === id)!;

  const partners = getBlock('partners');
  const activities = getBlock('activities');
  const resources = getBlock('resources');
  const value = getBlock('value');
  const relationships = getBlock('relationships');
  const channels = getBlock('channels');
  const segments = getBlock('segments');
  const costs = getBlock('costs');
  const revenue = getBlock('revenue');

  const isBlockDimmed = (id: string) => {
    if (activeLens === 'all') return false;
    if (activeLens === 'patient') {
      return !['value', 'relationships', 'channels', 'segments'].includes(id);
    }
    if (activeLens === 'pharmacy') {
      return !['partners', 'activities', 'resources', 'value'].includes(id);
    }
    if (activeLens === 'finance') {
      return !['costs', 'revenue', 'value'].includes(id);
    }
    return false;
  };

  const renderStandardBlock = (block: BmcBlockDetail, extraClass = '') => {
    const Icon = block.icon;
    const dimmed = isBlockDimmed(block.id);

    return (
      <div
        onClick={() => setSelectedBlock(block)}
        className={`cursor-pointer rounded-3xl p-4 sm:p-5 border-2 transition-all duration-200 flex flex-col justify-between gap-4 ${extraClass} ${
          dimmed
            ? 'opacity-30 scale-[0.99]'
            : 'opacity-100 hover:border-[#f72585] hover:shadow-lg hover:-translate-y-0.5'
        } bg-white dark:bg-[#1f0714] border-[#ecd3e5] dark:border-[#590d22]`}
      >
        <div className="space-y-3">
          {/* Card Header with Icon & Order Number */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <div className="flex items-center gap-2 min-w-0">
              <div className={`w-8 h-8 rounded-xl ${block.iconBg} text-white flex items-center justify-center shrink-0 shadow-xs`}>
                <Icon size={16} />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white truncate">
                  {block.title}
                </h4>
              </div>
            </div>
            <span className="text-[11px] font-black text-stone-400 shrink-0">{block.order}</span>
          </div>

          {/* Scannable Visual Keyword Rows */}
          <ul className="space-y-2">
            {block.points.map((pt, idx) => {
              const PtIcon = pt.icon;
              return (
                <li
                  key={idx}
                  className="flex items-center gap-2 p-2 rounded-xl bg-[#FCF9F5] dark:bg-[#250918]/70 border border-[#f3e5f0] dark:border-[#590d22]/80 text-xs font-bold text-[#2b091f] dark:text-[#e0b1cb]"
                >
                  <PtIcon size={14} className={`${block.accentText} shrink-0`} />
                  <span className="leading-snug">{pt.text}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Clean Single-Line Metric Footer (Full readable text, no truncation) */}
        <div className="pt-2.5 border-t border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between gap-2 text-[11px]">
          <strong className={`${block.accentText} font-black`}>{block.metric}</strong>
          <span className="text-stone-400 font-bold flex items-center gap-1 shrink-0">
            جزئیات <ArrowLeft size={11} />
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5 text-right">
      {/* TOP HEADER & FOCUS LENSES */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#ebd4e5] dark:border-[#590d22]">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-black text-[#38040e] dark:text-white">
            بوم مدل کسب‌وکار نسخه‌یار تفت (BMC)
          </h2>
          <p className="text-xs text-[#6e5564] dark:text-[#d8b4cc]">
            نمایش ساختاریافته ۹ بلوک کلیدی؛ برای جزئیات بیشتر روی هر بلوک کلیک کنید یا لنز تمرکز را تغییر دهید.
          </p>
        </div>

        {/* Focus Lenses Segmented Control */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#faf4f8] dark:bg-[#2b091f] p-1.5 rounded-2xl border border-[#dfc2d7] dark:border-[#590d22] self-start lg:self-center">
          {[
            { id: 'all' as const, label: 'نمای کامل بوم', icon: LayoutGrid, activeBg: 'bg-[#590d22]' },
            { id: 'patient' as const, label: 'جریان بیمار', icon: Users, activeBg: 'bg-[#f72585]' },
            { id: 'pharmacy' as const, label: 'شراکت داروخانه', icon: Store, activeBg: 'bg-[#7209b7]' },
            { id: 'finance' as const, label: 'ساختار مالی', icon: Coins, activeBg: 'bg-[#2b8a3e]' },
          ].map((lens) => {
            const LensIcon = lens.icon;
            const isSelected = activeLens === lens.id;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveLens(lens.id)}
                className={`py-1.5 px-3 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? `${lens.activeBg} text-white shadow-xs`
                    : 'text-[#6e5564] dark:text-[#e0b1cb] hover:bg-white dark:hover:bg-[#38040e]'
                }`}
              >
                <LensIcon size={13} />
                <span>{lens.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* AT-A-GLANCE VISUAL ARCHITECTURE STRIP */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px] font-black text-center">
        <div className="py-2 px-3 rounded-2xl bg-[#fdf0f7] dark:bg-[#250918] text-[#590d22] dark:text-[#e0b1cb] border border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-center gap-2">
          <Users size={14} className="text-[#f72585]" />
          <span>سمت راست: بازار، کانال و ارتباط با بیمار</span>
        </div>
        <div className="py-2 px-3 rounded-2xl bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] text-white flex items-center justify-center gap-2 shadow-xs">
          <Gem size={14} />
          <span>مرکز بوم: ارزش هسته (تحویل ۲ دقیقه‌ای و شفافیت)</span>
        </div>
        <div className="py-2 px-3 rounded-2xl bg-[#f3e5f5] dark:bg-[#250918] text-[#7209b7] dark:text-[#e0b1cb] border border-[#d8b4cc] dark:border-[#590d22] flex items-center justify-center gap-2">
          <Cog size={14} className="text-[#7209b7] dark:text-[#f72585]" />
          <span>سمت چپ: عملیات، منابع و شرکای تفت</span>
        </div>
      </div>

      {/* 5-COLUMN / 9-BLOCK STANDARD BMC LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5 items-stretch">
        {/* COL 1 (Right in RTL): Customer Segments */}
        {renderStandardBlock(segments)}

        {/* COL 2: Customer Relationships (Top) + Channels (Bottom) */}
        <div className="flex flex-col gap-3.5">
          {renderStandardBlock(relationships, 'flex-1')}
          {renderStandardBlock(channels, 'flex-1')}
        </div>

        {/* COL 3 (Center Core Anchor): Value Propositions */}
        <div
          onClick={() => setSelectedBlock(value)}
          className={`cursor-pointer rounded-3xl p-4 sm:p-5 border-2 transition-all duration-200 flex flex-col justify-between gap-4 ${
            isBlockDimmed('value')
              ? 'opacity-30'
              : 'opacity-100 shadow-lg hover:shadow-xl hover:-translate-y-0.5'
          } bg-gradient-to-b from-[#fff5fa] to-white dark:from-[#2b091f] dark:to-[#1f0714] border-[#f72585]`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#f72585]/25">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#590d22] to-[#f72585] text-white flex items-center justify-center shadow-md shrink-0">
                  <Gem size={16} />
                </div>
                <h4 className="text-xs sm:text-sm font-black text-[#590d22] dark:text-[#f72585]">
                  {value.title}
                </h4>
              </div>
              <span className="text-[11px] font-black text-[#f72585]">{value.order}</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {value.points.map((pt, idx) => {
                const PtIcon = pt.icon;
                return (
                  <div
                    key={idx}
                    className="p-2.5 rounded-2xl bg-white dark:bg-[#1a050f] border border-[#ecd3e5] dark:border-[#7209b7]/50 flex items-center gap-2.5 text-xs font-black text-[#38040e] dark:text-white shadow-2xs"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] flex items-center justify-center shrink-0">
                      <PtIcon size={14} />
                    </div>
                    <span className="leading-snug">{pt.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#f72585]/20 flex items-center justify-between text-[11px]">
            <strong className="text-[#f72585] font-black">{value.metric}</strong>
            <span className="text-[#7209b7] dark:text-[#e0b1cb] font-bold flex items-center gap-1">
              تحلیل هسته <ArrowLeft size={11} />
            </span>
          </div>
        </div>

        {/* COL 4: Key Activities (Top) + Key Resources (Bottom) */}
        <div className="flex flex-col gap-3.5">
          {renderStandardBlock(activities, 'flex-1')}
          {renderStandardBlock(resources, 'flex-1')}
        </div>

        {/* COL 5 (Left in RTL): Key Partners */}
        {renderStandardBlock(partners)}
      </div>

      {/* BOTTOM FINANCIAL FOUNDATION ROW: Cost Structure (Right) + Revenue Streams (Left) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Cost Structure */}
        <div
          onClick={() => setSelectedBlock(costs)}
          className={`cursor-pointer rounded-3xl p-5 border-2 transition-all flex flex-col justify-between gap-4 ${
            isBlockDimmed('costs')
              ? 'opacity-30'
              : 'opacity-100 hover:border-[#d81159] hover:shadow-lg'
          } bg-white dark:bg-[#1f0714] border-[#ecd3e5] dark:border-[#590d22]`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#f3e5f0] dark:border-[#590d22]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#d81159] text-white flex items-center justify-center">
                  <Receipt size={16} />
                </div>
                <h4 className="text-xs sm:text-sm font-black text-[#d81159]">{costs.title}</h4>
              </div>
              <span className="text-[11px] font-black text-stone-400">{costs.order}</span>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { label: 'پشتیبانی و تیم نظارت بومی', pct: 45 },
                { label: 'زیرساخت ابری و پیامک تفت', pct: 35 },
                { label: 'استندهای QR و معرفی مطب‌ها', pct: 20 },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between font-bold text-[#2b091f] dark:text-[#e0b1cb] text-[11px]">
                    <span>{row.label}</span>
                    <span className="text-[#d81159]">{row.pct}٪</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-rose-50 dark:bg-[#2b091f] overflow-hidden">
                    <div className="h-full bg-[#d81159] rounded-full" style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between text-[11px]">
            <strong className="text-[#d81159] font-black">{costs.metric}</strong>
            <span className="text-stone-400 font-bold flex items-center gap-1">
              جزئیات <ArrowLeft size={11} />
            </span>
          </div>
        </div>

        {/* Revenue Streams */}
        <div
          onClick={() => setSelectedBlock(revenue)}
          className={`cursor-pointer rounded-3xl p-5 border-2 transition-all flex flex-col justify-between gap-4 ${
            isBlockDimmed('revenue')
              ? 'opacity-30'
              : 'opacity-100 hover:border-[#2b8a3e] hover:shadow-lg'
          } bg-white dark:bg-[#1f0714] border-[#ecd3e5] dark:border-[#590d22]`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#f3e5f0] dark:border-[#590d22]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#2b8a3e] text-white flex items-center justify-center">
                  <Coins size={16} />
                </div>
                <h4 className="text-xs sm:text-sm font-black text-[#2b8a3e] dark:text-emerald-400">
                  {revenue.title}
                </h4>
              </div>
              <span className="text-[11px] font-black text-stone-400">{revenue.order}</span>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { label: 'حق اشتراک نرم‌افزاری داروخانه‌ها', pct: 48 },
                { label: 'حق سرویس ۴٪ و کارمزد BNPL', pct: 34 },
                { label: 'پورسانت اجاره تجهیزات پزشکی', pct: 18 },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between font-bold text-[#2b091f] dark:text-[#e0b1cb] text-[11px]">
                    <span>{row.label}</span>
                    <span className="text-[#2b8a3e] dark:text-emerald-400">{row.pct}٪</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-emerald-50 dark:bg-[#2b091f] overflow-hidden">
                    <div className="h-full bg-[#2b8a3e] rounded-full" style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#f3e5f0] dark:border-[#590d22] flex items-center justify-between text-[11px]">
            <strong className="text-[#2b8a3e] dark:text-emerald-400 font-black">{revenue.metric}</strong>
            <span className="text-stone-400 font-bold flex items-center gap-1">
              جزئیات <ArrowLeft size={11} />
            </span>
          </div>
        </div>
      </div>

      {/* PORTALED STRATEGIC INSPECTION MODAL */}
      {selectedBlock &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in text-right overflow-y-auto"
            onClick={() => setSelectedBlock(null)}
          >
            <div
              className="relative w-full max-w-xl bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#ecd3e5] dark:border-[#7209b7] space-y-5 my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedBlock(null)}
                className="absolute top-5 left-5 p-2 text-stone-400 hover:text-stone-700 dark:hover:text-white rounded-full hover:bg-stone-100 dark:hover:bg-[#38040e] cursor-pointer"
                aria-label="بستن"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl ${selectedBlock.iconBg} text-white flex items-center justify-center shadow-lg`}>
                  <selectedBlock.icon size={24} />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#f72585] block">
                    بلوک {selectedBlock.order} · {selectedBlock.category}
                  </span>
                  <h3 className="text-xl font-black text-[#38040e] dark:text-white">
                    {selectedBlock.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-2">
                {selectedBlock.fullBullets.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] text-xs font-bold text-[#2b091f] dark:text-[#e0b1cb] flex items-center gap-2"
                  >
                    <CheckCircle2 size={14} className="text-[#f72585] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="bg-[#fcf9f5] dark:bg-[#2b091f]/50 p-4 rounded-2xl border border-[#ecd3e5] dark:border-[#590d22] space-y-1.5">
                <span className="text-xs font-black text-[#590d22] dark:text-[#f72585] block">
                  تحلیل استراتژیک در اکوسیستم تفت:
                </span>
                <p className="text-xs sm:text-sm text-[#2b091f] dark:text-[#e0b1cb] leading-relaxed">
                  {selectedBlock.strategicAnalysis}
                </p>
              </div>

              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl space-y-1">
                <span className="text-xs font-black text-emerald-900 dark:text-emerald-300 block">
                  نقش اختصاصی در پوشش خلأ منطقه‌ای تفت:
                </span>
                <p className="text-xs text-emerald-800 dark:text-emerald-200 leading-relaxed font-medium">
                  {selectedBlock.taftEcosystemRole}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedBlock(null)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white font-bold text-xs shadow-md hover:opacity-95 cursor-pointer"
              >
                بستن و ادامه بررسی بوم
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
