// Configuration centralisée de Patrick Digital — Modifiez facilement vos liens et textes ici.

export const AGENCY_CONFIG = {
  name: 'Patrick Digital',
  siteUrl: 'https://www.patrickdigital.info',
  tagline: 'Communication, Marketing Digital & Création de Contenus IA',
  location: 'Yaoundé — Quartier Obam, juste après Nsam Escale, à 300m de la station AB Petroleum (Cameroun)',
  locationShort: 'Yaoundé — Quartier Obam (après Nsam Escale)',
  whatsappNumber: '237681262351',
  whatsappDisplay: '+237 681 262 351',
  defaultWhatsappMessage:
    'Bonjour Patrick Digital, je souhaite discuter de mon projet digital et obtenir des informations sur vos services.',
  email: 'contact@patrickdigital.cm',
  socials: [
    { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/' },
    { id: 'tiktok', name: 'TikTok', href: 'https://www.tiktok.com/' },
    { id: 'youtube', name: 'YouTube', href: 'https://www.youtube.com/' },
    { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/' },
  ],
};

export function buildWhatsappUrl(customMessage) {
  const text = encodeURIComponent(customMessage || AGENCY_CONFIG.defaultWhatsappMessage);
  if (AGENCY_CONFIG.whatsappNumber) {
    return `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${text}`;
  }
  return `https://wa.me/?text=${text}`;
}

export function buildServiceWhatsappUrl(message, offerSlug) {
  if (!offerSlug) {
    return buildWhatsappUrl(message);
  }
  const previewUrl = `${AGENCY_CONFIG.siteUrl}/offres/${offerSlug}.html`;
  return buildWhatsappUrl(`${previewUrl}\n\n${message}`);
}

export const SERVICES = [
  {
    id: 'ai-content',
    title: "Création de contenus avec l'IA",
    description:
      'Vidéos publicitaires, avatars IA, motion design, voix off pour spots publicitaires et musiques personnalisées pour vos événements.',
    tag: 'STUDIO IA',
    icon: 'Sparkles',
    anchor: '#creation-ia',
    anchorLabel: 'Voir les formats IA ↓',
  },
  {
    id: 'community-management',
    title: 'Community Management',
    description:
      'Gestion et animation complète de vos pages Facebook, Instagram et autres réseaux sociaux avec nos packs mensuels tout inclus.',
    tag: 'RÉSEAUX SOCIAUX',
    icon: 'Users',
    anchor: '#packs-community',
    anchorLabel: 'Voir les packs ↓',
  },
  {
    id: 'digital-ads',
    title: 'Publicité digitale',
    description:
      'Création, ciblage stratégique et pilotage de campagnes Facebook Ads et Instagram Ads orientées conversion.',
    tag: 'META ADS',
    icon: 'Megaphone',
    anchor: '#tarifs-facebook',
    anchorLabel: 'Voir les tarifs ↓',
  },
  {
    id: 'ai-training',
    title: 'Formations IA',
    description:
      'Formations pratiques pour maîtriser le Prompt Engineering, la création de contenus IA, les agents IA et le Community Management IA.',
    tag: 'ACADÉMIE',
    icon: 'GraduationCap',
    anchor: '#formations',
    anchorLabel: 'Voir les formations ↓',
  },
  {
    id: 'graphic-design',
    title: 'Création graphique',
    description:
      'Affiches publicitaires percutantes, flyers, banderoles, roll-ups, dépliants, logos professionnels et supports de communication.',
    tag: 'BRANDING',
    icon: 'PenTool',
    anchor: '#tarifs-graphiques',
    anchorLabel: 'Voir les tarifs ↓',
  },
  {
    id: 'marketing-consulting',
    title: 'Conseil en marketing digital',
    description:
      'Stratégies de visibilité, tunnels d’acquisition de clients et développement commercial durable.',
    tag: 'STRATÉGIE',
    icon: 'TrendingUp',
  },
];

export const AGENCY_ADVANTAGES = [
  {
    number: '01',
    title: 'Expertise en marketing digital et intelligence artificielle',
    detail:
      'Une double maîtrise stratégique et technologique pour combiner acquisition performante et production IA de pointe.',
  },
  {
    number: '02',
    title: 'Créativité et solutions innovantes',
    detail:
      'Des concepts visuels audacieux, avatars et formats publicitaires pensés pour démarquer votre marque.',
  },
  {
    number: '03',
    title: 'Accompagnement personnalisé',
    detail:
      'Un suivi humain, réactif et adapté à votre secteur d’activité et à vos objectifs commerciaux à Yaoundé et à l’international.',
  },
  {
    number: '04',
    title: 'Des solutions adaptées aux entrepreneurs, PME et grandes entreprises',
    detail:
      'Des dispositifs modulables qui évoluent avec votre structure, du lancement d’activité au déploiement multi-campagnes.',
  },
  {
    number: '05',
    title: 'Une approche orientée vers les résultats',
    detail:
      'Chaque action, visuel ou campagne publicitaire est piloté avec un objectif clair : visibilité qualifiée, prospects et ventes.',
  },
];

export const TRAINING_PROGRAMS = [
  {
    id: 'ai-mastery',
    status: 'DISPONIBLE',
    code: 'FORMATION 01',
    title: 'Formation en Intelligence Artificielle',
    schedule: 'Sessions continues • Yaoundé (Quartier Obam) & en ligne',
    format: 'Pratique intensive sur cas réels',
    description:
      'Maîtrisez l’intelligence artificielle au quotidien à travers le Prompt Engineering avancé, la création de contenus IA (visuels, vidéos, voix off) et l’utilisation concrète d’agents IA pour automatiser vos tâches.',
    highlights: [
      'Maîtrise du Prompt Engineering professionnel',
      'Création de contenus IA (images, vidéos, voix off)',
      'Déploiement et utilisation d’agents IA métiers',
    ],
  },
  {
    id: 'cm-ai-2027',
    status: 'À VENIR • FIN JANVIER',
    code: 'FORMATION 02',
    title: 'Community Management associé à l’Intelligence Artificielle',
    schedule: 'Du 25 janvier au 20 mars 2027 (2 mois)',
    format: '80 % Pratique • 20 % Théorie',
    description:
      'Nouvelle formation intensive de 2 mois dédiée à la gestion professionnelle des réseaux sociaux propulsée par l’IA : stratégie éditoriale, production de visuels et vidéos IA, publicité Facebook Ads et automatisation.',
    highlights: [
      'Durée : 2 mois (25 janvier – 20 mars 2027)',
      'Pédagogie purement pratique : 80 % pratique / 20 % théorique',
      'Gestion de pages, contenus IA & campagnes Ads rentables',
    ],
  },
];

// Emplacements modifiables pour les avis clients (sans inventer de faux témoignages)
export const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-1',
    slotLabel: 'Emplacement Modifiable #01',
    quote:
      '[Insérez ici le témoignage authentique d’un entrepreneur ou dirigeant accompagné sur sa visibilité digitale et ses campagnes publicitaires.]',
    author: '[Prénom Nom du client]',
    role: '[Fondateur / Entrepreneur — Secteur d’activité]',
    rating: 5,
  },
  {
    id: 'slot-2',
    slotLabel: 'Emplacement Modifiable #02',
    quote:
      '[Insérez ici le retour d’une PME sur la création de contenus avec l’IA, le Community Management ou la refonte de son identité visuelle.]',
    author: '[Prénom Nom du client]',
    role: '[Directeur / Responsable Marketing — PME]',
    rating: 5,
  },
  {
    id: 'slot-3',
    slotLabel: 'Emplacement Modifiable #03',
    quote:
      '[Insérez ici l’avis d’un participant ou d’une entreprise ayant suivi les formations pratiques en Intelligence Artificielle et Community Management.]',
    author: '[Prénom Nom du participant]',
    role: '[Participant Formation IA / Entreprise]',
    rating: 5,
  },
];
