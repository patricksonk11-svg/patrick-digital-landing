import React, { useEffect, useState } from 'react';
import { Maximize2, PenTool, X } from 'lucide-react';
import visuelsFlyersImg from '../assets/tarif-visuels-flyers.jpg';
import { buildServiceWhatsappUrl } from '../data/agencyContent';
import { WhatsAppIcon } from './SocialIcons';

const GRAPHIC_ITEMS = [
  { label: 'Visuel publicitaire', price: 'À partir de 3.000F' },
  { label: 'Flyer publicitaire', price: 'À partir de 5.000F' },
  { label: 'Banderole publicitaire', price: 'À partir de 10.000F' },
  { label: 'Roll Up', price: 'À partir de 10.000F' },
  { label: 'Dépliant 6 faces', price: 'À partir de 15.000F' },
  { label: 'Logo professionnel', price: 'À partir de 50.000F' },
];

export function GraphicDesignPricing({ onRequestService }) {
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  return (
    <div id="tarifs-graphiques" className="scroll-mt-28 mt-16 sm:mt-20 pt-14 border-t border-black/10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-mono text-xs uppercase tracking-widest mb-4">
            <PenTool className="w-3.5 h-3.5" />
            Création Graphique // Tarifs
          </span>
          <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0A0B0F] leading-[1.1]">
            Tarifs de conception de{' '}
            <span className="font-serif italic font-semibold text-[#2563EB]">
              visuels &amp; flyers publicitaires.
            </span>
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[#0A0B0F]/75 leading-relaxed">
            Des designs modernes et percutants pour valoriser votre image, attirer plus de clients et booster vos résultats : visuels réseaux sociaux, flyers, supports print et logos professionnels.
          </p>
        </div>
      </div>

      <div className="rounded-[2rem] bg-white border border-black/10 overflow-hidden shadow-[0_24px_60px_-28px_rgba(10,11,15,0.14)] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 bg-[#F8FAFC] p-5 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-black/10">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-semibold">
              Grille Officielle • Dès 3.000F
            </span>
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Agrandir le tarif Création Graphique"
              className="w-8 h-8 rounded-full bg-[#0A0B0F]/5 hover:bg-[#2563EB] text-[#0A0B0F] hover:text-white flex items-center justify-center transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label="Ouvrir l'aperçu complet des tarifs Création Graphique"
            className="block w-full aspect-[4/5] overflow-hidden rounded-2xl bg-white cursor-zoom-in focus:outline-none"
          >
            <img
              src={visuelsFlyersImg}
              alt="Tarifs de conception de visuels et flyers publicitaires Patrick Digital"
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </button>
        </div>

        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#2563EB]">
              SUPPORTS PRINT &amp; DIGITAL
            </span>
            <h4 className="font-display text-2xl font-bold tracking-tight text-[#0A0B0F] mt-1 mb-5">
              Tarifs indicatifs par format de création graphique
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {GRAPHIC_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-2xl bg-[#F8FAFC] border border-black/10 flex flex-col justify-between gap-1"
                >
                  <span className="font-display font-bold text-sm text-[#0A0B0F]">{item.label}</span>
                  <span className="font-mono text-xs font-semibold text-[#2563EB]">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildServiceWhatsappUrl(
                'Bonjour Patrick Digital, je souhaite commander un visuel publicitaire, flyer ou logo professionnel.',
                'creation-graphique'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic relative overflow-hidden group rounded-full bg-[#25D366] text-white px-6 py-3.5 font-display font-semibold text-sm inline-flex items-center gap-2 shadow-md"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#128C7E] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
              />
              <span className="relative z-10 inline-flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Commander sur WhatsApp</span>
              </span>
            </a>

            <button
              type="button"
              onClick={() =>
                onRequestService(
                  'Création graphique',
                  'Je souhaite obtenir un devis pour une création graphique (visuel publicitaire, flyer, support ou logo).'
                )
              }
              className="rounded-full border border-black/15 px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-[#0A0B0F]/80 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
            >
              Demander un devis
            </button>
          </div>
        </div>
      </div>

      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0B0F]/85 backdrop-blur-md"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu complet Création Graphique"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-[2rem] bg-white p-4 sm:p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Fermer l'aperçu"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0A0B0F] text-white flex items-center justify-center hover:bg-[#2563EB] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={visuelsFlyersImg}
              alt="Tarifs de conception de visuels et flyers publicitaires Patrick Digital"
              className="w-full h-auto max-h-[75vh] object-contain rounded-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
              <span className="font-display font-bold text-base text-[#0A0B0F]">
                Création Graphique — Visuels &amp; Flyers Publicitaires
              </span>
              <a
                href={buildServiceWhatsappUrl(
                  'Bonjour Patrick Digital, je souhaite commander un visuel ou flyer publicitaire.',
                  'creation-graphique'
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

