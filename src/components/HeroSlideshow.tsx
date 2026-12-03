import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export interface HeroSlide {
  src: string;
  alt: string;
  /** « right » : photo verticale à droite sur grand écran. « full » : plein écran. */
  layout?: 'full' | 'right';
  /** Valeur CSS object-position. */
  position?: string;
}

interface HeroSlideshowProps {
  slides: HeroSlide[];
}

/** Temps pendant lequel une photo reste affichée une fois la transition terminée. */
const HOLD_MS = 5000;
/** Durée du fondu enchaîné. */
const FADE_MS = 1400;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function HeroSlideshow({ slides }: HeroSlideshowProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [failed, setFailed] = useState<ReadonlySet<string>>(new Set());
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const [activeSrc, setActiveSrc] = useState<string>(slides[0]?.src ?? '');
  const [prevSrc, setPrevSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);

  const lockedUntil = useRef(0);
  const clearPrevTimer = useRef<number | undefined>(undefined);

  // Une photo introuvable est ignorée au lieu d'afficher une image cassée.
  const usable = useMemo(() => slides.filter((s) => !failed.has(s.src)), [slides, failed]);

  const activeIndex = Math.max(
    0,
    usable.findIndex((s) => s.src === activeSrc)
  );
  const active = usable[activeIndex];
  const count = usable.length;
  const fadeMs = reducedMotion ? 0 : FADE_MS;

  const showSlide = useCallback(
    (target: HeroSlide) => {
      if (!active || target.src === active.src) {
        return;
      }
      window.clearTimeout(clearPrevTimer.current);
      lockedUntil.current = Date.now() + fadeMs;
      setPrevSrc(active.src);
      setActiveSrc(target.src);
      clearPrevTimer.current = window.setTimeout(() => setPrevSrc(null), fadeMs + 50);
    },
    [active, fadeMs]
  );

  const goRelative = useCallback(
    (step: number) => {
      if (count < 2 || Date.now() < lockedUntil.current) {
        return;
      }
      showSlide(usable[(activeIndex + step + count) % count]);
    },
    [activeIndex, count, showSlide, usable]
  );

  // Un seul minuteur actif : il est recréé à chaque changement de photo.
  useEffect(() => {
    if (!playing || reducedMotion || count < 2) {
      return;
    }
    const timer = window.setTimeout(() => {
      // N'avance que vers une photo déjà chargée : jamais d'image vide.
      for (let step = 1; step < count; step += 1) {
        const candidate = usable[(activeIndex + step) % count];
        if (loaded.has(candidate.src)) {
          showSlide(candidate);
          return;
        }
      }
    }, HOLD_MS + FADE_MS);
    return () => window.clearTimeout(timer);
  }, [playing, reducedMotion, count, activeIndex, usable, loaded, showSlide]);

  // Précharge la photo suivante avant son affichage.
  useEffect(() => {
    if (count < 2) {
      return;
    }
    const next = usable[(activeIndex + 1) % count];
    const preload = new Image();
    preload.src = next.src;
  }, [activeIndex, count, usable]);

  useEffect(() => () => window.clearTimeout(clearPrevTimer.current), []);

  const markLoaded = (src: string) =>
    setLoaded((current) => (current.has(src) ? current : new Set(current).add(src)));
  const markFailed = (src: string) =>
    setFailed((current) => (current.has(src) ? current : new Set(current).add(src)));

  if (!active) {
    return <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[#14202B]" />;
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 overflow-hidden bg-[#14202B]"
      >
        {usable.map((slide, index) => {
          const isActive = slide.src === active.src;
          const isPrev = !isActive && slide.src === prevSrc;
          // La photo précédente reste opaque sous la nouvelle (aucun creux de luminosité),
          // sauf si la nouvelle est transparente à gauche : elle s'efface alors en même temps.
          const prevOpacity = active.layout === 'right' ? 0 : 1;
          const opacity = isActive ? 1 : isPrev ? prevOpacity : 0;
          const isRight = slide.layout === 'right';

          return (
            <div
              key={slide.src}
              className="absolute inset-0"
              style={{
                opacity,
                zIndex: isActive ? 2 : isPrev ? 1 : 0,
                transition: `opacity ${fadeMs}ms ease-in-out`,
                willChange: 'opacity',
              }}
            >
              <img
                src={slide.src}
                alt=""
                loading="eager"
                decoding="async"
                fetchPriority={index === 0 ? 'high' : 'auto'}
                onLoad={() => markLoaded(slide.src)}
                onError={() => markFailed(slide.src)}
                style={{ objectPosition: slide.position ?? 'center' }}
                className={
                  isRight
                    ? 'absolute inset-y-0 right-0 h-full w-full object-cover lg:w-[62%] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_32%)]'
                    : 'absolute inset-0 h-full w-full object-cover'
                }
              />
            </div>
          );
        })}
      </div>

      <div
        role="group"
        aria-roledescription="diaporama"
        aria-label="Photos du cabinet"
        className="absolute bottom-14 right-4 z-10 sm:bottom-16 sm:right-8"
      >
        <p className="sr-only" aria-live="polite">
          {active.alt} ({activeIndex + 1} sur {count})
        </p>
        {count > 1 && (
          <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#14202B]/55 px-2 py-1.5 text-white backdrop-blur-md">
            <button
              type="button"
              onClick={() => goRelative(-1)}
              aria-label="Photo précédente"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center">
              {usable.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => {
                      if (Date.now() >= lockedUntil.current) {
                        showSlide(slide);
                      }
                    }}
                    aria-label={`Afficher la photo ${index + 1} sur ${count}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="inline-flex h-7 w-5 items-center justify-center"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isActive ? 'w-5 bg-[#D4A86A]' : 'w-1.5 bg-white/55 hover:bg-white'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goRelative(1)}
              aria-label="Photo suivante"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 transition-colors"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {!reducedMotion && (
              <>
                <span className="mx-1 h-4 w-px bg-white/20" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setPlaying((value) => !value)}
                  aria-label={playing ? 'Mettre le diaporama en pause' : 'Lancer le diaporama'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 transition-colors"
                >
                  {playing ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
