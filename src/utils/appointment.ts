import { CLINIC_CONFIG } from '../data/clinic';
import type { DentalService, ServiceCategory } from '../data/services';

export interface AppointmentFormValues {
  fullName: string;
  phone: string;
  consultationType: string;
  preferredDate: string;
  message: string;
}

export interface AppointmentValidationErrors {
  fullName?: string;
  phone?: string;
  preferredDate?: string;
}

export function normalizePhoneNumber(raw: string): string {
  return raw.replace(/[\s.\-()]/g, '').trim();
}

export function isValidMoroccanOrIntlPhone(raw: string): boolean {
  const normalized = normalizePhoneNumber(raw);
  if (!normalized) {
    return false;
  }
  // Formats acceptés : 06/07/05xxxxxxxx (10 chiffres), +212xxxxxxxxx, 00212xxxxxxxxx, ou numéro international valide (8 à 15 chiffres)
  return /^(\+?\d{8,15}|0\d{9})$/.test(normalized);
}

export function validateAppointmentForm(
  values: AppointmentFormValues,
  todayIso?: string
): AppointmentValidationErrors {
  const errors: AppointmentValidationErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Veuillez renseigner votre nom complet.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Le nom doit contenir au moins 2 caractères.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Veuillez indiquer votre numéro de téléphone.';
  } else if (!isValidMoroccanOrIntlPhone(values.phone)) {
    errors.phone =
      'Numéro invalide. Exemple : 06 89 85 47 40 ou +212 6 89 85 47 40.';
  }

  if (values.preferredDate && todayIso && values.preferredDate < todayIso) {
    errors.preferredDate = 'Veuillez choisir une date à partir d’aujourd’hui.';
  }

  return errors;
}

export function buildWhatsAppMessageText(values: AppointmentFormValues): string {
  const fullName = values.fullName.trim();
  const phone = values.phone.trim();
  const consultationType = values.consultationType.trim() || 'Consultation générale';
  const preferredDate = values.preferredDate.trim() || 'À convenir ensemble';
  const message = values.message.trim() || 'Aucun message complémentaire';

  return [
    'Bonjour Cabinet El BOURKA, je souhaite demander un rendez-vous.',
    '',
    `Nom : ${fullName}`,
    `Téléphone : ${phone}`,
    `Type de consultation : ${consultationType}`,
    `Date souhaitée : ${preferredDate}`,
    `Message : ${message}`,
    '',
    'Merci.',
  ].join('\n');
}

export function buildWhatsAppAppointmentUrl(
  values: AppointmentFormValues,
  baseUrl: string = CLINIC_CONFIG.whatsappBaseUrl
): string {
  const text = buildWhatsAppMessageText(values);
  return `${baseUrl}?text=${encodeURIComponent(text)}`;
}

export function getVisibleServices(
  services: DentalService[],
  category: ServiceCategory = 'Tous'
): DentalService[] {
  const enabledServices = services.filter((service) => service.enabled);
  if (category === 'Tous') {
    return enabledServices;
  }
  return enabledServices.filter((service) => service.category === category);
}
