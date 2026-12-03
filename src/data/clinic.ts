export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  description: string;
}

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_CONFIG = {
  clinicName: 'CABINET El BOURKA',
  displayBrand: 'Cabinet El BOURKA',
  dentistName: 'El BOURKA MOHEMED',
  category: 'Cabinet dentaire',
  neighborhood: 'Bensouda',
  city: 'Fès',
  country: 'Maroc',
  locationLabel: 'Bensouda, Fès, Maroc',
  phoneDisplay: '06 89 85 47 40',
  phoneRaw: '0689854740',
  phoneInternational: '+212689854740',
  phoneHref: 'tel:+212689854740',
  whatsappDisplay: '+212 6 89 85 47 40',
  whatsappNumber: '212689854740',
  whatsappBaseUrl: 'https://wa.me/212689854740',
  latitude: 34.0147183,
  longitude: -5.0503666,
  googleMapsUrl:
    "https://www.google.com/maps/place/34%C2%B000'53.0%22N+5%C2%B003'01.3%22W/@34.0147183,-5.0529415,17z/data=!3m1!4b1!4m4!3m3!8m2!3d34.0147183!4d-5.0503666",
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=34.0147183%2C-5.0503666',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=34.0147183,-5.0503666&hl=fr&z=16&output=embed',

  // Horaires modifiables dès confirmation officielle
  openingHoursNotice:
    'Sur rendez-vous. Pour connaître les créneaux disponibles et convenir d’un horaire adapté, contactez directement le cabinet par téléphone ou sur WhatsApp.',
  openingHoursEditable: [
    { day: 'Lundi – Vendredi', hours: '09:00 – 18:00' },
    { day: 'Samedi', hours: '09:00 – 13:00' },
    { day: 'Dimanche', hours: 'Fermé' },
  ] as { day: string; hours: string }[],

};

export const HERO_PILLARS = [
  {
    title: 'Accueil attentif',
    description:
      'Une réception dédiée à l’écoute de chaque patient dès son arrivée au cabinet à Bensouda.',
  },
  {
    title: 'Hygiène & stérilisation',
    description:
      'Protocoles rigoureux d’asepsie et de désinfection appliqués à chaque étape de la prise en charge.',
  },
  {
    title: 'Confort du patient',
    description:
      'Un environnement calme et rassurant pensé pour des consultations sereines à tout âge.',
  },
  {
    title: 'Prévention & suivi',
    description:
      'Sensibilisation à la santé bucco-dentaire et accompagnement personnalisé sur la durée.',
  },
];

export const ABOUT_CONTENT = {
  kicker: 'Le cabinet',
  title: 'Bienvenue au Cabinet El BOURKA',
  paragraphs: [
    "Situé à Bensouda, à Fès, le Cabinet El BOURKA accueille ses patients dans un environnement consacré à la santé bucco-dentaire, à la prévention et à la qualité de l'accompagnement.",
    "Notre priorité est de favoriser une relation de confiance avec chaque patient et de proposer une prise en charge adaptée à ses besoins, dans la clarté, l'hygiène et le respect de son rythme.",
  ],
  imageSrc: '/images/reception.jpg',
  imageAlt: 'Espace d’accueil du Cabinet El BOURKA à Bensouda, Fès',
  highlights: [
    {
      title: 'Accueil des patients',
      description: 'Une écoute bienveillante dès la première prise de contact.',
    },
    {
      title: 'Hygiène et prévention',
      description: 'Des mesures d’asepsie strictes et des conseils préventifs clairs.',
    },
    {
      title: 'Confort et sérénité',
      description: 'Des espaces aménagés pour apaiser l’appréhension des soins.',
    },
    {
      title: 'Écoute attentive',
      description: 'Chaque motif de consultation est pris en compte avec patience.',
    },
    {
      title: 'Accompagnement personnalisé',
      description: 'Des explications accessibles avant chaque décision thérapeutique.',
    },
    {
      title: 'Sensibilisation continue',
      description: 'Des recommandations pratiques pour préserver votre santé dentaire.',
    },
  ],
};

export const DENTIST_PROFILE = {
  kicker: 'Votre praticien',
  name: 'El BOURKA MOHEMED',
  role: 'Cabinet dentaire · Bensouda, Fès',
  intro:
    "Au Cabinet El BOURKA, El BOURKA MOHEMED accorde une importance particulière à l'écoute, à la prévention et à l'accompagnement personnalisé. Chaque patient mérite une attention particulière, une communication claire et une prise en charge adaptée à ses besoins.",
  quote:
    '« Une relation de confiance commence par une écoute sincère et des explications transparentes. »',
  values: [
    'Écoute du patient',
    'Prévention bucco-dentaire',
    'Communication claire',
    'Confiance mutuelle',
    'Confort lors des soins',
    'Accompagnement personnalisé',
  ],
};

export const EQUIPMENT_HYGIENE_CONTENT = {
  kicker: 'Exigence clinique & environnement',
  title: 'Hygiène, confort et organisation des soins',
  description:
    'La sécurité des patients et la qualité d’accueil reposent sur des procédures rigoureuses, un environnement propre et une planification attentive de chaque consultation.',
  imageSrc: '/images/equipements.jpg',
  imageAlt: 'Produits et matériel dentaire du Cabinet El BOURKA',
  pillars: [
    {
      number: '01',
      title: 'Hygiène médicale rigoureuse',
      description:
        'Entretien systématique des espaces cliniques, des surfaces de travail et respect strict des bonnes pratiques d’hygiène.',
    },
    {
      number: '02',
      title: 'Chaîne de stérilisation',
      description:
        'Nettoyage, désinfection, conditionnement et stérilisation méthodique de l’instrumentation entre chaque patient.',
    },
    {
      number: '03',
      title: 'Confort et ergonomie',
      description:
        'Aménagement pensé pour offrir une installation confortable et limiter le stress lors de votre passage au fauteuil.',
    },
    {
      number: '04',
      title: 'Équipement adapté',
      description:
        'Un plateau technique entretenu pour réaliser les examens et soins courants avec précision (détails techniques modifiables).',
    },
    {
      number: '05',
      title: 'Approche préventive',
      description:
        'Priorité donnée au dépistage précoce, au maintien des dents naturelles et à l’éducation aux gestes d’hygiène.',
    },
    {
      number: '06',
      title: 'Planification claire',
      description:
        'Présentation transparente des étapes envisagées, à votre rythme, avant de débuter toute prise en charge.',
    },
  ],
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'reception',
    src: '/images/reception.jpg',
    alt: 'Espace réception du Cabinet El BOURKA',
    title: 'Accueil & Réception',
    category: 'Accueil',
    description: 'Premier espace d’échange pour vos renseignements et rendez-vous.',
  },
  {
    id: 'salle-attente',
    src: '/images/salle-attente.jpg',
    alt: 'Salle d’attente du Cabinet El BOURKA',
    title: 'Salle d’attente',
    category: 'Confort',
    description: 'Un espace calme et lumineux dédié au confort des patients avant la consultation.',
  },
  {
    id: 'salle-soins',
    src: '/images/salle-soins.jpg',
    alt: 'Salle de soins dentaires du Cabinet El BOURKA',
    title: 'Salle de soins',
    category: 'Clinique',
    description: 'Espace clinique consacré aux consultations et aux traitements.',
  },
  {
    id: 'fauteuil',
    src: '/images/salle-soins-fauteuil.jpg',
    alt: 'Fauteuil dentaire du Cabinet El BOURKA',
    title: 'Fauteuil de soins',
    category: 'Clinique',
    description: 'Une installation confortable pour des soins sereins.',
  },
  {
    id: 'protheses',
    src: '/images/protheses.jpg',
    alt: 'Prothèses dentaires et empreintes en plâtre',
    title: 'Prothèses dentaires',
    category: 'Prothèse',
    description: 'Empreintes et prothèses réalisées sur mesure pour chaque patient.',
  },
  {
    id: 'equipements',
    src: '/images/equipements.jpg',
    alt: 'Produits et matériel dentaire du Cabinet El BOURKA',
    title: 'Matériel & Hygiène',
    category: 'Plateau technique',
    description: 'Organisation dédiée à la sécurité, à la stérilisation et au confort.',
  },
];

export const PATIENT_JOURNEY: JourneyStep[] = [
  {
    number: '01',
    title: 'Prise de contact',
    description:
      'Joignez le cabinet par téléphone au 06 89 85 47 40 ou via WhatsApp pour exposer votre besoin ou poser vos premières questions.',
  },
  {
    number: '02',
    title: 'Prise de rendez-vous',
    description:
      'Transmettez votre demande avec vos disponibilités souhaitées afin que le secrétariat vous propose un créneau adapté.',
  },
  {
    number: '03',
    title: 'Consultation et évaluation',
    description:
      'Accueil au cabinet à Bensouda, échange approfondi sur vos attentes et examen bucco-dentaire attentif.',
  },
  {
    number: '04',
    title: 'Accompagnement personnalisé',
    description:
      'Explications claires des orientations possibles, conseils de prévention et suivi adapté à votre situation.',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'rdv',
    question: 'Comment prendre rendez-vous au Cabinet El BOURKA ?',
    answer:
      "Vous pouvez effectuer une demande de rendez-vous directement via le formulaire en ligne (qui prépare votre message WhatsApp), nous écrire sur WhatsApp au +212 6 89 85 47 40 ou appeler le cabinet au 06 89 85 47 40. Notre équipe vous répondra pour convenir d'un créneau.",
  },
  {
    id: 'localisation',
    question: 'Où se trouve le cabinet ?',
    answer:
      'Le Cabinet El BOURKA est situé à Bensouda, à Fès (Maroc). Vous pouvez consulter la carte interactive dans la section Contact ou lancer directement l’itinéraire GPS vers les coordonnées exactes du cabinet (34.0147183, -5.0503666).',
  },
  {
    id: 'contact',
    question: 'Comment contacter le cabinet ?',
    answer:
      'Le cabinet est joignable par appel téléphonique au 06 89 85 47 40 ainsi que par message WhatsApp au +212 6 89 85 47 40 pour toute demande d’information ou de rendez-vous.',
  },
  {
    id: 'premiere-consultation',
    question: 'Comment se déroule une première consultation ?',
    answer:
      'La première visite privilégie l’écoute : nous faisons le point sur votre motif de consultation, vos antécédents et vos attentes, suivi d’un examen bucco-dentaire complet et d’explications claires sur la suite à envisager.',
  },
  {
    id: 'soins-proposes',
    question: 'Quels soins dentaires sont proposés ?',
    answer:
      'La rubrique « Nos soins » présente les différents domaines de la dentisterie courante, préventive, prothétique, esthétique et pédiatrique. Lors de votre prise de contact, nous vous précisons les actes adaptés à votre besoin.',
  },
  {
    id: 'preparation',
    question: 'Comment se préparer à un rendez-vous ?',
    answer:
      'Il est conseillé d’effectuer un brossage des dents avant la visite et d’apporter, si vous en disposez, vos éventuels examens récents (radiographies) ou la liste de vos traitements médicaux en cours.',
  },
  {
    id: 'itineraire',
    question: 'Comment obtenir un itinéraire vers le cabinet ?',
    answer:
      'Cliquez sur le bouton « Obtenir l’itinéraire » dans la section Contact ou dans le pied de page. Votre application Google Maps s’ouvrira automatiquement avec la destination exacte du Cabinet El BOURKA à Bensouda, Fès.',
  },
];

/**
 * Photos du diaporama de la page d'accueil (fondu enchaîné automatique).
 * Ajouter ou retirer une photo ici suffit : une photo introuvable est ignorée.
 * layout « right » : photo verticale placée à droite sur grand écran,
 * pour ne pas passer derrière le texte. layout « full » : plein écran.
 */
export const HERO_SLIDES: {
  src: string;
  alt: string;
  layout?: 'full' | 'right';
  /** Valeur CSS object-position, ex. "center 20%". */
  position?: string;
}[] = [
  {
    src: '/images/salle-attente.jpg',
    alt: 'Salle d’attente lumineuse du Cabinet El BOURKA',
    layout: 'full',
    position: 'center 55%',
  },
  {
    src: '/images/salle-soins.jpg',
    alt: 'Salle de soins dentaires avec fauteuil et écrans de radiographie',
    layout: 'full',
    position: 'center 55%',
  },
  {
    src: '/images/salle-attente-detail.jpg',
    alt: 'Fauteuils et table basse de la salle d’attente',
    layout: 'full',
    position: 'center 60%',
  },
];
