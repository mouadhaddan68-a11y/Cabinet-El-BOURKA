import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, MessageCircle, Send } from 'lucide-react';
import { DENTAL_SERVICES } from '../data/services';
import {
  buildWhatsAppAppointmentUrl,
  getVisibleServices,
  validateAppointmentForm,
  type AppointmentFormValues,
  type AppointmentValidationErrors,
} from '../utils/appointment';

interface AppointmentFormProps {
  preselectedService: string;
}

export function AppointmentForm({ preselectedService }: AppointmentFormProps) {
  const enabledServices = getVisibleServices(DENTAL_SERVICES, 'Tous');

  const [values, setValues] = useState<AppointmentFormValues>({
    fullName: '',
    phone: '',
    consultationType: preselectedService || 'Consultation générale',
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<AppointmentValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, consultationType: preselectedService }));
      setSubmittedUrl(null);
    }
  }, [preselectedService]);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleChange = (
    field: keyof AppointmentFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAppointmentForm(values, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const whatsappUrl = buildWhatsAppAppointmentUrl(values);
    setSubmittedUrl(whatsappUrl);
  };

  return (
    <div
      id="rendez-vous"
      className="rounded-2xl border border-[#14202B]/10 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div className="border-b border-[#14202B]/10 pb-5">
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#0F766E]">
          Demande de rendez-vous
        </p>
        <h3 className="mt-2 font-display text-3xl font-semibold text-[#14202B]">
          Planifier votre visite
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          Complétez ce formulaire pour préparer votre demande de rendez-vous. L&apos;envoi
          s&apos;effectue directement via WhatsApp auprès du cabinet.
        </p>
      </div>

      {submittedUrl ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 space-y-5 rounded-xl border border-[#0F766E]/25 bg-[#0F766E]/5 p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]"
              aria-hidden="true"
            />
            <div>
              <h4 className="font-sans text-base font-semibold text-[#14202B]">
                Votre demande est prête à être transmise
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                Veuillez noter qu&apos;il s&apos;agit d&apos;une{' '}
                <strong>demande de rendez-vous</strong> et non d&apos;une confirmation
                automatique. Cliquez ci-dessous pour envoyer votre message prérempli sur
                WhatsApp au Cabinet El BOURKA.
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-white border border-[#14202B]/10 p-4 text-xs sm:text-sm text-[#334155] space-y-1">
            <p>
              <span className="font-semibold text-[#14202B]">Patient :</span>{' '}
              {values.fullName}
            </p>
            <p>
              <span className="font-semibold text-[#14202B]">Téléphone :</span>{' '}
              {values.phone}
            </p>
            <p>
              <span className="font-semibold text-[#14202B]">Consultation :</span>{' '}
              {values.consultationType}
            </p>
            <p>
              <span className="font-semibold text-[#14202B]">Date souhaitée :</span>{' '}
              {values.preferredDate || 'À convenir ensemble'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D625B] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Ouvrir et envoyer sur WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setSubmittedUrl(null)}
              className="rounded-full border border-[#14202B]/20 bg-white px-5 py-3 text-sm font-medium text-[#14202B] hover:bg-[#EFE9DF] transition-colors"
            >
              Modifier ma demande
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="rdv-full-name"
              className="block text-sm font-medium text-[#14202B]"
            >
              Nom complet <span className="text-[#9A6E34]">*</span>
            </label>
            <input
              id="rdv-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              placeholder="Votre nom et prénom"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-full-name' : undefined}
              className={`mt-1.5 w-full rounded-xl border bg-[#FAF8F4] px-4 py-3 text-sm text-[#14202B] placeholder:text-[#94A3B8] focus:bg-white transition-colors ${
                errors.fullName ? 'border-red-600' : 'border-[#14202B]/15'
              }`}
            />
            {errors.fullName && (
              <p
                id="error-full-name"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rdv-phone"
                className="block text-sm font-medium text-[#14202B]"
              >
                Numéro de téléphone <span className="text-[#9A6E34]">*</span>
              </label>
              <input
                id="rdv-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={values.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="06 89 85 47 40"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'error-phone' : undefined}
                className={`mt-1.5 w-full rounded-xl border bg-[#FAF8F4] px-4 py-3 text-sm text-[#14202B] placeholder:text-[#94A3B8] focus:bg-white transition-colors ${
                  errors.phone ? 'border-red-600' : 'border-[#14202B]/15'
                }`}
              />
              {errors.phone && (
                <p
                  id="error-phone"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="rdv-date"
                className="block text-sm font-medium text-[#14202B]"
              >
                Date souhaitée
              </label>
              <input
                id="rdv-date"
                name="preferredDate"
                type="date"
                min={todayIso}
                value={values.preferredDate}
                onChange={(e) => handleChange('preferredDate', e.target.value)}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={errors.preferredDate ? 'error-date' : undefined}
                className={`mt-1.5 w-full rounded-xl border bg-[#FAF8F4] px-4 py-3 text-sm text-[#14202B] focus:bg-white transition-colors ${
                  errors.preferredDate ? 'border-red-600' : 'border-[#14202B]/15'
                }`}
              />
              {errors.preferredDate && (
                <p
                  id="error-date"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.preferredDate}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="rdv-consultation"
              className="block text-sm font-medium text-[#14202B]"
            >
              Type de consultation
            </label>
            <select
              id="rdv-consultation"
              name="consultationType"
              value={values.consultationType}
              onChange={(e) => handleChange('consultationType', e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#14202B]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#14202B] focus:bg-white transition-colors"
            >
              <option value="Consultation générale">Consultation générale</option>
              {enabledServices.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="rdv-message"
              className="block text-sm font-medium text-[#14202B]"
            >
              Message facultatif
            </label>
            <textarea
              id="rdv-message"
              name="message"
              rows={3}
              value={values.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Précisez vos disponibilités ou votre motif de visite (facultatif)"
              className="mt-1.5 w-full rounded-xl border border-[#14202B]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#14202B] placeholder:text-[#94A3B8] focus:bg-white transition-colors"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0D625B] transition-colors"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Envoyer ma demande</span>
          </button>

          <p className="text-xs leading-relaxed text-[#64748B]">
            Ce formulaire génère une demande de rendez-vous via WhatsApp (+212 6 89 85 47
            40). Le rendez-vous est confirmé uniquement après échange avec le cabinet.
          </p>
        </form>
      )}
    </div>
  );
}
