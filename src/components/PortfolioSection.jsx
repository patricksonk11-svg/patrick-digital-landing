import React, { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import aiStudioImg from '../assets/ai-studio-visual.jpg';
import brandingImg from '../assets/branding-showcase.jpg';

const PORTFOLIO_ITEMS = [
  {
    id: 'ad-visuals',
    category: 'Visuels publicitaires',
    title: 'Campagne Affiches & Formats Social Ads',
    description:
      'Direction artistique haute conversion, déclinaisons multiformats et accroches visuelles conçues pour stopper le scroll.',
    image: brandingImg,
    serviceKey: 'Création graphique',
    span: 'lg:col-span-7',
  },
  {
    id: 'ai-videos',
    category: 'Vidéos créées avec l\'IA',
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
    image: 'https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?auto=format&fit=crop&w=1400&q=85',
    serviceKey: 'Publicité digitale',
    span: 'lg:col-span-4',
  },
  {
    id: 'brand-identity',
    category: 'Identités visuelles',
    title: 'Branding, Logos & Chartes Graphiques',
    description:
      'Création d’univers de marque cohérents et mémorables pour entrepreneurs ambitieux et PME en structuration.',
    image: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=1400&q=85',
    serviceKey: 'Création graphique',
    span: 'lg:col-span-4',
  },
  {
    id: 'content-projects',
    category: 'Projets de création de contenus',
    title: 'Écosystèmes Éditoriaux & Social Media',
    description:
      'Calendriers mensuels, carrousels pédagogiques, scripts Reels/TikTok et animation continue des communautés.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
    serviceKey: 'Community Management',
    span: 'lg:col-span-4',
  },
];

const CATEGORIES = [
  'Tout',
  'Visuels publicitaires',
  'Vidéos créées avec l\'IA',
  'Campagnes publicitaires',
  'Identités visuelles',
  'Projets de création de contenus',
];

export function PortfolioSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('Tout');

  const visibleItems =
    activeCategory === 'Tout'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="realisations" className="py-24 md:py-32 px-6 sm:px-10 md:px-14 bg-[#0A0B0F] text-white">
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
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-full font-mono text-[11px] transition-all border ${
                  activeCategory === cat
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white/5 text-white/70 border-white/15 hover:border-white/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className={`portfolio-card group relative overflow-hidden rounded-[2rem] bg-[#13161F] border border-white/10 hover:border-[#2563EB]/60 transition-all duration-300 ${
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

              <div className="p-7 flex flex-col justify-between gap-4">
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
          ))}
        </div>
      </div>
    </section>
  );
}

