import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Images,
  Play,
  Sparkles,
  X,
} from 'lucide-react';

// Visuels publicitaires & Logos clients — Patrick Digital
import logoCaoChocolat from '../assets/portfolio/logo-cao-chocolat.jpg';
import visuelSuperCaoLifestyle from '../assets/portfolio/visuel-super-cao-lifestyle.jpg';
import visuelSuperCaoTablette from '../assets/portfolio/visuel-super-cao-tablette.jpg';
import visuelLenorPerles from '../assets/portfolio/visuel-lenor-perles-parfum.jpg';
import visuelModaddictLenor from '../assets/portfolio/visuel-modaddict-lenor-weekend.jpg';
import visuelModaddictLessive from '../assets/portfolio/visuel-modaddict-gamme-lessive.jpg';
import logoOnnaBeauty from '../assets/portfolio/logo-onna-beauty-house.jpg';
import visuelOnnaBanniere from '../assets/portfolio/visuel-onna-beauty-house-banniere.jpg';
import visuelBelmaSpa from '../assets/portfolio/visuel-belma-spa-routine-visage.jpg';
import visuelLaurayaIlife from '../assets/portfolio/visuel-lauraya-bio-ilife.jpg';
import visuelLaurayaCarich from '../assets/portfolio/visuel-lauraya-bio-carich-aha.jpg';
import visuelHydromurPrompto from '../assets/portfolio/visuel-hydromur-prompto.jpg';
import visuelTopgumPromo from '../assets/portfolio/visuel-topgum-promo-fetes.jpg';
import visuelFecadeBlitz from '../assets/portfolio/visuel-fecade-moscow-blitz.jpg';
import logoReineDuKaba from '../assets/portfolio/logo-la-reine-du-kaba.jpg';

const AD_VISUALS_AND_LOGOS = [
  {
    id: 'super-cao-lifestyle',
    title: 'CAO Chocolat — Super CAO',
    client: 'CAO Chocolat',
    type: 'Visuel publicitaire',
    format: 'Campagne Lifestyle',
    description:
      'Direction artistique gourmande et lumineuse mettant en scène la gamme Super CAO 70 % Cacao.',
    image: visuelSuperCaoLifestyle,
  },
  {
    id: 'lenor-perles-parfum',
    title: 'Lenor — Perles de Parfum',
    client: 'Lenor / Social Ads',
    type: 'Visuel publicitaire',
    format: 'Social Ad Éducatif',
    description:
      'Accroche haute conversion conçue pour stopper le scroll et clarifier l’usage du produit.',
    image: visuelLenorPerles,
  },
  {
    id: 'hydromur-prompto',
    title: 'Hydromur Prompto — Enduit Hydrofuge',
    client: 'Hydromur Prompto',
    type: 'Visuel publicitaire',
    format: 'Affiche Produit BTP',
    description:
      'Mise en page structurée valorisant la résistance anti-humidité, les bénéfices clés et le contact direct.',
    image: visuelHydromurPrompto,
  },
  {
    id: 'logo-cao-chocolat',
    title: 'Logo CAO Chocolat',
    client: 'CAO Chocolat',
    type: 'Logo',
    format: 'Identité & Logo',
    description:
      'Création de logo artisanal premium inspiré de la cabosse de cacao d’origine Cameroun.',
    image: logoCaoChocolat,
  },
  {
    id: 'super-cao-tablette',
    title: 'Super CAO — Expérience Cacao',
    client: 'CAO Chocolat',
    type: 'Visuel publicitaire',
    format: 'Affiche Produit',
    description:
      'Composition visuelle dynamique mettant à l’honneur le chocolat noir premium 100 % cacao camerounais.',
    image: visuelSuperCaoTablette,
  },
  {
    id: 'belma-spa-routine',
    title: 'Belma Spa — Routine Visage 2 Gestes',
    client: 'Belma Spa',
    type: 'Visuel publicitaire',
    format: 'Affiche Beauté & Soin',
    description:
      'Visuel promotionnel mettant en avant le pack Gommage Still Glow & Sérum au Nila avec appel WhatsApp.',
    image: visuelBelmaSpa,
  },
  {
    id: 'modaddict-lenor-weekend',
    title: 'Modaddict — Week-end en Mode Fraîcheur',
    client: 'Modaddict',
    type: 'Visuel publicitaire',
    format: 'Affiche Social Media',
    description:
      'Création douce et commerciale orientée vente directe par message privé pour la gamme Lenor.',
    image: visuelModaddictLenor,
  },
  {
    id: 'logo-reine-du-kaba',
    title: 'Logo La Reine du Kaba',
    client: 'La Reine du Kaba',
    type: 'Logo',
    format: 'Identité & Logo',
    description:
      'Identité visuelle royale associant élégance africaine, couronne dorée et aiguille de haute couture.',
    image: logoReineDuKaba,
  },
  {
    id: 'fecade-moscow-blitz',
    title: 'FECADE — Moscow Monthly Blitz #6',
    client: 'Fédération Camerounaise des Échecs',
    type: 'Visuel publicitaire',
    format: 'Affiche Événementielle',
    description:
      'Affiche officielle de tournoi en ligne sur Lichess : hiérarchie d’information claire et impact visuel fort.',
    image: visuelFecadeBlitz,
  },
  {
    id: 'onna-beauty-banniere',
    title: 'Onna Beauty House — Bannière Vitrine',
    client: 'Onna Beauty House',
    type: 'Visuel publicitaire',
    format: 'Bannière & Couverture',
    description:
      'Visuel panoramique élégant mettant en valeur l’univers coiffure, cosmétiques et make up.',
    image: visuelOnnaBanniere,
  },
  {
    id: 'lauraya-bio-ilife',
    title: 'Lauraya Bio — iLiFE Hand Wash',
    client: 'Lauraya Bio',
    type: 'Visuel publicitaire',
    format: 'Social Ad Bien-être',
    description:
      'Direction artistique fraîche et naturelle valorisant le savon moussant à la camomille.',
    image: visuelLaurayaIlife,
  },
  {
    id: 'topgum-promo-fetes',
    title: 'Topgum — Promo Fêtes de Fin d’Année',
    client: 'Topgum',
    type: 'Visuel publicitaire',
    format: 'Flyer Promotionnel',
    description:
      'Visuel commercial percutant mettant en valeur l’offre spéciale 2 000 FCFA et la commande WhatsApp.',
    image: visuelTopgumPromo,
  },
  {
    id: 'logo-onna-beauty',
    title: 'Logo Onna Beauty House',
    client: 'Onna Beauty House',
    type: 'Logo',
    format: 'Identité & Logo',
    description:
      'Logo monochrome sophistiqué intégrant un profil féminin stylisé au cœur de la typographie.',
    image: logoOnnaBeauty,
  },
  {
    id: 'modaddict-gamme-lessive',
    title: 'Modaddict — Gamme Entretien Linge',
    client: 'Modaddict',
    type: 'Visuel publicitaire',
    format: 'Composition Multi-Produits',
    description:
      'Mise en scène publicitaire fraîche et dynamique réunissant Vanish, Ariel Pods et Skip Active Clean.',
    image: visuelModaddictLessive,
  },
  {
    id: 'lauraya-bio-carich-aha',
    title: 'Lauraya Bio — Carich AHA Lotion',
    client: 'Lauraya Bio',
    type: 'Visuel publicitaire',
    format: 'Campagne Lifestyle',
    description:
      'Visuel chaleureux et engageant dédié à la routine beauté et au bien-être du week-end.',
    image: visuelLaurayaCarich,
  },
];

const AI_VIDEO_PROJECTS = [
  {
    id: 'belma-spa-saison-seche',
    title: 'Belma Spa — Soin Saison Sèche Mains & Pieds',
    client: 'Belma Spa',
    type: 'Pub & Avatar IA',
    format: 'Spot IA • 9:16',
    description:
      'Spot publicitaire IA beauté et bien-être mettant en scène la routine soins mains & pieds de Belma Spa.',
    src: '/videos/belma-spa-saison-seche.mp4',
    poster: '/videos/posters/belma-spa-saison-seche.jpg',
  },
  {
    id: 'la-greve-des-poulets',
    title: 'La Grève des Poulets',
    client: 'Fiction & Humour IA',
    type: 'Animation & Fiction IA',
    format: 'Animation & Fiction IA • 9:16',
    description:
      'Court-métrage humoristique et viral généré avec l’IA : mise en scène décalée au marché, dialogues percutants et storytelling conçu pour booster l’engagement sur les réseaux sociaux.',
    src: '/videos/nea-cosmetics-gluta-c.mp4',
    poster: '/videos/posters/nea-cosmetics-gluta-c.jpg',
  },
  {
    id: 'miss-lyne-motion-design',
    title: 'Miss Lyne — Motion Design Beauté & Cosmétiques',
    client: 'Miss Lyne',
    type: 'Motion Design',
    format: 'Motion Design • 16:9',
    description:
      'Spot publicitaire en Motion Design vibrant : animations typographiques, storytelling produit et appel à l’action.',
    src: '/videos/miss-lyne-motion-design.mp4',
    poster: '/videos/posters/miss-lyne-motion-design.jpg',
  },
  {
    id: 'ifriqi-sensibilisation',
    title: 'Ifriqi — Spot Sensibilisation & Urgence Médicale',
    client: 'Ifriqi',
    type: 'Motion Design',
    format: 'Motion Design • 16:9',
    description:
      'Vidéo explicative animée sur mesure scénarisée à Yaoundé : storytelling percutant et graphismes vectoriels.',
    src: '/videos/ifriqi-sensibilisation.mp4',
    poster: '/videos/posters/ifriqi-sensibilisation.jpg',
  },
  {
    id: 'planet-orange-fraicheur',
    title: 'Planet Orange — Spot Fraîcheur & Boisson',
    client: 'Planet Orange',
    type: 'Motion Design',
    format: 'Motion Design • 16:9',
    description:
      'Spot commercial dynamique avec effets de bulles, animations produit et direction artistique haute énergie.',
    src: '/videos/planet-orange-fraicheur.mp4',
    poster: '/videos/posters/planet-orange-fraicheur.jpg',
  },
  {
    id: 'avatar-ia-fetes',
    title: 'Avatar IA — Spot de Fêtes de Fin d’Année',
    client: 'Campagne Fêtes',
    type: 'Pub & Avatar IA',
    format: 'Avatar IA • 9:16',
    description:
      'Création d’avatar IA réaliste face caméra avec synchronisation labiale et mise en scène festive.',
    src: '/videos/avatar-ia-fetes.mp4',
    poster: '/videos/posters/avatar-ia-fetes.jpg',
  },
  {
    id: 'cauxte-ceux-quon-noublie-jamais',
    title: 'CAUXTE — Ceux qu’on n’oublie jamais',
    client: 'CAUXTE',
    type: 'Pub & Avatar IA',
    format: 'Storytelling IA • 9:16',
    description:
      'Spot narratif émotionnel généré avec l’IA : mise en scène cinématographique et accroche mémorable pour les réseaux sociaux.',
    src: '/videos/cauxte-ceux-quon-noublie-jamais.mp4',
    poster: '/videos/posters/cauxte-ceux-quon-noublie-jamais.jpg',
  },
  {
    id: 'dfg-immigration-recrutement',
    title: 'DFG Immigration — Campagne Recrutement',
    client: 'DFG Immigration',
    type: 'Pub & Avatar IA',
    format: 'Vidéo Pub IA • 9:16',
    description:
      'Vidéo promotionnelle verticale conçue pour capter l’attention sur Facebook/TikTok et générer des prospects qualifiés.',
    src: '/videos/dfg-immigration-recrutement.mp4',
    poster: '/videos/posters/dfg-immigration-recrutement.jpg',
  },
  {
    id: 'golden-events-pub-facebook',
    title: 'Golden Events — Spot Publicitaire Facebook',
    client: 'Golden Events',
    type: 'Pub & Avatar IA',
    format: 'Social Ad • 4:5',
    description:
      'Spot publicitaire événementiel au format 4:5 optimisé pour le fil d’actualité Facebook et Instagram.',
    src: '/videos/golden-events-pub-facebook.mp4',
    poster: '/videos/posters/golden-events-pub-facebook.jpg',
  },
  {
    id: 'modaddict-samedi-lessive',
    title: 'Modaddict — Samedi Lessive',
    client: 'Modaddict',
    type: 'Pub & Avatar IA',
    format: 'Reel / TikTok IA • 9:16',
    description:
      'Spot commercial viral au format vertical valorisant les produits d’entretien du linge avec humour et rythme.',
    src: '/videos/modaddict-samedi-lessive.mp4',
    poster: '/videos/posters/modaddict-samedi-lessive.jpg',
  },
  {
    id: 'animation-3d-billet-10000',
    title: 'Animation 3D IA — Le Billet de 10 000 FCFA',
    client: 'Storytelling 3D IA',
    type: 'Animation & Fiction IA',
    format: 'Animation 3D IA • 9:16',
    description:
      'Création d’animation 3D par IA ancrée dans la culture camerounaise pour maximiser l’engagement et les partages.',
    src: '/videos/animation-3d-billet-10000.mp4',
    poster: '/videos/posters/animation-3d-billet-10000.jpg',
  },
  {
    id: 'court-metrage-fiction-ia',
    title: 'Fiction Cinématique IA — Court-Métrage Narratif',
    client: 'Studio Fiction IA',
    type: 'Animation & Fiction IA',
    format: 'Cinéma IA • 9:16',
    description:
      'Réalisation cinématographique par IA : dialogues synchronisés, sous-titrage dynamique et continuité visuelle.',
    src: '/videos/court-metrage-fiction-ia.mp4',
    poster: '/videos/posters/court-metrage-fiction-ia.jpg',
  },
];

const PREVIEW_MOSAIC_ITEMS = [
  AD_VISUALS_AND_LOGOS[0], // Super CAO Lifestyle
  AD_VISUALS_AND_LOGOS[1], // Lenor
  AD_VISUALS_AND_LOGOS[3], // Logo CAO
  AD_VISUALS_AND_LOGOS[7], // Logo La Reine du Kaba
  AD_VISUALS_AND_LOGOS[2], // Hydromur
  AD_VISUALS_AND_LOGOS[12], // Logo Onna
];

const PREVIEW_VIDEO_MOSAIC = [
  AI_VIDEO_PROJECTS[0], // Belma Spa
  AI_VIDEO_PROJECTS[2], // Miss Lyne
  AI_VIDEO_PROJECTS[4], // Planet Orange
  AI_VIDEO_PROJECTS[10], // Animation 3D Billet 10000
  AI_VIDEO_PROJECTS[7], // DFG Immigration
  AI_VIDEO_PROJECTS[8], // Golden Events
];

const CAMPAIGN_RESULTS = [
  {
    id: 'campagne-01-couches-gmf',
    title: 'Vente Produits Bébé & GMF Service',
    metric: '261 & 51 conversations • dès 0,03 $/msg',
    budget: '6,63 $ & 6,82 $',
    description:
      'Campagnes Facebook Messages ultra-rentables : 261 prospects qualifiés obtenus avec seulement 6,63 $ de budget.',
    image: '/campaigns/campagne-01-couches-gmf.jpg',
  },
  {
    id: 'campagne-11-4e-session-formation',
    title: 'Campagne Grand Budget — 4e Session de Formation',
    metric: '549 conversations • 0,81 $/msg',
    budget: '443,34 $',
    description:
      'Campagne d’envergure à 443,34 $ générant 549 prospects qualifiés sur une offre de formation professionnelle.',
    image: '/campaigns/campagne-11-4e-session-formation.png',
  },
  {
    id: 'campagne-07-formation-pmp',
    title: 'Formation PMP — Session de Juin 2026',
    metric: '428 conversations • 0,23 $/msg',
    budget: '99,98 $',
    description:
      'Recrutement d’apprenants à grande échelle : 428 conversations démarrées à 0,23 $ par prospect.',
    image: '/campaigns/campagne-07-formation-pmp.png',
  },
  {
    id: 'campagne-06-rentree-toles',
    title: 'Rentrée Scolaire & Tôles BTP Haute Qualité',
    metric: '310 & 71 conversations • 0,08 $ – 0,30 $/msg',
    budget: '92,00 $ & 5,56 $',
    description:
      '310 prospects BTP qualifiés pour 92 $ de budget et 71 demandes rentrée scolaire obtenues pour 5,56 $.',
    image: '/campaigns/campagne-06-rentree-toles.jpg',
  },
  {
    id: 'campagne-09-dashboard-ventes',
    title: 'Tableau de Bord Multi-Campagnes Ventes',
    metric: '227 + 113 + 28 + 16 conversations',
    budget: '7,53 $ à 225,90 $',
    description:
      'Pilotage simultané de campagnes de ventes et d’interaction sur le gestionnaire de publicités Meta Ads.',
    image: '/campaigns/campagne-09-dashboard-ventes.jpg',
  },
  {
    id: 'campagne-08-humidite-181',
    title: 'Hydromur — Campagne Anti-Humidité (Vague 3)',
    metric: '181 conversations • 0,08 $/msg',
    budget: '13,80 $',
    description:
      'Passage à l’échelle maîtrisé avec 181 conversations qualifiées pour un budget total de 13,80 $.',
    image: '/campaigns/campagne-08-humidite-181.png',
  },
  {
    id: 'campagne-02-humidite-177',
    title: 'Hydromur — Traitement Anti-Humidité (Vague 1)',
    metric: '177 conversations • 0,04 $/msg',
    budget: '6,94 $',
    description:
      '177 prospects intéressés par l’enduit hydrofuge pour un coût exceptionnel de 0,04 $ par conversation.',
    image: '/campaigns/campagne-02-humidite-177.png',
  },
  {
    id: 'campagne-10-sac-a-dos',
    title: 'Campagne E-commerce — Sac à Dos',
    metric: '174 conversations • 0,04 $/msg',
    budget: '6,90 $',
    description:
      '174 demandes d’achat directes pour un produit grand public avec seulement 6,90 $ investis.',
    image: '/campaigns/campagne-10-sac-a-dos.png',
  },
  {
    id: 'campagne-05-humidite-148',
    title: 'Hydromur — Traitement Anti-Humidité (Vague 2)',
    metric: '148 conversations • 0,04 $/msg',
    budget: '5,80 $',
    description:
      'Régularité des performances : 148 nouvelles conversations démarrées pour seulement 5,80 $ investis.',
    image: '/campaigns/campagne-05-humidite-148.png',
  },
  {
    id: 'campagne-03-deco-vacances',
    title: 'Décoration Intérieure & Produits Vacances',
    metric: '100 & 75 conversations • 0,06 $ – 0,09 $/msg',
    budget: '6,35 $ & 6,40 $',
    description:
      'Double campagne d’acquisition directe générant 175 prospects qualifiés pour moins de 13 $ au total.',
    image: '/campaigns/campagne-03-deco-vacances.jpg',
  },
  {
    id: 'campagne-14-amenagement-88',
    title: 'Aménagement & Décoration — Conversion Directe',
    metric: '88 conversations • 0,08 $/msg',
    budget: '6,85 $',
    description:
      '88 prospects entrants intéressés par les réalisations d’aménagement intérieur pour 6,85 $ de budget.',
    image: '/campaigns/campagne-14-amenagement-88.png',
  },
  {
    id: 'campagne-13-toles-deco',
    title: 'Tôles BTP & Aménagement Intérieur',
    metric: '70 & 51 conversations • 0,13 $ – 0,33 $/msg',
    budget: '22,92 $ & 6,82 $',
    description:
      'Acquisition de clients B2B/B2C sur des produits à forte valeur ajoutée (toiture et aménagement).',
    image: '/campaigns/campagne-13-toles-deco.jpg',
  },
  {
    id: 'campagne-04-special-arrivage',
    title: 'Spécial Arrivage — Offre Promo',
    metric: '54 conversations • 0,16 $/msg',
    budget: '8,89 $',
    description:
      'Lancement promotionnel ciblé générant 54 demandes directes de prix et commandes via messages.',
    image: '/campaigns/campagne-04-special-arrivage.png',
  },
  {
    id: 'campagne-12-humidite-optimisee',
    title: 'Hydromur — Relance Anti-Humidité Optimisée',
    metric: '148 conversations • 0,04 $/msg',
    budget: '5,80 $',
    description:
      'Optimisation continue maintenant le coût par résultat à 0,04 $ par prospect qualifié sur une audience ciblée.',
    image: '/campaigns/campagne-12-humidite-optimisee.png',
  },
];

const PREVIEW_CAMPAIGN_MOSAIC = [
  CAMPAIGN_RESULTS[0], // 261 conv
  CAMPAIGN_RESULTS[1], // 549 conv
  CAMPAIGN_RESULTS[2], // 428 conv
  CAMPAIGN_RESULTS[3], // 310 conv
  CAMPAIGN_RESULTS[6], // 177 conv
  CAMPAIGN_RESULTS[7], // 174 conv
];

const VISUALS_CATEGORY = 'Affiches publicitaires & Identités visuelles';
const AI_VIDEO_CATEGORY = "Projet de création de contenu vidéo avec l'IA";
const CAMPAIGNS_CATEGORY = 'Campagnes publicitaires';

const PORTFOLIO_ITEMS = [
  {
    id: 'ad-visuals',
    category: VISUALS_CATEGORY,
    title: 'Affiches Publicitaires & Identités Visuelles',
    description:
      'Direction artistique haute conversion, affiches publicitaires, flyers promotionnels, logos sur mesure et chartes graphiques conçus pour marquer les esprits.',
    image: visuelSuperCaoLifestyle,
    serviceKey: 'Création graphique',
    span: 'lg:col-span-12',
  },
  {
    id: 'ai-videos',
    category: AI_VIDEO_CATEGORY,
    title: "Projet de création de contenu vidéo avec l'IA",
    description:
      'Découvrez 12 réalisations vidéo produites pour nos clients : spots publicitaires IA, avatars réalistes, motion design, animations 3D et formats Reels/TikTok.',
    serviceKey: "Création de contenus avec l'IA",
    span: 'lg:col-span-6',
  },
  {
    id: 'ad-campaigns',
    category: CAMPAIGNS_CATEGORY,
    title: 'Acquisition Facebook & Instagram Ads',
    description:
      'Consultez 14 captures réelles de nos meilleures campagnes clients : jusqu’à 549 conversations qualifiées et un coût dès 0,03 $ par prospect.',
    serviceKey: 'Publicité digitale',
    span: 'lg:col-span-6',
  },
];

const CATEGORIES = [
  'Tout',
  VISUALS_CATEGORY,
  AI_VIDEO_CATEGORY,
  CAMPAIGNS_CATEGORY,
];

const VISUAL_SUBFILTERS = [
  { id: 'all', label: 'Tout', count: AD_VISUALS_AND_LOGOS.length },
  {
    id: 'Visuel publicitaire',
    label: 'Visuels publicitaires',
    count: AD_VISUALS_AND_LOGOS.filter((v) => v.type === 'Visuel publicitaire').length,
  },
  {
    id: 'Logo',
    label: 'Logos',
    count: AD_VISUALS_AND_LOGOS.filter((v) => v.type === 'Logo').length,
  },
];

const VIDEO_SUBFILTERS = [
  { id: 'all', label: 'Toutes', count: AI_VIDEO_PROJECTS.length },
  {
    id: 'Pub & Avatar IA',
    label: 'Pub & Avatars IA',
    count: AI_VIDEO_PROJECTS.filter((v) => v.type === 'Pub & Avatar IA').length,
  },
  {
    id: 'Motion Design',
    label: 'Motion Design',
    count: AI_VIDEO_PROJECTS.filter((v) => v.type === 'Motion Design').length,
  },
  {
    id: 'Animation & Fiction IA',
    label: 'Animation & Fiction IA',
    count: AI_VIDEO_PROJECTS.filter((v) => v.type === 'Animation & Fiction IA').length,
  },
];

export function PortfolioSection({ onSelectProject }) {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('Tout');
  const [visualSubfilter, setVisualSubfilter] = useState('all');
  const [videoSubfilter, setVideoSubfilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [videoLightboxIndex, setVideoLightboxIndex] = useState(null);
  const [campaignLightboxIndex, setCampaignLightboxIndex] = useState(null);

  const visibleItems =
    activeCategory === 'Tout'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const filteredVisuals =
    visualSubfilter === 'all'
      ? AD_VISUALS_AND_LOGOS
      : AD_VISUALS_AND_LOGOS.filter((item) => item.type === visualSubfilter);

  const filteredVideos =
    videoSubfilter === 'all'
      ? AI_VIDEO_PROJECTS
      : AI_VIDEO_PROJECTS.filter((item) => item.type === videoSubfilter);

  const lightboxList =
    activeCategory === VISUALS_CATEGORY ? filteredVisuals : AD_VISUALS_AND_LOGOS;

  const videoLightboxList =
    activeCategory === AI_VIDEO_CATEGORY ? filteredVideos : AI_VIDEO_PROJECTS;

  const activeLightboxItem =
    lightboxIndex !== null && lightboxList[lightboxIndex] ? lightboxList[lightboxIndex] : null;

  const activeVideoItem =
    videoLightboxIndex !== null && videoLightboxList[videoLightboxIndex]
      ? videoLightboxList[videoLightboxIndex]
      : null;

  const activeCampaignItem =
    campaignLightboxIndex !== null && CAMPAIGN_RESULTS[campaignLightboxIndex]
      ? CAMPAIGN_RESULTS[campaignLightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null && videoLightboxIndex === null && campaignLightboxIndex === null) {
      return undefined;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setVideoLightboxIndex(null);
        setCampaignLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        if (lightboxIndex !== null) {
          setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % lightboxList.length));
        } else if (videoLightboxIndex !== null) {
          setVideoLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % videoLightboxList.length
          );
        } else if (campaignLightboxIndex !== null) {
          setCampaignLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % CAMPAIGN_RESULTS.length
          );
        }
      } else if (e.key === 'ArrowLeft') {
        if (lightboxIndex !== null) {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + lightboxList.length) % lightboxList.length
          );
        } else if (videoLightboxIndex !== null) {
          setVideoLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + videoLightboxList.length) % videoLightboxList.length
          );
        } else if (campaignLightboxIndex !== null) {
          setCampaignLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + CAMPAIGN_RESULTS.length) % CAMPAIGN_RESULTS.length
          );
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    lightboxIndex,
    lightboxList.length,
    videoLightboxIndex,
    videoLightboxList.length,
    campaignLightboxIndex,
  ]);

  const openVisualsTab = () => {
    setActiveCategory(VISUALS_CATEGORY);
    setVisualSubfilter('all');
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openVideosTab = () => {
    setActiveCategory(AI_VIDEO_CATEGORY);
    setVideoSubfilter('all');
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openCampaignsTab = () => {
    setActiveCategory(CAMPAIGNS_CATEGORY);
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openLightboxById = (id) => {
    const idx = lightboxList.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const openVideoLightboxById = (id) => {
    const idx = videoLightboxList.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setVideoLightboxIndex(idx);
    }
  };

  const openCampaignLightboxById = (id) => {
    const idx = CAMPAIGN_RESULTS.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setCampaignLightboxIndex(idx);
    }
  };

  return (
    <section
      id="realisations"
      ref={sectionRef}
      className="scroll-mt-24 py-24 md:py-32 px-6 sm:px-10 md:px-14 bg-[#0A0B0F] text-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#60A5FA] font-mono text-xs uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Nos Réalisations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]">
              Des créations pensées pour{' '}
              <span className="font-serif italic font-semibold text-[#60A5FA]">
                captiver et convertir.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isVisualsTab = cat === VISUALS_CATEGORY;
              const isVideosTab = cat === AI_VIDEO_CATEGORY;
              const isCampaignsTab = cat === CAMPAIGNS_CATEGORY;
              const count = isVisualsTab
                ? AD_VISUALS_AND_LOGOS.length
                : isVideosTab
                  ? AI_VIDEO_PROJECTS.length
                  : isCampaignsTab
                    ? CAMPAIGN_RESULTS.length
                    : null;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                    setVideoLightboxIndex(null);
                    setCampaignLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-full font-mono text-[11px] transition-all border inline-flex items-center gap-1.5 ${
                    activeCategory === cat
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-white/5 text-white/70 border-white/15 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  {count !== null && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
                        activeCategory === cat
                          ? 'bg-white/20 text-white'
                          : 'bg-[#2563EB]/25 text-[#93C5FD]'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {activeCategory === VISUALS_CATEGORY ? (
          <div>
            {/* Barre d'en-tête & sous-filtres de la galerie Visuels & Logos */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#60A5FA] mb-1">
                  GALERIE STUDIO GRAPHIQUE // {filteredVisuals.length} CRÉATIONS AFFICHÉES
                </p>
                <p className="text-sm text-white/70">
                  Cliquez sur n&apos;importe quel visuel publicitaire ou logo pour l&apos;afficher en plein écran.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {VISUAL_SUBFILTERS.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setVisualSubfilter(sub.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-1.5 rounded-full font-mono text-[11px] transition-all border ${
                      visualSubfilter === sub.id
                        ? 'bg-white text-[#0A0B0F] border-white font-semibold'
                        : 'bg-white/5 text-white/75 border-white/15 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {sub.label} ({sub.count})
                  </button>
                ))}
              </div>
            </div>

            {/* Grille Masonry responsive respectant les ratios exacts (1:1, 4:5, 2:1) */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
              {filteredVisuals.map((visual, idx) => (
                <article
                  key={visual.id}
                  onClick={() => setLightboxIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(idx);
                    }
                  }}
                  aria-label={`Agrandir ${visual.title}`}
                  className="break-inside-avoid mb-6 group cursor-pointer overflow-hidden rounded-[1.75rem] bg-[#13161F] border border-white/10 hover:border-[#2563EB]/70 transition-all duration-300 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.9)]"
                >
                  <div className="relative overflow-hidden bg-[#0D1017]">
                    <img
                      src={visual.image}
                      alt={`${visual.type} — ${visual.title}`}
                      loading="lazy"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <span
                      className={`absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-md border ${
                        visual.type === 'Logo'
                          ? 'bg-[#0A0B0F]/85 text-[#FCD34D] border-[#FCD34D]/35'
                          : 'bg-[#0A0B0F]/80 text-[#93C5FD] border-white/15'
                      }`}
                    >
                      {visual.type}
                    </span>
                    <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0A0B0F]/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#60A5FA]">
                        {visual.format}
                      </span>
                      <span className="font-mono text-[10px] text-white/45">{visual.client}</span>
                    </div>
                    <h3 className="font-display text-base font-bold tracking-tight text-white group-hover:text-[#93C5FD] transition-colors">
                      {visual.title}
                    </h3>
                    <p className="text-xs text-white/65 leading-relaxed">{visual.description}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Bandeau CTA en bas de galerie */}
            <div className="mt-10 rounded-[2rem] bg-[#13161F] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#60A5FA] mb-1">
                  BESOIN D&apos;UN VISUEL OU D&apos;UN LOGO SUR MESURE ?
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Confiez-nous vos affiches publicitaires et votre identité visuelle.
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectProject(
                    'Création graphique',
                    'Bonjour Patrick Digital, j’ai consulté votre galerie de visuels publicitaires et logos et je souhaite commander des créations graphiques pour ma marque.'
                  )
                }
                className="btn-magnetic shrink-0 relative overflow-hidden group rounded-full bg-[#2563EB] text-white px-6 py-3.5 font-display text-sm font-semibold inline-flex items-center gap-2"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                />
                <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-[#0A0B0F] transition-colors">
                  <span>Commander un visuel similaire</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        ) : activeCategory === AI_VIDEO_CATEGORY ? (
          <div>
            {/* Barre d'en-tête & sous-filtres de la galerie Vidéos IA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#60A5FA] mb-1">
                  STUDIO VIDÉO IA &amp; MOTION DESIGN // {filteredVideos.length} VIDÉOS AFFICHÉES
                </p>
                <p className="text-sm text-white/70">
                  Lancez une vidéo directement ou cliquez sur l&apos;icône plein écran pour l&apos;ouvrir dans le lecteur cinéma.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {VIDEO_SUBFILTERS.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setVideoSubfilter(sub.id);
                      setVideoLightboxIndex(null);
                    }}
                    className={`px-3 py-1.5 rounded-full font-mono text-[11px] transition-all border ${
                      videoSubfilter === sub.id
                        ? 'bg-white text-[#0A0B0F] border-white font-semibold'
                        : 'bg-white/5 text-white/75 border-white/15 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {sub.label} ({sub.count})
                  </button>
                ))}
              </div>
            </div>

            {/* Grille des 12 vidéos IA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video, idx) => (
                <article
                  key={video.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[#13161F] border border-white/10 hover:border-[#2563EB]/70 transition-all duration-300 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.9)]"
                >
                  <div className="relative bg-[#07090E] aspect-[4/3] flex items-center justify-center overflow-hidden">
                    <video
                      src={video.src}
                      poster={video.poster}
                      controls
                      playsInline
                      preload="none"
                      className="h-full w-full object-contain bg-black"
                    />
                    <span className="pointer-events-none absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#0A0B0F]/85 backdrop-blur-md border border-white/15 text-[#93C5FD]">
                      {video.format}
                    </span>
                    <button
                      type="button"
                      onClick={() => setVideoLightboxIndex(idx)}
                      aria-label={`Ouvrir ${video.title} en grand`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0A0B0F]/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors"
                    >
                      <Expand className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5 flex flex-col justify-between gap-3 flex-1">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#60A5FA]">
                          {video.type}
                        </span>
                        <span className="font-mono text-[10px] text-white/45">{video.client}</span>
                      </div>
                      <h3 className="font-display text-base font-bold tracking-tight text-white mb-1.5">
                        {video.title}
                      </h3>
                      <p className="text-xs text-white/65 leading-relaxed">{video.description}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setVideoLightboxIndex(idx)}
                      className="nav-link-lift self-start inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#60A5FA] hover:text-white pt-1"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Regarder en grand</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Bandeau CTA en bas de galerie Vidéos */}
            <div className="mt-10 rounded-[2rem] bg-[#13161F] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#60A5FA] mb-1">
                  BESOIN D&apos;UNE VIDÉO PUBLICITAIRE IA OU MOTION DESIGN ?
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Transformez vos produits et services en vidéos qui vendent.
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectProject(
                    "Création de contenus avec l'IA",
                    'Bonjour Patrick Digital, j’ai consulté vos vidéos réalisées avec l’IA et je souhaite commander une vidéo publicitaire pour mon activité.'
                  )
                }
                className="btn-magnetic shrink-0 relative overflow-hidden group rounded-full bg-[#2563EB] text-white px-6 py-3.5 font-display text-sm font-semibold inline-flex items-center gap-2"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                />
                <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-[#0A0B0F] transition-colors">
                  <span>Commander une vidéo similaire</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        ) : activeCategory === CAMPAIGNS_CATEGORY ? (
          <div>
            {/* Barre d'en-tête de la galerie Résultats Campagnes Facebook Ads */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#60A5FA] mb-1">
                  RÉSULTATS RÉELS META ADS // {CAMPAIGN_RESULTS.length} CAPTURES DE CAMPAGNES CLIENTS
                </p>
                <p className="text-sm text-white/70">
                  Captures authentiques de nos meilleures campagnes d&apos;acquisition sur Facebook. Cliquez sur une capture pour l&apos;agrandir.
                </p>
              </div>
              <span className="font-mono text-[11px] px-3.5 py-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/35 text-[#86EFAC] self-start sm:self-auto">
                Coûts dès 0,03 $ / prospect
              </span>
            </div>

            {/* Grille Masonry des 14 captures statistiques */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
              {CAMPAIGN_RESULTS.map((camp, idx) => (
                <article
                  key={camp.id}
                  onClick={() => setCampaignLightboxIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setCampaignLightboxIndex(idx);
                    }
                  }}
                  aria-label={`Agrandir les statistiques : ${camp.title}`}
                  className="break-inside-avoid mb-6 group cursor-pointer overflow-hidden rounded-[1.75rem] bg-[#13161F] border border-white/10 hover:border-[#2563EB]/70 transition-all duration-300 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.9)]"
                >
                  <div className="relative overflow-hidden bg-[#F1F5F9] p-2.5">
                    <img
                      src={camp.image}
                      alt={`Statistiques Facebook Ads — ${camp.title}`}
                      loading="lazy"
                      className="w-full h-auto block rounded-xl transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0A0B0F]/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#25D366]/15 text-[#86EFAC] border border-[#25D366]/30">
                        {camp.metric}
                      </span>
                      <span className="font-mono text-[10px] text-white/50">
                        Budget : {camp.budget}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold tracking-tight text-white group-hover:text-[#93C5FD] transition-colors">
                      {camp.title}
                    </h3>
                    <p className="text-xs text-white/65 leading-relaxed">{camp.description}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Bandeau CTA en bas de galerie Campagnes */}
            <div className="mt-10 rounded-[2rem] bg-[#13161F] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#60A5FA] mb-1">
                  VOULEZ-VOUS OBTENIR DES RÉSULTATS SIMILAIRES ?
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Confiez-nous le lancement de vos campagnes Facebook &amp; Instagram Ads.
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectProject(
                    'Publicité digitale',
                    'Bonjour Patrick Digital, j’ai consulté vos captures de résultats Facebook Ads et je souhaite lancer une campagne publicitaire pour attirer des clients.'
                  )
                }
                className="btn-magnetic shrink-0 relative overflow-hidden group rounded-full bg-[#2563EB] text-white px-6 py-3.5 font-display text-sm font-semibold inline-flex items-center gap-2"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                />
                <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-[#0A0B0F] transition-colors">
                  <span>Lancer ma campagne Facebook Ads</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {visibleItems.map((item) => {
              if (item.id === 'ad-visuals') {
                return (
                  <article
                    key={item.id}
                    className={`portfolio-card group relative overflow-hidden rounded-[2rem] bg-[#13161F] border border-white/10 hover:border-[#2563EB]/60 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 ${
                      activeCategory === 'Tout' ? item.span : 'lg:col-span-12'
                    }`}
                  >
                    {/* Mosaïque interactive des vrais visuels publicitaires et logos */}
                    <div className="lg:col-span-7 relative h-64 sm:h-72 lg:h-80 p-3 sm:p-4 bg-[#0E1118] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2 shrink-0 flex-wrap">
                        <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#0A0B0F]/90 border border-white/15 text-[#60A5FA]">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#93C5FD]">
                          <Images className="w-3 h-3" />
                          <span>{AD_VISUALS_AND_LOGOS.length} visuels &amp; logos</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-3 grid-rows-2 gap-2 flex-1 min-h-0">
                        {PREVIEW_MOSAIC_ITEMS.map((preview) => (
                          <button
                            key={preview.id}
                            type="button"
                            onClick={() => openLightboxById(preview.id)}
                            aria-label={`Voir ${preview.title}`}
                            className="relative h-full w-full overflow-hidden rounded-xl bg-[#0A0B0F] border border-white/10 hover:border-[#60A5FA]/70 transition-all group/thumb focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          >
                            <img
                              src={preview.image}
                              alt={`${preview.type} — ${preview.title}`}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-[#0A0B0F]/45 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center"
                            >
                              <Expand className="w-4 h-4 text-white" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 p-7 flex flex-col justify-between gap-5">
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-white/70 leading-relaxed">{item.description}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={openVisualsTab}
                          className="btn-magnetic relative overflow-hidden group/btn rounded-full bg-[#2563EB] text-white px-5 py-2.5 font-display text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-magnetic"
                          />
                          <span className="relative z-10 inline-flex items-center gap-2 group-hover/btn:text-[#0A0B0F] transition-colors">
                            <Images className="w-3.5 h-3.5" />
                            <span>Voir les {AD_VISUALS_AND_LOGOS.length} visuels &amp; logos</span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectProject(item.serviceKey)}
                          className="nav-link-lift inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#60A5FA] hover:text-white"
                        >
                          <span>Lancer un projet similaire</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              }

              if (item.id === 'ai-videos') {
                return (
                  <article
                    key={item.id}
                    className={`portfolio-card group relative overflow-hidden rounded-[2rem] bg-[#13161F] border border-white/10 hover:border-[#2563EB]/60 transition-all duration-300 flex flex-col justify-between ${
                      activeCategory === 'Tout' ? item.span : 'lg:col-span-12'
                    }`}
                  >
                    {/* Mosaïque interactive des vidéos clients réalisées avec l'IA */}
                    <div className="relative h-64 sm:h-72 p-3 sm:p-4 bg-[#0E1118] border-b border-white/10 flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2 shrink-0 flex-wrap">
                        <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#0A0B0F]/90 border border-white/15 text-[#60A5FA]">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#93C5FD]">
                          <Film className="w-3 h-3" />
                          <span>{AI_VIDEO_PROJECTS.length} vidéos clients</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-3 grid-rows-2 gap-2 flex-1 min-h-0">
                        {PREVIEW_VIDEO_MOSAIC.map((vid) => (
                          <button
                            key={vid.id}
                            type="button"
                            onClick={() => openVideoLightboxById(vid.id)}
                            aria-label={`Lire la vidéo : ${vid.title}`}
                            className="relative h-full w-full overflow-hidden rounded-xl bg-[#0A0B0F] border border-white/10 hover:border-[#60A5FA]/70 transition-all group/thumb focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          >
                            <img
                              src={vid.poster}
                              alt={vid.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                            />
                            <div className="absolute inset-0 bg-[#0A0B0F]/40 group-hover/thumb:bg-[#0A0B0F]/25 transition-colors flex items-center justify-center">
                              <span className="w-9 h-9 rounded-full bg-[#2563EB]/90 text-white flex items-center justify-center shadow-lg group-hover/thumb:scale-110 transition-transform">
                                <Play className="w-4 h-4 fill-current ml-0.5" />
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-7 flex flex-col justify-between gap-5 flex-1">
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-white/70 leading-relaxed">{item.description}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={openVideosTab}
                          className="btn-magnetic relative overflow-hidden group/btn rounded-full bg-[#2563EB] text-white px-5 py-2.5 font-display text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-magnetic"
                          />
                          <span className="relative z-10 inline-flex items-center gap-2 group-hover/btn:text-[#0A0B0F] transition-colors">
                            <Film className="w-3.5 h-3.5" />
                            <span>Voir les {AI_VIDEO_PROJECTS.length} vidéos IA</span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectProject(item.serviceKey)}
                          className="nav-link-lift inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#60A5FA] hover:text-white"
                        >
                          <span>Lancer un projet similaire</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={item.id}
                  className={`portfolio-card group relative overflow-hidden rounded-[2rem] bg-[#13161F] border border-white/10 hover:border-[#2563EB]/60 transition-all duration-300 flex flex-col justify-between ${
                    activeCategory === 'Tout' ? item.span : 'lg:col-span-12'
                  }`}
                >
                  {/* Mosaïque interactive des captures de statistiques Facebook Ads */}
                  <div className="relative h-64 sm:h-72 p-3 sm:p-4 bg-[#0E1118] border-b border-white/10 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2 shrink-0 flex-wrap">
                      <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#0A0B0F]/90 border border-white/15 text-[#60A5FA]">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#25D366]/15 border border-[#25D366]/35 text-[#86EFAC]">
                        <BarChart3 className="w-3 h-3" />
                        <span>{CAMPAIGN_RESULTS.length} captures résultats</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-3 grid-rows-2 gap-2 flex-1 min-h-0">
                      {PREVIEW_CAMPAIGN_MOSAIC.map((camp) => (
                        <button
                          key={camp.id}
                          type="button"
                          onClick={() => openCampaignLightboxById(camp.id)}
                          aria-label={`Voir les résultats : ${camp.title}`}
                          className="relative h-full w-full overflow-hidden rounded-xl bg-[#F1F5F9] border border-white/10 hover:border-[#60A5FA]/70 transition-all group/thumb focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                        >
                          <img
                            src={camp.image}
                            alt={`Statistiques ${camp.title}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/thumb:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[#0A0B0F]/45 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center"
                          >
                            <Expand className="w-4 h-4 text-white" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-7 flex flex-col justify-between gap-5 flex-1">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/70 leading-relaxed">{item.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={openCampaignsTab}
                        className="btn-magnetic relative overflow-hidden group/btn rounded-full bg-[#2563EB] text-white px-5 py-2.5 font-display text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-magnetic"
                        />
                        <span className="relative z-10 inline-flex items-center gap-2 group-hover/btn:text-[#0A0B0F] transition-colors">
                          <BarChart3 className="w-3.5 h-3.5" />
                          <span>Voir les {CAMPAIGN_RESULTS.length} résultats Ads</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectProject(item.serviceKey)}
                        className="nav-link-lift inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#60A5FA] hover:text-white"
                      >
                        <span>Lancer ma campagne</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox plein écran pour inspecter chaque visuel & logo */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0B0F]/92 backdrop-blur-lg"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-[2rem] bg-[#13161F] border border-white/15 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fermer l'aperçu"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0A0B0F]/85 border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-[#0A0B0F] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="lg:col-span-8 relative bg-[#08090D] flex items-center justify-center p-4 sm:p-6 min-h-[300px] max-h-[60vh] lg:max-h-[88vh]">
              <img
                src={activeLightboxItem.image}
                alt={`${activeLightboxItem.type} — ${activeLightboxItem.title}`}
                className="max-h-[54vh] lg:max-h-[80vh] w-auto max-w-full object-contain rounded-xl shadow-lg"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (prev) => (prev - 1 + lightboxList.length) % lightboxList.length
                  )
                }
                aria-label="Création précédente"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A0B0F]/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex((prev) => (prev + 1) % lightboxList.length)}
                aria-label="Création suivante"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A0B0F]/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10 overflow-y-auto">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pr-12">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                      activeLightboxItem.type === 'Logo'
                        ? 'bg-[#FCD34D]/15 text-[#FCD34D] border-[#FCD34D]/35'
                        : 'bg-[#2563EB]/20 text-[#93C5FD] border-[#2563EB]/40'
                    }`}
                  >
                    {activeLightboxItem.type}
                  </span>
                  <span className="font-mono text-xs text-white/50">
                    {lightboxIndex + 1} / {lightboxList.length}
                  </span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-wider text-[#60A5FA] mb-1.5">
                  {activeLightboxItem.format} • {activeLightboxItem.client}
                </p>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight mb-3">
                  {activeLightboxItem.title}
                </h3>

                <p className="text-sm text-white/75 leading-relaxed">
                  {activeLightboxItem.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const selectedTitle = activeLightboxItem.title;
                    setLightboxIndex(null);
                    onSelectProject(
                      'Création graphique',
                      `Bonjour Patrick Digital, je souhaite commander un projet similaire à votre réalisation « ${selectedTitle} ».`
                    );
                  }}
                  className="btn-magnetic w-full relative overflow-hidden group rounded-full bg-[#2563EB] text-white px-5 py-3.5 font-display text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                  />
                  <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-[#0A0B0F] transition-colors">
                    <span>Commander un projet similaire</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>

                {activeCategory !== VISUALS_CATEGORY && (
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(null);
                      openVisualsTab();
                    }}
                    className="w-full py-2.5 rounded-full border border-white/15 text-xs font-mono uppercase tracking-wider text-white/75 hover:text-white hover:border-white/40 transition-colors"
                  >
                    Voir toute la galerie ({AD_VISUALS_AND_LOGOS.length})
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Lecteur Vidéo Cinéma */}
      {activeVideoItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0B0F]/92 backdrop-blur-lg"
          onClick={() => setVideoLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideoItem.title}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-[2rem] bg-[#13161F] border border-white/15 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
          >
            <button
              type="button"
              onClick={() => setVideoLightboxIndex(null)}
              aria-label="Fermer le lecteur vidéo"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0A0B0F]/85 border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-[#0A0B0F] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="lg:col-span-8 relative bg-[#08090D] flex items-center justify-center p-4 sm:p-6 min-h-[300px] max-h-[60vh] lg:max-h-[88vh]">
              <video
                key={activeVideoItem.id}
                src={activeVideoItem.src}
                poster={activeVideoItem.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[54vh] lg:max-h-[80vh] w-auto max-w-full rounded-xl shadow-lg bg-black"
              />

              <button
                type="button"
                onClick={() =>
                  setVideoLightboxIndex(
                    (prev) => (prev - 1 + videoLightboxList.length) % videoLightboxList.length
                  )
                }
                aria-label="Vidéo précédente"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A0B0F]/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setVideoLightboxIndex((prev) => (prev + 1) % videoLightboxList.length)
                }
                aria-label="Vidéo suivante"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A0B0F]/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10 overflow-y-auto">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pr-12">
                  <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#2563EB]/20 text-[#93C5FD] border border-[#2563EB]/40">
                    {activeVideoItem.type}
                  </span>
                  <span className="font-mono text-xs text-white/50">
                    {videoLightboxIndex + 1} / {videoLightboxList.length}
                  </span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-wider text-[#60A5FA] mb-1.5">
                  {activeVideoItem.format} • {activeVideoItem.client}
                </p>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight mb-3">
                  {activeVideoItem.title}
                </h3>

                <p className="text-sm text-white/75 leading-relaxed">
                  {activeVideoItem.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const selectedTitle = activeVideoItem.title;
                    setVideoLightboxIndex(null);
                    onSelectProject(
                      "Création de contenus avec l'IA",
                      `Bonjour Patrick Digital, je souhaite commander une vidéo IA similaire à votre réalisation « ${selectedTitle} ».`
                    );
                  }}
                  className="btn-magnetic w-full relative overflow-hidden group rounded-full bg-[#2563EB] text-white px-5 py-3.5 font-display text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                  />
                  <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-[#0A0B0F] transition-colors">
                    <span>Commander une vidéo similaire</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>

                {activeCategory !== AI_VIDEO_CATEGORY && (
                  <button
                    type="button"
                    onClick={() => {
                      setVideoLightboxIndex(null);
                      openVideosTab();
                    }}
                    className="w-full py-2.5 rounded-full border border-white/15 text-xs font-mono uppercase tracking-wider text-white/75 hover:text-white hover:border-white/40 transition-colors"
                  >
                    Voir les {AI_VIDEO_PROJECTS.length} vidéos IA
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Lightbox Captures Statistiques Campagnes Facebook Ads */}
      {activeCampaignItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0B0F]/92 backdrop-blur-lg"
          onClick={() => setCampaignLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeCampaignItem.title}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-[2rem] bg-[#13161F] border border-white/15 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
          >
            <button
              type="button"
              onClick={() => setCampaignLightboxIndex(null)}
              aria-label="Fermer l'aperçu des résultats"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0A0B0F]/85 border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-[#0A0B0F] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="lg:col-span-8 relative bg-[#08090D] flex items-center justify-center p-4 sm:p-6 min-h-[280px] max-h-[60vh] lg:max-h-[88vh]">
              <img
                src={activeCampaignItem.image}
                alt={`Statistiques Facebook Ads — ${activeCampaignItem.title}`}
                className="max-h-[54vh] lg:max-h-[80vh] w-auto max-w-full object-contain rounded-xl shadow-lg bg-white p-1"
              />

              <button
                type="button"
                onClick={() =>
                  setCampaignLightboxIndex(
                    (prev) => (prev - 1 + CAMPAIGN_RESULTS.length) % CAMPAIGN_RESULTS.length
                  )
                }
                aria-label="Capture précédente"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A0B0F]/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setCampaignLightboxIndex((prev) => (prev + 1) % CAMPAIGN_RESULTS.length)
                }
                aria-label="Capture suivante"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A0B0F]/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10 overflow-y-auto">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pr-12">
                  <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#25D366]/15 text-[#86EFAC] border border-[#25D366]/35">
                    Résultats Meta Ads
                  </span>
                  <span className="font-mono text-xs text-white/50">
                    {campaignLightboxIndex + 1} / {CAMPAIGN_RESULTS.length}
                  </span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-wider text-[#60A5FA] mb-1.5">
                  {activeCampaignItem.metric}
                </p>
                <p className="font-mono text-[11px] text-white/60 mb-3">
                  Budget investi : {activeCampaignItem.budget}
                </p>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight mb-3">
                  {activeCampaignItem.title}
                </h3>

                <p className="text-sm text-white/75 leading-relaxed">
                  {activeCampaignItem.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const selectedTitle = activeCampaignItem.title;
                    setCampaignLightboxIndex(null);
                    onSelectProject(
                      'Publicité digitale',
                      `Bonjour Patrick Digital, j’ai vu vos résultats Facebook Ads (${selectedTitle}) et je souhaite lancer une campagne publicitaire rentable pour mon activité.`
                    );
                  }}
                  className="btn-magnetic w-full relative overflow-hidden group rounded-full bg-[#2563EB] text-white px-5 py-3.5 font-display text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                  />
                  <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-[#0A0B0F] transition-colors">
                    <span>Lancer ma campagne Facebook Ads</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>

                {activeCategory !== CAMPAIGNS_CATEGORY && (
                  <button
                    type="button"
                    onClick={() => {
                      setCampaignLightboxIndex(null);
                      openCampaignsTab();
                    }}
                    className="w-full py-2.5 rounded-full border border-white/15 text-xs font-mono uppercase tracking-wider text-white/75 hover:text-white hover:border-white/40 transition-colors"
                  >
                    Voir les {CAMPAIGN_RESULTS.length} résultats Ads
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
