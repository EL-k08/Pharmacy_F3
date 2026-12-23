import {
  ExchangeCategory,
  ExchangeListing,
  ExchangeMessage,
  ExchangeRequest,
  ExchangeStatus,
  ExchangeType,
  ExchangeUrgency,
} from '../types/exchange';

export const EXCHANGE_STORAGE_KEYS = {
  listings: 'darootaft_exchange_listings_v1',
  requests: 'darootaft_exchange_requests_v1',
  messages: 'darootaft_exchange_messages_v1',
  reports: 'darootaft_exchange_reports_v1',
};

export const CATEGORY_LABELS: Record<ExchangeCategory, string> = {
  medicine: 'داروی مجاز',
  supplement: 'مکمل و ویتامین',
  hygiene: 'محصولات بهداشتی',
  cosmetic: 'مراقبتی و آرایشی',
};

export const EXCHANGE_TYPE_LABELS: Record<ExchangeType, string> = {
  donation: 'اهدای کالا',
  symbolic: 'فروش',
};

export const EXCHANGE_STATUS_LABELS: Record<ExchangeStatus, string> = {
  active: 'فعال',
  reserved: 'رزرو شده',
  exchanged: 'تبادل شده',
};

export const TAFT_CITIES = ['تفت', 'اسلامیه', 'نصرآباد', 'نیر', 'یزد'];

export const PROHIBITED_KEYWORDS = [
  'بازشده',
  'باز شده',
  'استفاده شده',
  'تزریقی',
  'آمپول',
  'انسولین',
  'یخچالی',
  'مخدر',
  'ترامادول',
  'متادون',
  'مورفین',
  'پتیدین',
  'بوپرنورفین',
  'کدئین بالا',
];

export function hasProhibitedContent(text: string): string | null {
  const normalized = text.trim().toLowerCase();
  for (const kw of PROHIBITED_KEYWORDS) {
    if (normalized.includes(kw.toLowerCase())) {
      return kw;
    }
  }
  return null;
}

export function getDaysUntilExpiry(expiryDate: string): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const exp = new Date(expiryDate);
  exp.setHours(0, 0, 0, 0);
  const diffMs = exp.getTime() - now.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function getExpiryUrgency(expiryDate: string): {
  level: ExchangeUrgency;
  daysLeft: number;
  label: string;
  badgeClass: string;
  dotClass: string;
} {
  const daysLeft = getDaysUntilExpiry(expiryDate);
  if (daysLeft < 60) {
    return {
      level: 'orange',
      daysLeft,
      label: daysLeft > 0 ? `${daysLeft} روز باقی‌مانده · فوری` : 'نزدیک انقضا',
      badgeClass: 'bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border-orange-300 dark:border-orange-800',
      dotClass: 'bg-orange-500',
    };
  }
  if (daysLeft <= 120) {
    return {
      level: 'yellow',
      daysLeft,
      label: `${daysLeft} روز باقی‌مانده`,
      badgeClass: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800',
      dotClass: 'bg-amber-500',
    };
  }
  return {
    level: 'green',
    daysLeft,
    label: `${daysLeft} روز باقی‌مانده`,
    badgeClass: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
    dotClass: 'bg-emerald-500',
  };
}

function futureDateISO(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().slice(0, 10);
}

// Inline SVG Data URI builder so sample thumbnails always render crisply with zero network errors
function makeProductSvg(label: string, sub: string, bg1: string, bg2: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" viewBox="0 0 600 420">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="600" height="420" fill="url(#g)"/>
    <circle cx="510" cy="70" r="95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="80" cy="360" r="110" fill="rgba(255,255,255,0.1)"/>
    <rect x="210" y="95" width="180" height="190" rx="28" fill="rgba(255,255,255,0.92)"/>
    <rect x="245" y="135" width="110" height="18" rx="9" fill="${bg1}"/>
    <rect x="260" y="168" width="80" height="12" rx="6" fill="rgba(89,13,34,0.28)"/>
    <circle cx="300" cy="230" r="24" fill="${bg2}" opacity="0.9"/>
    <path d="M292 230 h16 M300 222 v16" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
    <text x="300" y="342" text-anchor="middle" fill="#ffffff" font-family="Tahoma, sans-serif" font-size="24" font-weight="bold">${label}</text>
    <text x="300" y="376" text-anchor="middle" fill="rgba(255,255,255,0.88)" font-family="Tahoma, sans-serif" font-size="16">${sub}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const INITIAL_EXCHANGE_LISTINGS: ExchangeListing[] = [
  {
    id: 'EX-101',
    title: 'قرص ویتامین D3 50000 (پلمپ)',
    category: 'supplement',
    expiryDate: futureDateISO(45),
    quantity: 2,
    condition: 'new_sealed',
    description: '۲ بسته کاملاً نو و بازنشده در شرایط خشک نگهداری شده. مناسب مصرف ماهانه.',
    city: 'تفت',
    neighborhood: 'خیابان ساحلی',
    exchangeType: 'donation',
    images: [
      makeProductSvg('ویتامین D3 50000', 'بسته پلمپ · ۲ عدد', '#7209b7', '#f72585'),
      makeProductSvg('پلمپ کارخانه', 'تاریخ انقضای معتبر', '#590d22', '#b5179e'),
    ],
    status: 'active',
    ownerCode: '741029',
    ownerLabel: 'کاربر #741029',
    createdAt: 'امروز',
    reportCount: 0,
  },
  {
    id: 'EX-102',
    title: 'کرم ضدآفتاب SPF50 پوست چرب',
    category: 'cosmetic',
    expiryDate: futureDateISO(88),
    quantity: 1,
    condition: 'new_sealed',
    description: 'تیوب کاملاً پلمپ با هولوگرام اصالت. به دلیل تغییر نوع پوست با قیمت مناسب برای تبادل قرار داده شده است.',
    city: 'تفت',
    neighborhood: 'شهرک قدس',
    exchangeType: 'symbolic',
    symbolicPrice: 120000,
    images: [makeProductSvg('ضدآفتاب SPF50', 'پلمپ اصلی · فاقد چربی', '#b5179e', '#f72585')],
    status: 'active',
    ownerCode: '984210',
    ownerLabel: 'کاربر #984210',
    createdAt: 'دیروز',
    reportCount: 0,
  },
  {
    id: 'EX-103',
    title: 'محلول ضدعفونی‌کننده و شوینده ملایم',
    category: 'hygiene',
    expiryDate: futureDateISO(165),
    quantity: 3,
    condition: 'new_sealed',
    description: '۳ عدد شوینده بهداشتی بسته، مناسب پوست حساس و سالمندان. اهدایی یا قیمت نمادین.',
    city: 'اسلامیه',
    neighborhood: 'میدان امام',
    exchangeType: 'symbolic',
    symbolicPrice: 45000,
    images: [makeProductSvg('شوینده بهداشتی', 'پلمپ · ۳ عدد موجود', '#0f766e', '#10b981')],
    status: 'active',
    ownerCode: '612940',
    ownerLabel: 'کاربر #612940',
    createdAt: '۲ روز پیش',
    reportCount: 0,
  },
  {
    id: 'EX-104',
    title: 'مکمل کلسیم + منیزیم + زینک',
    category: 'supplement',
    expiryDate: futureDateISO(52),
    quantity: 1,
    condition: 'new_sealed',
    description: 'جعبه پلمپ ۶۰ عددی، بدون استفاده. اولویت تحویل حضوری در محدوده خیابان دارایی تفت.',
    city: 'تفت',
    neighborhood: 'خیابان دارایی',
    exchangeType: 'donation',
    images: [makeProductSvg('کلسیم و زینک', '۶۰ عددی · پلمپ', '#590d22', '#7209b7')],
    status: 'reserved',
    ownerCode: '852174',
    ownerLabel: 'کاربر #852174',
    reservedByCode: '984210',
    ownerConfirmed: true,
    requesterConfirmed: false,
    createdAt: '۳ روز پیش',
    reportCount: 0,
  },
  {
    id: 'EX-105',
    title: 'پماد مرطوب‌کننده اوره ۵٪ (نو)',
    category: 'hygiene',
    expiryDate: futureDateISO(190),
    quantity: 1,
    condition: 'new_sealed',
    description: 'آکبند و دارای برچسب سلامت. تبادل با موفقیت بین دو کاربر تفت انجام شد.',
    city: 'نصرآباد',
    neighborhood: 'بلوار ولیعصر',
    exchangeType: 'donation',
    images: [makeProductSvg('مرطوب‌کننده اوره ۵٪', 'تحویل‌شده با موفقیت', '#1e40af', '#7209b7')],
    status: 'exchanged',
    ownerCode: '984210',
    ownerLabel: 'کاربر #984210',
    reservedByCode: '741029',
    ownerConfirmed: true,
    requesterConfirmed: true,
    createdAt: 'هفته گذشته',
    reportCount: 0,
  },
  {
    id: 'EX-106',
    title: 'بسته گاز استریل و چسب ضدحساسیت',
    category: 'medicine',
    expiryDate: futureDateISO(140),
    quantity: 4,
    condition: 'new_sealed',
    description: 'اقلام پانسمان بسته‌بندی استریل کارخانه، بدون بازشدگی و تاریخ معتبر.',
    city: 'تفت',
    neighborhood: 'بلوار کوثر',
    exchangeType: 'donation',
    images: [makeProductSvg('ملزومات پانسمان', 'بسته استریل پلمپ', '#047857', '#065f46')],
    status: 'exchanged',
    ownerCode: '612940',
    ownerLabel: 'کاربر #612940',
    reservedByCode: '852174',
    ownerConfirmed: true,
    requesterConfirmed: true,
    createdAt: '۱۰ روز پیش',
    reportCount: 0,
  },
  {
    id: 'EX-107',
    title: 'شربت زینک سولفات کودکان (پلمپ)',
    category: 'supplement',
    expiryDate: futureDateISO(112),
    quantity: 1,
    condition: 'new_sealed',
    description: 'شیشه کاملاً آکبند و دارای برچسب اصالت، در دمای مناسب نگهداری شده است.',
    city: 'تفت',
    neighborhood: 'بلوار شهدا',
    exchangeType: 'symbolic',
    symbolicPrice: 68000,
    images: [makeProductSvg('شربت زینک سولفات', 'بسته پلمپ · تاریخ معتبر', '#7c3aed', '#ec4899')],
    status: 'active',
    ownerCode: '528413',
    ownerLabel: 'کاربر #528413',
    createdAt: 'امروز',
    reportCount: 0,
  },
  {
    id: 'EX-108',
    title: 'شامپو ضدشوره ملایم روزانه (نو)',
    category: 'hygiene',
    expiryDate: futureDateISO(155),
    quantity: 1,
    condition: 'new_sealed',
    description: 'بطری کاملاً پلمپ و بدون استفاده؛ به دلیل تغییر نسخه پزشک با قیمت مناسب عرضه می‌شود.',
    city: 'تفت',
    neighborhood: 'خیابان ساحلی',
    exchangeType: 'symbolic',
    symbolicPrice: 95000,
    images: [makeProductSvg('شامپو ضدشوره ملایم', 'آکبند · فاقد سولفات', '#0369a1', '#0ea5e9')],
    status: 'active',
    ownerCode: '693104',
    ownerLabel: 'کاربر #693104',
    createdAt: 'دیروز',
    reportCount: 0,
  },
];

export const INITIAL_EXCHANGE_REQUESTS: ExchangeRequest[] = [
  {
    id: 'REQ-201',
    listingId: 'EX-104',
    listingTitle: 'مکمل کلسیم + منیزیم + زینک',
    listingImage: INITIAL_EXCHANGE_LISTINGS[3].images[0],
    fromCode: '984210',
    toCode: '852174',
    type: 'donation',
    note: 'امروز عصر ساعت ۱۹ محدوده خیابان دارایی می‌تونم حضوری تحویل بگیرم.',
    status: 'accepted',
    createdAt: '۲ ساعت پیش',
  },
  {
    id: 'REQ-202',
    listingId: 'EX-102',
    listingTitle: 'کرم ضدآفتاب SPF50 پوست چرب',
    listingImage: INITIAL_EXCHANGE_LISTINGS[1].images[0],
    fromCode: '741029',
    toCode: '984210',
    type: 'symbolic',
    note: 'در مورد تحویل حضوری کرم در محدوده شهرک قدس هماهنگ کنیم.',
    status: 'pending',
    createdAt: 'دیروز',
  },
];

export const INITIAL_EXCHANGE_MESSAGES: ExchangeMessage[] = [
  {
    id: 'MSG-301',
    listingId: 'EX-104',
    senderCode: '984210',
    senderRole: 'requester',
    content: 'سلام، برای تحویل حضوری ساعت ۱۹ جلوی داروخانه میدان امام مناسب هست؟',
    timestamp: '۱۷:۲۰',
  },
  {
    id: 'MSG-302',
    listingId: 'EX-104',
    senderCode: '852174',
    senderRole: 'owner',
    content: 'بله عالیه، بسته پلمپ رو همون ساعت تحویل می‌دم.',
    timestamp: '۱۷:۳۵',
  },
];

export function clientSanitizeExchangeText(raw: string): { sanitized: string; wasFiltered: boolean } {
  let sanitized = raw.trim();
  let wasFiltered = false;
  const phoneRegex = /(\+?98|0)?9\d{9}|0\d{2,3}[-]?\d{7,8}|[۰-۹]{10,11}/g;
  const linkOrIdRegex = /(https?:\/\/\S+|t\.me\/\S+|@\w{3,})/gi;
  if (phoneRegex.test(sanitized)) {
    sanitized = sanitized.replace(phoneRegex, '[شماره تماس مخفی شد]');
    wasFiltered = true;
  }
  if (linkOrIdRegex.test(sanitized)) {
    sanitized = sanitized.replace(linkOrIdRegex, '[لینک خارجی مسدود شد]');
    wasFiltered = true;
  }
  return { sanitized, wasFiltered };
}

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

/**
 * Merges explicit ExchangeRequest records with any chat threads initiated by a
 * non-owner user so that every coordinated product always appears in both the
 * requester's "درخواست‌های ارسالی" and the owner's "درخواست‌های دریافتی".
 */
export function buildEffectiveExchangeRequests(
  listings: ExchangeListing[],
  requests: ExchangeRequest[],
  messages: ExchangeMessage[]
): ExchangeRequest[] {
  const result: ExchangeRequest[] = [...requests];
  const seenKeys = new Set<string>(
    requests.map((r) => `${r.listingId}::${r.fromCode}`)
  );

  // Iterate newest-first so derived note reflects the latest message from the requester
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    const listing = listings.find((l) => l.id === msg.listingId);
    if (!listing) continue;
    if (msg.senderCode === listing.ownerCode) continue;

    const key = `${msg.listingId}::${msg.senderCode}`;
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);

    result.push({
      id: `REQ-MSG-${msg.listingId}-${msg.senderCode}`,
      listingId: listing.id,
      listingTitle: listing.title,
      listingImage: listing.images[0] || '',
      fromCode: msg.senderCode,
      toCode: listing.ownerCode,
      type: listing.exchangeType,
      note: msg.content,
      status: listing.status === 'exchanged' ? 'completed' : 'pending',
      createdAt: msg.timestamp || 'لحظاتی پیش',
    });
  }

  return result;
}
