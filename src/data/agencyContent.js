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
    { id: 'facebook', name: 'Facebook', href: 'https://web.facebook.com/patricksonkouemb/' },
    { id: 'tiktok', name: 'TikTok', href: 'https://www.tiktok.com/@patrickdigitalpro' },
    { id: 'youtube', name: 'YouTube', href: 'https://www.youtube.com/@patrickdigital8043' },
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
  prerequisites:
    'Un ordinateur portable ou un smartphone (ou les deux). Connexion Wi-Fi haut débit illimitée disponible directement au local durant toute la formation. Aucun diplôme ni expérience préalable requis.',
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
      week: 'Module 1 • 3 séances (9 h)',
      title: 'Fondamentaux du marketing',
      details:
        'Marketing traditionnel (besoin, marché, cible, concurrence, positionnement, 4P, SWOT), marketing digital, métier de community manager et stratégie social media.',
    },
    {
      week: 'Module 2 • 2 séances (6 h)',
      title: 'Création et paramétrage des réseaux sociaux',
      details:
        'Facebook et Instagram (pages, comptes professionnels, liaison, rôles), TikTok, YouTube, LinkedIn, WhatsApp Business (catalogue, messages auto, étiquettes) et sécurité.',
    },
    {
      week: 'Module 3 • 1 séance (3 h)',
      title: 'Outils du marketing digital',
      details:
        'Meta Business Suite (publication, programmation, messagerie, statistiques), Canva pour les visuels, CapCut pour le montage, Google Drive, Docs et Sheets.',
    },
    {
      week: 'Module 4 • 2 séances (6 h)',
      title: 'Copywriting et neuromarketing',
      details:
        'Psychologie d’achat (émotion, rareté, preuve sociale, autorité), accroches, structures AIDA et PAS, calendrier éditorial, gestion des commentaires — exercices rédigés sans IA.',
    },
    {
      week: 'Module 5 • 9 séances (27 h)',
      title: 'Intelligence artificielle pour le community manager',
      details:
        'Prompting et textes (ChatGPT, Claude, Gemini), images et visuels pub, vidéos IA et mini-films, voix off (ElevenLabs), musiques (Suno), motion design avec Claude, vibe coding (page de vente sans coder) et automatisation.',
    },
    {
      week: 'Module 6 • 3 séances (9 h)',
      title: 'Publicité en ligne',
      details:
        'Facebook, Instagram et TikTok Ads : compte publicitaire, objectifs, audiences, budget, création des annonces, lancement, lecture des résultats, tests, optimisation et erreurs à éviter.',
    },
    {
      week: 'Module 7 • 2 séances (6 h)',
      title: 'Conversion et vente',
      details:
        'Plan de conversion du premier message à la fidélisation, accueil et qualification des prospects, scripts de vente WhatsApp, réponses aux objections, relances et calcul du coût par client.',
    },
    {
      week: 'Module 8 • 2 séances (6 h) + Soutenance',
      title: 'Documents marketing',
      details:
        'Audit digital, stratégie de communication, plan marketing, calendrier éditorial, proposition commerciale, devis, rapport mensuel client, finalisation du rapport et soutenance le 3 avril 2027.',
    },
  ],
  outcomes: [
    'Projet pratique fil rouge : entreprise fictive gérée sur 8 semaines (8 livrables, rapport final et soutenance notés sur 100 : Assiduité 15, Livrables 40, Rapport 20, Soutenance 25)',
    'Attestation de fin de formation officielle signée par Patrick Digital',
    'Stage pré-emploi d’un mois chez Patrick Digital pour les 2 meilleurs apprenants (indemnité de transport versée, possibilité d’embauche avec contrat)',
  ],
};

export const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-1',
    slotLabel: 'Publicité & Visibilité',
    quote:
      "« Merci vraiment Patrick Digital, le travail a été bien fait, je vois ma page en train d'évoluer. Les gens me contactent au point que je suis même hyper saturé la magie seulement ! J'ai même du mal à satisfaire tout le monde 😅 »",
    author: 'Mme. Josephine',
    role: 'Entrepreneure — Visibilité & Publicité Facebook',
    rating: 5,
  },
  {
    id: 'slot-2',
    slotLabel: 'Contenus IA & Branding',
    quote:
      "« Collaborer avec Patrick Digital a totalement transformé l'image de notre entreprise agroalimentaire. Grâce à la refonte de notre identité visuelle, aux contenus créés avec l'IA et à la gestion régulière de nos réseaux sociaux, nos produits attirent chaque semaine de nouveaux clients et distributeurs. Une équipe sérieuse, créative et orientée résultats. »",
    author: 'M. Rodrigue',
    role: 'Directeur de PME — Secteur Agroalimentaire',
    rating: 5,
  },
  {
    id: 'slot-3',
    slotLabel: 'Formation IA',
    quote:
      "« Quand je suis venu je ne connaissais rien à l'intelligence artificielle, avec notre formateur M. Patrick SONKOUE, j'ai appris différents outils IA comme ChatGPT, Google Flow etc. Il y a tellement de choses que je ne connaissais pas, et dont j'ai appris comme la génération des visuels, des vidéos virales pour réseaux sociaux, des spots publicitaires et j'en passe. À la fin de la formation je peux dire que je suis entièrement satisfait par la qualité de la formation et je vous la recommande fortement. »",
    author: 'M. Loïc',
    role: 'Participant — Formation Pratique en Intelligence Artificielle',
    rating: 5,
  },
];
