import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  Sparkles,
  X,
} from 'lucide-react';
import aiStudioImg from '../assets/ai-studio-visual.jpg';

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

const PREVIEW_MOSAIC_ITEMS = [
  AD_VISUALS_AND_LOGOS[0], // Super CAO Lifestyle
  AD_VISUALS_AND_LOGOS[1], // Lenor
  AD_VISUALS_AND_LOGOS[3], // Logo CAO
  AD_VISUALS_AND_LOGOS[7], // Logo La Reine du Kaba
  AD_VISUALS_AND_LOGOS[2], // Hydromur
  AD_VISUALS_AND_LOGOS[12], // Logo Onna
];

const PORTFOLIO_ITEMS = [
  {
    id: 'ad-visuals',
    category: 'Visuels publicitaires',
    title: 'Affiches Publicitaires, Social Ads & Logos',
    description:
      'Direction artistique haute conversion, affiches produits, flyers promotionnels et créations de logos conçus pour marquer les esprits.',
    image: visuelSuperCaoLifestyle,
    serviceKey: 'Création graphique',
    span: 'lg:col-span-7',
  },
  {
    id: 'ai-videos',
    category: "Vidéos créées avec l'IA",
    title: 'Avatars IA & Spots Publicitaires Studio',
    description:
      'Production vidéo assistée par IA : présentateurs virtuels, voix off multilingues et motion design promotionnel.',
    image: aiStudioImg,
    serviceKey: "Création de contenus avec l'IA",
    span: 'lg:col-span-5',
  },
  {
    id: 'ad-campaigns',
    category: 'Campagnes publicitaires',
    title: 'Acquisition Facebook & Instagram Ads',
    description:
      'Structuration d’audiences, A/B testing créatif et pilotage du coût par prospect qualifié vers WhatsApp.',
    image:
      'https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?auto=format&fit=crop&w=1400&q=85',
    serviceKey: 'Publicité digitale',
    span: 'lg:col-span-4',
  },
  {
    id: 'brand-identity',
    category: 'Identités visuelles',
    title: 'Branding, Logos & Chartes Graphiques',
    description:
      'Création d’univers de marque cohérents et mémorables pour entrepreneurs ambitieux et PME en structuration.',
    image:
      'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=1400&q=85',
    serviceKey: 'Création graphique',
    span: 'lg:col-span-4',
  },
  {
    id: 'content-projects',
    category: 'Projets de création de contenus',
    title: 'Écosystèmes Éditoriaux & Social Media',
    description:
      'Calendriers mensuels, carrousels pédagogiques, scripts Reels/TikTok et animation continue des communautés.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
    serviceKey: 'Community Management',
    span: 'lg:col-span-4',
  },
];

const CATEGORIES = [
  'Tout',
  'Visuels publicitaires',
  "Vidéos créées avec l'IA",
  'Campagnes publicitaires',
  'Identités visuelles',
  'Projets de création de contenus',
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

export function PortfolioSection({ onSelectProject }) {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('Tout');
  const [visualSubfilter, setVisualSubfilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    activeCategory === 'Tout'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const filteredVisuals =
    visualSubfilter === 'all'
      ? AD_VISUALS_AND_LOGOS
      : AD_VISUALS_AND_LOGOS.filter((item) => item.type === visualSubfilter);

  const lightboxList =
    activeCategory === 'Visuels publicitaires' ? filteredVisuals : AD_VISUALS_AND_LOGOS;

  const activeLightboxItem =
    lightboxIndex !== null && lightboxList[lightboxIndex] ? lightboxList[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % lightboxList.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + lightboxList.length) % lightboxList.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, lightboxList.length]);

  const openVisualsTab = () => {
    setActiveCategory('Visuels publicitaires');
    setVisualSubfilter('all');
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
              const isVisualsTab = cat === 'Visuels publicitaires';
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-full font-mono text-[11px] transition-all border inline-flex items-center gap-1.5 ${
                    activeCategory === cat
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-white/5 text-white/70 border-white/15 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  {isVisualsTab && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
                        activeCategory === cat
                          ? 'bg-white/20 text-white'
                          : 'bg-[#2563EB]/25 text-[#93C5FD]'
                      }`}
                    >
                      {AD_VISUALS_AND_LOGOS.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {activeCategory === 'Visuels publicitaires' ? (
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
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {visibleItems.map((item) => {
              const isAdVisualsCard = item.id === 'ad-visuals';

              if (isAdVisualsCard) {
                return (
                  <article
                    key={item.id}
                    className={`portfolio-card group relative overflow-hidden rounded-[2rem] bg-[#13161F] border border-white/10 hover:border-[#2563EB]/60 transition-all duration-300 flex flex-col justify-between ${
                      activeCategory === 'Tout' ? item.span : 'lg:col-span-6'
                    }`}
                  >
                    {/* Mosaïque interactive des vrais visuels publicitaires et logos */}
                    <div className="relative h-64 sm:h-72 p-3 sm:p-4 bg-[#0E1118] border-b border-white/10 flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2 shrink-0">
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

              return (
                <article
                  key={item.id}
                  className={`portfolio-card group relative overflow-hidden rounded-[2rem] bg-[#13161F] border border-white/10 hover:border-[#2563EB]/60 transition-all duration-300 flex flex-col justify-between ${
                    activeCategory === 'Tout' ? item.span : 'lg:col-span-6'
                  }`}
                >
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.category} — ${item.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F] via-[#0A0B0F]/35 to-transparent"
                    />
                    <span className="absolute top-5 left-5 font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full bg-[#0A0B0F]/80 backdrop-blur-md border border-white/15 text-[#60A5FA]">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-7 flex flex-col justify-between gap-4 flex-1">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/70 leading-relaxed">{item.description}</p>
                    </div>

                    <div>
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

            {/* Zone image */}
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

            {/* Panneau détails */}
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

                {activeCategory !== 'Visuels publicitaires' && (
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
    </section>
  );
}
