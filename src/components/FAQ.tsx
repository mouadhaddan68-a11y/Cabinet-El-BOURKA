import React, { useState } from 'react';
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_CONFIG, FAQ_ITEMS } from '../data/clinic';

export function FAQ() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[#EFE9DF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#0F766E]">
              <span className="h-[1px] w-7 bg-[#C99D62]" aria-hidden="true" />
              <span>Questions fréquentes</span>
            </div>

            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#14202B] leading-tight [text-wrap:balance]">
              Vous vous posez{' '}
              <em className="italic font-medium text-[#9A6E34]">des questions</em> ?
            </h2>

            <div className="mt-8 rounded-2xl border border-[#14202B]/10 bg-[#FAF8F4] p-6">
              <p className="font-display text-2xl font-semibold text-[#14202B]">
                Besoin d&apos;une précision directe ?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Le secrétariat du Cabinet El BOURKA vous renseigne par téléphone ou via
                WhatsApp.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#14202B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F766E] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Appeler</span>
                </a>
                <a
                  href={CLINIC_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#14202B]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#14202B] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#14202B]/10 bg-[#FAF8F4] transition-colors"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-sans text-base font-semibold text-[#14202B] hover:text-[#0F766E] transition-colors"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#9A6E34] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-[#14202B]/10 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#475569]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
