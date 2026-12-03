import React from 'react';
import { ArrowDownRight, Calendar, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_CONFIG, HERO_PILLARS, HERO_SLIDES } from '../data/clinic';
import { HeroSlideshow } from './HeroSlideshow';

export function Hero() {
  return (
    <div id="accueil" className="relative">
      <section
        aria-label="Présentation du Cabinet El BOURKA"
        className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-[#14202B] pt-28 pb-24 sm:pt-32 sm:pb-28 text-white"
      >
        <HeroSlideshow slides={HERO_SLIDES} />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#14202B] via-[#14202B]/85 to-[#14202B]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#14202B]/45 lg:hidden"
        />

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 max-w-3xl">
              <div className="flex items-center gap-3 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase text-[#D4A86A]">
                <span className="h-[1px] w-8 bg-[#D4A86A]" aria-hidden="true" />
                <span>Cabinet dentaire · Bensouda, Fès</span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1.06] tracking-tight text-[#FAF8F4] [text-wrap:balance]">
                Votre sourire mérite les{' '}
                <em className="italic font-medium text-[#D4A86A]">meilleurs soins</em>.
              </h1>

              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#E2E8F0]">
                Bienvenue au Cabinet El BOURKA à Bensouda, Fès. Nous vous accueillons dans un
                environnement dédié à la santé bucco-dentaire, à la prévention et à
                l&apos;accompagnement personnalisé de chaque patient.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#rendez-vous"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 hover:bg-[#0D625B] transition-colors whitespace-nowrap shrink-0"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Prendre rendez-vous</span>
                </a>

                <a
                  href="#soins"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Découvrir nos soins</span>
                  <ArrowDownRight className="h-4 w-4 text-[#D4A86A]" aria-hidden="true" />
                </a>

                <a
                  href={CLINIC_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/45 bg-[#25D366]/10 px-5 py-3.5 text-sm font-medium text-[#ECFDF5] hover:bg-[#25D366]/20 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>Contactez-nous sur WhatsApp</span>
                </a>
              </div>

              <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#CBD5E1]">
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4A86A]" aria-hidden="true" />
                  <span className="tabular-nums">{CLINIC_CONFIG.phoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="hidden sm:inline text-white/30">
                  ·
                </span>
                <a
                  href={CLINIC_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MapPin className="h-4 w-4 text-[#D4A86A]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.locationLabel}</span>
                </a>
                <span aria-hidden="true" className="hidden sm:inline text-white/30">
                  ·
                </span>
                <span>Praticien : {CLINIC_CONFIG.dentistName}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-12 sm:-mt-14 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#14202B]/10 rounded-2xl bg-[#EFE9DF] border border-[#14202B]/10 shadow-xl shadow-[#14202B]/10">
          {HERO_PILLARS.map((pillar, index) => (
            <li key={pillar.title} className="p-6 sm:p-7">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9A6E34] tabular-nums">
                0{index + 1}
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-[#14202B]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {pillar.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
