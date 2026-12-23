import { Home, Search, ShoppingBag, Users, Droplets } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SafeImage } from './SafeImage';
import {
  CATEGORIES,
  GOSNEL_LINKS,
  UI_COPY,
  type CategoryItem,
  type Lang,
} from '../data/gosnelData';

interface PhoneShowcaseProps {
  lang: Lang;
  onSelectCategory: (cat: CategoryItem) => void;
}

export function PhoneShowcase({ lang, onSelectCategory }: PhoneShowcaseProps) {
  return (
    <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center lg:max-w-none">
      {/* Bold signature #4ECDC4 organic shape echoing the flyer */}
      <div
        aria-hidden="true"
        className="absolute inset-x-4 top-6 bottom-6 rounded-[48px] bg-[#4ECDC4] sm:inset-x-8"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -end-2 size-24 rounded-full bg-[#0B567A]/10"
      />

      <div className="relative z-10 flex flex-col items-center gap-5 sm:flex-row sm:items-end sm:gap-5">
        {/* Interactive Phone Mockup modeled directly on Page 1 of the flyer */}
        <div className="w-[268px] overflow-hidden rounded-[34px] border-[7px] border-[#083B54] bg-white shadow-[0_24px_50px_rgba(8,59,84,0.22)]">
          {/* App Top Bar */}
          <div className="bg-[#0F9D95] px-4 pb-3.5 pt-3 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src="/assets/gosnel-logo-rebrand.png"
                  alt="GoSnel"
                  className="size-7 rounded-lg bg-white p-0.5 object-contain"
                  width={28}
                  height={28}
                />
                <div>
                  <p className="font-display text-sm font-bold leading-none">GoSnel</p>
                  <p className="mt-1 text-[10px] text-[#D8FAF7]">{UI_COPY.hero.phoneAddress[lang]}</p>
                </div>
              </div>
              <span className="rounded-lg bg-white/20 px-2 py-0.5 text-[10px] font-bold">
                AED 0
              </span>
            </div>

            <div className="mt-2.5 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] text-[#5B7A88]">
              <Search className="size-3 shrink-0 text-[#0F9D95]" />
              <span>{UI_COPY.hero.phoneSearch[lang]}</span>
            </div>
          </div>

          {/* Tappable App Category Grid */}
          <div className="p-3">
            <div className="mb-2 flex items-center justify-between gap-2 px-0.5">
              <p className="text-[11px] font-bold text-[#0B567A]">
                {UI_COPY.hero.phoneQuickTitle[lang]}
              </p>
              <span className="text-[10px] font-bold text-[#E8910C]">
                {UI_COPY.hero.headlineHighlight[lang]}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className="group block w-full overflow-hidden rounded-xl border border-[#DCEEEB] bg-[#F5FCFB] text-start transition-all duration-150 hover:border-[#4ECDC4] hover:shadow-sm"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E3F7F5]">
                    <SafeImage
                      src={cat.image}
                      alt={cat.imageAlt}
                      fallbackTitle={cat.title[lang]}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      loading="eager"
                    />
                  </div>
                  <div className="px-2 py-1.5">
                    <p className="text-[11px] font-bold leading-tight text-[#0B567A]">
                      {cat.title[lang]}
                    </p>
                    <p className="mt-0.5 text-[9px] font-medium leading-tight text-[#4D6E7F]">
                      {cat.shortTag[lang]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* App Bottom Tab Bar */}
          <div className="flex items-center justify-around border-t border-[#E6F2F0] bg-[#FAFDFD] px-2 py-2 text-[#5E7C8A]">
            <span className="flex flex-col items-center gap-0.5 text-[#0F9D95]">
              <Home className="size-3.5" />
            </span>
            <span className="flex flex-col items-center gap-0.5">
              <Droplets className="size-3.5" />
            </span>
            <span className="flex flex-col items-center gap-0.5">
              <ShoppingBag className="size-3.5" />
            </span>
            <span className="flex flex-col items-center gap-0.5">
              <Users className="size-3.5" />
            </span>
          </div>
        </div>

        {/* Real Scannable QR Card */}
        <a
          href={GOSNEL_LINKS.install}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center rounded-2xl border-2 border-[#0B567A]/10 bg-white p-3.5 text-center shadow-[0_18px_36px_rgba(8,59,84,0.16)] transition-transform duration-150 hover:-translate-y-1 sm:mb-8"
        >
          <div className="rounded-xl border border-[#E3F1EF] bg-white p-2">
            <QRCodeSVG
              value={GOSNEL_LINKS.install}
              size={104}
              level="M"
              fgColor="#083B54"
              bgColor="#FFFFFF"
            />
          </div>
          <span className="mt-2.5 w-full rounded-lg bg-[#4ECDC4] px-3 py-1 text-xs font-extrabold tracking-wide text-[#083B54]">
            {UI_COPY.hero.scanLabel[lang]}
          </span>
          <span className="mt-1 text-[10px] font-semibold text-[#4D6E7F]">
            {UI_COPY.hero.scanHint[lang]}
          </span>
        </a>
      </div>
    </div>
  );
}
