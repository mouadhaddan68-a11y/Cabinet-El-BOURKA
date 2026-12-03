export interface PatientTestimonial {
  id: string;
  authorLabel: string;
  context: string;
  quote: string;
  isDemonstrationTemplate: boolean;
}

/**
 * Espace centralisé pour les témoignages patients.
 * Remplacer ces modèles de présentation par des avis authentiques vérifiés avant publication finale.
 */
export const TESTIMONIALS_CONFIG = {
  kicker: 'Avis patients',
  title: 'La confiance de nos patients',
  subtitle:
    'Espace dédié aux retours authentiques des patients du Cabinet El BOURKA. Les encadrés ci-dessous constituent des emplacements de présentation modifiables.',
  showDemoNotice: true,
  demoNoticeText:
    'Contenu de démonstration modifiable — Aucun avis réel n’a été inventé. Insérez ici vos témoignages vérifiés.',
};

export const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 'demo-1',
    authorLabel: 'Témoignage à insérer · Patient 01',
    context: 'Exemple de présentation — Accueil & écoute',
    quote:
      '« Espace réservé au retour authentique d’un patient concernant la qualité de l’accueil, l’écoute lors de la consultation et la clarté des explications. »',
    isDemonstrationTemplate: true,
  },
  {
    id: 'demo-2',
    authorLabel: 'Témoignage à insérer · Patient 02',
    context: 'Exemple de présentation — Hygiène & confort',
    quote:
      '« Espace réservé à un avis vérifié mettant en valeur la propreté du cabinet, la sérénité des lieux et l’attention portée au confort durant les soins. »',
    isDemonstrationTemplate: true,
  },
  {
    id: 'demo-3',
    authorLabel: 'Témoignage à insérer · Patient 03',
    context: 'Exemple de présentation — Accompagnement',
    quote:
      '« Espace réservé au témoignage d’un patient sur son suivi personnalisé et les conseils de prévention reçus au Cabinet El BOURKA à Bensouda. »',
    isDemonstrationTemplate: true,
  },
  {
    id: 'demo-4',
    authorLabel: 'Témoignage à insérer · Patient 04',
    context: 'Exemple de présentation — Prise de rendez-vous',
    quote:
      '« Espace réservé à un retour vérifié concernant la simplicité de la prise de contact par téléphone ou WhatsApp et la disponibilité de l’équipe. »',
    isDemonstrationTemplate: true,
  },
];
