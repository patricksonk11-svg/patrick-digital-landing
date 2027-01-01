import React, { useEffect, useState } from 'react';
import { ArrowRight, Maximize2, SlidersHorizontal, X } from 'lucide-react';
import flyer1Usd from '../assets/tarif-fb-1usd.jpg';
import flyer2Usd from '../assets/tarif-fb-2usd.jpg';
import flyer5Usd from '../assets/tarif-fb-5usd.jpg';
import { buildServiceWhatsappUrl } from '../data/agencyContent';
import { WhatsAppIcon } from './SocialIcons';

const BASE_FLYERS = [
  {
    id: 'fb-1usd',
    offerSlug: 'facebook-ads-1usd',
    budget: '1 $ / jour',
    badge: 'Tarif de base • Démarrage',
    audience: '1 000 – 2 000 pers. / jour',
    durations: '3 j (4.500F) • 5 j (7.000F) • 7 j (10.000F) • 10 j (14.000F)',
    image: flyer1Usd,
    alt: 'Grille tarifaire Sponsoring Facebook Patrick Digital — Budget 1 dollar par jour (3 à 10 jours)',
  },
  {
    id: 'fb-2usd',
    offerSlug: 'facebook-ads-2usd',
    budget: '2 $ / jour',
    badge: 'Tarif de base • Croissance',
    audience: '2 000 – 4 000 pers. / jour',
    durations: '3 j (9.000F) • 5 j (14.000F) • 7 j (20.000F) • 10 j (28.000F) • 14 j (38.000F)',
    image: flyer2Usd,
    alt: 'Grille tarifaire Sponsoring Facebook Patrick Digital — Budget 2 dollars par jour (3 à 14 jours)',
    featured: true,
  },
  {
    id: 'fb-5usd',
    offerSlug: 'facebook-ads-5usd',
    budget: '5 $ / jour',
    badge: 'Tarif de base • Accélération',
    audience: '5 000 – 10 000 pers. / jour',
    durations: '3 j (22.000F) • 5 j (37.000F) • 7 j (50.000F) • 10 j (74.000F) • 30 j (220.000F)',
    image: flyer5Usd,
    alt: 'Grille tarifaire Sponsoring Facebook Patrick Digital — Budget 5 dollars par jour (3 à 30 jours)',
  },
];

const CUSTOM_BUDGETS = ['10 $ / jour', '20 $ / jour', '50 $ / jour', '100 $ / jour et +'];

export function FacebookAdsPricing({ onSelectBudget }) {
  const [zoomedFlyer, setZoomedFlyer] = useState(null);
  const [selectedCustomBudget, setSelectedCustomBudget] = useState(CUSTOM_BUDGETS[0]);

  useEffect(() => {
    if (!zoomedFlyer) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedFlyer(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedFlyer]);

  return (
    <div id="tarifs-facebook" className="scroll-mt-28 mt-16 sm:mt-20 pt-14 border-t border-black/10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-mono text-xs uppercase tracking-widest mb-4">
            Publicité Digitale // Sponsoring Facebook Ads
          </span>
          <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0A0B0F] leading-[1.1]">
            Nos tarifs de base{' '}
            <span className="font-serif italic font-semibold text-[#2563EB]">
              Sponsoring Facebook.
            </span>
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[#0A0B0F]/75 leading-relaxed">
            Démarrez facilement avec nos forfaits de base de <strong>1 $/jour à 5 $/jour</strong>. Ce ne sont que des paliers d&apos;entrée : selon vos objectifs de visibilité et de ventes, vous pouvez investir{' '}
            <strong>10 $/jour, 50 $/jour ou davantage</strong> en toute flexibilité.
          </p>
        </div>

        <p className="font-mono text-xs text-[#0A0B0F]/60 uppercase tracking-wider shrink-0">
          CLIQUEZ SUR UN VISUEL POUR L&apos;AGRANDIR
        </p>
      </div>

      {/* Grille des 3 visuels officiels 1$, 2$, 5$ / jour */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BASE_FLYERS.map((flyer) => (
          <article
            key={flyer.id}
            className={`group flex flex-col justify-between rounded-[2rem] bg-white border overflow-hidden shadow-[0_20px_50px_-24px_rgba(10,11,15,0.14)] transition-[border-color,box-shadow] duration-300 ${
              flyer.featured
                ? 'border-[#2563EB]/50 ring-2 ring-[#2563EB]/15'
                : 'border-black/10 hover:border-[#2563EB]/45'
            }`}
          >
            <div>
              <div className="px-6 pt-5 pb-4 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-semibold">
                  {flyer.badge}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-display font-extrabold text-lg text-[#0A0B0F]">
                    {flyer.budget}
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomedFlyer(flyer)}
                    aria-label={`Agrandir le tarif ${flyer.budget}`}
                    className="w-8 h-8 rounded-full bg-[#0A0B0F]/5 hover:bg-[#2563EB] text-[#0A0B0F] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setZoomedFlyer(flyer)}
                aria-label={`Ouvrir l'aperçu du tarif ${flyer.budget}`}
                className="relative block w-full aspect-square overflow-hidden bg-[#F8FAFC] cursor-zoom-in focus:outline-none"
              >
                <img
                  src={flyer.image}
                  alt={flyer.alt}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
            </div>

            <div className="p-6 space-y-4 border-t border-black/10 bg-white">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#2563EB] font-semibold">
                  Audience estimée : {flyer.audience}
                </p>
                <p className="text-xs text-[#0A0B0F]/65 mt-1 leading-relaxed">{flyer.durations}</p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildServiceWhatsappUrl(
                    `Bonjour Patrick Digital, je souhaite commander une campagne Sponsoring Facebook au tarif de base ${flyer.budget}.`,
                    flyer.offerSlug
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
                    <span>Commander ({flyer.budget})</span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => onSelectBudget(flyer.budget)}
                  className="rounded-full border border-black/15 px-4 py-3 font-mono text-[11px] text-[#0A0B0F]/80 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                >
                  Devis
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Encadré Budgets Supérieurs & Personnalisés (10$, 50$, etc.) */}
      <div className="mt-8 rounded-[2rem] bg-[#0A0B0F] text-white p-7 sm:p-9 border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#60A5FA]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Budgets Supérieurs &amp; Campagnes Sur Mesure</span>
          </div>
          <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
            Besoin d&apos;aller au-delà de 5 $/jour ? Passez à 10 $, 50 $/jour ou plus.
          </h4>
          <p className="text-sm text-white/70 leading-relaxed">
            Les visuels ci-dessus constituent uniquement nos tarifs de base. Vous choisissez librement votre budget publicitaire quotidien pour toucher une audience nationale ou internationale à plus grande échelle.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4 shrink-0">
          <div className="flex flex-wrap gap-2">
            {CUSTOM_BUDGETS.map((budget) => (
              <button
                key={budget}
                type="button"
                onClick={() => setSelectedCustomBudget(budget)}
                className={`px-3.5 py-2 rounded-full font-mono text-xs transition-all border ${
                  selectedCustomBudget === budget
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white/5 text-white/75 border-white/15 hover:border-white/40'
                }`}
              >
                {budget}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={buildServiceWhatsappUrl(
                `Bonjour Patrick Digital, je souhaite lancer une campagne Facebook Ads avec un budget personnalisé de ${selectedCustomBudget}.`,
                'facebook-ads-sur-mesure'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic relative overflow-hidden group rounded-full bg-[#25D366] text-white px-5 py-3 font-display font-semibold text-xs sm:text-sm inline-flex items-center gap-2"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#128C7E] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
              />
              <span className="relative z-10 inline-flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Lancer à {selectedCustomBudget}</span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => onSelectBudget(selectedCustomBudget)}
              className="rounded-full border border-white/25 px-5 py-3 font-display font-semibold text-xs sm:text-sm text-white hover:border-[#60A5FA] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Via le formulaire</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox pour consulter le visuel tarifaire en grand */}
      {zoomedFlyer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0B0F]/85 backdrop-blur-md"
          onClick={() => setZoomedFlyer(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Aperçu complet ${zoomedFlyer.budget}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-[2rem] bg-white p-4 sm:p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomedFlyer(null)}
              aria-label="Fermer l'aperçu"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0A0B0F] text-white flex items-center justify-center hover:bg-[#2563EB] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={zoomedFlyer.image}
              alt={zoomedFlyer.alt}
              className="w-full h-auto max-h-[75vh] object-contain rounded-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
              <span className="font-display font-bold text-base text-[#0A0B0F]">
                Sponsoring Facebook — {zoomedFlyer.budget} ({zoomedFlyer.audience})
              </span>
              <a
                href={buildServiceWhatsappUrl(
                  `Bonjour Patrick Digital, je souhaite commander la campagne Sponsoring Facebook au tarif ${zoomedFlyer.budget}.`,
                  zoomedFlyer.offerSlug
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
