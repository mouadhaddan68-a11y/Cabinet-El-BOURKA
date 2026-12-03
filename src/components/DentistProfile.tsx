import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DENTIST_PROFILE } from '../data/clinic';

export function DentistProfile() {
  return (
    <section id="dentiste" className="py-20 sm:py-24 bg-[#EFE9DF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-12 max-w-4xl flex flex-col justify-center">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#0F766E]">
              <span className="h-[1px] w-7 bg-[#C99D62]" aria-hidden="true" />
              <span>{DENTIST_PROFILE.kicker}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#14202B] leading-tight">
              {DENTIST_PROFILE.name}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#9A6E34]">
              {DENTIST_PROFILE.role}
            </p>

            <p className="mt-6 text-base leading-relaxed text-[#334155]">
              {DENTIST_PROFILE.intro}
            </p>

            <blockquote className="mt-6 py-4 border-y border-[#14202B]/10 font-display text-xl sm:text-2xl italic text-[#14202B]">
              {DENTIST_PROFILE.quote}
            </blockquote>

            <div className="mt-7">
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#475569]">
                Valeurs d&apos;accompagnement
              </h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DENTIST_PROFILE.values.map((value) => (
                  <li
                    key={value}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#14202B]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#0F766E]"
                      aria-hidden="true"
                    />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
