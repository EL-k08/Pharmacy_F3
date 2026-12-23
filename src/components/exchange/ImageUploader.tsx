import React, { useRef, useState } from 'react';
import { UploadCloud, X, AlertCircle, CheckCircle2, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  onChange: (nextImages: string[]) => void;
  maxImages?: number;
}

const MAX_BYTES = 2 * 1024 * 1024; // 2MB
const MAX_DIMENSION = 960;

async function compressAndResizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('خطا در خواندن فایل تصویر.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('فایل انتخاب‌شده یک تصویر معتبر نیست.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          const ratio = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('مرورگر امکان پردازش تصویر را ندارد.'));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  onChange,
  maxImages = 4,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    setStatusMsg(null);

    const remainingSlots = maxImages - images.length;
    if (remainingSlots <= 0) {
      setError(`حداکثر ${maxImages} تصویر برای هر آگهی مجاز است.`);
      return;
    }

    setIsProcessing(true);
    const added: string[] = [];

    try {
      const files = Array.from(fileList).slice(0, remainingSlots);
      for (const file of files) {
        if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
          setError('فرمت تصویر باید صرفاً JPG یا PNG باشد.');
          continue;
        }
        if (file.size > MAX_BYTES) {
          setError(`حجم فایل «${file.name}» بیش از ۲ مگابایت است.`);
          continue;
        }

        // Client-side resize + compress
        const compressedBase64 = await compressAndResizeImage(file);

        // Server-side validation (MIME, size, real image dimensions via sharp)
        const res = await fetch('/api/exchange/validate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageBase64: compressedBase64 }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          setError(data.error || 'تصویر در اعتبارسنجی سرور تایید نشد.');
          continue;
        }

        added.push(compressedBase64);
      }

      if (added.length > 0) {
        onChange([...images, ...added]);
        setStatusMsg('تصویر با موفقیت ثبت شد.');
      }
    } catch {
      setError('خطا در بهینه‌سازی یا اعتبارسنجی تصویر.');
    } finally {
      setIsProcessing(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const removeImage = (idx: number) => {
    onChange(images.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-3 text-right">
      <div className="flex items-center justify-between text-xs font-black text-[#38040e] dark:text-white">
        <span className="flex items-center gap-1.5">
          <ImageIcon size={15} className="text-[#f72585]" />
          <span>تصاویر محصول (JPG/PNG · حداکثر ۲ مگابایت هر عکس)</span>
        </span>
        <span className="font-mono text-[11px] text-[#7209b7] dark:text-[#f72585]">
          {images.length}/{maxImages}
        </span>
      </div>

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        className="border-2 border-dashed border-[#dfc2d7] dark:border-[#7209b7] rounded-2xl p-5 bg-[#faf4f8] dark:bg-[#250918] hover:border-[#f72585] transition-colors cursor-pointer text-center space-y-1.5"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
        <UploadCloud size={26} className="mx-auto text-[#7209b7] dark:text-[#f72585]" />
        <div className="text-xs font-black text-[#38040e] dark:text-white">
          {isProcessing
            ? 'در حال فشرده‌سازی و اعتبارسنجی سرور...'
            : 'برای انتخاب تصویر کلیک کنید یا فایل را اینجا رها نمایید'}
        </div>
        <div className="text-[11px] font-bold text-[#6e5564] dark:text-[#d8b4cc]">
          بهینه‌سازی خودکار ابعاد و حجم پیش از ثبت آگهی
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-bold flex items-center gap-2">
          <AlertCircle size={15} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((src, idx) => (
            <div
              key={idx}
              className="relative group rounded-2xl overflow-hidden border-2 border-[#ecd3e5] dark:border-[#590d22] bg-white dark:bg-[#1f0714] aspect-[4/3]"
            >
              <img src={src} alt={`تصویر ${idx + 1}`} className="w-full h-full object-cover" />
              {idx === 0 && (
                <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-lg bg-[#590d22]/85 text-white text-[10px] font-black">
                  شاخص
                </span>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(idx);
                }}
                className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-md hover:bg-rose-700 cursor-pointer"
                title="حذف تصویر"
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>
      )}

      {statusMsg && !error && (
        <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 size={15} className="shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}
    </div>
  );
};
