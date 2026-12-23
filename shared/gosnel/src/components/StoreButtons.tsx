import { GOSNEL_LINKS, UI_COPY } from '../data/gosnelData';

interface StoreButtonsProps {
  compact?: boolean;
  onDarkTeal?: boolean;
}

export function StoreButtons({ compact = false, onDarkTeal = false }: StoreButtonsProps) {
  const cardClass = onDarkTeal
    ? 'border-white/70 bg-white text-[#083B54] hover:bg-[#F2FBFA]'
    : 'border-[#9ADAD5] bg-white text-[#083B54] hover:border-[#4ECDC4] hover:bg-[#E8F9F7]';

  const padClass = compact ? 'px-3.5 py-2' : 'px-4 py-2.5';

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2">
      <a
        href={GOSNEL_LINKS.googlePlay}
        target="_blank"
        rel="noreferrer"
        className={`flex items-center gap-2.5 rounded-xl border transition-colors ${cardClass} ${padClass}`}
      >
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
          <path d="M3 2.5L13.5 12 3 21.5V2.5Z" fill="#22C1C3" />
          <path d="M13.5 12L17.4 8.3 5.2 1.8 13.5 12Z" fill="#34A853" />
          <path d="M13.5 12L5.2 22.2 17.4 15.7 13.5 12Z" fill="#EA4335" />
          <path d="M17.4 8.3L21 10.2C22 10.8 22 13.2 21 13.8L17.4 15.7 13.5 12 17.4 8.3Z" fill="#FBBC05" />
        </svg>
        <div className="min-w-0 leading-tight" dir="ltr">
          <p className="text-[10px] font-medium text-[#4D6E7F]">{UI_COPY.stores.googlePlayTop}</p>
          <p className="truncate text-sm font-bold text-[#0B567A]">{UI_COPY.stores.googlePlay}</p>
        </div>
      </a>

      <a
        href={GOSNEL_LINKS.appStore}
        target="_blank"
        rel="noreferrer"
        className={`flex items-center gap-2.5 rounded-xl border transition-colors ${cardClass} ${padClass}`}
      >
        <svg viewBox="0 0 24 24" className="size-6 shrink-0 fill-[#083B54]" aria-hidden="true">
          <path d="M16.36 12.7c.02-2.1 1.72-3.12 1.8-3.17-.99-1.44-2.52-1.64-3.06-1.66-1.29-.13-2.54.77-3.2.77-.67 0-1.69-.75-2.78-.73-1.42.02-2.73.83-3.46 2.1-1.49 2.58-.38 6.39 1.06 8.48.71 1.02 1.55 2.17 2.66 2.13 1.07-.04 1.48-.69 2.77-.69 1.28 0 1.66.69 2.78.67 1.15-.02 1.87-1.04 2.57-2.07.82-1.18 1.15-2.34 1.17-2.4-.03-.01-2.33-.89-2.31-3.46ZM14.27 6.53c.59-.71.99-1.7.88-2.69-.85.03-1.89.57-2.5 1.28-.54.63-1.02 1.64-.89 2.6.95.07 1.92-.48 2.51-1.19Z" />
        </svg>
        <div className="min-w-0 leading-tight" dir="ltr">
          <p className="text-[10px] font-medium text-[#4D6E7F]">{UI_COPY.stores.appStoreTop}</p>
          <p className="truncate text-sm font-bold text-[#0B567A]">{UI_COPY.stores.appStore}</p>
        </div>
      </a>

      <a
        href={GOSNEL_LINKS.appGallery}
        target="_blank"
        rel="noreferrer"
        className={`flex items-center gap-2.5 rounded-xl border transition-colors ${cardClass} ${padClass}`}
      >
        <div className="grid size-6 shrink-0 place-items-center rounded-md bg-[#C7000B] text-[9px] font-extrabold text-white" dir="ltr">
          HW
        </div>
        <div className="min-w-0 leading-tight" dir="ltr">
          <p className="text-[10px] font-medium text-[#4D6E7F]">{UI_COPY.stores.appGalleryTop}</p>
          <p className="truncate text-sm font-bold text-[#0B567A]">{UI_COPY.stores.appGallery}</p>
        </div>
      </a>

      <a
        href={GOSNEL_LINKS.chatgpt}
        target="_blank"
        rel="noreferrer"
        className={`flex items-center gap-2.5 rounded-xl border transition-colors ${cardClass} ${padClass}`}
      >
        <div className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0F766E] text-white">
          <svg viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current" strokeWidth="2.2" aria-hidden="true">
            <circle cx="12" cy="12" r="8" />
            <path d="M8.5 12h7M12 8.5v7" />
          </svg>
        </div>
        <div className="min-w-0 leading-tight" dir="ltr">
          <p className="text-[10px] font-medium text-[#4D6E7F]">{UI_COPY.stores.chatgptTop}</p>
          <p className="truncate text-sm font-bold text-[#0B567A]">{UI_COPY.stores.chatgpt}</p>
        </div>
      </a>
    </div>
  );
}
