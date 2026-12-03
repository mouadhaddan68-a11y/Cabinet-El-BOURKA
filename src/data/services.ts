export type ServiceCategory =
  | 'Tous'
  | 'Prévention & Soins généraux'
  | 'Prothèses & Implantologie'
  | 'Esthétique & Orthodontie'
  | 'Chirurgie & Parodontie';

export type ServiceIconType =
  | 'general'
  | 'implant'
  | 'prothese'
  | 'orthodontie'
  | 'esthetique'
  | 'blanchiment'
  | 'chirurgie'
  | 'gencives'
  | 'pediatrie'
  | 'detartrage';

export interface DentalService {
  id: string;
  number: string;
  title: string;
  /** Accroche affichée sous le titre sur la page du soin. */
  tagline: string;
  category: Exclude<ServiceCategory, 'Tous'>;
  shortDescription: string;
  detailedDescription: string;
  keyPoints: string[];
  iconType: ServiceIconType;
  /**
   * Photo propre au soin (déposer le fichier dans public/images/soins/).
   * Si le fichier est absent, l'illustration par défaut s'affiche.
   */
  image?: string;
  /**
   * Mettre à false pour masquer un soin non encore confirmé avant publication.
   */
  enabled: boolean;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Tous',
  'Prévention & Soins généraux',
  'Esthétique & Orthodontie',
  'Prothèses & Implantologie',
  'Chirurgie & Parodontie',
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'soins-dentaires-generaux',
    number: '01',
    title: 'Soins dentaires généraux',
    tagline: 'Préserver vos dents naturelles, avec douceur.',
    category: 'Prévention & Soins généraux',
    shortDescription:
      'Prise en charge des caries, soins conservateurs et bilan bucco-dentaire complet pour préserver vos dents naturelles.',
    detailedDescription:
      'Les soins dentaires généraux visent à diagnostiquer précocement les affections bucco-dentaires, restaurer les dents atteintes et soulager durablement les sensibilités ou douleurs.',
    keyPoints: [
      'Bilan et examen bucco-dentaire complet',
      'Traitement conservateur des caries',
      'Conseils d’hygiène adaptés à votre quotidien',
    ],
    iconType: 'general',
    image: '/images/soins/soins-dentaires-generaux.webp',
    enabled: true,
  },
  {
    id: 'detartrage-prevention',
    number: '02',
    title: 'Détartrage et prévention',
    tagline: 'Une bouche saine commence par la prévention.',
    category: 'Prévention & Soins généraux',
    shortDescription:
      'Élimination en douceur de la plaque et du tartre, associée à des visites de contrôle régulières.',
    detailedDescription:
      'La prévention constitue le socle d’une bouche saine. Un détartrage régulier permet de limiter l’inflammation gingivale, de prévenir les caries et de maintenir une sensation de fraîcheur.',
    keyPoints: [
      'Détartrage minutieux et polissage',
      'Dépistage préventif lors des contrôles périodiques',
      'Recommandations personnalisées de brossage',
    ],
    iconType: 'detartrage',
    image: '/images/soins/detartrage-prevention.webp',
    enabled: true,
  },
  {
    id: 'soins-pediatriques',
    number: '03',
    title: 'Soins dentaires pédiatriques',
    tagline: 'Des premières visites sereines pour les plus jeunes.',
    category: 'Prévention & Soins généraux',
    shortDescription:
      'Accueil rassurant et suivi adapté aux enfants pour instaurer de bonnes habitudes dès le plus jeune âge.',
    detailedDescription:
      'L’accompagnement des plus jeunes repose sur la patience, la pédagogie et la douceur, afin que les visites chez le dentiste se déroulent dans un climat apaisé et positif.',
    keyPoints: [
      'Approche douce et pédagogique adaptée à l’enfant',
      'Surveillance de la croissance et des dents temporaires',
      'Sensibilisation ludique à l’hygiène bucco-dentaire',
    ],
    iconType: 'pediatrie',
    image: '/images/soins/soins-pediatriques.webp',
    enabled: true,
  },
  {
    id: 'protheses-dentaires',
    number: '04',
    title: 'Prothèses dentaires',
    tagline: 'Retrouvez confort de mastication et harmonie du sourire.',
    category: 'Prothèses & Implantologie',
    shortDescription:
      'Solutions prothétiques fixes ou amovibles destinées à restaurer le confort de mastication et l’harmonie du sourire.',
    detailedDescription:
      'Lorsque plusieurs dents sont fragilisées ou absentes, une évaluation attentive permet d’envisager une solution prothétique adaptée à votre anatomie et à vos attentes fonctionnelles.',
    keyPoints: [
      'Évaluation fonctionnelle et esthétique préalable',
      'Couronnes, bridges ou prothèses amovibles selon indication',
      'Suivi d’adaptation et ajustements attentifs',
    ],
    iconType: 'prothese',
    image: '/images/soins/protheses-dentaires.webp',
    enabled: true,
  },
  {
    id: 'implantologie-dentaire',
    number: '05',
    title: 'Implantologie dentaire',
    tagline: 'Remplacer une dent, durablement et avec précision.',
    category: 'Prothèses & Implantologie',
    shortDescription:
      'Information et orientation personnalisée sur les solutions de remplacement durable d’une ou plusieurs dents.',
    detailedDescription:
      'Chaque projet implantaire fait l’objet d’une étude clinique préalable rigoureuse afin de vérifier la faisabilité, d’expliquer les étapes et d’accompagner le patient en toute transparence.',
    keyPoints: [
      'Étude personnalisée selon votre situation clinique',
      'Explication détaillée des étapes et du suivi',
      'Priorité à la pérennité et au confort masticatoire',
    ],
    iconType: 'implant',
    image: '/images/soins/implantologie-dentaire.webp',
    enabled: true,
  },
  {
    id: 'esthetique-du-sourire',
    number: '06',
    title: 'Esthétique du sourire',
    tagline: 'Un sourire harmonieux, en finesse.',
    category: 'Esthétique & Orthodontie',
    shortDescription:
      'Soins visant à harmoniser la teinte, la forme et l’équilibre naturel de votre sourire.',
    detailedDescription:
      'L’esthétique dentaire s’inscrit dans le respect de la santé et de la structure naturelle des dents. Chaque demande esthétique est étudiée lors d’un échange dédié.',
    keyPoints: [
      'Analyse harmonieuse en accord avec votre visage',
      'Restaurations discrètes respectant la teinte naturelle',
      'Écoute précise de vos souhaits avant toute décision',
    ],
    iconType: 'esthetique',
    image: '/images/soins/esthetique-du-sourire.webp',
    enabled: true,
  },
  {
    id: 'facettes-dentaires',
    number: '07',
    title: 'Facettes dentaires',
    tagline: 'Un sourire harmonieux, en finesse.',
    category: 'Esthétique & Orthodontie',
    shortDescription:
      'Fines coques esthétiques destinées à harmoniser la forme, la teinte et l’alignement apparent des dents visibles.',
    detailedDescription:
      'Les facettes dentaires sont de fines pièces collées sur la face visible des dents pour en améliorer l’aspect. Chaque projet débute par un examen clinique et un échange sur vos attentes, afin de vérifier que cette solution vous convient et de préserver au maximum la dent naturelle.',
    keyPoints: [
      'Examen préalable et analyse du sourire en harmonie avec le visage',
      'Teinte et forme choisies pour un rendu naturel et discret',
      'Explication claire des étapes, du suivi et de l’entretien',
    ],
    iconType: 'esthetique',
    image: '/images/soins/facettes-dentaires.webp',
    enabled: true,
  },
  {
    id: 'blanchiment-dentaire',
    number: '08',
    title: 'Blanchiment dentaire',
    tagline: 'Un éclat retrouvé, dans le respect de vos dents.',
    category: 'Esthétique & Orthodontie',
    shortDescription:
      'Éclaircissement encadré après vérification de la santé de l’émail et des gencives.',
    detailedDescription:
      'Un éclaircissement dentaire doit toujours être précédé d’un examen clinique pour s’assurer de l’absence de caries ou d’inflammation gingivale et obtenir un résultat homogène et sûr.',
    keyPoints: [
      'Bilan préalable indispensable avant éclaircissement',
      'Protocole respectueux de la sensibilité dentaire',
      'Conseils d’entretien pour prolonger l’éclat',
    ],
    iconType: 'blanchiment',
    image: '/images/soins/blanchiment-dentaire.webp',
    enabled: true,
  },
  {
    id: 'orthodontie',
    number: '09',
    title: 'Orthodontie',
    tagline: 'Des dents alignées pour un équilibre fonctionnel et esthétique.',
    category: 'Esthétique & Orthodontie',
    shortDescription:
      'Évaluation de l’alignement dentaire et de l’occlusion pour un équilibre fonctionnel et esthétique.',
    detailedDescription:
      'Une consultation dédiée permet d’observer le positionnement des dents et des mâchoires et d’orienter chaque patient, jeune ou adulte, vers la prise en charge la plus appropriée.',
    keyPoints: [
      'Observation de l’alignement et de l’occlusion',
      'Explication claire des options envisageables',
      'Suivi attentif de l’évolution',
    ],
    iconType: 'orthodontie',
    image: '/images/soins/orthodontie.jpg',
    enabled: true,
  },
  {
    id: 'soins-des-gencives',
    number: '10',
    title: 'Soins des gencives',
    tagline: 'Des gencives saines pour des dents stables.',
    category: 'Chirurgie & Parodontie',
    shortDescription:
      'Prise en charge des saignements, inflammations et maintien de la santé des tissus de soutien.',
    detailedDescription:
      'La santé des gencives est essentielle à la stabilité des dents. Une attention particulière est portée au dépistage des gingivites et à l’accompagnement parodontal.',
    keyPoints: [
      'Évaluation de la santé gingivale et parodontale',
      'Prise en charge douce des zones sensibles',
      'Programme d’hygiène interdentaire personnalisé',
    ],
    iconType: 'gencives',
    image: '/images/soins/soins-des-gencives.jpg',
    enabled: true,
  },
  {
    id: 'chirurgie-dentaire',
    number: '11',
    title: 'Chirurgie dentaire',
    tagline: 'Des gestes précis, expliqués à chaque étape.',
    category: 'Chirurgie & Parodontie',
    shortDescription:
      'Actes chirurgicaux courants réalisés dans le respect des protocoles d’asepsie et du confort patient.',
    detailedDescription:
      'Lorsqu’une intervention chirurgicale (telle qu’une extraction nécessaire) est indiquée, chaque étape est expliquée en amont et accompagnée de consignes post-opératoires précises.',
    keyPoints: [
      'Protocoles rigoureux d’hygiène et d’asepsie',
      'Attention portée à la gestion du confort',
      'Consignes claires et suivi après l’intervention',
    ],
    iconType: 'chirurgie',
    image: '/images/soins/chirurgie-dentaire.webp',
    enabled: true,
  },
  {
    id: 'bruxisme-gouttieres',
    number: '12',
    title: 'Bruxisme et gouttières nocturnes',
    tagline: 'Des nuits plus calmes, des dents protégées.',
    category: 'Prévention & Soins généraux',
    shortDescription:
      'Repérage du grincement ou du serrement des dents et protection par gouttière adaptée.',
    detailedDescription:
      'Le bruxisme, souvent nocturne, peut user les dents et provoquer des tensions de la mâchoire. Un examen permet d’en repérer les signes et d’envisager, si besoin, une gouttière de protection adaptée à votre situation.',
    keyPoints: [
      'Recherche des signes d’usure et de tension de la mâchoire',
      'Gouttière de protection personnalisée selon indication',
      'Conseils pour limiter le serrement au quotidien',
    ],
    iconType: 'general',
    image: '/images/soins/bruxisme-gouttieres.webp',
    enabled: true,
  },
];
