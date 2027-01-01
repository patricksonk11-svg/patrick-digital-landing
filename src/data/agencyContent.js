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
  email: 'contact@patrickdigital.info',
  secondaryPhoneDisplay: '+237 697 382 459',
  chariowStoreUrl: 'https://patrickdigital.mychariow.com/',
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

export const ONLINE_TRAINING_SHOP = {
  badge: 'FORMATIONS EN LIGNE • DISPONIBLES',
  format: 'Accès immédiat 24h/24',
  title: 'Nos formations en ligne sont disponibles sur notre boutique',
  description:
    'Formez-vous à votre rythme depuis n’importe où grâce à nos programmes vidéo et guides pratiques en Intelligence Artificielle et Marketing Digital, accessibles directement sur notre boutique Chariow.',
  ctaLabel: 'Accéder à notre boutique Chariow',
};

export const UPCOMING_ONSITE_TRAINING = {
  sectionTag: 'NOS FORMATIONS EN PRÉSENTIEL',
  status: 'FORMATION À VENIR',
  format: '80 % Pratique • 20 % Théorie',
  title: 'Formation en Community Management associée à l’Intelligence Artificielle',
  dates: 'Du lundi 8 février au samedi 3 avril 2027 (2 mois — 8 semaines)',
  shortSchedule: 'Du 8 février au 3 avril 2027 • 8 semaines (2 mois)',
  waves: 'Vague jour : 9h – 12h  |  Vague soir : 16h30 – 19h30',
  capacity: '10 places par vague',
  rhythm: '3 séances / semaine (lundi, mercredi, vendredi) — 24 séances de 3 h (72 h) + soutenance',
  location: 'Locaux de Patrick Digital — Obam, juste après Nsam Escale, à 300 m de la station AB Petroleum, Yaoundé',
  trainer: 'Patrick Sonkoue — Fondateur de Patrick Digital, 6 ans d’expérience terrain',
  prerequisites: 'Ordinateur portable ou smartphone récent + connexion Internet. Aucun diplôme ni expérience préalable requis.',
  totalPrice: '80 000 FCFA',
  priceNote: 'Inscription comprise — Payable en tranches',
  paymentMethods: 'Orange Money, MTN Mobile Money ou sur place dans nos locaux à Obam (Yaoundé)',
  pdfUrl: '/documents/programme-formation-cm-ia-2027.pdf',
  summary:
    'Le métier a changé : maîtrisez la nouvelle méthode ! En 8 semaines intensives et ultra-pratiques (80 % pratique / 20 % théorie), devenez capable de piloter des marques de A à Z grâce à l’IA — stratégie éditoriale, création de visuels et vidéos IA percutants, publicité Facebook Ads rentable et automatisation. Repartez avec votre attestation, un vrai portfolio et la chance de décrocher un stage pré-emploi à l’agence.',
  paymentSchedule: [
    { step: 'Inscription', amount: '10 000 FCFA', due: 'Avant le 8 février 2027' },
    { step: '1re tranche', amount: '30 000 FCFA', due: '2e semaine (à partir du 15 février)' },
    { step: '2e tranche', amount: '20 000 FCFA', due: 'Après la 3e semaine (à partir du 1er mars)' },
    { step: '3e tranche', amount: '20 000 FCFA', due: 'Après la 4e semaine (à partir du 8 mars)' },
  ],
  modules: [
    {
      week: 'Semaine 1',
      title: 'Module 1 — Fondamentaux du Community Management',
      details: 'Rôle du CM, algorithmes Facebook / Instagram / TikTok / LinkedIn, création & optimisation pro de pages et mise en place de votre boîte à outils IA.',
    },
    {
      week: 'Semaine 2',
      title: 'Module 2 — Stratégie éditoriale & contenu avec l’IA',
      details: 'Cibles et persona, piliers de contenu, prompting avancé (ChatGPT & Claude), copywriting social media et calendrier éditorial mensuel complet.',
    },
    {
      week: 'Semaine 3',
      title: 'Module 3 — Création visuelle pour les réseaux sociaux',
      details: 'Bases du design (hiérarchie, couleurs, typo), prise en main de Canva, génération d’images par IA et création de visuels & carrousels professionnels.',
    },
    {
      week: 'Semaine 4',
      title: 'Module 4 — Vidéo courte, Reels, TikTok & vidéo IA',
      details: 'Structure d’une vidéo qui capte l’attention en 3 secondes, scripts IA, montage dynamique sur CapCut, voix off et avatars IA.',
    },
    {
      week: 'Semaine 5',
      title: 'Module 5 — Animation de communauté & modération',
      details: 'Techniques d’engagement, gestion de crise, scénarios de messages et mise en place d’automatisations simples (WhatsApp Business & réponses automatiques).',
    },
    {
      week: 'Semaine 6',
      title: 'Module 6 — Publicité sur les réseaux sociaux (Meta Ads)',
      details: 'Configuration Business Manager & Ads Manager, ciblage d’audiences locales, budgets adaptés au Cameroun, création de campagnes et lecture des KPIs.',
    },
    {
      week: 'Semaine 7',
      title: 'Module 7 — Analyse, reporting & présentation client',
      details: 'Lecture des statistiques clés, conception d’un rapport mensuel professionnel avec l’IA, tarification de vos prestations et prospection de premiers clients.',
    },
    {
      week: 'Semaine 8',
      title: 'Module 8 — Projet final, rapport & soutenance',
      details: 'Finalisation de vos 8 livrables hebdomadaires, rédaction du rapport final et soutenance orale devant jury le samedi 3 avril 2027.',
    },
  ],
  outcomes: [
    'Projet pratique fil rouge : 8 livrables concrets + rapport + soutenance devant jury (validation à partir de 60/100)',
    'Attestation de fin de formation officielle signée par Patrick Digital',
    'Stage pré-emploi d’un mois chez Patrick Digital pour les 2 meilleurs apprenants (indemnité de transport versée, possibilité d’embauche avec contrat)',
  ],
};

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
