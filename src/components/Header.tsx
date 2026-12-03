import React, { useEffect, useState } from 'react';
import { Calendar, Menu, MessageCircle, X } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';
import { ClinicLogo } from './ClinicLogo';

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Le cabinet', href: '#cabinet' },
  { label: 'Le dentiste', href: '#dentiste' },
  { label: 'Nos soins', href: '#soins' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Avis patients', href: '#avis' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const headerBg = scrolled
    ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#14202B]/10 shadow-sm'
    : 'bg-[#14202B]/70 backdrop-blur-sm border-b border-white/10';

  const linkColor = scrolled
    ? 'text-[#14202B]/80 hover:text-[#0F766E]'
    : 'text-[#FAF8F4]/90 hover:text-[#D4A86A]';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${headerBg}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4 lg:gap-6">
          <a
            href="#accueil"
            aria-label="Cabinet El BOURKA — Retour à l'accueil"
            className="shrink-0 focus-visible:rounded-lg"
          >
            <ClinicLogo variant={scrolled ? 'dark' : 'light'} />
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden xl:flex items-center gap-6 text-[13px] font-medium"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C99D62] after:transition-all after:duration-200 hover:after:w-full ${linkColor}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={CLINIC_CONFIG.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contacter le Cabinet El BOURKA sur WhatsApp"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                scrolled
                  ? 'border-[#14202B]/15 text-[#14202B] hover:border-[#0F766E] hover:text-[#0F766E]'
                  : 'border-white/25 text-white hover:bg-white/10'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href="#rendez-vous"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#0D625B] transition-colors whitespace-nowrap shrink-0"
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prendre rendez-vous</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className={`xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
                scrolled
                  ? 'border-[#14202B]/15 text-[#14202B] hover:bg-[#EFE9DF]'
                  : 'border-white/25 text-white hover:bg-white/10'
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden border-t border-[#14202B]/10 bg-[#FAF8F4] text-[#14202B] shadow-xl"
        >
          <nav
            aria-label="Navigation mobile"
            className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#14202B] hover:bg-[#EFE9DF] hover:text-[#0F766E] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-[#14202B]/10 flex flex-col gap-2.5">
              <a
                href="#rendez-vous"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D625B] transition-colors"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Prendre rendez-vous</span>
              </a>
              <a
                href={CLINIC_CONFIG.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#14202B]/20 bg-white px-5 py-3 text-sm font-semibold text-[#14202B] hover:bg-[#EFE9DF] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                <span>Contactez-nous sur WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
