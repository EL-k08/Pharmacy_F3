import express from 'express';
import crypto from 'node:crypto';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import sharp from 'sharp';
import { TAFT_DRUG_CATALOG } from './src/data/phase2Data';
import { TAFT_PHARMACIES } from './src/data/taftData';
import type { UserRole } from './src/types/pharmacy';
import { processPrescriptionImageOcr } from './server/prescriptionOcr';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// In-memory HMAC secret fallback so sessions stay server-verified without hardcoded literals
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

// Normalize Persian/Arabic digits to English ASCII digits for validation
function normalizeDigits(input: string): string {
  const persian = '۰۱۲۳۴۵۶۷۸۹';
  const arabic = '٠١٢٣٤٥٦٧٨٩';
  return input
    .replace(/[۰-۹]/g, (d) => String(persian.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arabic.indexOf(d)));
}

// Per-boot scrypt password hash table for optional direct password login
interface ServerAccountRecord {
  role: UserRole;
  username: string;
  displayName: string;
  patientCode?: string;
  assignedPharmacyId?: string;
  salt: string;
  passwordHash: string;
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function createServerAccount(
  role: UserRole,
  username: string,
  plainPassword: string,
  displayName: string,
  extra?: { patientCode?: string; assignedPharmacyId?: string }
): ServerAccountRecord {
  const salt = crypto.randomBytes(16).toString('hex');
  return {
    role,
    username,
    displayName,
    patientCode: extra?.patientCode,
    assignedPharmacyId: extra?.assignedPharmacyId,
    salt,
    passwordHash: hashPassword(plainPassword, salt),
  };
}

// Admin passcode can be overridden via environment secret if configured
const ADMIN_PASSCODE = process.env.ADMIN_DEMO_PASSCODE || 'Admin1404';

const DEMO_ACCOUNTS: ServerAccountRecord[] = [
  createServerAccount('patient', '984210', 'Patient1404', 'کاربر / بیمار تفت (#984210)', {
    patientCode: '984210',
  }),
  createServerAccount('pharmacy', '100201', 'Pharm1404', 'داروخانه دکتر محمودی', {
    assignedPharmacyId: 'mahmoudi',
  }),
  createServerAccount('admin', '900100', ADMIN_PASSCODE, 'مدیر کل سامانه نسخه‌یار تفت'),
];

// In-memory OTP challenge store (short-lived 120s challenges)
interface OtpChallengeRecord {
  challengeId: string;
  code: string;
  role: UserRole;
  phone: string;
  pharmacyId?: string;
  exp: number;
}

const otpChallenges = new Map<string, OtpChallengeRecord>();

function derivePatientCode(identifier: string): string {
  const norm = normalizeDigits(String(identifier || '').trim());
  if (norm === '984210') return '984210';
  const hash = crypto.createHash('sha256').update(`darootaft-user:${norm}`).digest();
  const num = 100000 + (hash.readUInt32BE(0) % 900000);
  return String(num);
}

function buildSessionPayload(role: UserRole, identifier: string, pharmacyId?: string) {
  let displayName = 'کاربر / بیمار تفت';
  let patientCode: string | undefined;
  let assignedPharmacyId: string | undefined;

  if (role === 'patient') {
    patientCode = derivePatientCode(identifier);
    displayName = `کاربر #${patientCode}`;
  } else if (role === 'pharmacy') {
    const matchedPharmacy =
      TAFT_PHARMACIES.find((p) => p.id === pharmacyId) || TAFT_PHARMACIES[0];
    displayName = matchedPharmacy.name;
    assignedPharmacyId = matchedPharmacy.id;
  } else if (role === 'admin') {
    displayName = 'مدیر کل سامانه';
  }

  return {
    role,
    username: identifier,
    displayName,
    patientCode,
    assignedPharmacyId,
  };
}

function signAuthToken(payload: {
  role: UserRole;
  username: string;
  displayName: string;
  assignedPharmacyId?: string;
  exp: number;
}): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyAuthToken(
  authHeader?: string
): { role: UserRole; username: string; displayName: string; assignedPharmacyId?: string } | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  if (sig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

// Body parser with generous limit for image base64 uploads
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// ==========================================
// Phase 2 API: 2-Step OTP Auth Flow & Role Switcher
// ==========================================
app.post('/api/auth/request-otp', (req, res) => {
  const { role, pharmacyId, phoneNumber, password } = req.body || {};

  if (!['patient', 'pharmacy', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'نقش انتخاب‌شده معتبر نیست.' });
  }

  if (role === 'pharmacy') {
    const validPharmacy = TAFT_PHARMACIES.some((p) => p.id === pharmacyId);
    if (!validPharmacy) {
      return res.status(400).json({ error: 'لطفاً داروخانه مورد نظر خود را انتخاب کنید.' });
    }
  }

  const normPhone = normalizeDigits(String(phoneNumber || '').trim());
  const rawPassword = String(password || '').trim();

  if (!normPhone) {
    return res.status(400).json({ error: 'شماره موبایل نمی‌تواند خالی باشد.' });
  }
  if (!/^09\d{9}$/.test(normPhone)) {
    return res.status(400).json({
      error: 'شماره موبایل باید دقیقاً ۱۱ رقم عددی و با ۰۹ شروع شود (ورود حروف مجاز نیست).',
    });
  }

  if (!rawPassword || rawPassword.length < 6) {
    return res.status(400).json({ error: 'رمز عبور باید حداقل ۶ کاراکتر باشد.' });
  }
  if (!(/[A-Za-z]/.test(rawPassword) && /\d/.test(rawPassword)) || /[^A-Za-z0-9@#$!]/.test(rawPassword)) {
    return res.status(400).json({
      error: 'رمز عبور باید ترکیبی از حروف انگلیسی و عدد باشد.',
    });
  }

  // Cleanup expired challenges
  const now = Date.now();
  for (const [key, item] of otpChallenges.entries()) {
    if (now > item.exp) otpChallenges.delete(key);
  }

  const challengeId = crypto.randomUUID();
  const code = String(crypto.randomInt(100000, 999999));

  otpChallenges.set(challengeId, {
    challengeId,
    code,
    role,
    phone: normPhone,
    pharmacyId: role === 'pharmacy' ? pharmacyId : undefined,
    exp: now + 120 * 1000,
  });

  const maskedPhone = `${normPhone.slice(0, 4)}***${normPhone.slice(-4)}`;
  return res.json({
    success: true,
    challengeId,
    maskedPhone,
    expiresInSeconds: 120,
    otpPreview: code,
  });
});

app.post('/api/auth/verify-otp', (req, res) => {
  const { challengeId, otp } = req.body || {};
  if (!challengeId || typeof challengeId !== 'string') {
    return res.status(400).json({ error: 'شناسه درخواست کد تایید نامعتبر است.' });
  }

  const normOtp = normalizeDigits(String(otp || '').trim());
  if (!/^\d{6}$/.test(normOtp)) {
    return res.status(400).json({
      error: 'کد تایید (OTP) باید دقیقاً ۶ رقم عددی باشد.',
    });
  }

  const record = otpChallenges.get(challengeId);
  if (!record) {
    return res.status(401).json({ error: 'کد تایید یافت نشد یا قبلاً استفاده شده است.' });
  }
  if (Date.now() > record.exp) {
    otpChallenges.delete(challengeId);
    return res.status(401).json({ error: 'اعتبار کد تایید منقضی شده است؛ لطفاً کد جدید دریافت کنید.' });
  }

  const isMatch = crypto.timingSafeEqual(Buffer.from(normOtp, 'utf8'), Buffer.from(record.code, 'utf8'));
  if (!isMatch) {
    return res.status(401).json({ error: 'کد تایید ۶ رقمی واردشده اشتباه است.' });
  }

  // Single-use OTP: remove after verification
  otpChallenges.delete(challengeId);

  const profile = buildSessionPayload(record.role, record.phone, record.pharmacyId);
  const token = signAuthToken({
    role: profile.role,
    username: profile.username,
    displayName: profile.displayName,
    assignedPharmacyId: profile.assignedPharmacyId,
    exp: Date.now() + 1000 * 60 * 60 * 8,
  });

  return res.json({
    success: true,
    session: {
      token,
      ...profile,
    },
  });
});

app.post('/api/auth/direct-login', (req, res) => {
  const { role, pharmacyId, phoneNumber, password } = req.body || {};

  if (!['patient', 'pharmacy', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'نقش انتخاب‌شده معتبر نیست.' });
  }

  if (role === 'pharmacy') {
    const validPharmacy = TAFT_PHARMACIES.some((p) => p.id === pharmacyId);
    if (!validPharmacy) {
      return res.status(400).json({ error: 'لطفاً داروخانه مورد نظر خود را انتخاب کنید.' });
    }
  }

  const normPhone = normalizeDigits(String(phoneNumber || '').trim());
  const rawPassword = String(password || '').trim();

  if (!normPhone || !/^09\d{9}$/.test(normPhone)) {
    return res.status(400).json({
      error: 'شماره موبایل باید دقیقاً ۱۱ رقم عددی و با ۰۹ شروع شود (ورود حروف مجاز نیست).',
    });
  }

  if (
    !rawPassword ||
    rawPassword.length < 6 ||
    !(/[A-Za-z]/.test(rawPassword) && /\d/.test(rawPassword)) ||
    /[^A-Za-z0-9@#$!]/.test(rawPassword)
  ) {
    return res.status(400).json({
      error: 'رمز عبور باید حداقل ۶ کاراکتر و ترکیبی از حروف انگلیسی و عدد باشد.',
    });
  }

  const profile = buildSessionPayload(role, normPhone, pharmacyId);
  const token = signAuthToken({
    role: profile.role,
    username: profile.username,
    displayName: profile.displayName,
    assignedPharmacyId: profile.assignedPharmacyId,
    exp: Date.now() + 1000 * 60 * 60 * 8,
  });

  return res.json({
    success: true,
    session: {
      token,
      ...profile,
    },
  });
});

app.post('/api/auth/switch-role', (req, res) => {
  const verified = verifyAuthToken(req.headers.authorization);
  if (!verified) {
    return res.status(401).json({ error: 'نشست کاربری معتبر نیست؛ لطفاً مجدداً وارد شوید.' });
  }

  const { role, pharmacyId } = req.body || {};
  if (!['patient', 'pharmacy', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'نقش انتخاب‌شده معتبر نیست.' });
  }

  if (role === 'pharmacy' && pharmacyId) {
    const validPharmacy = TAFT_PHARMACIES.some((p) => p.id === pharmacyId);
    if (!validPharmacy) {
      return res.status(400).json({ error: 'داروخانه انتخاب‌شده در شبکه تفت یافت نشد.' });
    }
  }

  const profile = buildSessionPayload(role, verified.username, pharmacyId);
  const token = signAuthToken({
    role: profile.role,
    username: profile.username,
    displayName: profile.displayName,
    assignedPharmacyId: profile.assignedPharmacyId,
    exp: Date.now() + 1000 * 60 * 60 * 8,
  });

  return res.json({
    success: true,
    session: {
      token,
      ...profile,
    },
  });
});

app.post('/api/auth/login', (req, res) => {
  const { role, username, password } = req.body || {};

  if (!['patient', 'pharmacy', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'نقش انتخاب‌شده معتبر نیست.' });
  }

  const normalizedUser = normalizeDigits(String(username || '').trim());
  const rawPassword = String(password || '').trim();

  if (!normalizedUser) {
    return res.status(400).json({ error: 'شناسه کاربری (کد عددی) نباید خالی باشد.' });
  }
  if (!/^\d{5,11}$/.test(normalizedUser)) {
    return res.status(400).json({
      error: 'خطای اعتبارسنجی ورودی: شناسه کاربری باید صرفاً عدد باشد.',
    });
  }

  if (!rawPassword || rawPassword.length < 6) {
    return res.status(400).json({ error: 'رمز عبور باید حداقل ۶ کاراکتر باشد.' });
  }
  if (!(/[A-Za-z]/.test(rawPassword) && /\d/.test(rawPassword)) || /[^A-Za-z0-9@#$!]/.test(rawPassword)) {
    return res.status(400).json({
      error: 'رمز عبور باید ترکیبی از حروف انگلیسی و عدد باشد.',
    });
  }

  const account = DEMO_ACCOUNTS.find((a) => a.role === role && a.username === normalizedUser);
  if (!account) {
    return res.status(401).json({
      error: 'شناسه کاربری با نقش انتخاب‌شده مطابقت ندارد.',
    });
  }

  const candidateHash = hashPassword(rawPassword, account.salt);
  const isPasswordMatch = crypto.timingSafeEqual(
    Buffer.from(candidateHash, 'hex'),
    Buffer.from(account.passwordHash, 'hex')
  );

  if (!isPasswordMatch) {
    return res.status(401).json({ error: 'رمز عبور اشتباه است.' });
  }

  const token = signAuthToken({
    role: account.role,
    username: account.username,
    displayName: account.displayName,
    assignedPharmacyId: account.assignedPharmacyId,
    exp: Date.now() + 1000 * 60 * 60 * 8,
  });

  return res.json({
    success: true,
    session: {
      token,
      role: account.role,
      username: account.username,
      displayName: account.displayName,
      patientCode: account.patientCode,
      assignedPharmacyId: account.assignedPharmacyId,
    },
  });
});

// ==========================================
// Phase 2 API: Drug Search & Server Validation
// ==========================================
app.get('/api/drugs/search', (req, res) => {
  const rawQuery = String(req.query.q || '').trim();

  if (/[<>{};$]/.test(rawQuery)) {
    return res.status(400).json({ error: 'کاراکترهای غیرمجاز در عبارت جستجو شناسایی شد.' });
  }

  const normalizedQ = normalizeDigits(rawQuery);
  if (normalizedQ && /^\d+$/.test(normalizedQ)) {
    return res.status(400).json({
      error: 'عبارت جستجوی دارو نباید صرفاً عدد باشد؛ لطفاً نام فارسی یا انگلیسی دارو را وارد کنید.',
    });
  }

  if (!rawQuery) {
    return res.json({ success: true, items: TAFT_DRUG_CATALOG });
  }

  const lower = rawQuery.toLowerCase();
  const matched = TAFT_DRUG_CATALOG.filter(
    (item) =>
      item.brandNameFa.includes(rawQuery) ||
      item.genericNameEn.toLowerCase().includes(lower) ||
      item.category.includes(rawQuery)
  );

  return res.json({ success: true, items: matched });
});

// ==========================================
// Phase 2 API: Prescription Form Validation
// ==========================================
app.post('/api/validate/prescription', (req, res) => {
  const { nationalId, phoneNumber, trackingCode, rxMode, pharmacyId } = req.body || {};

  const normNationalId = normalizeDigits(String(nationalId || '').trim());
  const normPhone = normalizeDigits(String(phoneNumber || '').trim());
  const normTracking = normalizeDigits(String(trackingCode || '').trim());

  if (!/^\d{10}$/.test(normNationalId)) {
    return res.status(400).json({
      error: 'کد ملی باید دقیقاً ۱۰ رقم عددی باشد (ورود حروف یا کمتر/بیشتر از ۱۰ رقم مجاز نیست).',
    });
  }

  if (!/^09\d{9}$/.test(normPhone)) {
    return res.status(400).json({
      error: 'شماره همراه باید ۱۱ رقم و با ۰۹ شروع شود (ورود حروف مجاز نیست).',
    });
  }

  if (rxMode === 'electronic_code') {
    if (!normTracking || !/^\d{4,10}$/.test(normTracking)) {
      return res.status(400).json({
        error: 'کد رهگیری نسخه الکترونیک باید بین ۴ تا ۱۰ رقم عددی باشد (حروف وارد نکنید).',
      });
    }
  }

  if (!pharmacyId || typeof pharmacyId !== 'string') {
    return res.status(400).json({ error: 'لطفاً یکی از داروخانه‌های همکار تفت را انتخاب نمایید.' });
  }

  return res.json({
    success: true,
    normalized: {
      nationalId: normNationalId,
      phoneNumber: normPhone,
      trackingCode: normTracking || undefined,
    },
  });
});

// ==========================================
// Phase 2 API: Patient Profile Validation (Role-Scoped)
// ==========================================
app.post('/api/profile/update', (req, res) => {
  const verified = verifyAuthToken(req.headers.authorization);
  if (!verified || verified.role !== 'patient') {
    return res.status(403).json({ error: 'دسترسی غیرمجاز: فقط کاربر بیمار احراز هویت شده می‌تواند پروفایل خود را ویرایش کند.' });
  }

  const { fullName, nationalId, phoneNumber, neighborhood, insuranceType } = req.body || {};
  const trimmedName = String(fullName || '').trim();
  const normNational = normalizeDigits(String(nationalId || '').trim());
  const normPhone = normalizeDigits(String(phoneNumber || '').trim());

  if (trimmedName.length < 3 || /\d/.test(trimmedName)) {
    return res.status(400).json({
      error: 'نام و نام خانوادگی باید حداقل ۳ حرف باشد و نباید شامل عدد باشد.',
    });
  }

  if (!/^\d{10}$/.test(normNational)) {
    return res.status(400).json({ error: 'کد ملی بیمار باید دقیقاً ۱۰ رقم عددی باشد.' });
  }

  if (!/^09\d{9}$/.test(normPhone)) {
    return res.status(400).json({ error: 'شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم عددی باشد.' });
  }

  if (!String(neighborhood || '').trim()) {
    return res.status(400).json({ error: 'آدرس / محله سکونت در تفت نمی‌تواند خالی باشد.' });
  }

  return res.json({
    success: true,
    profile: {
      fullName: trimmedName,
      nationalId: normNational,
      phoneNumber: normPhone,
      neighborhood: String(neighborhood).trim(),
      insuranceType: ['tamin', 'salamat', 'none'].includes(insuranceType) ? insuranceType : 'tamin',
    },
  });
});

// ==========================================
// Phase 2 API: Anti-Circumvention Chat Guard
// ==========================================
app.post('/api/chat/sanitize', (req, res) => {
  const verified = verifyAuthToken(req.headers.authorization);
  if (!verified) {
    return res.status(401).json({ error: 'ابتدا باید وارد حساب کاربری خود شوید.' });
  }

  const rawText = String(req.body?.content || '').trim();
  if (!rawText) {
    return res.status(400).json({ error: 'متن پیام نمی‌تواند خالی باشد.' });
  }

  let sanitized = rawText;
  let wasFiltered = false;

  // Mask off-platform phone numbers, Telegram handles, or external links to prevent platform circumvention
  const phoneRegex = /(\+?98|0)?9\d{9}|0\d{2,3}[-]?\d{7,8}|[۰-۹]{10,11}/g;
  const linkOrIdRegex = /(https?:\/\/\S+|t\.me\/\S+|@\w{3,})/gi;

  if (phoneRegex.test(sanitized)) {
    sanitized = sanitized.replace(phoneRegex, '[شماره تماس جهت حفظ امنیت پلتفرم مخفی شد]');
    wasFiltered = true;
  }
  if (linkOrIdRegex.test(sanitized)) {
    sanitized = sanitized.replace(linkOrIdRegex, '[لینک/شناسه خارجی مسدود شد]');
    wasFiltered = true;
  }

  return res.json({ success: true, sanitizedContent: sanitized, wasFiltered });
});

// ==========================================
// Exchange Hub API: Server-side Image Validation & Safe Messaging
// ==========================================
app.post('/api/exchange/validate-image', async (req, res) => {
  try {
    const { imageBase64 } = req.body || {};
    if (!imageBase64 || typeof imageBase64 !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'فایل تصویر ارسال نشده است.',
      });
    }

    const match = imageBase64.match(/^data:(image\/(?:jpeg|jpg|png));base64,(.+)$/i);
    if (!match) {
      return res.status(400).json({
        success: false,
        error: 'فرمت تصویر باید صرفاً JPG یا PNG باشد.',
      });
    }

    const buffer = Buffer.from(match[2], 'base64');
    const maxBytes = 2 * 1024 * 1024; // 2MB hard limit
    if (buffer.byteLength > maxBytes) {
      return res.status(413).json({
        success: false,
        error: 'حجم هر تصویر نباید بیشتر از ۲ مگابایت باشد.',
      });
    }

    const meta = await sharp(buffer).metadata();
    if (!meta.width || !meta.height || meta.width < 120 || meta.height < 120) {
      return res.status(422).json({
        success: false,
        error: 'وضوح تصویر بسیار پایین است (حداقل ۱۲۰×۱۲۰ پیکسل).',
      });
    }

    return res.json({
      success: true,
      width: meta.width,
      height: meta.height,
      format: meta.format,
      sizeKB: Math.round(buffer.byteLength / 1024),
    });
  } catch {
    return res.status(400).json({
      success: false,
      error: 'فایل تصویر نامعتبر یا آسیب‌دیده است.',
    });
  }
});

app.post('/api/exchange/sanitize-message', (req, res) => {
  const rawText = String(req.body?.content || '').trim();
  if (!rawText) {
    return res.status(400).json({ error: 'متن پیام نمی‌تواند خالی باشد.' });
  }
  let sanitized = rawText;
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
  return res.json({ success: true, sanitizedContent: sanitized, wasFiltered });
});

// ==========================================
// Enhanced CV Preprocessing + Vision OCR Endpoint
// ==========================================
app.post('/api/ocr-prescription', async (req, res) => {
  try {
    const { imageBase64 } = req.body || {};

    if (!imageBase64 || typeof imageBase64 !== 'string') {
      return res.status(400).json({
        success: false,
        code: 'EMPTY_IMAGE',
        error: 'تصویر نسخه ارسال نشده است.',
      });
    }

    if (imageBase64.length > 21 * 1024 * 1024) {
      return res.status(413).json({
        success: false,
        code: 'IMAGE_TOO_LARGE',
        error: 'حجم تصویر بیش از حد مجاز (۱۵ مگابایت) است.',
      });
    }

    const result = await processPrescriptionImageOcr(imageBase64);

    if (!result.ok) {
      return res.status(result.status || 422).json({
        success: false,
        code: result.code || 'OCR_FAILED',
        error: result.error || 'کیفیت تصویر برای بازخوانی کافی نیست.',
      });
    }

    return res.json({
      success: true,
      data: result.data,
      engine: result.engine,
    });
  } catch (err: any) {
    console.error('Prescription OCR Route Error:', err?.message);
    return res.status(500).json({
      success: false,
      code: 'OCR_SERVER_ERROR',
      error: 'خطا در پیش‌پردازش و خوانش تصویر نسخه. لطفاً مجدداً تلاش کنید.',
    });
  }
});

// Mount Vite middleware in development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    app.get('*', (_req, res) => {
      res.sendFile('dist/index.html', { root: '.' });
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
