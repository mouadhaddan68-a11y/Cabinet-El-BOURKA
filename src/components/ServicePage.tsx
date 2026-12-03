import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Check, ChevronRight, MessageCircle } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';
import { DENTAL_SERVICES, type DentalService } from '../data/services';

interface ServicePageProps {
  service: DentalService;
}

function scrollToAppointment() {
  document.getElementById('rendez-vous')?.scrollIntoView({ behavior: 'smooth' });
}

export function ServicePage({ service }: ServicePageProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(service.image) && !imageFailed;

  const whatsappUrl = `${CLINIC_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(
    `Bonjour, je souhaite des informations sur : ${service.title}.`
  )}`;

  const otherServices = DENTAL_SERVICES.filter(
    (item) => item.enabled && item.id !== service.id
  ).slice(0, 3);

  return (
    <>
      <section
        aria-labelledby="service-title"
        className="relative isolate overflow-hidden bg-[#0E1A24] text-white"
      >
        {showImage ? (
          <img
            src={service.image}
            alt=""
            onError={() => setImageFailed(true)}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_80%_20%,#1F4B52_0%,#14202B_55%,#0E1A24_100%)]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0E1A24]/90 via-[#0E1A24]/70 to-[#0E1A24]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#0E1A24]/80 to-transparent"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 pb-16 sm:pb-24 min-h-[540px] sm:min-h-[640px] flex flex-col justify-end">
          <nav aria-label="Fil d'Ariane" className="text-sm text-white/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <a href="#accueil" className="hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <ChevronRight className="h-3.5 w-3.5 text-[#C99D62]" aria-hidden="true" />
              <li>
                <a href="#soins" className="hover:text-white transition-colors">
                  Soins
                </a>
              </li>
              <ChevronRight className="h-3.5 w-3.5 text-[#C99D62]" aria-hidden="true" />
              <li aria-current="page" className="text-white">
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase text-[#D4A86A]">
            <span className="h-[1px] w-10 bg-[#D4A86A]" aria-hidden="true" />
            <span>{service.category}</span>
          </div>

          <h1
            id="service-title"
            className="mt-4 font-display text-5xl sm:text-7xl font-medium leading-[1.02] [text-wrap:balance]"
          >
            {service.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg sm:text-xl text-white/80">{service.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToAppointment}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0F766E] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-[#0F766E]/30 hover:bg-[#0D625B] transition-colors"
            >
              <Calendar className="h-5 w-5" aria-hidden="true" />
              <span>Prendre rendez-vous</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/35 px-7 py-4 text-base font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Écrire sur WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0F766E]">
              En quoi consiste ce soin
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#334155]">
              {service.detailedDescription}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {service.shortDescription}
            </p>
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-[#14202B]/10 bg-white p-6 sm:p-8 shadow-sm">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E]">
              Points clés de l&apos;accompagnement
            </p>
            <ul className="mt-4 space-y-3">
              {service.keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] text-[#14202B]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#EFE9DF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14202B]">
              Découvrir nos autres soins
            </h2>
            <a
              href="#soins"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#14202B] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Tous les soins</span>
            </a>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {otherServices.map((item) => (
              <a
                key={item.id}
                href={`#/soins/${item.id}`}
                className="group rounded-2xl border border-[#14202B]/10 bg-white p-6 hover:border-[#C99D62]/60 hover:shadow-md transition-all"
              >
                <p className="font-mono text-xs text-[#9A6E34]">{item.number}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#14202B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569]">{item.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
                  En savoir plus
                  <ArrowRight
                    className="h-4 w-4 group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
