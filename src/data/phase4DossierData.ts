export type EvidenceKind = 'empirical' | 'assumption';
export type DeliveryStatus = 'done' | 'partial' | 'rejected';
export type Phase4Role = 'patient' | 'pharmacy' | 'admin';

export interface StorySlide {
  id: string;
  label: string;
  headline: string;
  metric: string;
  copy: string;
  tag: string;
}

export const PROMOTION_STORY_SLIDES: StorySlide[] = [
  {
    id: 'problem',
    label: 'بحران بومی تفت',
    headline: '۴۵ دقیقه معطلی در صف داروخانه و شکست پلتفرم‌های تهرانی',
    metric: '۰٪ پوشش',
    copy: 'در تست‌های میدانی خیابان ساحلی، دارایی و شهرک قدس تفت، پلتفرم‌های کشوری آدرس را خارج از محدوده اعلام می‌کنند و شهروندان ناچار به مراجعه حضوری پرخطر هستند.',
    tag: 'چرا الان؟',
  },
  {
    id: 'solution',
    label: 'راه‌حل بومی',
    headline: 'ثبت آنلاین نسخه، تایید علمی داروساز و باجه اکسپرس ۲ دقیقه‌ای',
    metric: '۲ دقیقه',
    copy: 'نسخه‌یار تفت با پیش‌پردازش CV و خوانش هوشمند نسخ کاغذی و الکترونیک، موجودی واقعی ۶ داروخانه منتخب را پیش از خروج بیمار از منزل قطعی می‌کند.',
    tag: 'ارزش محوری',
  },
  {
    id: 'trust',
    label: 'اعتماد و حریم خصوصی',
    headline: 'کد محرمانه ۶ رقمی در صف عمومی و تفکیک شفاف سهم بیمه',
    metric: '۱۰۰٪ ناشناس',
    copy: 'در تابلوی نوبت عمومی هیچ نام بیمار یا دارویی دیده نمی‌شود؛ پرداخت با پیش‌فاکتور دقیق سهم بیمه و امکان تقسیط بدون ضامن برای نسخ سنگین انجام می‌گیرد.',
    tag: 'مزیت رقابتی',
  },
  {
    id: 'scale',
    label: 'مقیاس‌پذیری و اقتصاد',
    headline: 'چهار جریان درآمدی پایدار با نسبت LTV:CAC بالای ۶ برابر',
    metric: '۶.۴×',
    copy: 'اشتراک نرم‌افزاری داروخانه‌ها، حق سرویس شفاف ۴٪، ارسال بومی و کارمزد اقساط سلامت مدلی خودپایدار ایجاد کرده که برای کل شهرستان‌های استان یزد قابل تکثیر است.',
    tag: 'فرصت رشد',
  },
];

export interface EvidenceItem {
  id: string;
  title: string;
  kind: EvidenceKind;
  source: string;
  value: string;
  note: string;
}

export const EVIDENCE_VS_ASSUMPTIONS: EvidenceItem[] = [
  {
    id: 'ev-1',
    title: 'عدم سرویس‌دهی اسنپ‌دکتر و تپسی‌دارو در تفت',
    kind: 'empirical',
    source: 'تست میدانی مستقیم روی ۴ محله تفت',
    value: '۱۰۰٪ تاییدشده',
    note: 'در تمامی موقعیت‌های تست‌شده خطای خارج از محدوده یا فروشگاه صفر ثبت شد.',
  },
  {
    id: 'ev-2',
    title: 'میانگین زمان صف عصرگاهی در داروخانه‌های مرکز شهر',
    kind: 'empirical',
    source: 'مشاهده میدانی ساعات ۱۸ تا ۲۱',
    value: '۳۲ تا ۴۸ دقیقه',
    note: 'بیشترین نارضایتی مربوط به ناموجود بودن یک قلم پس از انتظار طولانی بود.',
  },
  {
    id: 'ev-3',
    title: 'نرخ خطای کمتر در نسخ تایپی نسبت به دست‌نویس کم‌نور',
    kind: 'empirical',
    source: 'آزمون داخلی پیش‌پردازش sharp + Vision OCR',
    value: '۴۲۲ گارد فعال',
    note: 'تصاویر تار یا کم‌کنتراست پیش از ثبت نهایی متوقف و درخواست عکس واضح داده می‌شود.',
  },
  {
    id: 'ev-4',
    title: 'کارآمدی کد عددی ۶ رقمی در حذف اضطراب حریم خصوصی',
    kind: 'empirical',
    source: 'بازخورد کاربران دمو و مسئول فنی داروخانه',
    value: 'پذیرش بالا',
    note: 'نمایش کد #۹۸۴۲۱۰ بدون نام بیمار مورد تایید کامل داروخانه منتخب قرار گرفت.',
  },
  {
    id: 'as-1',
    title: 'نرخ تبدیل ماهانه ۱۴٪ تا ۲۰٪ پس از کمپین QR مطب‌ها',
    kind: 'assumption',
    source: 'مدل‌سازی قیف AIDA (نیاز به پایلوت واقعی)',
    value: 'فرضیه رشد',
    note: 'تا زمان نصب واقعی استند در درمانگاه‌های تفت باید در دوره ۳ ماهه راستی‌آزمایی شود.',
  },
  {
    id: 'as-2',
    title: 'نرخ پذیرش خرید اقساطی در نسخ بالای ۳۰۰ هزار تومان',
    kind: 'assumption',
    source: 'برآورد رفتاری پرسونای خانواده و بیماران مزمن',
    value: 'فرضیه مالی',
    note: 'نرخ واقعی نکول و تقاضا پس از اتصال به درگاه اعتباری رسمی اندازه‌گیری خواهد شد.',
  },
  {
    id: 'as-3',
    title: 'هزینه جذب مشتری (CAC) حدود ۴۸ هزار تومان از کانال بومی',
    kind: 'assumption',
    source: 'برآورد هزینه استند QR و محتوای ایتا',
    value: 'فرضیه بازاریابی',
    note: 'ممکن است در ماه‌های آغازین با افزایش تبلیغات حضوری تغییر کند.',
  },
  {
    id: 'as-4',
    title: 'آمادگی ۶ داروخانه همکار برای پرداخت اشتراک ماهانه ۱.۸۵ م‌ت',
    kind: 'assumption',
    source: 'الگوی قیمت‌گذاری SaaS محلی',
    value: 'فرضیه B2B',
    note: 'نیازمند امضای قرارداد پایلوت رایگان ۲ ماهه و اثبات کاهش تماس‌های تلفنی داروخانه.',
  },
];

export interface WebVitalMetric {
  id: string;
  code: string;
  title: string;
  value: string;
  target: string;
  score: number;
  status: 'good' | 'improve';
}

export const WEB_PERFORMANCE_METRICS: WebVitalMetric[] = [
  { id: 'lcp', code: 'LCP', title: 'سرعت بارگذاری محتوای اصلی', value: '1.8s', target: '< 2.5s', score: 94, status: 'good' },
  { id: 'inp', code: 'INP', title: 'واکنش به تعامل کاربر', value: '110ms', target: '< 200ms', score: 92, status: 'good' },
  { id: 'cls', code: 'CLS', title: 'پایداری چیدمان صفحه', value: '0.04', target: '< 0.1', score: 96, status: 'good' },
  { id: 'ttfb', code: 'TTFB', title: 'پاسخ اولیه سرور Express', value: '240ms', target: '< 600ms', score: 90, status: 'good' },
];

export interface AssumptionComparisonRow {
  id: string;
  area: string;
  phase1Assumption: string;
  finalReality: string;
  shiftType: 'اصلاح‌شده' | 'تاییدشده' | 'تغییر بنیادین';
  lesson: string;
}

export const PHASE1_VS_REALITY: AssumptionComparisonRow[] = [
  {
    id: 'cmp-1',
    area: 'ورود و احراز هویت',
    phase1Assumption: 'ورود ساده صرفاً با کد پیگیری و بدون کنترل نقش سخت‌گیرانه',
    finalReality: 'توکن HMAC سرور، تفکیک سخت بیمار/داروخانه/مدیر و ورود دوحالته OTP',
    shiftType: 'تغییر بنیادین',
    lesson: 'امنیت پرونده دارویی اجازه سوئیچ آزاد نقش بدون احراز سرور را نمی‌دهد.',
  },
  {
    id: 'cmp-2',
    area: 'خوانش نسخه کاغذی (OCR)',
    phase1Assumption: 'ارسال مستقیم تصویر خام کاربر به مدل Vision کافی است',
    finalReality: 'نیاز به پیش‌پردازش sharp (Grayscale/Upscale/Contrast) و گارد خطای 422',
    shiftType: 'اصلاح‌شده',
    lesson: 'خط دست‌نویس کم‌رنگ و نور ضعیف نیازمند پاک‌سازی تصویری پیش از OCR است.',
  },
  {
    id: 'cmp-3',
    area: 'تغییر وضعیت سفارش',
    phase1Assumption: 'امکان شبیه‌سازی دستی پیشرفت مراحل توسط کاربر بیمار در دمو',
    finalReality: 'رهگیری کاملاً فقط‌خواندنی برای بیمار؛ تغییر صرفاً در کارتابل داروساز',
    shiftType: 'تغییر بنیادین',
    lesson: 'اعتماد به سامانه زمانی شکل می‌گیرد که کاربر نتواند وضعیت تایید علمی را جعل کند.',
  },
  {
    id: 'cmp-4',
    area: 'نمایش صف تحویل',
    phase1Assumption: 'نمایش نام بیمار و نام داروخانه در تابلوی نوبت زنده',
    finalReality: 'نمایش صرفاً کد عددی ۶ رقمی محرمانه بدون نام بیمار و اقلام نسخه',
    shiftType: 'اصلاح‌شده',
    lesson: 'در شهرهای کوچک مثل تفت محرمانگی هویت بیمار حساسیت دوچندان دارد.',
  },
  {
    id: 'cmp-5',
    area: 'ساختار پوشش جغرافیایی',
    phase1Assumption: 'تمرکز بر ارسال پستی و ناوگان پیک کشوری در سطح شهر',
    finalReality: 'تمرکز بر تحویل ۲ دقیقه‌ای باجه اکسپرس + پیک بومی در شعاع تفت و اسلامیه',
    shiftType: 'تاییدشده',
    lesson: 'تحویل سریع در باجه هزینه و زمان را نسبت به پیک بین‌شهری به شدت کاهش می‌دهد.',
  },
];

export interface ScenarioRevisionItem {
  id: string;
  phase: string;
  title: string;
  before: string;
  after: string;
  reason: string;
}

export const SCENARIO_REVISIONS: ScenarioRevisionItem[] = [
  {
    id: 'rev-1',
    phase: 'فاز ۱ ⟵ ۲',
    title: 'افزودن کنترل دسترسی RBAC واقعی',
    before: 'یک داشبورد مشترک با دکمه‌های تغییر وضعیت در سمت کاربر',
    after: 'صفحه ورود مجزا و پنل‌های ایزوله بیمار، داروخانه و مدیر کل',
    reason: 'جلوگیری از دستکاری علمی سفارش و انطباق با استاندارد امنیتی',
  },
  {
    id: 'rev-2',
    phase: 'فاز ۲ ⟵ ۳',
    title: 'تقویت خط لوله پردازش تصویر نسخه',
    before: 'ارسال تک‌مرحله‌ای تصویر با نرخ خوانش ناقص روی جوهر سبز/سیاه',
    after: 'فیلتر چندمرحله‌ای کنتراست، حذف نویز، Upscale و پاسخ ساختاریافته JSON',
    reason: 'افزایش دقت خوانش اقلام چاپی و دست‌نویس پزشکی در نور محیط',
  },
  {
    id: 'rev-3',
    phase: 'فاز ۳',
    title: 'پالایش سرورمحور گفت‌وگوی امن',
    before: 'چت ساده متنی بین بیمار و داروخانه بدون فیلتر محتوا',
    after: 'ماسک خودکار شماره تماس و لینک خارجی از طریق /api/chat/sanitize',
    reason: 'جلوگیری از دور زدن پلتفرم و نشت اطلاعات تماس شخصی',
  },
  {
    id: 'rev-4',
    phase: 'فاز ۳ ⟵ ۴',
    title: 'یکپارچه‌سازی ۱۰ سناریو و Seed Data غنی',
    before: '۵ سناریوی منفرد با داده‌های نمونه پراکنده در پرونده تحلیلی',
    after: '۱۰ سناریوی تجاری بهم‌پیوسته روی ۶ داروخانه، ۱۲ دارو و ۱۰ سفارش واقعی‌نما',
    reason: 'آمادگی کامل برای دمو زنده در جلسه دفاع و تست یکپارچگی',
  },
];

export interface FinalStatusItem {
  id: string;
  module: string;
  category: 'پرونده تحلیلی' | 'محصول MVP' | 'مستندات و امنیت';
  status: DeliveryStatus;
  owner: string;
  verification: string;
}

export const FINAL_STATUS_MATRIX: FinalStatusItem[] = [
  { id: 'st-1', module: 'بوم مدل کسب‌وکار، قیف فروش و ماتریس رقبا', category: 'پرونده تحلیلی', status: 'done', owner: 'تیم محصول', verification: 'بازبینی‌شده با شواهد میدانی تفت' },
  { id: 'st-2', module: 'تحلیل ارزش تبادلی، درآمدی و گردش کار', category: 'پرونده تحلیلی', status: 'done', owner: 'تیم تحلیل', verification: 'شبیه‌ساز زنده درآمد و مقایسه رقبا' },
  { id: 'st-3', module: 'نقشه حضور دیجیتال، پرسونا و شبیه‌ساز AIDA', category: 'پرونده تحلیلی', status: 'done', owner: 'تیم UI/UX', verification: 'تعاملی و منطبق بر تفت' },
  { id: 'st-4', module: 'احراز هویت RBAC و جداسازی نقش‌ها در سرور', category: 'مستندات و امنیت', status: 'done', owner: 'تیم بک‌اند', verification: 'تست توکن HMAC و مسدودسازی نقش' },
  { id: 'st-5', module: 'پیش‌پردازش CV و خوانش هوشمند نسخه (OCR)', category: 'محصول MVP', status: 'done', owner: 'تیم AI/CV', verification: 'آزمون روی نسخ چاپی و دست‌نویس' },
  { id: 'st-6', module: 'جستجوگر دارو، پیش‌فاکتور بیمه و اقساط سلامت', category: 'محصول MVP', status: 'done', owner: 'تیم فرانت‌اند', verification: 'اجرای بدون خطای ماشین‌حساب هزینه' },
  { id: 'st-7', module: 'چت امن ضد دور زدن پلتفرم و صف ناشناس ۶ رقمی', category: 'مستندات و امنیت', status: 'done', owner: 'تیم بک‌اند', verification: 'ماسک خودکار شماره و لینک' },
  { id: 'st-8', module: 'اجرای یکپارچه ۱۰ سناریوی تجاری و Seed Data', category: 'محصول MVP', status: 'done', owner: 'تیم فول‌استک', verification: 'قابل اجرا در پنل دمو فاز ۴' },
  { id: 'st-9', module: 'اتصال زنده به وب‌سرویس بیمه و سامانه تیتک', category: 'محصول MVP', status: 'partial', owner: 'تیم یکپارچه‌سازی', verification: 'نیازمند مجوز رسمی پس از دفاع (شبیه‌سازی‌شده)' },
  { id: 'st-10', module: 'پرداخت شاپرکی واقعی و تسویه بانکی', category: 'محصول MVP', status: 'partial', owner: 'تیم مالی', verification: 'نیازمند نماد اعتماد در فاز پایلوت' },
  { id: 'st-11', module: 'نمایش نام بیمار در تابلوی عمومی باجه', category: 'مستندات و امنیت', status: 'rejected', owner: 'شورای معماری', verification: 'ردشده به دلیل نقض حریم خصوصی' },
  { id: 'st-12', module: 'تغییر وضعیت سفارش از سمت کاربر بیمار', category: 'محصول MVP', status: 'rejected', owner: 'شورای معماری', verification: 'ردشده به دلیل ریسک جعل تایید داروساز' },
];

export interface RoadmapMilestone {
  horizon: '3m' | '6m';
  phaseTitle: string;
  goals: string[];
  bottleneck: string;
  risk: string;
  mitigation: string;
}

export const ROADMAP_ITEMS: RoadmapMilestone[] = [
  {
    horizon: '3m',
    phaseTitle: 'سه‌ماهه اول: پایلوت عملیاتی در تفت',
    goals: [
      'استقرار آزمایشی در ۳ داروخانه منتخب (محمودی، بیوکی، دوانی)',
      'نصب استند QR در درمانگاه‌های پرتردد و کمپین ایتا/پیامک',
      'اندازه‌گیری واقعی نرخ تبدیل، خطای OCR و زمان انتظار باجه',
      'اخذ اینماد، قرارداد درگاه پرداخت و تکمیل تست نفوذ پایه',
    ],
    bottleneck: 'مقاومت برخی تکنسین‌های باسابقه برای کار هم‌زمان با دو نرم‌افزار',
    risk: 'تداخل موجودی قفسه با سفارش ثبت‌شده در اوج شلوغی عصر',
    mitigation: 'آموزش ۱۵ دقیقه‌ای در محل + حالت تایید دستی سریع داروخانه',
  },
  {
    horizon: '6m',
    phaseTitle: 'سه‌ماهه دوم: تثبیت خدمات و اتصال رسمی در تفت',
    goals: [
      'اتصال رسمی به سرویس‌های بیمه پایه، تیتک و پرونده سلامت الکترونیک',
      'فعال‌سازی کیف‌پول اعتباری و BNPL واقعی برای نسخ مزمن و گران',
      'پوشش کامل داروخانه‌های تفت و راه‌اندازی داشبورد تحلیل مصرف دارو',
      'راه‌اندازی یادآور هوشمند تمدید ماهانه دارو برای بیماران دیابتی و قلبی',
    ],
    bottleneck: 'زمان‌بر بودن دریافت مجوزهای رسمی سازمان غذا و دارو و بیمه‌ها',
    risk: 'افزایش نرخ نکول در خریدهای اقساطی بدون اعتبارسنجی دقیق',
    mitigation: 'شروع BNPL با سقف محدود و همکاری با یک لندتک دارای مجوز',
  },
];

// RICH SEED DATA FOR PHASE 4 (Drugs, Users, Orders, Pharmacies)
export interface SeedDrug {
  id: string;
  name: string;
  category: string;
  form: string;
  price: number;
  insurancePct: number;
  stock: number;
  requiresRx: boolean;
}

export const SEED_DRUGS: SeedDrug[] = [
  { id: 'D-01', name: 'متفورمین ۵۰۰', category: 'دیابت / مزمن', form: 'قرص', price: 48000, insurancePct: 70, stock: 180, requiresRx: true },
  { id: 'D-02', name: 'آتورواستاتین ۲۰', category: 'قلبی و عروقی', form: 'قرص', price: 112000, insurancePct: 70, stock: 145, requiresRx: true },
  { id: 'D-03', name: 'لوزارتان ۵۰', category: 'فشار خون', form: 'قرص', price: 95000, insurancePct: 70, stock: 120, requiresRx: true },
  { id: 'D-04', name: 'آموکسی‌سیلین ۵۰۰', category: 'آنتی‌بیوتیک', form: 'کپسول', price: 68000, insurancePct: 65, stock: 95, requiresRx: true },
  { id: 'D-05', name: 'اسپری سالبوتامول', category: 'تنفسی', form: 'اسپری', price: 145000, insurancePct: 70, stock: 42, requiresRx: true },
  { id: 'D-06', name: 'انسولین قلمی نوورپید', category: 'دیابت / تخصصی', form: 'قلم تزریقی', price: 540000, insurancePct: 80, stock: 24, requiresRx: true },
  { id: 'D-07', name: 'استامینوفن کدئین', category: 'مسکن', form: 'قرص', price: 45000, insurancePct: 50, stock: 210, requiresRx: false },
  { id: 'D-08', name: 'شربت دیفن‌هیدرامین', category: 'سرماخوردگی', form: 'شربت', price: 52000, insurancePct: 40, stock: 88, requiresRx: false },
  { id: 'D-09', name: 'قرص ویتامین D3 50000', category: 'مکمل / OTC', form: 'سافت‌ژل', price: 89000, insurancePct: 0, stock: 160, requiresRx: false },
  { id: 'D-10', name: 'دستگاه تست قند خون', category: 'تجهیزات خانگی', form: 'پک کامل', price: 980000, insurancePct: 0, stock: 15, requiresRx: false },
];

export interface SeedUser {
  id: string;
  code: string;
  name: string;
  role: Phase4Role;
  roleLabel: string;
  scope: string;
  phoneMasked: string;
}

export const SEED_USERS: SeedUser[] = [
  { id: 'U-01', code: '984210', name: 'زهرا رضایی', role: 'patient', roleLabel: 'بیمار', scope: 'ثبت نسخه، پیگیری فقط‌خواندنی، اقساط', phoneMasked: '0913***1234' },
  { id: 'U-02', code: '741029', name: 'حسین محمدی', role: 'patient', roleLabel: 'بیمار مزمن', scope: 'تمدید ماهانه دیابت، باجه اکسپرس', phoneMasked: '0913***5678' },
  { id: 'U-03', code: '100201', name: 'دکتر علیرضا محمودی', role: 'pharmacy', roleLabel: 'داروخانه همکار', scope: 'کارتابل تریاژ، تایید علمی، تحویل باجه', phoneMasked: '035-3262****' },
  { id: 'U-04', code: '100202', name: 'دکتر مهدی بیوکی', role: 'pharmacy', roleLabel: 'داروخانه شبانه‌روزی', scope: 'مدیریت نسخ شبانه ۲۴ ساعته', phoneMasked: '035-3262****' },
  { id: 'U-05', code: '900100', name: 'مدیر کل سامانه تفت', role: 'admin', roleLabel: 'مدیر سامانه', scope: 'پایش KPI، ممیزی RBAC (فقط‌خواندنی روی سفارش)', phoneMasked: '0913***9001' },
];

export interface BusinessScenario10 {
  id: string;
  orderIndex: number;
  title: string;
  role: Phase4Role;
  roleLabel: string;
  endpoint: string;
  precondition: string;
  action: string;
  expectedResult: string;
  seedRef: string;
}

export const BUSINESS_SCENARIOS_10: BusinessScenario10[] = [
  {
    id: 'BIZ-01',
    orderIndex: 1,
    title: 'احراز هویت نقش‌محور و جداسازی ورود',
    role: 'patient',
    roleLabel: 'بیمار',
    endpoint: 'POST /api/auth/login',
    precondition: 'شناسه عددی ۶ رقمی بیمار (984210) و رمز ترکیبی',
    action: 'ارسال درخواست ورود به دروازه احراز سرور',
    expectedResult: 'صدور توکن HMAC و قفل کاربر در فضای اختصاصی بیمار',
    seedRef: 'کاربر زهرا رضایی',
  },
  {
    id: 'BIZ-02',
    orderIndex: 2,
    title: 'جستجوی زنده دارو و محاسبه سهم بیمه',
    role: 'patient',
    roleLabel: 'بیمار',
    endpoint: 'GET /api/drugs/search',
    precondition: 'ورود حداقل ۲ کاراکتر فارسی در جستجوگر دارو',
    action: 'استعلام متفورمین ۵۰۰ و انسولین نوورپید',
    expectedResult: 'محاسبه دقیق سهم بیمه، حق سرویس ۴٪ و مبلغ قابل پرداخت',
    seedRef: '۲ قلم از Seed دارویی',
  },
  {
    id: 'BIZ-03',
    orderIndex: 3,
    title: 'آپلود تصویر نسخه و پیش‌پردازش OCR',
    role: 'patient',
    roleLabel: 'بیمار',
    endpoint: 'POST /api/ocr-prescription',
    precondition: 'تصویر واضح JPG/PNG نسخه چاپی یا دست‌نویس',
    action: 'Grayscale، حذف نویز، Upscale و استخراج Vision JSON',
    expectedResult: 'جدول دارو، دوز و تعداد بدون خطای ساختاری',
    seedRef: 'سفارش DFT-8841',
  },
  {
    id: 'BIZ-04',
    orderIndex: 4,
    title: 'ثبت نسخه الکترونیک با اعتبارسنجی دوطرفه',
    role: 'patient',
    roleLabel: 'بیمار',
    endpoint: 'POST /api/validate/prescription',
    precondition: 'کدملی ۱۰ رقمی، موبایل ۰۹ و کد رهگیری معتبر',
    action: 'انتخاب داروخانه دکتر محمودی و ثبت نسخه',
    expectedResult: 'صدور کد رهگیری یکتا و ورود به صف تریاژ',
    seedRef: 'سفارش DFT-9842',
  },
  {
    id: 'BIZ-05',
    orderIndex: 5,
    title: 'محاسبه و درخواست اقساط سلامت (BNPL)',
    role: 'patient',
    roleLabel: 'بیمار',
    endpoint: 'ماژول InstallmentModal',
    precondition: 'نسخه سنگین بالای سقف نقدی (انسولین / تجهیزات)',
    action: 'انتخاب پلن ۳ ماهه و مشاهده قسط شفاف',
    expectedResult: 'ثبت درخواست تقسیط بدون ضامن با نرخ کارمزد شفاف',
    seedRef: 'تجهیزات D-10 / D-06',
  },
  {
    id: 'BIZ-06',
    orderIndex: 6,
    title: 'بررسی علمی و تایید موجودی توسط داروساز',
    role: 'pharmacy',
    roleLabel: 'داروخانه',
    endpoint: 'پنل PharmacyAdminPanel',
    precondition: 'ورود متصدی داروخانه دکتر محمودی (100201)',
    action: 'تطابق اقلام و تایید عدم تداخل دارویی',
    expectedResult: 'تغییر وضعیت از «در انتظار بررسی» به «بسته‌بندی»',
    seedRef: 'داروخانه mahmoudi',
  },
  {
    id: 'BIZ-07',
    orderIndex: 7,
    title: 'آماده‌سازی باجه اکسپرس و صف ناشناس',
    role: 'pharmacy',
    roleLabel: 'داروخانه',
    endpoint: 'LiveOrderQueue',
    precondition: 'اتمام بسته‌بندی و پلمپ محرمانه اقلام نسخه',
    action: 'ارتقا به وضعیت «آماده تحویل در باجه»',
    expectedResult: 'نمایش کد #۹۸۴۲۱۰ بدون نام بیمار یا نام دارو در صف',
    seedRef: 'تابلوی نوبت عمومی',
  },
  {
    id: 'BIZ-08',
    orderIndex: 8,
    title: 'گفت‌وگوی امن و پالایش شماره تماس و لینک',
    role: 'pharmacy',
    roleLabel: 'داروخانه',
    endpoint: 'POST /api/chat/sanitize',
    precondition: 'وجود سفارش فعال بین بیمار و داروخانه',
    action: 'ارسال پیام حاوی شماره موبایل شخصی یا لینک خارجی',
    expectedResult: 'ماسک خودکار داده حساس و ثبت پرچم امنیتی سرور',
    seedRef: 'ماژول SecureMessagingPanel',
  },
  {
    id: 'BIZ-09',
    orderIndex: 9,
    title: 'پایش KPI شبکه و تفکیک جریان درآمدی',
    role: 'admin',
    roleLabel: 'مدیر سامانه',
    endpoint: 'AdminDashboard',
    precondition: 'ورود مدیر کل سامانه (900100)',
    action: 'بررسی ارزش نسخ، سهم ۴ منبع درآمدی و عملکرد ۶ داروخانه',
    expectedResult: 'نمودار مقایسه‌ای دقیق ۶ مرکز بدون نیاز به دستکاری سفارش',
    seedRef: '۶ داروخانه فعال تفت',
  },
  {
    id: 'BIZ-10',
    orderIndex: 10,
    title: 'گارد امنیتی منع تغییر وضعیت توسط بیمار و مدیر',
    role: 'admin',
    roleLabel: 'مدیر سامانه',
    endpoint: 'RBAC Guard / 403',
    precondition: 'نقش غیر از داروخانه متصدی سفارش',
    action: 'تلاش برای ارتقا یا جعل وضعیت تحویل نسخه',
    expectedResult: 'مسدودسازی عملیات و حفظ یکپارچگی علمی فرآیند',
    seedRef: 'سیاست امنیتی Zero-Bypass',
  },
];

export const DEFENSE_CHECKLIST = [
  { id: 'def-1', title: 'ورود با نقش بیمار (984210) و نمایش رهگیری فقط‌خواندنی', group: 'دمو زنده' },
  { id: 'def-2', title: 'تست جستجوی دارو، ماشین‌حساب بیمه و انتقال به فرم نسخه', group: 'دمو زنده' },
  { id: 'def-3', title: 'آپلود تصویر نسخه و نمایش خط لوله پیش‌پردازش CV + OCR', group: 'دمو زنده' },
  { id: 'def-4', title: 'خروج و ورود با نقش داروخانه (100201) جهت تغییر مرحله سفارش', group: 'تفکیک نقش' },
  { id: 'def-5', title: 'تست مسدودسازی شماره تماس در گفت‌وگوی امن سفارش', group: 'امنیت' },
  { id: 'def-6', title: 'ورود مدیر کل (900100) و ارائه KPI و ماتریس فاز ۴', group: 'ارائه نهایی' },
  { id: 'def-7', title: 'بررسی تکمیل فایل‌های README.md، AI_DISCLOSURE.md و پوشه /docs', group: 'مستندسازی' },
];

// ============================================================
// REDESIGNED PHASE 4 STRUCTURED DATA (4 INTERACTIVE PANELS)
// ============================================================

export interface SemesterMilestone {
  id: string;
  phase: string;
  title: string;
  focus: string;
  initialThought: string;
  challenge: string;
  pivot: string;
  uncertaintyNote: string;
  progress: number;
}

export const SEMESTER_TIMELINE: SemesterMilestone[] = [
  {
    id: 'ms-1',
    phase: 'فاز ۱',
    title: 'مسئله‌شناسی و ایده اولیه',
    focus: 'مشاهده صف داروخانه در تفت و عدم پوشش پلتفرم‌های کشوری',
    initialThought: 'تصور می‌کردیم صرفاً ارسال آنلاین عکس نسخه و پیک در شهر مشکل را حل می‌کند.',
    challenge: 'در بررسی اولیه مشخص شد بسیاری از بیماران تفت تحویل سریع حضوری را بر انتظار پیک ترجیح می‌دهند.',
    pivot: 'تمرکز از ناوگان پیک کشوری به باجه اکسپرس ۲ دقیقه‌ای در ۶ داروخانه منتخب تغییر کرد.',
    uncertaintyNote: 'الگوی ترجیح بین باجه اکسپرس و پیک هنوز به پایلوت واقعی چندماهه نیاز دارد.',
    progress: 25,
  },
  {
    id: 'ms-2',
    phase: 'فاز ۲',
    title: 'مدل کسب‌وکار و معماری ارزش',
    focus: 'بوم BMC، جریان‌های درآمدی و نقشه اصطکاک‌های بیمار',
    initialThought: 'فرض می‌کردیم نمایش نام بیمار در تابلوی نوبت برای اطلاع‌رسانی سریع مناسب است.',
    challenge: 'بازخورد کاربران در شهر کوچک تفت نشان داد نگرانی جدی نسبت به افشای هویت و نوع دارو وجود دارد.',
    pivot: 'کد ۶ رقمی ناشناس جایگزین نام بیمار در صف عمومی شد.',
    uncertaintyNote: 'حساسیت حریم خصوصی در گروه‌های سنی مختلف نیازمند سنجش میدانی گسترده‌تر است.',
    progress: 50,
  },
  {
    id: 'ms-3',
    phase: 'فاز ۳',
    title: 'طراحی تجربه کاربری و MVP',
    focus: 'ساخت جریان‌های اصلی ثبت نسخه، OCR، تریاژ داروخانه و خدمات مکمل',
    initialThought: 'گمان می‌رفت ارسال مستقیم عکس نسخه به مدل خوانش برای استخراج دقیق اقلام کافی باشد.',
    challenge: 'عکس‌های کم‌نور و دست‌نویس‌های شتاب‌زده نرخ خطای خوانش را بالا بردند.',
    pivot: 'پیش‌پردازش تصویر، گارد کیفیت و امکان بررسی نهایی توسط داروساز اضافه شد.',
    uncertaintyNote: 'دقت خوانش روی دست‌خط‌های بسیار نامخوانا همچنان وابسته به بازبینی انسانی است.',
    progress: 75,
  },
  {
    id: 'ms-4',
    phase: 'فاز ۴',
    title: 'ارزیابی نقادانه و جمع‌بندی نهایی',
    focus: 'تفکیک شواهد تجربی از فرضیات، بازنگری سناریوها و نقشه راه پس از MVP',
    initialThought: 'انتظار می‌رفت تمام ۱۰ سناریو در نسخه دانشگاهی به سرویس‌های زنده بیرونی متصل باشند.',
    challenge: 'دریافت مجوز وب‌سرویس بیمه، تیتک و درگاه بانکی در بازه یک ترم عملی نیست.',
    pivot: 'مرزبندی شفاف بین بخش‌های کامل، داده‌های شبیه‌سازی‌شده و موارد خارج از محدوده فعلی.',
    uncertaintyNote: 'پایداری اقتصادی اشتراک و تقسیط تنها پس از پایلوت واقعی قابل داوری قطعی است.',
    progress: 100,
  },
];

export type ScientificStatus = 'empirical' | 'assumption';

export interface CriticalEvidenceCard {
  id: string;
  claim: string;
  kind: ScientificStatus;
  confidence: number;
  hedgingLabel: string;
  source: string;
  realityNote: string;
}

export const CRITICAL_EVIDENCE_CARDS: CriticalEvidenceCard[] = [
  {
    id: 'ce-1',
    claim: 'پلتفرم‌های کشوری در ۴ محله اصلی تفت پوشش فعال ندارند',
    kind: 'empirical',
    confidence: 95,
    hedgingLabel: 'مشاهده مستقیم میدانی',
    source: 'بررسی لوکیشن‌های خیابان ساحلی، دارایی و شهرک قدس',
    realityNote: 'در تمامی نقاط آزمون‌شده پیغام خارج از محدوده ثبت شد.',
  },
  {
    id: 'ce-2',
    claim: 'زمان انتظار عصرگاهی در داروخانه می‌تواند به ۳۲ تا ۴۸ دقیقه برسد',
    kind: 'empirical',
    confidence: 88,
    hedgingLabel: 'محدوده مشاهده‌شده در نمونه کوچک',
    source: 'مشاهده بازه ساعت ۱۸ تا ۲۱ در تفت',
    realityNote: 'این بازه ممکن است در فصول مختلف یا روزهای غیرپیک متفاوت باشد.',
  },
  {
    id: 'ce-3',
    claim: 'تصاویر کم‌نور و تار بدون پیش‌پردازش دچار خطای خوانش می‌شوند',
    kind: 'empirical',
    confidence: 90,
    hedgingLabel: 'تأییدشده در آزمون داخلی',
    source: 'تست pipeline پیش‌پردازش تصویر و OCR',
    realityNote: 'افزودن گارد کیفیت خطای ثبت اشتباه را به شکل محسوسی کاهش داد.',
  },
  {
    id: 'ce-4',
    claim: 'نمایش کد ۶ رقمی به جای نام بیمار اضطراب محرمانگی را کاهش می‌دهد',
    kind: 'empirical',
    confidence: 82,
    hedgingLabel: 'پذیرش بالا در بازخورد اولیه',
    source: 'بررسی کاربران دمو و نظر مسئول فنی',
    realityNote: 'برای سنجش تعمیم‌پذیری، به جامعه آماری بزرگ‌تر نیاز است.',
  },
  {
    id: 'ce-5',
    claim: 'نرخ تبدیل ماهانه ۱۴٪ تا ۲۰٪ از طریق استند QR مطب‌ها',
    kind: 'assumption',
    confidence: 35,
    hedgingLabel: 'فرضیه نیازمند آزمون پایلوت',
    source: 'مدل‌سازی نظری قیف AIDA',
    realityNote: 'به دلیل نبود استقرار واقعی در مطب‌ها، این عدد فعلاً برآورد ذهنی است.',
  },
  {
    id: 'ce-6',
    claim: 'هزینه جذب هر کاربر (CAC) در حدود ۴۸ هزار تومان خواهد بود',
    kind: 'assumption',
    confidence: 30,
    hedgingLabel: 'برآورد اولیه بدون داده تاریخی',
    source: 'تخمین تبلیغات محلی و محتوای پیام‌رسان',
    realityNote: 'ممکن است در شروع کار و رقابت محلی تغییر چشمگیر داشته باشد.',
  },
  {
    id: 'ce-7',
    claim: 'داروخانه‌ها حاضر به پرداخت اشتراک ماهانه ۱.۸۵ میلیون تومانی هستند',
    kind: 'assumption',
    confidence: 40,
    hedgingLabel: 'احتمال مشروط به اثبات بازگشت سرمایه',
    source: 'الگوی قیمت‌گذاری B2B',
    realityNote: 'احتمالاً پیش از دریافت هزینه، دوره پایلوت رایگان لازم خواهد بود.',
  },
  {
    id: 'ce-8',
    claim: 'تقاضای بالا برای پرداخت اقساطی نسخ بالای ۳۰۰ هزار تومان',
    kind: 'assumption',
    confidence: 45,
    hedgingLabel: 'مفروض رفتاری نیازمند سنجش نکول',
    source: 'تحلیل پرسونای بیماران مزمن',
    realityNote: 'بدون داده واقعی تسویه و نکول، سودآوری این طرح قطعی نیست.',
  },
];

export type ScenarioChangeType = 'modified' | 'added' | 'removed';

export interface ScenarioEvolutionEntry {
  id: string;
  changeType: ScenarioChangeType;
  phaseShift: string;
  title: string;
  before: string;
  after: string;
  classLearning: string;
  decisionReason: string;
}

export const SCENARIO_EVOLUTION_LOG: ScenarioEvolutionEntry[] = [
  {
    id: 'evo-1',
    changeType: 'modified',
    phaseShift: 'فاز ۱ ← ۲',
    title: 'تفکیک دسترسی بیمار، داروخانه و مدیر (RBAC)',
    before: 'دسترسی مشترک همه کاربران به تغییر وضعیت سفارش',
    after: 'سه پنل ایزوله با احراز هویت نقش‌محور سمت سرور',
    classLearning: 'اصول امنیت و کنترل دسترسی در تجارت الکترونیک',
    decisionReason: 'جلوگیری از جعل وضعیت علمی نسخه توسط کاربر غیرمتخصص',
  },
  {
    id: 'evo-2',
    changeType: 'modified',
    phaseShift: 'فاز ۲ ← ۳',
    title: 'بازطراحی صف عمومی به حالت کاملاً ناشناس',
    before: 'نمایش نام بیمار و اطلاعات نسخه روی تابلوی زنده',
    after: 'نمایش صرفاً کد عددی ۶ رقمی اختصاصی و وضعیت مرحله',
    classLearning: 'طراحی اخلاقی و حفظ حریم خصوصی داده سلامت',
    decisionReason: 'کاهش حساسیت اجتماعی در محیط شهری کوچک مانند تفت',
  },
  {
    id: 'evo-3',
    changeType: 'modified',
    phaseShift: 'فاز ۲ ← ۳',
    title: 'بهینه‌سازی جریان بررسی و صدور نسخه داروخانه',
    before: 'نمایش باز و شلوغ تمام جزئیات نسخه در یک صفحه',
    after: 'باز کردن فرم بررسی با دکمه اختصاصی و تفکیک مراحل داروساز',
    classLearning: 'کاهش بار شناختی در رابط کاربری عملیاتی',
    decisionReason: 'سرعت‌بخشی به کار تکنسین داروخانه در ساعات اوج',
  },
  {
    id: 'evo-4',
    changeType: 'added',
    phaseShift: 'فاز ۳',
    title: 'هاب تبادل دارو و محصولات سلامت + چت هماهنگی',
    before: 'عدم وجود بستری برای محصولات نو و مازاد مصرفی',
    after: 'ثبت آگهی اهداء/فروش با پالایش خودکار تماس و صفحه چت مجزا',
    classLearning: 'ارزش‌آفرینی اجتماعی و اقتصاد چرخشی محلی',
    decisionReason: 'جلوگیری از انقضای داروها و افزایش تعامل شهروندی',
  },
  {
    id: 'evo-5',
    changeType: 'added',
    phaseShift: 'فاز ۳',
    title: 'اسکن هوشمند تصویر نسخه (OCR) با گارد کیفیت',
    before: 'صرفاً ورود دستی کد رهگیری الکترونیک',
    after: 'پیش‌پردازش تصویر، خوانش اقلام و توقف تصاویر نامخوانا',
    classLearning: 'کاهش اصطکاک کاربر در قیف تبدیل (Friction Removal)',
    decisionReason: 'پشتیبانی واقعی از نسخ کاغذی رایج در درمانگاه‌های محلی',
  },
  {
    id: 'evo-6',
    changeType: 'added',
    phaseShift: 'فاز ۳ ← ۴',
    title: 'صندوق پیام‌های تبادل و مدیریت گفتگو (ویرایش/حذف)',
    before: 'پیام‌رسانی پراکنده فقط داخل صفحه جزئیات محصول',
    after: 'بخش مستقل «پیام‌ها» با اسکرول خودکار و اعلان پیام جدید',
    classLearning: 'بازطراحی مداوم بر اساس بازخورد تست کاربردپذیری',
    decisionReason: 'دسترسی سریع خریدار و فروشنده به تاریخچه گفتگوها',
  },
  {
    id: 'evo-7',
    changeType: 'removed',
    phaseShift: 'فاز ۲',
    title: 'حذف نمایش نام و اقلام دارویی از تابلوی عمومی',
    before: 'لیست شفاف شامل نام بیمار در صفحه نوبت‌دهی',
    after: 'به‌طور کامل حذف شد و جای خود را به کد ۶ رقمی داد',
    classLearning: 'حداقل‌سازی داده نمایش‌داده‌شده (Data Minimization)',
    decisionReason: 'ریسک افشای وضعیت درمانی شهروندان در فضای عمومی',
  },
  {
    id: 'evo-8',
    changeType: 'removed',
    phaseShift: 'فاز ۳',
    title: 'حذف دکمه شبیه‌سازی دستی پیشرفت از پنل بیمار',
    before: 'کاربر بیمار می‌توانست مراحل را دستی جلو ببرد',
    after: 'به‌طور کامل حذف شد؛ کنترل فقط در اختیار داروخانه است',
    classLearning: 'یکپارچگی منطق تجاری در نمونه‌سازی واقعی‌نما',
    decisionReason: 'تقویت اعتماد و جلوگیری از تجربه کاربری غیرواقعی',
  },
];

export type ScenarioDeliveryLabel = 'full' | 'simulated' | 'out_of_scope';

export interface FinalScenarioMatrixRow {
  id: string;
  code: string;
  title: string;
  role: Phase4Role;
  roleLabel: string;
  businessValue: string;
  status: ScenarioDeliveryLabel;
  verification: string;
}

export const FINAL_SCENARIO_STATUS_MATRIX: FinalScenarioMatrixRow[] = [
  {
    id: 'sc-01',
    code: 'SC-01',
    title: 'ورود و تفکیک نقش‌های بیمار، داروخانه و مدیر',
    role: 'patient',
    roleLabel: 'همه نقش‌ها',
    businessValue: 'حفظ امنیت پرونده و جلوگیری از دسترسی غیرمجاز',
    status: 'full',
    verification: 'ورود چندحسابی فعال با بررسی نقش در سرور',
  },
  {
    id: 'sc-02',
    code: 'SC-02',
    title: 'ثبت نسخه الکترونیک با اعتبارسنجی ورودی‌ها',
    role: 'patient',
    roleLabel: 'بیمار',
    businessValue: 'حذف مراجعه اولیه حضوری و کاهش خطای ثبت',
    status: 'full',
    verification: 'فرم کامل با بررسی کدملی، موبایل و کد رهگیری',
  },
  {
    id: 'sc-03',
    code: 'SC-03',
    title: 'خوانش تصویر نسخه کاغذی (OCR) و گارد کیفیت',
    role: 'patient',
    roleLabel: 'بیمار',
    businessValue: 'پوشش نسخ کاغذی و تسریع ورود داده برای داروساز',
    status: 'full',
    verification: 'پیش‌پردازش تصویر و بازگرداندن جدول ساختاریافته',
  },
  {
    id: 'sc-04',
    code: 'SC-04',
    title: 'پایش زنده مراحل و صف ناشناس ۶ رقمی',
    role: 'patient',
    roleLabel: 'بیمار',
    businessValue: 'حذف انتظار کورکورانه در صف و حفظ محرمانگی',
    status: 'full',
    verification: 'نمای فقط‌خواندنی بیمار با بروزرسانی لحظه‌ای',
  },
  {
    id: 'sc-05',
    code: 'SC-05',
    title: 'کارتابل تریاژ و تغییر مرحله ۶گانه توسط داروساز',
    role: 'pharmacy',
    roleLabel: 'داروخانه',
    businessValue: 'مدیریت متمرکز صف سفارشات و تایید علمی نسخه',
    status: 'full',
    verification: 'صف سفارشات قابل جستجو با پنل بررسی مستقل',
  },
  {
    id: 'sc-06',
    code: 'SC-06',
    title: 'هاب تبادل دارو، ثبت آگهی و چت هماهنگی امن',
    role: 'patient',
    roleLabel: 'بیمار',
    businessValue: 'کاهش دورریز دارو و افزایش تعامل محلی کاربران',
    status: 'full',
    verification: 'صندوق پیام‌ها، ویرایش/حذف و فیلتر شماره تماس',
  },
  {
    id: 'sc-07',
    code: 'SC-07',
    title: 'گفت‌وگوی امن بیمار و داروخانه با پالایش تماس',
    role: 'pharmacy',
    roleLabel: 'داروخانه',
    businessValue: 'جلوگیری از دور زدن پلتفرم و پاسخ‌گویی مستند',
    status: 'full',
    verification: 'ماسک خودکار شماره تماس و لینک خارجی سمت سرور',
  },
  {
    id: 'sc-08',
    code: 'SC-08',
    title: 'محاسبه‌گر خرید اقساطی و پیش‌فاکتور سهم بیمه',
    role: 'patient',
    roleLabel: 'بیمار',
    businessValue: 'کاهش مانع مالی برای نسخ سنگین و داروهای مزمن',
    status: 'simulated',
    verification: 'فرمول شفاف فعال روی داده‌های نمونه دارو و بیمه',
  },
  {
    id: 'sc-09',
    code: 'SC-09',
    title: 'داشبورد KPI مدیر کل و مقایسه عملکرد داروخانه‌ها',
    role: 'admin',
    roleLabel: 'مدیر کل',
    businessValue: 'تصمیم‌گیری داده‌محور درباره ظرفیت شبکه محلی',
    status: 'simulated',
    verification: 'نمودارها روی داده‌های Seed‌شده ۶ داروخانه تفت',
  },
  {
    id: 'sc-10',
    code: 'SC-10',
    title: 'استعلام موجودی لحظه‌ای و نرخ بیمه از سامانه تیتک',
    role: 'pharmacy',
    roleLabel: 'داروخانه',
    businessValue: 'حذف کسری پیش‌بینی‌نشده دارو پس از ثبت نسخه',
    status: 'simulated',
    verification: 'شبیه‌سازی‌شده با کاتالوگ محلی تا اخذ مجوز رسمی',
  },
  {
    id: 'sc-11',
    code: 'SC-11',
    title: 'درگاه پرداخت شاپرکی و تسویه خودکار بانکی',
    role: 'patient',
    roleLabel: 'بیمار',
    businessValue: 'نهایی‌سازی تراکنش واقعی و تسویه شفاف داروخانه',
    status: 'out_of_scope',
    verification: 'نیازمند اینماد و قرارداد رسمی در فاز تجاری پس از MVP',
  },
  {
    id: 'sc-12',
    code: 'SC-12',
    title: 'مدیریت زنجیره سرد و ارسال داروهای یخچالی/مخدر',
    role: 'pharmacy',
    roleLabel: 'داروخانه',
    businessValue: 'توسعه سبد خدمات تخصصی در فاز مقیاس‌پذیری',
    status: 'out_of_scope',
    verification: 'به دلیل الزامات سخت‌گیرانه سازمان غذا و دارو فعلاً خارج از محدوده',
  },
];

export interface RoadmapHorizonData {
  horizon: '3m' | '6m';
  label: string;
  title: string;
  subtitle: string;
  goals: { id: string; title: string; impact: string }[];
  bottlenecks: { id: string; title: string; severity: number; levelLabel: 'بالا' | 'متوسط'; detail: string }[];
  risks: { id: string; risk: string; signal: string; mitigation: string }[];
}

export const PHASE4_ROADMAP_DATA: RoadmapHorizonData[] = [
  {
    horizon: '3m',
    label: 'افق ۳ ماهه',
    title: 'پایلوت عملیاتی و راستی‌آزمایی در تفت',
    subtitle: 'تبدیل فرضیات MVP به شواهد واقعی میدانی با حداقل ریسک',
    goals: [
      { id: 'g3-1', title: 'استقرار آزمایشی در ۳ داروخانه منتخب تفت', impact: 'اعتبارسنجی فرآیند' },
      { id: 'g3-2', title: 'نصب استند QR در مطب‌ها و درمانگاه‌های پرتردد', impact: 'اندازه‌گیری CAC واقعی' },
      { id: 'g3-3', title: 'پایش خطای OCR روی نسخ دست‌نویس واقعی بیماران', impact: 'بهبود دقت خوانش' },
      { id: 'g3-4', title: 'اخذ اینماد و آماده‌سازی اتصال درگاه پرداخت بانکی', impact: 'زیرساخت تجاری' },
    ],
    bottlenecks: [
      {
        id: 'b3-1',
        title: 'مقاومت کارکنان در کار هم‌زمان با دو نرم‌افزار',
        severity: 80,
        levelLabel: 'بالا',
        detail: 'در ساعات شلوغ عصرگاهی، ثبت موازی ممکن است سرعت تریاژ را کاهش دهد.',
      },
      {
        id: 'b3-2',
        title: 'ناهم‌خوانی موجودی قفسه با سفارش آنلاین',
        severity: 65,
        levelLabel: 'متوسط',
        detail: 'بدون اتصال مستقیم به نرم‌افزار انبار داروخانه احتمال کسری لحظه‌ای وجود دارد.',
      },
    ],
    risks: [
      {
        id: 'r3-1',
        risk: 'نپذیرفتن پایلوت توسط تکنسین‌های باسابقه داروخانه',
        signal: 'طولانی شدن زمان تایید سفارش بالای ۱۰ دقیقه',
        mitigation: 'آموزش کوتاه حضوری و طراحی جریان تایید تک‌کلیکی سریع',
      },
      {
        id: 'r3-2',
        risk: 'کم‌دقتی کاربر در عکس‌برداری از نسخه کاغذی',
        signal: 'نرخ بالای رد تصویر توسط گارد کیفیت OCR',
        mitigation: 'راهنمای تصویری ساده هنگام آپلود و امکان ورود کد رهگیری جایگزین',
      },
    ],
  },
  {
    horizon: '6m',
    label: 'افق ۶ ماهه',
    title: '',
    subtitle: 'تثبیت خدمات در شهرستان تفت و پایداری زیرساخت فنی',
    goals: [
      { id: 'g6-1', title: 'اتصال رسمی به وب‌سرویس بیمه‌ها و سامانه تیتک', impact: 'حذف داده شبیه‌سازی‌شده' },
      { id: 'g6-2', title: 'فعال‌سازی کیف‌پول و اقساط واقعی (BNPL) با سقف کنترل‌شده', impact: 'پایداری مالی' },
      { id: 'g6-3', title: 'راه‌اندازی گزارش تحلیلی مصرف و هشدار کسری دارو برای داروخانه‌های تفت', impact: 'مدیریت هوشمند موجودی' },
      { id: 'g6-4', title: 'راه‌اندازی یادآور تمدید ماهانه دارو برای بیماران مزمن', impact: 'افزایش نرخ بازگشت' },
    ],
    bottlenecks: [
      {
        id: 'b6-1',
        title: 'زمان‌بر بودن مجوزهای رسمی غذا و دارو و بیمه‌ها',
        severity: 90,
        levelLabel: 'بالا',
        detail: 'وابستگی مستقیم زمان‌بندی فاز تجاری به فرآیندهای اداری خارج از کنترل تیم.',
      },
      {
        id: 'b6-2',
        title: 'مقیاس‌پذیری پایگاه‌داده و صف پیام‌ها در ترافیک چندشهری',
        severity: 60,
        levelLabel: 'متوسط',
        detail: 'نیاز به انتقال از حافظه محلی به دیتابیس ابری، کش و صف پردازش تصویر.',
      },
    ],
    risks: [
      {
        id: 'r6-1',
        risk: 'افزایش نرخ نکول در خریدهای اقساطی نسخ سنگین',
        signal: 'تاخیر تسویه بیش از ۱۰٪ در پرونده‌های اعتباری',
        mitigation: 'شروع با سقف محدود و همکاری با یک لندتک دارای مجوز اعتبارسنجی',
      },
      {
        id: 'r6-2',
        risk: 'ورود رقیب کشوری پس از اثبات کشش بازار محلی',
        signal: 'شروع تبلیغات محلی پلتفرم‌های بزرگ در شهرستان تفت',
        mitigation: 'تثبیت قرارداد انحصاری محلی و شبکه اعتمادسازی‌شده داروخانه‌های بومی',
      },
    ],
  },
];

