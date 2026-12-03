import React from 'react';
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';
import { DENTAL_SERVICES } from '../data/services';
import { getVisibleServices } from '../utils/appointment';
import { ClinicLogo } from './ClinicLogo';

export function Footer() {
  const featuredServices = getVisibleServices(DENTAL_SERVICES, 'Tous').slice(0, 6);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#14202B] text-[#FAF8F4] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <a href="#accueil" aria-label="Retour en haut de page">
              <ClinicLogo variant="light" />
            </a>
            <p className="text-sm leading-relaxed text-[#CBD5E1] max-w-sm">
              Cabinet dentaire à Bensouda, Fès. Santé bucco-dentaire, prévention et
              accompagnement personnalisé avec {CLINIC_CONFIG.dentistName}.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4A86A]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <a href="#accueil" className="hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#cabinet" className="hover:text-white transition-colors">
                  Le cabinet
                </a>
              </li>
              <li>
                <a href="#dentiste" className="hover:text-white transition-colors">
                  Le dentiste
                </a>
              </li>
              <li>
                <a href="#soins" className="hover:text-white transition-colors">
                  Nos soins
                </a>
              </li>
              <li>
                <a href="#galerie" className="hover:text-white transition-colors">
                  Galerie
                </a>
              </li>
              <li>
                <a href="#avis" className="hover:text-white transition-colors">
                  Avis patients
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4A86A]">
              Nos soins
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <a href="#soins" className="hover:text-white transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4A86A]">
              Coordonnées
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A86A]" aria-hidden="true" />
                <span>{CLINIC_CONFIG.locationLabel}</span>
              </li>
              <li>
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D4A86A]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.phoneRaw}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp : {CLINIC_CONFIG.phoneInternational}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#D4A86A] transition-colors"
                >
                  <Navigation className="h-4 w-4 shrink-0 text-[#D4A86A]" aria-hidden="true" />
                  <span>Itinéraire Google Maps</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            © {currentYear} {CLINIC_CONFIG.clinicName} — {CLINIC_CONFIG.dentistName} ·{' '}
            {CLINIC_CONFIG.locationLabel}. Tous droits réservés.
          </p>
          <p className="tabular-nums">
            GPS : {CLINIC_CONFIG.latitude}, {CLINIC_CONFIG.longitude}
          </p>
        </div>
      </div>
    </footer>
  );
}
