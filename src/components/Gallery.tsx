import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clinic';
import { ClinicImage } from './ClinicImage';

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section id="galerie" className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#0F766E]">
              <span className="h-[1px] w-7 bg-[#C99D62]" aria-hidden="true" />
              <span>Galerie du cabinet</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#14202B] leading-tight [text-wrap:balance]">
              Découvrir les espaces du{' '}
              <em className="italic font-medium text-[#9A6E34]">Cabinet El BOURKA</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Un aperçu des espaces d’accueil, d’attente et de soins du cabinet.
            </p>
          </div>
          <p className="text-xs font-medium text-[#64748B]">
            Cliquez sur une vignette pour l&apos;agrandir
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`Agrandir : ${item.title}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#14202B]/10 bg-white text-left shadow-sm hover:shadow-md hover:border-[#C99D62]/60 transition-all duration-200"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9DF]">
                <ClinicImage
                  src={item.src}
                  alt={item.alt}
                  title={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#14202B]/75 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="p-5">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9A6E34]">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#14202B]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Aperçu : ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14202B]/90 backdrop-blur-sm p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#14202B] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#D4A86A]">
                  {activeItem.category} · {lightboxIndex + 1} / {GALLERY_ITEMS.length}
                </p>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fermer la visionneuse"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0F1923] flex items-center justify-center max-h-[70vh] overflow-hidden">
              <ClinicImage
                src={activeItem.src}
                alt={activeItem.alt}
                title={activeItem.title}
                className="max-h-[70vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Photo précédente"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#14202B]/80 border border-white/20 text-white hover:bg-[#0F766E] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Photo suivante"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#14202B]/80 border border-white/20 text-white hover:bg-[#0F766E] transition-colors"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 py-4 bg-[#14202B] text-sm text-[#CBD5E1]">
              {activeItem.description}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
