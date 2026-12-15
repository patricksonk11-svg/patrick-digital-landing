import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { AGENCY_CONFIG, SERVICES, buildWhatsappUrl } from '../data/agencyContent';
import { SocialIconLinks, WhatsAppIcon } from './SocialIcons';

export function ContactSection({ preselectedService, preselectedNeed }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || SERVICES[0].title);
  const [need, setNeed] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedNeed) {
      setNeed(preselectedNeed);
    }
  }, [preselectedNeed]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappBriefUrl = buildWhatsappUrl(
    `Bonjour Patrick Digital,\nNom : ${name || 'Prospect'}\nTéléphone : ${phone || 'Non précisé'}\nService : ${service}\nBesoin : ${need || 'Je souhaite un accompagnement digital.'}`
  );

  return (
    <section id="contact" className="py-24 md:py-32 px-6 sm:px-10 md:px-14 bg-[#F8FAFC] text-[#0A0B0F]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Colonne gauche : Coordonnées, Yaoundé, WhatsApp direct & Réseaux */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-mono text-xs uppercase tracking-widest mb-4">
                Contact &amp; Devis
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08] mb-4">
                Parlons de votre{' '}
                <span className="font-serif italic font-semibold text-[#2563EB]">
                  croissance digitale.
                </span>
              </h2>
              <p className="text-base text-[#0A0B0F]/70 leading-relaxed">
                Décrivez votre besoin via le formulaire ou démarrez une conversation directe avec notre équipe sur WhatsApp.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-5 rounded-[1.5rem] bg-white border border-black/10">
                <div className="w-11 h-11 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#0A0B0F]/55">
                    Localisation &amp; WhatsApp
                  </p>
                  <p className="font-display font-semibold text-base text-[#0A0B0F]">
                    {AGENCY_CONFIG.location}
                  </p>
                  <p className="font-mono text-xs text-[#128C7E] font-semibold mt-1">
                    WhatsApp : {AGENCY_CONFIG.whatsappDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-[1.5rem] bg-white border border-black/10">
                <div className="w-11 h-11 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#0A0B0F]/55">
                    Adresse e-mail
                  </p>
                  <a
                    href={`mailto:${AGENCY_CONFIG.email}`}
                    className="font-display font-semibold text-base text-[#0A0B0F] hover:text-[#2563EB] transition-colors"
                  >
                    {AGENCY_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            <div>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-magnetic relative overflow-hidden group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] text-white px-7 py-4 font-display font-semibold text-sm shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#128C7E] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                />
                <span className="relative z-10 inline-flex items-center gap-2.5">
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Contactez-nous sur WhatsApp</span>
                </span>
              </a>
            </div>

            <div className="pt-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#0A0B0F]/55 mb-3">
                Réseaux sociaux officiels
              </p>
              <SocialIconLinks darkSurface={false} />
            </div>
          </div>

          {/* Colonne droite : Formulaire de contact complet */}
          <div className="lg:col-span-7 bg-white border border-black/10 rounded-[2rem] p-7 sm:p-10 shadow-[0_24px_60px_-28px_rgba(10,11,15,0.14)]">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#2563EB]">
                    FORMULAIRE DE DEMANDE
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight mt-1">
                    Démarrez votre projet avec Patrick Digital
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#0A0B0F]/65 mb-1.5"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom ou entreprise"
                      className="w-full rounded-2xl bg-[#F8FAFC] border border-black/10 px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#0A0B0F]/65 mb-1.5"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#0A0B0F]/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-phone"
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+237 6XX XX XX XX"
                        className="w-full rounded-2xl bg-[#F8FAFC] border border-black/10 pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#0A0B0F]/65 mb-1.5"
                    >
                      Adresse e-mail *
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@entreprise.com"
                      className="w-full rounded-2xl bg-[#F8FAFC] border border-black/10 px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#0A0B0F]/65 mb-1.5"
                    >
                      Service concerné
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-2xl bg-[#F8FAFC] border border-black/10 px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-need"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#0A0B0F]/65 mb-1.5"
                  >
                    Description du besoin *
                  </label>
                  <textarea
                    id="contact-need"
                    required
                    rows={4}
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                    placeholder="Décrivez votre objectif : création de contenus IA, campagne Facebook/Instagram Ads, formation ChatGPT, identité visuelle..."
                    className="w-full rounded-2xl bg-[#F8FAFC] border border-black/10 px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-magnetic relative overflow-hidden group w-full rounded-full bg-[#0A0B0F] text-white font-display font-semibold py-4 px-6 flex items-center justify-center gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#2563EB] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                  />
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>Envoyer ma demande</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </form>
            ) : (
              <div className="py-10 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#2563EB]">
                    DEMANDE ENREGISTRÉE
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    Merci {name || 'pour votre message'}.
                  </h3>
                  <p className="text-sm text-[#0A0B0F]/70 max-w-md mx-auto leading-relaxed">
                    Votre demande concernant <strong>{service}</strong> est prête. Vous pouvez également l&apos;envoyer instantanément sur notre WhatsApp pour une réponse immédiate.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappBriefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-magnetic relative overflow-hidden group rounded-full bg-[#25D366] text-white px-6 py-3.5 font-display text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#128C7E] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                    />
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Envoyer sur WhatsApp</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setNeed('');
                    }}
                    className="rounded-full border border-black/15 px-6 py-3.5 font-display text-sm font-medium text-[#0A0B0F] hover:border-[#2563EB]"
                  >
                    Nouveau message
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

