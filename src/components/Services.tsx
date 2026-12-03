import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DENTAL_SERVICES,
  SERVICE_CATEGORIES,
  type DentalService,
  type ServiceCategory,
  type ServiceIconType,
} from '../data/services';
import { getVisibleServices } from '../utils/appointment';

function ServiceVisual({ service }: { service: DentalService }) {
  const [hasError, setHasError] = useState(false);

  if (!service.image || hasError) {
    return (
      <ServiceVisualPlaceholder
        iconType={service.iconType}
        number={service.number}
        category={service.category}
      />
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#14202B]/10 bg-[#EFE9DF]">
      <img
        src={service.image}
        alt={service.title}
        loading="lazy"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <span className="absolute left-3 top-3 rounded-full bg-[#14202B]/80 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FAF8F4]">
        {service.number}
      </span>
    </div>
  );
}

function ServiceVisualPlaceholder({
  iconType,
  number,
  category,
}: {
  iconType: ServiceIconType;
  number: string;
  category: string;
}) {
  const renderMotif = () => {
    switch (iconType) {
      case 'implant':
        return (
          <g stroke="currentColor" strokeWidth="1.6" fill="none">
            <path d="M34 20C34 15 39 12 44 14C46 15 48 15 50 14C55 12 60 15 60 20C60 26 56 30 54 34H40C38 30 34 26 34 20Z" />
            <path d="M42 38H52M43 44H51M44 50H50M45 56L47 62L49 56" stroke="#C99D62" />
          </g>
        );
      case 'blanchiment':
      case 'esthetique':
        return (
          <g stroke="currentColor" strokeWidth="1.6" fill="none">
            <path d="M33 26C33 19 39 16 44 18C46 19 48 19 50 18C55 16 61 19 61 26C61 35 55 41 53 50C52 54 49 54 47 47C45 54 42 54 41 50C39 41 33 35 33 26Z" />
            <path d="M66 16V24M62 20H70M25 18V24M22 21H28" stroke="#C99D62" strokeLinecap="round" />
          </g>
        );
      case 'orthodontie':
        return (
          <g stroke="currentColor" strokeWidth="1.6" fill="none">
            <rect x="22" y="24" width="12" height="16" rx="3" />
            <rect x="41" y="22" width="12" height="18" rx="3" />
            <rect x="60" y="24" width="12" height="16" rx="3" />
            <path d="M16 32H78" stroke="#C99D62" strokeLinecap="round" />
          </g>
        );
      case 'prothese':
        return (
          <g stroke="currentColor" strokeWidth="1.6" fill="none">
            <path d="M26 32C26 21 36 16 47 16C58 16 68 21 68 32" />
            <rect x="28" y="32" width="10" height="14" rx="2" />
            <rect x="42" y="30" width="10" height="16" rx="2" stroke="#C99D62" />
            <rect x="56" y="32" width="10" height="14" rx="2" />
          </g>
        );
      case 'chirurgie':
      case 'gencives':
        return (
          <g stroke="currentColor" strokeWidth="1.6" fill="none">
            <path d="M22 44C30 34 40 36 47 41C54 36 64 34 72 44" stroke="#C99D62" />
            <path d="M36 22C36 17 40 15 44 17C46 18 48 18 50 17C54 15 58 17 58 22C58 28 55 33 53 39H41C39 33 36 28 36 22Z" />
          </g>
        );
      default:
        return (
          <g stroke="currentColor" strokeWidth="1.6" fill="none">
            <path d="M33 23C33 17 38 14 43 16C45 17 49 17 51 16C56 14 61 17 61 23C61 31 56 38 54 49C53 53 50 53 47 45C44 53 41 53 40 49C38 38 33 31 33 23Z" />
            <circle cx="47" cy="26" r="4" stroke="#C99D62" />
          </g>
        );
    }
  };

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#EFE9DF] to-[#E5DDD0] border-b border-[#14202B]/10 flex flex-col justify-between p-5">
      <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] uppercase text-[#64748B]">
        <span>{category}</span>
        <span className="font-mono tabular-nums text-[#9A6E34]">{number}</span>
      </div>
      <div className="my-auto flex items-center justify-center text-[#14202B] group-hover:scale-105 transition-transform duration-300">
        <svg
          width="94"
          height="68"
          viewBox="0 0 94 68"
          fill="none"
          aria-hidden="true"
        >
          {renderMotif()}
        </svg>
      </div>
      <div className="h-[1px] w-full bg-[#14202B]/10" aria-hidden="true" />
    </div>
  );
}

export function Services() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Tous');

  const visibleServices = getVisibleServices(DENTAL_SERVICES, activeCategory);

  return (
    <section id="soins" className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#0F766E]">
              <span className="h-[1px] w-7 bg-[#C99D62]" aria-hidden="true" />
              <span>Nos soins</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#14202B] leading-tight [text-wrap:balance]">
              Des soins dentaires adaptés à{' '}
              <em className="italic font-medium text-[#9A6E34]">chaque besoin</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              De la prévention quotidienne aux soins restaurateurs et esthétiques, chaque
              prise en charge débute par une écoute attentive et une évaluation personnalisée.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filtrer les soins par domaine"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#14202B]/10 pb-4"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#14202B] text-[#FAF8F4]'
                    : 'bg-[#EFE9DF] text-[#334155] hover:bg-[#E2D9CA] hover:text-[#14202B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#14202B]/10 bg-white shadow-sm hover:shadow-md hover:border-[#C99D62]/60 transition-all duration-200"
            >
              <ServiceVisual service={service} />

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-semibold text-[#14202B]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] flex-1">
                  {service.shortDescription}
                </p>

                <div className="mt-6 pt-4 border-t border-[#14202B]/10 flex items-center justify-between">
                  <a
                    href={`#/soins/${service.id}`}
                    aria-label={`En savoir plus sur ${service.title}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#14202B] transition-colors whitespace-nowrap"
                  >
                    <span>En savoir plus</span>
                    <ArrowRight
                      className="h-4 w-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

    </section>
  );
}
