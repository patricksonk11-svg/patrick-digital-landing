import React, { useEffect, useState } from 'react';
import { Maximize2, Users, X } from 'lucide-react';
import packStarterImg from '../assets/cm-pack-starter.jpg';
import packBusinessImg from '../assets/cm-pack-business.jpg';
import packPremiumImg from '../assets/cm-pack-premium.jpg';
import { buildServiceWhatsappUrl } from '../data/agencyContent';
import { WhatsAppIcon } from './SocialIcons';

const CM_PACKS = [
  {
    id: 'cm-starter',
    offerSlug: 'cm-pack-starter',
    name: 'Pack Starter',
    price: '40.000F / mois',
    badge: 'Budget Pub inclus : 10.000F',
    summary:
      '4 publications/sem • 1 visuel pro/sem • Modération des commentaires • Gestion des campagnes publicitaires.',
    image: packStarterImg,
    alt: 'Pack Starter Community Management Patrick Digital — 40.000F par mois avec 10.000F de budget pub inclus',
  },
  {
    id: 'cm-business',
    offerSlug: 'cm-pack-business',
    name: 'Pack Business',
    price: '70.000F / mois',
    badge: 'Budget Pub inclus : 20.000F',
    summary:
      '7 publications/sem • 2 visuels pro/sem • Modération • Gestion stratégique Ads • Reporting mensuel détaillé.',
    image: packBusinessImg,
    alt: 'Pack Business Community Management Patrick Digital — 70.000F par mois avec 20.000F de budget pub inclus',
    featured: true,
  },
  {
    id: 'cm-premium',
    offerSlug: 'cm-pack-premium',
    name: 'Pack Premium',
    price: '130.000F / mois',
    badge: 'Budget Pub inclus : 40.000F',
    summary:
      '14 publications/sem • 3 visuels pro/sem • 2 vidéos montées/sem • Gestion avancée Ads • Reporting complet.',
    image: packPremiumImg,
    alt: 'Pack Premium Community Management Patrick Digital — 130.000F par mois avec 40.000F de budget pub inclus',
  },
];

export function CommunityManagementPacks({ onSelectPack }) {
  const [zoomedPack, setZoomedPack] = useState(null);

  useEffect(() => {
    if (!zoomedPack) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedPack(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedPack]);

  return (
    <div id="packs-community" className="scroll-mt-28 mt-16 sm:mt-20 pt-14 border-t border-black/10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-mono text-xs uppercase tracking-widest mb-4">
            <Users className="w-3.5 h-3.5" />
            Community Management // Packs de Gestion
          </span>
          <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0A0B0F] leading-[1.1]">
            Nos packs de gestion{' '}
            <span className="font-serif italic font-semibold text-[#2563EB]">
              Community Management.
            </span>
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[#0A0B0F]/75 leading-relaxed">
            Confiez la gestion de vos pages Facebook et réseaux sociaux à notre équipe : création de visuels et vidéos, modération, campagnes publicitaires avec budget inclus et reporting mensuel.
          </p>
        </div>

        <p className="font-mono text-xs text-[#0A0B0F]/60 uppercase tracking-wider shrink-0">
          CLIQUEZ SUR UN PACK POUR L&apos;AGRANDIR
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CM_PACKS.map((pack) => (
          <article
            key={pack.id}
            className={`group flex flex-col justify-between rounded-[2rem] bg-white border overflow-hidden shadow-[0_20px_50px_-24px_rgba(10,11,15,0.14)] transition-[border-color,box-shadow] duration-300 ${
              pack.featured
                ? 'border-[#2563EB]/50 ring-2 ring-[#2563EB]/15'
                : 'border-black/10 hover:border-[#2563EB]/45'
            }`}
          >
            <div>
              <div className="px-6 pt-5 pb-4 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-semibold">
                  {pack.name}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-display font-extrabold text-base text-[#0A0B0F]">
                    {pack.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomedPack(pack)}
                    aria-label={`Agrandir le ${pack.name}`}
                    className="w-8 h-8 rounded-full bg-[#0A0B0F]/5 hover:bg-[#2563EB] text-[#0A0B0F] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setZoomedPack(pack)}
                aria-label={`Ouvrir l'aperçu complet : ${pack.name}`}
                className="relative block w-full aspect-square overflow-hidden bg-[#F8FAFC] cursor-zoom-in focus:outline-none"
              >
                <img
                  src={pack.image}
                  alt={pack.alt}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
            </div>

            <div className="p-6 space-y-4 border-t border-black/10 bg-white">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#2563EB] font-semibold">
                  {pack.badge}
                </p>
                <p className="text-xs text-[#0A0B0F]/65 mt-1 leading-relaxed">{pack.summary}</p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildServiceWhatsappUrl(
                    `Bonjour Patrick Digital, je souhaite souscrire au ${pack.name} de Community Management (${pack.price}).`,
                    pack.offerSlug
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-magnetic relative overflow-hidden group/btn flex-1 rounded-full bg-[#25D366] text-white px-4 py-3 font-display font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#128C7E] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-magnetic"
                  />
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Commander ({pack.name})</span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => onSelectPack(`${pack.name} (${pack.price})`)}
                  className="rounded-full border border-black/15 px-4 py-3 font-mono text-[11px] text-[#0A0B0F]/80 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                >
                  Devis
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {zoomedPack && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0B0F]/85 backdrop-blur-md"
          onClick={() => setZoomedPack(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Aperçu complet ${zoomedPack.name}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-[2rem] bg-white p-4 sm:p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomedPack(null)}
              aria-label="Fermer l'aperçu"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0A0B0F] text-white flex items-center justify-center hover:bg-[#2563EB] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={zoomedPack.image}
              alt={zoomedPack.alt}
              className="w-full h-auto max-h-[75vh] object-contain rounded-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
              <span className="font-display font-bold text-base text-[#0A0B0F]">
                Community Management — {zoomedPack.name} ({zoomedPack.price})
              </span>
              <a
                href={buildServiceWhatsappUrl(
                  `Bonjour Patrick Digital, je souhaite souscrire au ${zoomedPack.name} de Community Management (${zoomedPack.price}).`,
                  zoomedPack.offerSlug
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white px-5 py-2.5 font-display font-semibold text-xs inline-flex items-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Commander sur WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

