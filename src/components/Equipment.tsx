import React from 'react';
import { EQUIPMENT_HYGIENE_CONTENT } from '../data/clinic';
import { ClinicImage } from './ClinicImage';

export function Equipment() {
  return (
    <section
      id="hygiene-equipements"
      className="py-20 sm:py-24 bg-[#14202B] text-[#FAF8F4]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#D4A86A]">
              <span className="h-[1px] w-7 bg-[#D4A86A]" aria-hidden="true" />
              <span>{EQUIPMENT_HYGIENE_CONTENT.kicker}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#FAF8F4] leading-tight [text-wrap:balance]">
              Hygiène, stérilisation et{' '}
              <em className="italic font-medium text-[#D4A86A]">confort</em> des soins
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
              {EQUIPMENT_HYGIENE_CONTENT.description}
            </p>

            <div className="mt-8 flex-1 overflow-hidden rounded-2xl border border-white/15 bg-[#1E2F3E] min-h-[260px]">
              <ClinicImage
                src={EQUIPMENT_HYGIENE_CONTENT.imageSrc}
                alt={EQUIPMENT_HYGIENE_CONTENT.imageAlt}
                title="Plateau technique & Hygiène"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 content-start">
            {EQUIPMENT_HYGIENE_CONTENT.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-white/10 bg-[#1B2B39] p-6 hover:border-[#D4A86A]/50 transition-colors"
              >
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#D4A86A] tabular-nums">
                  {pillar.number}
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#FAF8F4]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
