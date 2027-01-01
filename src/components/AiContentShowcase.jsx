import React, { useEffect, useState } from 'react';
import { Clapperboard, Maximize2, Mic, Music, Sparkles, UserCheck, X } from 'lucide-react';
import videoIaImg from '../assets/tarif-video-ia.jpg';
import motionDesignImg from '../assets/tarif-motion-design.jpg';
import musiquePersoImg from '../assets/tarif-musique-perso.jpg';
import { buildServiceWhatsappUrl } from '../data/agencyContent';
import { WhatsAppIcon } from './SocialIcons';

const AI_CONTENT_TYPES = [
  {
    id: 'ai-videos-avatars',
    badge: 'Vidéos & Avatars IA • Dès 5.000F',
    title: 'Vidéos publicitaires & Création d’avatars IA',
    description:
      'Production de vidéos promotionnelles (produits, services, style UGC) et création d’avatars IA réalistes qui présentent votre marque face caméra.',
    image: videoIaImg,
    alt: 'Création de vidéo publicitaire et avatars avec l’IA Patrick Digital',
    icon: UserCheck,
    offerSlug: 'video-ia',
    whatsappTopic: 'la création de vidéos publicitaires et d’avatars IA',
  },
  {
    id: 'motion-design',
    badge: 'Motion Design • 20.000 à 60.000 FCFA',
    title: 'Vidéos publicitaires en style Motion Design',
    description:
      'Vidéos animées dynamiques avec textes animés, transitions modernes, effets visuels et storytelling sur mesure (formules Starter à Signature).',
    image: motionDesignImg,
    alt: 'Création de vidéos Motion Design Patrick Digital (Starter à Signature)',
    icon: Clapperboard,
    offerSlug: 'motion-design',
    whatsappTopic: 'une vidéo publicitaire en style Motion Design',
  },
  {
    id: 'ai-voiceover',
    badge: 'Spots & Voix Off IA',
    title: 'Voix off & Génération de voix pour spots publicitaires',
    description:
      'Création et génération de voix off naturelles, chaleureuses et persuasives adaptées aux spots publicitaires, vidéos produits et présentations commerciales.',
    image: videoIaImg,
    alt: 'Génération de voix off IA naturelle et spots publicitaires Patrick Digital',
    icon: Mic,
    offerSlug: 'voix-off-ia',
    whatsappTopic: 'la création et génération de voix off pour un spot publicitaire',
  },
  {
    id: 'custom-music',
    badge: 'Événements • Dès 2.500F',
    title: 'Musique personnalisée pour tout type d’événements',
    description:
      'Composition de chansons uniques et sur mesure pour mariage, anniversaire, demande en mariage, déclaration d’amour, pardon ou hommage.',
    image: musiquePersoImg,
    alt: 'Création de musique personnalisée pour événements Patrick Digital',
    icon: Music,
    offerSlug: 'musique-personnalisee',
    whatsappTopic: 'la création d’une musique personnalisée pour un événement',
  },
];

export function AiContentShowcase({ onRequestService }) {
  const [zoomedItem, setZoomedItem] = useState(null);

  useEffect(() => {
    if (!zoomedItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedItem]);

  return (
    <div id="creation-ia" className="scroll-mt-28 mt-16 sm:mt-20 pt-14 border-t border-black/10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-mono text-xs uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Création de contenus avec l&apos;IA
          </span>
          <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0A0B0F] leading-[1.1]">
            Nos formats vidéo, voix off &amp; musique{' '}
            <span className="font-serif italic font-semibold text-[#2563EB]">
              propulsés par l&apos;IA.
            </span>
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[#0A0B0F]/75 leading-relaxed">
            Vidéos publicitaires, avatars IA, animations motion design, voix off pour spots publicitaires et musiques personnalisées pour vos moments précieux.
          </p>
        </div>

        <p className="font-mono text-xs text-[#0A0B0F]/60 uppercase tracking-wider shrink-0">
          CLIQUEZ SUR UN VISUEL POUR AFFICHER LA GRILLE COMPLÈTE
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {AI_CONTENT_TYPES.map((item) => {
          const IconComponent = item.icon;
          return (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-[2rem] bg-white border border-black/10 overflow-hidden shadow-[0_20px_50px_-24px_rgba(10,11,15,0.14)] hover:border-[#2563EB]/45 transition-[border-color,box-shadow] duration-300"
            >
              <div>
                <div className="px-6 pt-5 pb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-semibold">
                    <IconComponent className="w-3 h-3" />
                    {item.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomedItem(item)}
                    aria-label={`Agrandir le visuel : ${item.title}`}
                    className="w-8 h-8 rounded-full bg-[#0A0B0F]/5 hover:bg-[#2563EB] text-[#0A0B0F] hover:text-white flex items-center justify-center transition-colors shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setZoomedItem(item)}
                  aria-label={`Ouvrir l'aperçu complet : ${item.title}`}
                  className="relative block w-full aspect-[4/3] overflow-hidden bg-[#F8FAFC] cursor-zoom-in focus:outline-none"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
              </div>

              <div className="p-6 space-y-4 border-t border-black/10 bg-white flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0A0B0F] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#0A0B0F]/70 leading-relaxed">{item.description}</p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={buildServiceWhatsappUrl(
                      `Bonjour Patrick Digital, je suis intéressé(e) par ${item.whatsappTopic}.`,
                      item.offerSlug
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
                      <span>Commander sur WhatsApp</span>
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onRequestService(
                        "Création de contenus avec l'IA",
                        `Je souhaite commander : ${item.title}.`
                      )
                    }
                    className="rounded-full border border-black/15 px-4 py-3 font-mono text-[11px] text-[#0A0B0F]/80 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                  >
                    Devis
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {zoomedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0B0F]/85 backdrop-blur-md"
          onClick={() => setZoomedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Aperçu complet : ${zoomedItem.title}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-[2rem] bg-white p-4 sm:p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomedItem(null)}
              aria-label="Fermer l'aperçu"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0A0B0F] text-white flex items-center justify-center hover:bg-[#2563EB] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={zoomedItem.image}
              alt={zoomedItem.alt}
              className="w-full h-auto max-h-[75vh] object-contain rounded-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
              <span className="font-display font-bold text-base text-[#0A0B0F]">
                {zoomedItem.title}
              </span>
              <a
                href={buildServiceWhatsappUrl(
                  `Bonjour Patrick Digital, je suis intéressé(e) par ${zoomedItem.whatsappTopic}.`,
                  zoomedItem.offerSlug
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
