import { Code2 } from 'lucide-react';
import { GOSNEL_LINKS, UI_COPY, type Lang } from '../data/gosnelData';

interface FooterProps {
  lang: Lang;
  onPartnerClick?: () => void;
  onExportCodeClick: () => void;
}

export function Footer({ lang, onExportCodeClick }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0A1628] pb-6 pt-10 text-white md:pb-8 md:pt-16" dir="ltr">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 grid grid-cols-1 gap-8 sm:grid-cols-2 md:mb-12 md:gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="https://gosnel.com/" className="mb-3 flex items-center gap-2.5 md:mb-4 md:gap-3">
              <img
                src="/assets/gosnel-logo-rebrand.png"
                alt="GoSnel Logo"
                className="size-9 rounded-full bg-white p-0.5 object-contain md:size-10"
                width={40}
                height={40}
              />
              <span className="font-display text-lg font-bold text-[#4ECDC4] md:text-xl">
                GoSnel
              </span>
            </a>
            <p className="text-xs leading-relaxed text-white/70 md:text-sm">Life, simplified</p>
            <button
              type="button"
              onClick={onExportCodeClick}
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-[#4ECDC4]/40 bg-[#4ECDC4]/10 px-3 py-1.5 text-xs font-semibold text-[#4ECDC4] transition hover:bg-[#4ECDC4]/20"
            >
              <Code2 className="size-3.5" />
              {UI_COPY.footer.codeBtn[lang]}
            </button>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-[#4ECDC4] md:mb-4 md:text-sm">
              For Users
            </h4>
            <nav className="space-y-2 md:space-y-3">
              <a href="https://gosnel.com/" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Home</a>
              <a href="https://gosnel.com/how-it-works" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">How It Works</a>
              <a href="https://gosnel.com/blog" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Blog</a>
              <a href="https://gosnel.com/faq" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">FAQ</a>
              <a href="https://gosnel.com/about-us" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">About</a>
              <a href={GOSNEL_LINKS.install} className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Download app</a>
              <a href="https://gosnel.com/careers" className="block text-xs font-medium text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Careers</a>
            </nav>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-[#4ECDC4] md:mb-4 md:text-sm">
              For Partners
            </h4>
            <nav className="space-y-2 md:space-y-3">
              <a href="https://gosnel.com/partner" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Partner Hub</a>
              <a href="https://gosnel.com/partner/#apply" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Become a partner</a>
              <a href="https://gosnel.com/partner/why-partner" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Why Partner</a>
              <a href="https://gosnel.com/partner/#how" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">How It Works</a>
              <a href="https://gosnel.com/partner/guidelines" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Guidelines</a>
            </nav>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-[#4ECDC4] md:mb-4 md:text-sm">
              Legal &amp; Contact
            </h4>
            <nav className="mb-4 space-y-1.5 md:mb-6 md:space-y-2">
              <a href="https://gosnel.com/legal" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Privacy &amp; Terms</a>
              <a href="https://gosnel.com/contact" className="block text-xs text-white/70 transition hover:text-[#4ECDC4] md:text-sm">Contact</a>
            </nav>

            <div className="flex gap-2 md:gap-3">
              <a
                href="https://www.instagram.com/gosnelai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-7 items-center justify-center rounded-full border border-[#4ECDC4]/30 bg-[#4ECDC4]/10 transition hover:border-[#4ECDC4] hover:bg-[#4ECDC4]/30 md:size-8"
                aria-label="Instagram"
              >
                <svg className="size-3.5 text-[#4ECDC4] md:size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/gosnel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-7 items-center justify-center rounded-full border border-[#4ECDC4]/30 bg-[#4ECDC4]/10 transition hover:border-[#4ECDC4] hover:bg-[#4ECDC4]/30 md:size-8"
                aria-label="LinkedIn"
              >
                <svg className="size-3.5 text-[#4ECDC4] md:size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/channel/UCKOG_phzLcbsNj0MVXCEAfA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-7 items-center justify-center rounded-full border border-[#4ECDC4]/30 bg-[#4ECDC4]/10 transition hover:border-[#4ECDC4] hover:bg-[#4ECDC4]/30 md:size-8"
                aria-label="YouTube"
              >
                <svg className="size-3.5 text-[#4ECDC4] md:size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://t.me/gosnel_meal_discovery"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-7 items-center justify-center rounded-full border border-[#4ECDC4]/30 bg-[#4ECDC4]/10 transition hover:border-[#4ECDC4] hover:bg-[#4ECDC4]/30 md:size-8"
                aria-label="Telegram"
              >
                <svg className="size-3.5 text-[#4ECDC4]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12s12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21l-1.446 1.394a.759.759 0 0 1-.6.295h-.005l.213-3.054l5.56-5.022c.24-.213-.054-.334-.373-.121L8.32 13.617l-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Download Our App */}
        <div className="mb-6 border-t border-white/10 pt-8 md:mb-8">
          <div className="flex flex-col items-center text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/60">
              Download our app
            </p>
            <p className="mb-4 max-w-md text-xs text-white/40">
              Local services on iOS, Android, Huawei &amp; ChatGPT
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={GOSNEL_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-black px-4 py-2 text-white transition-all hover:scale-105 hover:bg-gray-900"
              >
                <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-white" aria-hidden="true">
                  <path d="M16.36 12.7c.02-2.1 1.72-3.12 1.8-3.17-.99-1.44-2.52-1.64-3.06-1.66-1.29-.13-2.54.77-3.2.77-.67 0-1.69-.75-2.78-.73-1.42.02-2.73.83-3.46 2.1-1.49 2.58-.38 6.39 1.06 8.48.71 1.02 1.55 2.17 2.66 2.13 1.07-.04 1.48-.69 2.77-.69 1.28 0 1.66.69 2.78.67 1.15-.02 1.87-1.04 2.57-2.07.82-1.18 1.15-2.34 1.17-2.4-.03-.01-2.33-.89-2.31-3.46ZM14.27 6.53c.59-.71.99-1.7.88-2.69-.85.03-1.89.57-2.5 1.28-.54.63-1.02 1.64-.89 2.6.95.07 1.92-.48 2.51-1.19Z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] leading-none text-white/60">GET IT ON</p>
                  <p className="text-sm font-bold leading-tight">App Store</p>
                </div>
              </a>
              <a
                href={GOSNEL_LINKS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-black px-4 py-2 text-white transition-all hover:scale-105 hover:bg-gray-900"
              >
                <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
                  <path d="M3 2.5L13.5 12 3 21.5V2.5Z" fill="#22C1C3" />
                  <path d="M13.5 12L17.4 8.3 5.2 1.8 13.5 12Z" fill="#34A853" />
                  <path d="M13.5 12L5.2 22.2 17.4 15.7 13.5 12Z" fill="#EA4335" />
                  <path d="M17.4 8.3L21 10.2C22 10.8 22 13.2 21 13.8L17.4 15.7 13.5 12 17.4 8.3Z" fill="#FBBC05" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] leading-none text-white/60">GET IT ON</p>
                  <p className="text-sm font-bold leading-tight">Google Play</p>
                </div>
              </a>
              <a
                href={GOSNEL_LINKS.appGallery}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-black px-4 py-2 text-white transition-all hover:scale-105 hover:bg-gray-900"
              >
                <span className="grid size-5 shrink-0 place-items-center rounded bg-[#C7000B] text-[8px] font-extrabold text-white">
                  HW
                </span>
                <div className="text-left">
                  <p className="text-[10px] leading-none text-white/60">GET IT ON</p>
                  <p className="text-sm font-bold leading-tight">AppGallery</p>
                </div>
              </a>
              <a
                href={GOSNEL_LINKS.chatgpt}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-black px-4 py-2 text-white transition-all hover:scale-105 hover:bg-gray-900"
              >
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#0F766E] text-[9px] font-bold text-white">
                  +
                </span>
                <div className="text-left">
                  <p className="text-[10px] leading-none text-white/60">ALSO ON</p>
                  <p className="text-sm font-bold leading-tight">ChatGPT</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4 text-center md:pt-6">
          <p className="text-xs text-white/50">
            &copy; {year} GoSnel. All rights reserved. | Made with ❤️ in UAE
          </p>
        </div>
      </div>
    </footer>
  );
}
