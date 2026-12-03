import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';
import { AppointmentForm } from './AppointmentForm';

interface ContactProps {
  preselectedService: string;
}

export function Contact({ preselectedService }: ContactProps) {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#0F766E]">
            <span className="h-[1px] w-7 bg-[#C99D62]" aria-hidden="true" />
            <span>Contact &amp; Accès</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#14202B] leading-tight [text-wrap:balance]">
            Prendre contact avec le{' '}
            <em className="italic font-medium text-[#9A6E34]">Cabinet El BOURKA</em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            Retrouvez le cabinet à Bensouda, Fès. Appelez directement, écrivez sur WhatsApp
            ou préparez votre demande de rendez-vous en ligne.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-[#14202B]/10 bg-[#EFE9DF]/70 p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#14202B]/10 pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A6E34]">
                    {CLINIC_CONFIG.category}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-[#14202B]">
                    {CLINIC_CONFIG.clinicName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#334155]">
                    Dentiste : {CLINIC_CONFIG.dentistName}
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    Localisation
                  </dt>
                  <dd className="mt-1 font-medium text-[#14202B]">
                    {CLINIC_CONFIG.locationLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    Téléphone
                  </dt>
                  <dd className="mt-1 font-medium text-[#14202B] tabular-nums">
                    <a
                      href={CLINIC_CONFIG.phoneHref}
                      className="hover:text-[#0F766E] transition-colors"
                    >
                      {CLINIC_CONFIG.phoneRaw}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    WhatsApp
                  </dt>
                  <dd className="mt-1 font-medium text-[#14202B] tabular-nums">
                    <a
                      href={CLINIC_CONFIG.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0F766E] transition-colors"
                    >
                      {CLINIC_CONFIG.phoneInternational}
                    </a>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="sr-only">Horaires</dt>
                  <dd>
                    <div className="rounded-3xl border border-[#14202B]/5 bg-white px-5 py-5 shadow-[0_8px_30px_rgba(20,32,43,0.08)] sm:px-6">
                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                        <h4 className="text-base font-medium text-[#14202B]">Horaires</h4>
                      </div>
                      <ul className="mt-5 divide-y divide-[#14202B]/10">
                        {CLINIC_CONFIG.openingHoursEditable.map((item) => {
                          const closed = item.hours.toLowerCase() === 'fermé';
                          return (
                            <li
                              key={item.day}
                              className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                            >
                              <span className="text-sm text-[#64748B]">{item.day}</span>
                              <span
                                className={`text-sm tabular-nums ${
                                  closed ? 'text-[#64748B]' : 'font-medium text-[#14202B]'
                                }`}
                              >
                                {item.hours}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                      {CLINIC_CONFIG.openingHoursNotice}
                    </p>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 pt-6 border-t border-[#14202B]/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#14202B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F766E] transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Appeler le cabinet</span>
                </a>

                <a
                  href={CLINIC_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D625B] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Contacter sur WhatsApp</span>
                </a>

                <a
                  href={CLINIC_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#14202B]/20 bg-white px-5 py-3 text-sm font-semibold text-[#14202B] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors"
                >
                  <Navigation className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                  <span>Obtenir l&apos;itinéraire</span>
                </a>

                <a
                  href={CLINIC_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#14202B]/20 bg-white px-5 py-3 text-sm font-semibold text-[#14202B] hover:border-[#9A6E34] hover:text-[#9A6E34] transition-colors"
                >
                  <MapPin className="h-4 w-4 text-[#9A6E34]" aria-hidden="true" />
                  <span>Voir sur Google Maps</span>
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#14202B]/10 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-[#14202B]/10 px-5 py-3.5 bg-[#FAF8F4]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#14202B]">
                  <MapPin className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                  <span>Localisation exacte · Bensouda, Fès</span>
                </div>
                <a
                  href={CLINIC_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] hover:underline"
                >
                  <span>Agrandir</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="relative h-72 sm:h-80 w-full bg-[#EFE9DF]">
                <iframe
                  title="Carte Google Maps du Cabinet El BOURKA à Bensouda, Fès"
                  src={CLINIC_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AppointmentForm preselectedService={preselectedService} />
          </div>
        </div>
      </div>
    </section>
  );
}
