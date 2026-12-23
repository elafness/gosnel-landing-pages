import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Droplets,
  Pill,
  Shirt,
  ShoppingBasket,
  Store,
  Truck,
  Users,
  Utensils,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SafeImage } from './components/SafeImage';
import { PhoneShowcase } from './components/PhoneShowcase';
import { StoreButtons } from './components/StoreButtons';
import {
  CategoryModal,
  DownloadModal,
  ExportCodeModal,
  PartnerModal,
} from './components/Modals';
import {
  CATEGORIES,
  GOSNEL_LINKS,
  UI_COPY,
  type CategoryItem,
  type Lang,
} from './data/gosnelData';

const CATEGORY_ICONS = {
  water: Droplets,
  grocery: ShoppingBasket,
  restaurants: Utensils,
  pharmacy: Pill,
  laundry: Shirt,
  neighbors: Users,
};

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [selectedCategory, setSelectedCategory] = useState<CategoryItem | null>(null);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const isRtl = lang !== 'en';
  const ArrowIcon = isRtl ? ChevronLeft : ChevronRight;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  return (
    <div id="top" className="min-h-screen bg-[#F2FBFA] text-[#083B54]">
      <Header
        lang={lang}
        onDownloadClick={() => setDownloadOpen(true)}
        onPartnerClick={() => setPartnerOpen(true)}
      />

      <main>
        {/* HERO — Instant 2-second visual clarity */}
        <section className="relative overflow-hidden px-5 pb-14 pt-24 sm:px-8 lg:px-10 lg:pb-20 lg:pt-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
            <div>
              {/* Instant EN | عربي | اردو language switch */}
              <div
                className="inline-flex items-center gap-1 rounded-full border border-[#CBE6E3] bg-white p-1 shadow-xs"
                role="tablist"
                aria-label="Language switch"
              >
                {(
                  [
                    { id: 'en', label: 'EN' },
                    { id: 'ar', label: 'عربي' },
                    { id: 'ur', label: 'اردو' },
                  ] as const
                ).map((item) => {
                  const active = lang === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setLang(item.id)}
                      className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-extrabold transition-all duration-150 ${
                        active
                          ? 'bg-[#0B567A] text-white'
                          : 'text-[#3C6479] hover:bg-[#E3F7F5] hover:text-[#0B567A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Bold Flyer Headline */}
              <h1 className="mt-6 font-display text-[clamp(2.35rem,5vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-[#0B567A]">
                {UI_COPY.hero.headlineTop[lang]}
              </h1>
              <p className="mt-1.5 font-display text-[clamp(2rem,4.4vw,3.35rem)] font-extrabold leading-[1.1] tracking-tight text-[#E8910C]">
                {UI_COPY.hero.headlineHighlight[lang]}
              </p>

              <p className="mt-4 max-w-md text-base font-semibold text-[#3C6479] sm:text-lg">
                {UI_COPY.hero.tagline[lang]}
              </p>

              {/* 3 Big Visual Promise Tiles (Zero reading needed!) */}
              <div className="mt-7 grid max-w-md grid-cols-3 gap-2.5 sm:gap-3">
                {UI_COPY.hero.promises.map((p) => (
                  <div
                    key={p.value}
                    className="rounded-2xl border border-[#CFE7E5] bg-white px-2.5 py-3 text-center"
                  >
                    <p
                      className="font-display text-lg font-extrabold tabular-nums text-[#0B567A] sm:text-xl"
                      dir="ltr"
                    >
                      {p.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-bold text-[#3C6479]">
                      {p.label[lang]}
                    </p>
                  </div>
                ))}
              </div>

              {/* All 4 Store Links matching the flyer */}
              <div className="mt-7 max-w-md">
                <StoreButtons />
              </div>
            </div>

            {/* Interactive Phone + Real Scannable QR */}
            <PhoneShowcase lang={lang} onSelectCategory={setSelectedCategory} />
          </div>
        </section>

        {/* VISUAL 6-CATEGORY GRID — Zero paragraphs, instant glance! */}
        <section
          id="services"
          className="scroll-mt-20 border-y border-[#CFE7E5] bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold tracking-wide text-[#22B2A8]">
                  {UI_COPY.servicesSection.eyebrow[lang]}
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#0B567A] sm:text-4xl">
                  {UI_COPY.servicesSection.heading[lang]}
                </h2>
              </div>
              <p className="text-sm font-semibold text-[#5E7C8A]">
                {UI_COPY.servicesSection.tapNote[lang]}
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isWater = cat.id === 'water';
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`group block w-full overflow-hidden rounded-3xl border-2 bg-[#F5FCFB] text-start transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(11,86,122,0.1)] ${
                      isWater
                        ? 'border-[#4ECDC4] hover:border-[#0B567A]'
                        : 'border-[#DCEEEB] hover:border-[#4ECDC4]'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#E3F7F5]">
                      <SafeImage
                        src={cat.image}
                        alt={cat.imageAlt}
                        fallbackTitle={cat.title[lang]}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex w-full items-center justify-between gap-3 p-4 sm:p-5">
                      <div className="flex-1">
                        <div className="flex items-center gap-2.5">
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#4ECDC4]/25 text-[#0B567A]">
                            <Icon className="size-4.5" strokeWidth={2.2} />
                          </span>
                          <h3 className="font-display text-xl font-extrabold leading-tight text-[#0B567A] sm:text-2xl">
                            {cat.title[lang]}
                          </h3>
                        </div>
                        <p
                          className={`mt-2 text-xs font-extrabold sm:text-sm ${
                            isWater ? 'text-[#E8910C]' : 'text-[#22B2A8]'
                          }`}
                        >
                          {cat.shortTag[lang]}
                        </p>
                      </div>

                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#4ECDC4] text-[#083B54] transition-transform duration-150 group-hover:scale-110">
                        <ArrowIcon className="size-5" strokeWidth={2.5} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 1 - 2 - 3 VISUAL STRIP */}
        <section id="how" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <h2 className="text-center font-display text-2xl font-extrabold text-[#0B567A] sm:text-3xl">
            {UI_COPY.steps.heading[lang]}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {UI_COPY.steps.items.map((step) => (
              <div
                key={step.num}
                className="flex items-center gap-4 rounded-3xl border border-[#CFE7E5] bg-white p-5 sm:flex-col sm:p-7 sm:text-center"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#4ECDC4] font-display text-2xl font-extrabold tabular-nums text-[#083B54]">
                  {step.num}
                </span>
                <p className="font-display text-lg font-extrabold text-[#0B567A]">
                  {step.title[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FLYER-STYLE TEAL SCAN & DOWNLOAD BANNER */}
        <section id="download" className="scroll-mt-20 px-5 pb-16 sm:px-8 lg:px-10 lg:pb-20">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-[#4ECDC4] p-7 text-[#083B54] sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_auto]">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-[#0B567A]">
                    <Truck className="size-6" strokeWidth={2.2} />
                  </span>
                  <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                    {UI_COPY.banner.title[lang]}
                  </h2>
                </div>

                <p className="mt-3 text-base font-bold text-[#083B54]/85 sm:text-lg">
                  {UI_COPY.banner.sub[lang]}
                </p>

                {/* Signature Trilingual Flyer Line */}
                <p className="mt-4 text-sm font-extrabold text-[#0B567A]">
                  Cheap, fresh &amp; local · رخيص، طازج ومحلي · سستا، تازہ اور مقامی
                </p>

                <div className="mt-7 max-w-md">
                  <StoreButtons compact onDarkTeal />
                </div>

                <button
                  type="button"
                  onClick={() => setPartnerOpen(true)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#083B54] underline decoration-[#083B54]/40 decoration-2 underline-offset-4 hover:decoration-[#083B54]"
                >
                  <Store className="size-4" />
                  {UI_COPY.banner.partnerCta[lang]}
                </button>
              </div>

              <a
                href={GOSNEL_LINKS.install}
                target="_blank"
                rel="noreferrer"
                className="mx-auto flex flex-col items-center rounded-3xl bg-white p-5 text-center shadow-lg transition-transform hover:-translate-y-1"
              >
                <QRCodeSVG
                  value={GOSNEL_LINKS.install}
                  size={150}
                  level="M"
                  fgColor="#083B54"
                />
                <span className="mt-3 w-full rounded-xl bg-[#0B567A] px-5 py-2 text-xs font-extrabold tracking-wide text-white">
                  {UI_COPY.hero.scanLabel[lang]}
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer
        lang={lang}
        onPartnerClick={() => setPartnerOpen(true)}
        onExportCodeClick={() => setExportOpen(true)}
      />

      {/* Compact preview button to inspect standalone HTML before applying */}
      <button
        type="button"
        onClick={() => setExportOpen(true)}
        className="fixed bottom-4 end-4 z-30 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#0B567A] px-4 py-2.5 text-xs font-extrabold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#083B54]"
      >
        <Code2 className="size-3.5 text-[#4ECDC4]" />
        {UI_COPY.footer.codeBtn[lang]}
      </button>

      <CategoryModal
        category={selectedCategory}
        lang={lang}
        onClose={() => setSelectedCategory(null)}
      />
      <DownloadModal open={downloadOpen} lang={lang} onClose={() => setDownloadOpen(false)} />
      <PartnerModal open={partnerOpen} lang={lang} onClose={() => setPartnerOpen(false)} />
      <ExportCodeModal open={exportOpen} onClose={() => setExportOpen(false)} />
    </div>
  );
}
