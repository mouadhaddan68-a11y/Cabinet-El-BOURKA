import React from 'react';
import { CalendarCheck, ClipboardCheck, HeartHandshake, PhoneCall } from 'lucide-react';
import { PATIENT_JOURNEY } from '../data/clinic';

const STEP_ICONS = [PhoneCall, CalendarCheck, ClipboardCheck, HeartHandshake];

export function PatientJourney() {
  return (
    <section id="parcours" className="py-20 sm:py-24 bg-[#EFE9DF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#0F766E]">
            <span className="h-[1px] w-7 bg-[#C99D62]" aria-hidden="true" />
            <span>Votre parcours</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#14202B] leading-tight [text-wrap:balance]">
            Un accompagnement <em className="italic font-medium text-[#9A6E34]">clair</em> à
            chaque étape
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            De votre premier appel jusqu&apos;au suivi de vos soins, chaque étape est pensée
            pour vous offrir écoute, simplicité et transparence.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PATIENT_JOURNEY.map((step, index) => {
            const Icon = STEP_ICONS[index] || PhoneCall;
            return (
              <li
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-[#14202B]/10 bg-[#FAF8F4] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#9A6E34] tabular-nums">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-[#14202B]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
