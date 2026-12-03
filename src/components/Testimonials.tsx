import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { PATIENT_TESTIMONIALS, TESTIMONIALS_CONFIG } from '../data/testimonials';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      (prev - 1 + PATIENT_TESTIMONIALS.length) % PATIENT_TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PATIENT_TESTIMONIALS.length);
  };

  const visiblePair = [
    PATIENT_TESTIMONIALS[activeIndex],
    PATIENT_TESTIMONIALS[(activeIndex + 1) % PATIENT_TESTIMONIALS.length],
  ];

  return (
    <section id="avis" className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#0F766E]">
              <span className="h-[1px] w-7 bg-[#C99D62]" aria-hidden="true" />
              <span>{TESTIMONIALS_CONFIG.kicker}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#14202B] leading-tight [text-wrap:balance]">
              La confiance de <em className="italic font-medium text-[#9A6E34]">nos patients</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {TESTIMONIALS_CONFIG.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Témoignage précédent"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#14202B]/15 bg-white text-[#14202B] hover:bg-[#14202B] hover:text-white transition-colors"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Témoignage suivant"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#14202B]/15 bg-white text-[#14202B] hover:bg-[#14202B] hover:text-white transition-colors"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {TESTIMONIALS_CONFIG.showDemoNotice && (
          <p className="mt-6 text-xs font-medium text-[#9A6E34]">
            {TESTIMONIALS_CONFIG.demoNoticeText}
          </p>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visiblePair.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#14202B]/10 bg-[#EFE9DF]/65 p-7 sm:p-8"
            >
              <div>
                <Quote className="h-7 w-7 text-[#C99D62]" aria-hidden="true" />
                <p className="mt-4 font-display text-xl sm:text-2xl leading-relaxed text-[#14202B]">
                  {item.quote}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#14202B]/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#14202B]">
                    {item.authorLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">{item.context}</p>
                </div>
                {item.isDemonstrationTemplate && (
                  <span className="text-[11px] font-medium text-[#64748B]">
                    Emplacement modifiable
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
