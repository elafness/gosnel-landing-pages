import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { UI_COPY, type Lang } from '../data/gosnelData';

interface HeaderProps {
  lang: Lang;
  onDownloadClick: () => void;
  onPartnerClick: () => void;
}

export function Header({ lang, onDownloadClick, onPartnerClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: UI_COPY.nav.services[lang], href: '#services' },
    { label: UI_COPY.nav.how[lang], href: '#how' },
    { label: UI_COPY.nav.download[lang], href: '#download' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-[#CFE7E5] bg-white/95 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-3 sm:px-8 lg:px-10">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap"
        >
          <BrandMark className="size-10 shrink-0 rounded-[12px] bg-white p-0.5 shadow-[0_4px_12px_rgba(78,205,196,0.28)]" />
          <span className="font-display text-xl font-extrabold tracking-tight text-[#0B567A]">
            GoSnel
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-semibold text-[#2E5D75] md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#0B567A] hover:underline hover:decoration-[#4ECDC4] hover:decoration-2"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onPartnerClick}
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#0B567A] hover:underline hover:decoration-[#4ECDC4] hover:decoration-2"
          >
            {UI_COPY.nav.partners[lang]}
          </button>
        </nav>

        <div className="hidden shrink-0 items-center md:flex">
          <button
            type="button"
            onClick={onDownloadClick}
            className="shrink-0 whitespace-nowrap rounded-full bg-[#4ECDC4] px-5 py-2.5 text-sm font-bold text-[#083B54] transition-colors hover:bg-[#38BEB4]"
          >
            {UI_COPY.nav.cta[lang]}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#CFE7E5] bg-white text-[#0B567A] md:hidden"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-[#CFE7E5] bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-semibold text-[#0B567A] hover:bg-[#E3F7F5]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onPartnerClick();
              }}
              className="rounded-xl px-3 py-3 text-start text-base font-semibold text-[#0B567A] hover:bg-[#E3F7F5]"
            >
              {UI_COPY.nav.partners[lang]}
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onDownloadClick();
              }}
              className="mt-2 w-full rounded-full bg-[#4ECDC4] px-5 py-3 text-center text-sm font-bold text-[#083B54]"
            >
              {UI_COPY.nav.cta[lang]}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
