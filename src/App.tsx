import React, { useEffect, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { DentistProfile } from './components/DentistProfile';
import { Equipment } from './components/Equipment';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PatientJourney } from './components/PatientJourney';
import { ServicePage } from './components/ServicePage';
import { Services } from './components/Services';
import { DENTAL_SERVICES } from './data/services';
import { Testimonials } from './components/Testimonials';
import { WhatsAppButton } from './components/WhatsAppButton';

const SERVICE_ROUTE_PREFIX = '#/soins/';

function readServiceId(hash: string): string | null {
  return hash.startsWith(SERVICE_ROUTE_PREFIX)
    ? decodeURIComponent(hash.slice(SERVICE_ROUTE_PREFIX.length))
    : null;
}

export default function App() {
  const [serviceId, setServiceId] = useState<string | null>(() =>
    readServiceId(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      const nextId = readServiceId(hash);
      if (nextId) {
        setServiceId(nextId);
        window.scrollTo({ top: 0 });
        return;
      }
      // Sur une page de soin, le rendez-vous et le contact restent sur la page.
      if (serviceId && (hash === '#rendez-vous' || hash === '#contact')) {
        return;
      }
      if (serviceId) {
        setServiceId(null);
        // Laisse la page d'accueil se afficher avant de rejoindre l'ancre.
        window.setTimeout(() => {
          const target = hash ? document.getElementById(hash.slice(1)) : null;
          if (target) {
            target.scrollIntoView();
          } else {
            window.scrollTo({ top: 0 });
          }
        }, 0);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [serviceId]);

  const service = serviceId
    ? DENTAL_SERVICES.find((item) => item.id === serviceId && item.enabled) ?? null
    : null;
  const preselectedService = service?.title ?? '';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#14202B] overflow-x-hidden">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#0F766E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Aller au contenu principal
      </a>

      <Header />

      <main id="contenu-principal" className="flex-1">
        {service ? (
          <ServicePage service={service} />
        ) : (
          <>
            <Hero />
            <About />
            <DentistProfile />
            <Services />
            <Equipment />
            <Gallery />
            <PatientJourney />
            <Testimonials />
            <FAQ />
          </>
        )}
        <Contact preselectedService={preselectedService} />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
