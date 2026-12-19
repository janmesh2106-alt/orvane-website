import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/orvaneData';
import { OrvaneMark } from './OrvaneMark';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#292929]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Strict 3-zone top bar contract: wordmark — 5 nav links — 1 primary CTA */}
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-6 md:h-[72px] md:px-10">
        {/* Zone 1: Official brand emblem + lowercase serif wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85"
        >
          <OrvaneMark className="h-6 w-6" />
          <span className="font-serif text-[25px] font-medium leading-none tracking-[-0.02em] text-[#F5F5F5]">
            orvane
          </span>
        </a>

        {/* Zone 2: Clean single-line typography nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-[13px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-[#F5F5F5]' : 'text-[#A5A5A5] hover:text-[#F5F5F5]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#EF4937] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button (desktop) / menu toggle (mobile) */}
        <div className="flex items-center shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center bg-[#F5F5F5] px-4 py-2 text-[12px] font-semibold tracking-[0.06em] text-[#0B0B0B] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#EF4937] hover:text-[#F5F5F5]"
          >
            Let’s Talk Business
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-[#F5F5F5] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="border-t border-[#292929] bg-[#0B0B0B] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between border-b border-[#292929] text-[15px] font-medium text-[#F5F5F5] transition-colors hover:text-[#EF4937]"
              >
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-6 inline-flex min-h-[48px] items-center justify-center bg-[#EF4937] px-5 py-3 text-[13px] font-semibold tracking-[0.05em] text-[#F5F5F5]"
            >
              Let’s Talk Business
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
