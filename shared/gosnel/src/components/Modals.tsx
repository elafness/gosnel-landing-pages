import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Store, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SafeImage } from './SafeImage';
import { StoreButtons } from './StoreButtons';
import { GOSNEL_LINKS, UI_COPY, type CategoryItem, type Lang } from '../data/gosnelData';
import { EXPORT_IMAGE_FILES, EXPORT_STANDALONE_HTML } from '../data/exportHtmlTemplate';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-lg',
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062C3F]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative max-h-[90vh] w-full ${maxWidthClass} overflow-y-auto rounded-3xl border border-[#CFE7E5] bg-white p-6 shadow-2xl sm:p-7`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B567A]">{title}</h2>
            {subtitle && <p className="mt-1 text-sm font-medium text-[#4D6E7F]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-9 shrink-0 place-items-center rounded-xl border border-[#CFE7E5] text-[#0B567A] transition-colors hover:bg-[#E3F7F5]"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

export function CategoryModal({
  category,
  lang,
  onClose,
}: {
  category: CategoryItem | null;
  lang: Lang;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={Boolean(category)}
      onClose={onClose}
      title={category ? category.title[lang] : ''}
      subtitle={category ? category.ctaHint[lang] : undefined}
      maxWidthClass="max-w-xl"
    >
      {category && (
        <div>
          <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#E3F7F5]">
            <SafeImage
              src={category.image}
              alt={category.imageAlt}
              fallbackTitle={category.title[lang]}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {category.quickItems.map((item) => (
              <div
                key={item.label.en}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#D4ECEA] bg-[#F5FCFB] px-3.5 py-3"
              >
                <span className="text-sm font-bold text-[#0B567A]">{item.label[lang]}</span>
                <span className="shrink-0 text-[11px] font-bold tabular-nums text-[#E8910C]" dir="ltr">
                  {item.size}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#E3F7F5] p-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-1.5 shadow-sm">
                <QRCodeSVG value={GOSNEL_LINKS.install} size={64} fgColor="#083B54" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#0B567A]">
                  {UI_COPY.modal.freeDelivery[lang]}
                </p>
                <p className="text-xs font-semibold text-[#3C6479]">
                  {UI_COPY.hero.scanHint[lang]}
                </p>
              </div>
            </div>

            <a
              href={GOSNEL_LINKS.install}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#4ECDC4] px-6 py-3 text-sm font-extrabold text-[#083B54] transition-colors hover:bg-[#38BEB4] sm:w-auto"
            >
              {UI_COPY.modal.openApp[lang]}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function DownloadModal({
  open,
  lang,
  onClose,
}: {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={UI_COPY.nav.cta[lang]}
      subtitle={UI_COPY.hero.tagline[lang]}
    >
      <div className="mb-5 flex items-center justify-center rounded-2xl bg-[#F2FBFA] p-5">
        <div className="flex flex-col items-center rounded-2xl border border-[#CFE7E5] bg-white p-4">
          <QRCodeSVG value={GOSNEL_LINKS.install} size={140} fgColor="#083B54" />
          <span className="mt-2.5 rounded-lg bg-[#4ECDC4] px-4 py-1 text-xs font-extrabold text-[#083B54]">
            {UI_COPY.hero.scanLabel[lang]}
          </span>
        </div>
      </div>
      <StoreButtons />
    </ModalShell>
  );
}

export function PartnerModal({
  open,
  lang,
  onClose,
}: {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}) {
  const [shop, setShop] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState('Water');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!shop.trim() || !/^[\d\s+\-()]{7,}$/.test(phone.trim())) {
      setError(
        lang === 'ar'
          ? 'أدخل اسم المتجر ورقم هاتف صحيح.'
          : lang === 'ur'
            ? 'دکان کا نام اور درست فون نمبر لکھیں۔'
            : 'Enter shop name and a valid phone number.'
      );
      return;
    }
    setError('');
    setDone(true);
  };

  const close = () => {
    setDone(false);
    setError('');
    setShop('');
    setPhone('');
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={close}
      title={UI_COPY.banner.partnerCta[lang]}
      subtitle="gosnel.com/partner"
    >
      {done ? (
        <div className="rounded-2xl bg-[#E3F7F5] p-6 text-center">
          <div className="mx-auto grid size-11 place-items-center rounded-full bg-[#4ECDC4] text-[#083B54]">
            <Check className="size-5" />
          </div>
          <p className="mt-3 text-sm font-bold text-[#0B567A]">
            {lang === 'ar' ? 'تم تجهيز الطلب (معاينة).' : lang === 'ur' ? 'درخواست تیار ہے (پیش منظر)۔' : 'Preview saved!'}
          </p>
          <a
            href={GOSNEL_LINKS.partner}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0B567A] px-5 py-2.5 text-sm font-bold text-white"
          >
            gosnel.com/partner
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <input
            type="text"
            value={shop}
            onChange={(e) => setShop(e.target.value)}
            placeholder={lang === 'ar' ? 'اسم المتجر / البقالة' : lang === 'ur' ? 'دکان کا نام' : 'Shop name'}
            className="w-full rounded-xl border border-[#CFE7E5] bg-[#F2FBFA] px-4 py-3 text-sm font-medium text-[#083B54] focus:border-[#4ECDC4] focus:bg-white focus:outline-none"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-xl border border-[#CFE7E5] bg-[#F2FBFA] px-4 py-3 text-sm font-medium text-[#083B54] focus:border-[#4ECDC4] focus:bg-white focus:outline-none"
          >
            <option value="Water">Water · 5 Gallon / 1.5L</option>
            <option value="Grocery">Grocery</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Pharmacy">Pharmacy</option>
            <option value="Laundry">Laundry</option>
          </select>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 5X XXX XXXX"
            dir="ltr"
            className="w-full rounded-xl border border-[#CFE7E5] bg-[#F2FBFA] px-4 py-3 text-sm font-medium text-[#083B54] focus:border-[#4ECDC4] focus:bg-white focus:outline-none"
          />
          {error && <p className="text-xs font-bold text-[#C62828]">{error}</p>}
          <div className="flex items-center justify-between gap-3">
            <a
              href={GOSNEL_LINKS.partner}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B567A] underline"
            >
              <Store className="size-3.5 text-[#22B2A8]" />
              gosnel.com/partner
            </a>
            <button
              type="submit"
              className="rounded-full bg-[#4ECDC4] px-6 py-2.5 text-sm font-extrabold text-[#083B54] hover:bg-[#38BEB4]"
            >
              {lang === 'ar' ? 'إرسال' : lang === 'ur' ? 'بھیجیں' : 'Send'}
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

export function ExportCodeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EXPORT_STANDALONE_HTML);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([EXPORT_STANDALONE_HTML], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'gosnel-new-landing.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      title="تصدير الكود والصور الجديدة"
      subtitle="لظهور الصور الجديدة على Cloudflare يجب رفع مجلد الصور مع ملف index.html (ليس نسخ الكود وحده)."
    >
      <div className="mb-4 rounded-2xl border border-[#4ECDC4]/60 bg-[#E3F7F5] p-4 text-sm text-[#083B54]">
        <p className="font-bold">الحل الأسهل (ضغطة واحدة):</p>
        <p className="mt-1 text-xs leading-5 text-[#225166]">
          حمّل ملف <strong>gosnel-redesign-kit.zip</strong>، فك الضغط وضعه في مجلد موقعك (سيضع{' '}
          <span className="font-mono" dir="ltr">index.html</span> والصور الجديدة داخل{' '}
          <span className="font-mono" dir="ltr">shared/assets/images/landing-art/</span> بأسماء جديدة تمنع ظهور الصور القديمة)، ثم اعمل commit &amp; push على Cloudflare.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <a
            href="/gosnel-redesign-kit.zip"
            download="gosnel-redesign-kit.zip"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B567A] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#083B54]"
          >
            <Download className="size-4 text-[#4ECDC4]" />
            تنزيل الحزمة الكاملة (.zip)
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full bg-[#4ECDC4] px-4 py-2.5 text-xs font-extrabold text-[#083B54] hover:bg-[#38BEB4]"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? 'تم النسخ' : 'نسخ HTML فقط'}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-full border border-[#9ADAD5] bg-white px-4 py-2.5 text-xs font-bold text-[#0B567A] hover:bg-[#F2FBFA]"
          >
            <Download className="size-3.5 text-[#22B2A8]" />
            index.html فقط
          </button>
        </div>
      </div>

      {/* Individual Image Downloads */}
      <div className="mb-4">
        <p className="mb-2 text-xs font-bold text-[#0B567A]">
          أو حمّل كل صورة جديدة بشكل منفرد:
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {EXPORT_IMAGE_FILES.map((asset) => (
            <a
              key={asset.file}
              href={asset.href}
              download={asset.file}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#CFE7E5] bg-[#F5FCFB] px-3 py-2 text-xs transition hover:border-[#4ECDC4] hover:bg-[#E3F7F5]"
            >
              <div className="min-w-0">
                <p className="font-bold text-[#0B567A]">{asset.label}</p>
                <p className="truncate font-mono text-[10px] text-[#4D6E7F]" dir="ltr">
                  {asset.dest}
                </p>
              </div>
              <Download className="size-4 shrink-0 text-[#22B2A8]" />
            </a>
          ))}
        </div>
      </div>

      <pre className="max-h-[40vh] overflow-auto rounded-2xl bg-[#083B54] p-4 font-mono text-xs leading-5 text-[#D8FAF7]" dir="ltr">
        <code>{EXPORT_STANDALONE_HTML}</code>
      </pre>
    </ModalShell>
  );
}
