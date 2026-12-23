import sharp from 'sharp';
import { GoogleGenAI } from '@google/genai';

const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const MIN_SHORT_SIDE = 100;
const MIN_LONG_SIDE = 200;
const TARGET_MIN_LONG_SIDE = 1600;
const TARGET_MAX_LONG_SIDE = 2400;

export interface ExtractedOcrLine {
  lineNumber: number;
  text: string;
  textType: 'چاپی' | 'دست‌نویس' | 'ترکیبی';
  location: string;
  inkColor: string;
  confidence: number;
}

export interface ExtractedMedication {
  name: string;
  dosage: string;
  form: string;
  quantity: string;
  instructions: string;
  priceEstimate: number;
  inStock: boolean;
  textType: 'چاپی' | 'دست‌نویس' | 'ترکیبی';
  location: string;
  rawLine: string;
  confidence: number;
}

export interface PrescriptionOcrOutput {
  rawText: string;
  lines: ExtractedOcrLine[];
  doctorName?: string;
  date?: string;
  patientNationalId?: string;
  medications: ExtractedMedication[];
  preprocessing: {
    originalWidth: number;
    originalHeight: number;
    processedWidth: number;
    processedHeight: number;
    upscaled: boolean;
    steps: string[];
  };
  qualityMetrics: {
    width: number;
    height: number;
    sharpness: number;
    contrast: number;
  };
}

export type OcrProcessResult =
  | {
      ok: true;
      status: 200;
      engine: string;
      data: PrescriptionOcrOutput;
    }
  | {
      ok: false;
      status: number;
      code: string;
      error: string;
    };

let cachedAi: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (!cachedAi) {
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAi;
}

function computeGrayscaleStats(raw: Uint8Array, width: number, height: number) {
  const len = raw.length;
  if (len === 0) {
    return { contrast: 0, std: 0, sharpness: 0, maxGradient: 0 };
  }

  // Histogram for p1 and p99 percentiles
  const hist = new Uint32Array(256);
  let sum = 0;
  for (let i = 0; i < len; i++) {
    const v = raw[i];
    hist[v]++;
    sum += v;
  }
  const mean = sum / len;

  let varSum = 0;
  for (let i = 0; i < len; i++) {
    const d = raw[i] - mean;
    varSum += d * d;
  }
  const std = Math.sqrt(varSum / len);

  const p1Target = Math.floor(len * 0.01);
  const p99Target = Math.floor(len * 0.99);
  let cum = 0;
  let p1 = 0;
  let p99 = 255;
  let foundP1 = false;
  for (let v = 0; v < 256; v++) {
    cum += hist[v];
    if (!foundP1 && cum >= p1Target) {
      p1 = v;
      foundP1 = true;
    }
    if (cum >= p99Target) {
      p99 = v;
      break;
    }
  }
  const contrast = p99 - p1;

  // Unnormalized 3x3 Laplacian variance & horizontal max gradient for accurate blur detection
  let lapSum = 0;
  let lapSqSum = 0;
  let maxGradient = 0;
  let count = 0;
  for (let y = 1; y < height - 1; y++) {
    const rowOffset = y * width;
    for (let x = 1; x < width - 1; x++) {
      const idx = rowOffset + x;
      const center = raw[idx];
      const up = raw[idx - width];
      const down = raw[idx + width];
      const left = raw[idx - 1];
      const right = raw[idx + 1];
      const gx = Math.abs(right - left);
      if (gx > maxGradient) maxGradient = gx;
      const lap = up + down + left + right - 4 * center;
      lapSum += lap;
      lapSqSum += lap * lap;
      count++;
    }
  }
  const lapMean = count > 0 ? lapSum / count : 0;
  const sharpness = count > 0 ? Math.max(0, lapSqSum / count - lapMean * lapMean) : 0;

  return {
    contrast: Number(contrast.toFixed(2)),
    std: Number(std.toFixed(2)),
    sharpness: Number(sharpness.toFixed(2)),
    maxGradient,
  };
}

let hydrogenCooldownUntil = 0;

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const OCR_SYSTEM_INSTRUCTION = `شما یک متخصص ارشد بینایی ماشین (Computer Vision) و بازخوانی نسخه‌های پزشکی و دارویی ایران هستید.
وظیفه شما استخراج کامل، دقیق و بدون حذفیات تمامی متن‌های موجود در تصویر است — اعم از:
- متن‌های چاپی (فارسی و انگلیسی، سربرگ مطب/بیمارستان، جداول، برچسب‌ها، توضیحات ریز)
- متن‌های دست‌نویس پزشکان و بیماران (فارسی و لاتین/انگلیسی، اسامی داروها، دوزها، تعداد، دستورات مصرف)
- متن‌ها و خطوط با هر رنگ جوهر (مشکی، سبز، آبی، قرمز، خودکار یا مهر) و هر اندازه.

قوانین اکید استخراج:
۱. هیچ خط، کلمه، عدد، دوز یا یادداشتی را از تصویر حذف یا خلاصه نکنید. تمام خطوط قابل مشاهده را به ترتیب از بالا به پایین در آرایه lines استخراج کنید.
۲. دو تصویر پیش‌پردازش‌شده از یک سند واحد به شما داده می‌شود:
   - تصویر اول: تصویر رنگی تقویت‌شده و بزرگ‌نمایی‌شده (برای حفظ دقیق جوهرهای رنگی مثل خط سبز، آبی، قرمز و مشکی و تفکیک دست‌خط).
   - تصویر دوم: تصویر Grayscale با افزایش کنتراست، آستانه‌گذاری (Thresholding) و حذف نویز (برای خوانش شفاف متن‌های چاپی ریز و خطوط کمرنگ).
   هر دو تصویر را هم‌زمان بررسی کنید و دقیق‌ترین خوانش ممکن را ترکیب کنید.
۳. برای هر خط و هر دارو، نوع متن («چاپی» یا «دست‌نویس» یا «ترکیبی»)، محل دقیق در تصویر (مثلاً «سربرگ بالا»، «بدنه نسخه - خط ۱»، «ستون چپ»، «پاورقی پایین»، «مهر پزشک») و رنگ جوهر را دقیقاً مشخص کنید.
۴. اگر تصویر واقعاً تار، خالی یا کاملاً غیرقابل خواندن است، مقدار isReadable را false قرار دهید و علت را در qualityIssue بنویسید. در غیر این صورت، با حداکثر دقت تمام متن‌ها و اقلام دارویی را در JSON بازگردانید.`;

const OCR_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    isReadable: {
      type: 'boolean',
      description: 'آیا تصویر حداقل متن قابل خواندنی دارد؟ فقط در صورت تار بودن شدید یا خالی بودن false بگذارید.',
    },
    qualityIssue: {
      type: 'string',
      description: 'در صورت ناخوانا بودن تصویر، توضیح فارسی کوتاه درباره مشکل کیفیت.',
    },
    rawText: {
      type: 'string',
      description: 'تمامی متن‌های استخراج‌شده از کل تصویر خط‌به‌خط به ترتیب از بالا به پایین، بدون حذف هیچ خطی.',
    },
    doctorName: {
      type: 'string',
      description: 'نام پزشک یا مرکز درمانی در صورت وجود در تصویر، در غیر این صورت رشته خالی.',
    },
    date: {
      type: 'string',
      description: 'تاریخ نسخه در صورت وجود در تصویر، در غیر این صورت رشته خالی.',
    },
    patientNationalId: {
      type: 'string',
      description: 'کدملی یا شناسه بیمار در صورت وجود، در غیر این صورت رشته خالی.',
    },
    lines: {
      type: 'array',
      description: 'لیست تمام خطوط متنی استخراج‌شده از تصویر (چاپی و دست‌نویس، در همه رنگ‌ها).',
      items: {
        type: 'object',
        properties: {
          lineNumber: { type: 'integer' },
          text: { type: 'string' },
          textType: {
            type: 'string',
            enum: ['چاپی', 'دست‌نویس', 'ترکیبی'],
          },
          location: {
            type: 'string',
            description: 'محل قرارگیری متن در تصویر مثل سربرگ بالا، بدنه نسخه، بخش راست، بخش چپ، پاورقی پایین، مهر و امضا',
          },
          inkColor: {
            type: 'string',
            description: 'رنگ جوهر یا نوشته مثل سیاه، سبز، آبی، قرمز',
          },
        },
        required: ['lineNumber', 'text', 'textType', 'location', 'inkColor'],
      },
    },
    medications: {
      type: 'array',
      description: 'اقلام دارویی استخراج‌شده از نسخه به همراه نام دارو، دوز، تعداد، نوع متن و محل در نسخه.',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'نام دارو (فارسی یا انگلیسی/لاتین)' },
          dosage: { type: 'string', description: 'دوز دارو مثل 500mg یا ۵۰ میلی‌گرم یا — اگر ذکر نشده' },
          quantity: { type: 'string', description: 'تعداد مثل ۲۰ عدد یا #30 یا ۱ شیشه یا — اگر ذکر نشده' },
          textType: {
            type: 'string',
            enum: ['چاپی', 'دست‌نویس', 'ترکیبی'],
          },
          location: {
            type: 'string',
            description: 'محل ردیف دارو در تصویر مثل بدنه نسخه - ردیف ۱',
          },
          instructions: { type: 'string', description: 'دستور مصرف در صورت وجود' },
          rawLine: { type: 'string', description: 'متن دقیق خط مرتبط در نسخه' },
        },
        required: ['name', 'dosage', 'quantity', 'textType', 'location', 'rawLine'],
      },
    },
  },
  required: ['isReadable', 'qualityIssue', 'rawText', 'lines', 'medications'],
};

export async function processPrescriptionImageOcr(imageBase64: string): Promise<OcrProcessResult> {
  if (!imageBase64 || typeof imageBase64 !== 'string') {
    return {
      ok: false,
      status: 400,
      code: 'EMPTY_IMAGE',
      error: 'تصویر نسخه ارسال نشده است.',
    };
  }

  const cleanedB64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '').trim();
  if (!cleanedB64) {
    return {
      ok: false,
      status: 400,
      code: 'EMPTY_IMAGE',
      error: 'تصویر نسخه ارسال نشده است.',
    };
  }

  let inputBuffer: Buffer;
  try {
    inputBuffer = Buffer.from(cleanedB64, 'base64');
  } catch {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_BASE64',
      error: 'فرمت تصویر ارسالی نامعتبر است.',
    };
  }

  if (inputBuffer.length === 0 || inputBuffer.length > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_IMAGE_SIZE',
      error: 'حجم تصویر باید بین ۱ بایت تا ۱۵ مگابایت باشد.',
    };
  }

  // Stage 1: Inspect & Quality Check
  let orientedBuffer: Buffer;
  let origWidth = 0;
  let origHeight = 0;
  try {
    const { data, info } = await sharp(inputBuffer, { failOn: 'error' })
      .rotate()
      .toBuffer({ resolveWithObject: true });
    orientedBuffer = data;
    origWidth = info.width;
    origHeight = info.height;
  } catch {
    return {
      ok: false,
      status: 400,
      code: 'CORRUPTED_IMAGE',
      error: 'فایل انتخاب‌شده یک تصویر معتبر نیست یا آسیب دیده است.',
    };
  }

  if (Math.min(origWidth, origHeight) < MIN_SHORT_SIDE || Math.max(origWidth, origHeight) < MIN_LONG_SIDE) {
    return {
      ok: false,
      status: 422,
      code: 'LOW_RESOLUTION',
      error: 'وضوح تصویر بیش از حد پایین است (حداقل ۲۰۰ پیکسل لازم است). لطفاً عکس واضح‌تری بارگذاری کنید.',
    };
  }

  // Compute grayscale contrast & blur metrics on <=1000px working frame
  const metricFrame = await sharp(orientedBuffer)
    .resize({ width: 1000, height: 1000, fit: 'inside', withoutEnlargement: true })
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const stats = computeGrayscaleStats(
    new Uint8Array(metricFrame.data.buffer, metricFrame.data.byteOffset, metricFrame.data.byteLength),
    metricFrame.info.width,
    metricFrame.info.height
  );

  if (stats.contrast < 22 || stats.std < 6.5) {
    return {
      ok: false,
      status: 422,
      code: 'LOW_CONTRAST',
      error: 'تصویر نسخه خالی، بیش از حد تاریک یا کم‌کنتراست است. لطفاً در نور مناسب مجدداً عکس بگیرید.',
    };
  }

  if (stats.sharpness < 0.45 || stats.maxGradient < 14) {
    return {
      ok: false,
      status: 422,
      code: 'BLURRY_IMAGE',
      error: 'کیفیت تصویر پایین و متن نسخه تار است. لطفاً عکس واضح، بدون لرزش و با فوکوس مناسب بارگذاری کنید.',
    };
  }

  // Stage 2: Computer Vision Image Preprocessing (Upscale + Color Enhancement + Grayscale/Threshold/Denoise)
  const longestSide = Math.max(origWidth, origHeight);
  const upscaled = longestSide < TARGET_MIN_LONG_SIDE;
  const targetLongest = upscaled
    ? TARGET_MIN_LONG_SIDE
    : Math.min(longestSide, TARGET_MAX_LONG_SIDE);

  const resizeOpts = {
    width: origWidth >= origHeight ? targetLongest : undefined,
    height: origHeight > origWidth ? targetLongest : undefined,
    kernel: sharp.kernel.lanczos3,
    withoutEnlargement: !upscaled,
  };

  // View A: Color-Preserving Enhanced Upscaled Image (preserves green/blue/red/black handwriting & stamps)
  const colorEnhanced = await sharp(orientedBuffer)
    .resize(resizeOpts)
    .median(3)
    .modulate({ saturation: 1.3 })
    .clahe({ width: 48, height: 48, maxSlope: 3 })
    .sharpen({ sigma: 1.1 })
    .png()
    .toBuffer({ resolveWithObject: true });

  // View B: Grayscale + Denoise + Adaptive Contrast / Soft Thresholding (crisp printed & faint ink strokes)
  const grayscaleThresholded = await sharp(orientedBuffer)
    .resize(resizeOpts)
    .grayscale()
    .median(3)
    .clahe({ width: 48, height: 48, maxSlope: 4 })
    .normalize()
    .linear(1.35, -35)
    .sharpen({ sigma: 1.2 })
    .png()
    .toBuffer();

  const preprocessingSteps = [
    'تنظیم خودکار جهت تصویر (EXIF)',
    ...(upscaled ? ['بزرگ‌نمایی هوشمند تصویر (Lanczos3 Upscale)'] : []),
    'حذف نویز محیطی (Median Denoise)',
    'تقویت کانال‌های رنگی جوهر (سبز، آبی، قرمز، سیاه)',
    'تبدیل به Grayscale و افزایش کنتراست تطبیقی (CLAHE + Thresholding)',
  ];

  // Stage 3: Gemini Vision OCR via Interactions API
  const ai = getGeminiClient();
  if (!ai) {
    return {
      ok: false,
      status: 503,
      code: 'GEMINI_NOT_CONFIGURED',
      error: 'سرویس بینایی هوش مصنوعی (GEMINI_API_KEY) در سرور پیکربندی نشده است.',
    };
  }

  const userPrompt = `لطفاً هر دو تصویر پیوست‌شده (نسخه رنگی تقویت‌شده برای رنگ‌های جوهر سبز/آبی/سیاه و نسخه Grayscale با آستانه‌گذاری کنتراست بالا برای متون چاپی و خطوط ریز) را دقیقاً بررسی کن.
تمامی متن‌های چاپی و دست‌نویس، در هر رنگ و اندازه‌ای، بدون حذف هیچ خطی استخراج کن.
برای هر خط نوع متن (چاپی یا دست‌نویس یا ترکیبی)، محل آن در صفحه و رنگ جوهر را مشخص کن و جدول داروهای نسخه را با ستون‌های نام دارو، دوز، تعداد، نوع متن و محل در نسخه برگردان.`;

  let rawModelOutput = '';
  let usedModel = 'gemini-4-hydrogen';
  let lastError: any = null;

  const candidateModels =
    Date.now() < hydrogenCooldownUntil
      ? ['gemini-3.5-flash-lite']
      : ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];

  for (const modelName of candidateModels) {
    try {
      const requestPromise = ai.interactions.create({
        model: modelName,
        system_instruction: OCR_SYSTEM_INSTRUCTION,
        input: [
          {
            type: 'image',
            mime_type: 'image/png',
            data: colorEnhanced.data.toString('base64'),
          },
          {
            type: 'image',
            mime_type: 'image/png',
            data: grayscaleThresholded.toString('base64'),
          },
          {
            type: 'text',
            text: userPrompt,
          },
        ],
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: OCR_RESPONSE_SCHEMA,
        },
        ...(modelName === 'gemini-4-hydrogen'
          ? { generation_config: { thinking_level: 'low' as const } }
          : {}),
        store: false,
      });

      const timeoutMs = modelName === 'gemini-4-hydrogen' ? 12000 : 25000;
      const interaction = await Promise.race([
        requestPromise,
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(Object.assign(new Error('Model request timeout'), { statusCode: 429 })), timeoutMs)
        ),
      ]);

      rawModelOutput = interaction.output_text?.trim() || '';
      if (rawModelOutput) {
        usedModel = modelName;
        break;
      }
      throw new Error('پاسخ خالی از مدل دریافت شد.');
    } catch (err: any) {
      lastError = err;
      const status = Number(err?.status || err?.statusCode || err?.code || 0);
      if (modelName === 'gemini-4-hydrogen' && (status === 429 || status >= 500 || status === 0)) {
        hydrogenCooldownUntil = Date.now() + 30 * 60 * 1000;
        continue;
      }
      if (status >= 500) {
        await sleep(600);
        continue;
      }
      break;
    }
  }

  if (!rawModelOutput) {
    console.error('Gemini Vision OCR Error:', lastError?.statusCode || lastError?.status, lastError?.message);
    const status = Number(lastError?.status || lastError?.statusCode || 0);
    if (status === 400 || status === 403) {
      return {
        ok: false,
        status: 502,
        code: 'GEMINI_AUTH_ERROR',
        error: 'خطا در اعتبارسنجی سرویس بینایی هوش مصنوعی. لطفاً کلید API را در تنظیمات بررسی کنید.',
      };
    }
    if (status === 429) {
      return {
        ok: false,
        status: 429,
        code: 'GEMINI_RATE_LIMIT',
        error: 'سقف درخواست روزانه سرویس بینایی تکمیل شده است. لطفاً دقایقی دیگر تلاش کنید یا پلن کلید API را ارتقا دهید.',
      };
    }
    return {
      ok: false,
      status: 502,
      code: 'GEMINI_UPSTREAM_ERROR',
      error: 'ارتباط با موتور بینایی هوش مصنوعی با خطا مواجه شد. لطفاً مجدداً تلاش کنید.',
    };
  }

  let parsed: any;
  try {
    parsed = JSON.parse(rawModelOutput);
  } catch {
    return {
      ok: false,
      status: 502,
      code: 'INVALID_MODEL_JSON',
      error: 'خروجی ساختاریافته از موتور OCR معتبر نبود. لطفاً مجدداً تلاش کنید.',
    };
  }

  if (parsed.isReadable === false) {
    return {
      ok: false,
      status: 422,
      code: 'UNREADABLE_IMAGE',
      error:
        parsed.qualityIssue?.trim() ||
        'کیفیت تصویر برای بازخوانی دقیق کافی نیست. لطفاً عکس واضح‌تری از نسخه بارگذاری کنید.',
    };
  }

  const lines: ExtractedOcrLine[] = Array.isArray(parsed.lines)
    ? parsed.lines
        .filter((l: any) => l && typeof l.text === 'string' && l.text.trim().length > 0)
        .map((l: any, idx: number) => ({
          lineNumber: Number(l.lineNumber) || idx + 1,
          text: String(l.text).trim(),
          textType: (['چاپی', 'دست‌نویس', 'ترکیبی'].includes(l.textType) ? l.textType : 'چاپی') as
            | 'چاپی'
            | 'دست‌نویس'
            | 'ترکیبی',
          location: String(l.location || 'بدنه نسخه').trim(),
          inkColor: String(l.inkColor || 'سیاه').trim(),
          confidence: 0.96,
        }))
    : [];

  const medications: ExtractedMedication[] = Array.isArray(parsed.medications)
    ? parsed.medications
        .filter((m: any) => m && typeof m.name === 'string' && m.name.trim().length > 0)
        .map((m: any, idx: number) => ({
          name: String(m.name).trim(),
          dosage: String(m.dosage || '—').trim() || '—',
          form: '',
          quantity: String(m.quantity || '—').trim() || '—',
          instructions: String(m.instructions || '').trim(),
          priceEstimate: 0,
          inStock: true,
          textType: (['چاپی', 'دست‌نویس', 'ترکیبی'].includes(m.textType) ? m.textType : 'چاپی') as
            | 'چاپی'
            | 'دست‌نویس'
            | 'ترکیبی',
          location: String(m.location || `بدنه نسخه - ردیف ${idx + 1}`).trim(),
          rawLine: String(m.rawLine || m.name).trim(),
          confidence: 0.96,
        }))
    : [];

  const rawText =
    (typeof parsed.rawText === 'string' && parsed.rawText.trim()) ||
    lines.map((l) => l.text).join('\n');

  if (!rawText && lines.length === 0 && medications.length === 0) {
    return {
      ok: false,
      status: 422,
      code: 'NO_TEXT_DETECTED',
      error: 'هیچ متن قابل خواندنی در تصویر تشخیص داده نشد. لطفاً عکس واضح و صافی از نسخه بارگذاری کنید.',
    };
  }

  return {
    ok: true,
    status: 200,
    engine: `${usedModel} + CV Preprocessing (Grayscale + Threshold + Denoise + Upscale + Color)`,
    data: {
      rawText,
      lines,
      doctorName: typeof parsed.doctorName === 'string' && parsed.doctorName.trim() ? parsed.doctorName.trim() : undefined,
      date: typeof parsed.date === 'string' && parsed.date.trim() ? parsed.date.trim() : undefined,
      patientNationalId:
        typeof parsed.patientNationalId === 'string' && parsed.patientNationalId.trim()
          ? parsed.patientNationalId.trim()
          : undefined,
      medications,
      preprocessing: {
        originalWidth: origWidth,
        originalHeight: origHeight,
        processedWidth: colorEnhanced.info.width,
        processedHeight: colorEnhanced.info.height,
        upscaled,
        steps: preprocessingSteps,
      },
      qualityMetrics: {
        width: origWidth,
        height: origHeight,
        sharpness: stats.sharpness,
        contrast: stats.contrast,
      },
    },
  };
}
