import React from 'react';
import { Check } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/clinic';
import { ClinicImage } from './ClinicImage';

export function About() {
  return (
    <section id="cabinet" className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#14202B]/10 bg-[#EFE9DF] min-h-[340px]">
              <ClinicImage
                src={ABOUT_CONTENT.imageSrc}
                alt={ABOUT_CONTENT.imageAlt}
                title="Accueil Cabinet El BOURKA"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14202B]/85 via-[#14202B]/35 to-transparent p-6 text-white">
                <p className="text-xs uppercase tracking-[0.18em] text-[#D4A86A]">
                  Bensouda · Fès
                </p>
                <p className="mt-1 font-display text-2xl font-medium">
                  Un espace dédié à votre sérénité
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#0F766E]">
              <span className="h-[1px] w-7 bg-[#C99D62]" aria-hidden="true" />
              <span>{ABOUT_CONTENT.kicker}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#14202B] leading-tight [text-wrap:balance]">
              Bienvenue au <em className="italic font-medium text-[#9A6E34]">Cabinet El BOURKA</em>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#334155]">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-[#14202B]/10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F766E]/10 text-[#0F766E]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[#14202B]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
