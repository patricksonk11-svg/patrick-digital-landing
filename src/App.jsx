import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  GraduationCap,
  MapPin,
  Megaphone,
  Menu,
  PenTool,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import heroPhoto from './assets/patrick-digital-hero.jpg';
import aboutPhoto from './assets/patrick-about.jpg';
import formationCmIaImg from './assets/formation-cm-ia-2027.jpg';
import { InteractiveArtifactsGrid } from './components/InteractiveArtifacts';
import { AiContentShowcase } from './components/AiContentShowcase';
import { GraphicDesignPricing } from './components/GraphicDesignPricing';
import { CommunityManagementPacks } from './components/CommunityManagementPacks';
import { FacebookAdsPricing } from './components/FacebookAdsPricing';
import { PortfolioSection } from './components/PortfolioSection';
import { ContactSection } from './components/ContactSection';
import { SocialIconLinks, WhatsAppIcon } from './components/SocialIcons';
import {
  AGENCY_ADVANTAGES,
  AGENCY_CONFIG,
  ONLINE_TRAINING_SHOP,
  SERVICES,
  TESTIMONIAL_SLOTS,
  UPCOMING_ONSITE_TRAINING,
  buildWhatsappUrl,
} from './data/agencyContent';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: 'À propos', href: '#apropos' },
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Formations', href: '#formations' },
  { label: 'Contact', href: '#contact' },
];

const SERVICE_ICONS = {
  Sparkles,
  Users,
  Megaphone,
  GraduationCap,
  PenTool,
  TrendingUp,
};

function PatrickLogo({ light = true, compactMobile = false }) {
  return (
    <span
      className={`inline-flex items-center select-none min-w-0 ${
        compactMobile ? 'gap-1.5 sm:gap-2.5' : 'gap-2.5'
      }`}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${compactMobile ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-8 h-8'}`}
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={light ? '#0A0B0F' : '#FFFFFF'}
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <path d="M9.5 26L18 9.5L26.5 26H22.2L18 17.5L13.8 26H9.5Z" fill="#2563EB" />
        <circle cx="18" cy="24.5" r="2" fill={light ? '#FFFFFF' : '#0A0B0F'} />
      </svg>
      <span className="flex flex-col leading-none min-w-0">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
            compactMobile ? 'text-[12.5px] sm:text-base' : 'text-sm sm:text-base'
          } ${light ? 'text-white' : 'text-[#0A0B0F]'}`}
        >
          PATRICK <span className="text-[#2563EB]">DIGITAL</span>
        </span>
        <span
          className={`font-mono uppercase mt-0.5 whitespace-nowrap ${
            compactMobile
              ? 'text-[7.5px] sm:text-[9px] tracking-[0.06em] sm:tracking-[0.22em]'
              : 'text-[9px] tracking-[0.22em]'
          } ${light ? 'text-white/60' : 'text-[#0A0B0F]/55'}`}
        >
          {compactMobile ? (
            <>
              <span className="sm:hidden">Yaoundé • Obam</span>
              <span className="hidden sm:inline">Yaoundé • Quartier Obam</span>
            </>
          ) : (
            'Yaoundé • Quartier Obam'
          )}
        </span>
      </span>
    </span>
  );
}

function NoiseOverlay() {
  return (
    <svg
      className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.035]"
      aria-hidden="true"
    >
      <filter id="patrick-noise-filter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="4"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#patrick-noise-filter)" />
    </svg>
  );
}

function Navbar({ isScrolled }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-3.5 sm:top-5 left-1/2 -translate-x-1/2 z-40 w-[95%] sm:w-[94%] max-w-6xl">
      <nav
        aria-label="Navigation principale"
        className={`rounded-full px-3 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4 max-w-full overflow-hidden transition-all duration-500 ${
          isScrolled
            ? 'bg-white/85 backdrop-blur-xl text-[#0A0B0F] border border-black/10 shadow-[0_14px_40px_-14px_rgba(10,11,15,0.2)]'
            : 'bg-[#0A0B0F]/55 backdrop-blur-md text-white border border-white/15'
        }`}
      >
        <a href="#hero" className="nav-link-lift min-w-0 shrink">
          <PatrickLogo light={!isScrolled} compactMobile />
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link-lift text-sm font-medium ${
                isScrolled
                  ? 'text-[#0A0B0F]/80 hover:text-[#2563EB]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic relative overflow-hidden group rounded-full bg-[#25D366] text-white px-2.5 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-sm font-display font-semibold inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shadow-sm"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#128C7E] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
            />
            <span className="relative z-10 inline-flex items-center gap-1 sm:gap-1.5">
              <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>WhatsApp</span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Ouvrir le menu"
            className={`lg:hidden w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full flex items-center justify-center border transition-colors ${
              isScrolled
                ? 'border-black/15 text-[#0A0B0F]'
                : 'border-white/25 text-white'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden mt-2.5 rounded-[1.75rem] bg-white/95 backdrop-blur-xl text-[#0A0B0F] border border-black/10 p-5 shadow-xl flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display font-medium text-base py-2 px-3 rounded-xl hover:bg-[#2563EB]/10 hover:text-[#2563EB]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function TrainingModal({ isOpen, onClose, onEnroll }) {
  if (!isOpen) return null;

  const t = UPCOMING_ONSITE_TRAINING;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0A0B0F]/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="training-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl rounded-[2rem] bg-white text-[#0A0B0F] border border-black/10 shadow-2xl p-6 sm:p-9 max-h-[92vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer les détails et modalités"
          className="nav-link-lift absolute top-5 right-5 w-10 h-10 rounded-full bg-black/5 text-[#0A0B0F] flex items-center justify-center hover:bg-[#0A0B0F] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="font-mono text-[11px] uppercase tracking-widest text-[#2563EB] font-semibold">
          PATRICK DIGITAL ACADEMY // {t.sectionTag}
        </span>
        <h3
          id="training-modal-title"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-1.5 mb-2 pr-10"
        >
          {t.title}
        </h3>
        <p className="text-sm text-[#0A0B0F]/75 mb-6 leading-relaxed">{t.summary}</p>

        {/* Informations clés : Dates, Horaires, Lieu, Places */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-black/10 space-y-1">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#2563EB] font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              Dates &amp; Durée
            </p>
            <p className="font-display font-bold text-sm text-[#0A0B0F]">{t.dates}</p>
            <p className="text-xs text-[#0A0B0F]/70">{t.rhythm}</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-black/10 space-y-1">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#2563EB] font-semibold">
              <Clock className="w-3.5 h-3.5" />
              Horaires &amp; Capacité
            </p>
            <p className="font-display font-bold text-sm text-[#0A0B0F]">{t.waves}</p>
            <p className="text-xs text-[#0A0B0F]/70">
              {t.capacity} • {t.format}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-black/10 space-y-1">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#2563EB] font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              Lieu de la formation
            </p>
            <p className="text-xs sm:text-sm text-[#0A0B0F]/85 leading-relaxed">{t.location}</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-black/10 space-y-1">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#2563EB] font-semibold">
              <Award className="w-3.5 h-3.5" />
              Formateur &amp; Prérequis
            </p>
            <p className="font-display font-semibold text-xs sm:text-sm text-[#0A0B0F]">
              {t.trainer}
            </p>
            <p className="text-xs text-[#0A0B0F]/70">{t.prerequisites}</p>
          </div>
        </div>

        {/* Tarif & Modalités de paiement */}
        <div className="rounded-2xl bg-[#0A0B0F] text-white p-5 sm:p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/15">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#60A5FA]">
                <CreditCard className="w-3.5 h-3.5" />
                Tarif &amp; Échéancier de paiement
              </p>
              <h4 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                {t.totalPrice}{' '}
                <span className="text-sm font-normal text-white/75">({t.priceNote})</span>
              </h4>
            </div>
            <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#2563EB]/25 text-[#93C5FD] border border-[#2563EB]/40">
              3 tranches après inscription
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
            {t.paymentSchedule.map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10"
              >
                <div>
                  <p className="font-display font-semibold text-sm text-white">{row.step}</p>
                  <p className="text-xs text-white/65">{row.due}</p>
                </div>
                <span className="font-mono font-bold text-sm text-[#FACC15] shrink-0">
                  {row.amount}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs text-white/75 leading-relaxed">
            <strong>Moyens de paiement :</strong> {t.paymentMethods}.
          </p>
        </div>

        {/* Programme des 8 semaines */}
        <div className="mb-6">
          <h4 className="font-display font-bold text-lg text-[#0A0B0F] mb-3">
            Programme complet — Les 8 semaines
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.modules.map((mod) => (
              <div
                key={mod.week}
                className="p-4 rounded-2xl bg-[#F8FAFC] border border-black/10 space-y-1"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#2563EB] font-semibold">
                  {mod.week}
                </span>
                <p className="font-display font-bold text-sm text-[#0A0B0F] leading-snug">
                  {mod.title}
                </p>
                <p className="text-xs text-[#0A0B0F]/70 leading-relaxed">{mod.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Validation & Débouchés */}
        <div className="p-5 rounded-2xl bg-[#2563EB]/5 border border-[#2563EB]/20 mb-6 space-y-2.5">
          <h4 className="font-display font-bold text-base text-[#0A0B0F]">
            Attestation, projet fil rouge &amp; stage pré-emploi
          </h4>
          <ul className="space-y-2">
            {t.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0A0B0F]/80">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="font-mono text-xs text-[#0A0B0F]/65 pt-1">
            Contacts directs : {AGENCY_CONFIG.secondaryPhoneDisplay} | {AGENCY_CONFIG.whatsappDisplay}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onEnroll(
                'Formations IA',
                'Je souhaite m’inscrire à la formation en présentiel Community Management + IA (du 8 février au 3 avril 2027 — 80 000 FCFA payable en tranches).'
              );
            }}
            className="btn-magnetic relative overflow-hidden group rounded-full bg-[#2563EB] text-white px-6 py-3.5 font-display text-sm font-semibold inline-flex items-center gap-2"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#0A0B0F] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
            />
            <span className="relative z-10 inline-flex items-center gap-2">
              <span>S&apos;inscrire via le formulaire</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          <a
            href={buildWhatsappUrl(
              'Bonjour Patrick Digital, je souhaite m’inscrire à la formation en présentiel Community Management + IA (du 8 février au 3 avril 2027, 80 000 FCFA payable en tranches).'
            )}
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
              <span>Réserver sur WhatsApp</span>
            </span>
          </a>

          <a
            href={t.pdfUrl}
            download="Programme_Formation_Community_Management_IA_Patrick_Digital.pdf"
            className="rounded-full border border-black/15 px-5 py-3.5 font-display text-xs sm:text-sm font-semibold text-[#0A0B0F] hover:border-[#2563EB] hover:text-[#2563EB] inline-flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger le programme (PDF)</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const appRef = useRef(null);
  const heroRef = useRef(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [preselectedService, setPreselectedService] = useState(SERVICES[0].title);
  const [preselectedNeed, setPreselectedNeed] = useState('');
  const [trainingModalOpen, setTrainingModalOpen] = useState(false);

  const navigateToContactWithService = (serviceName, customNeed = '') => {
    setPreselectedService(serviceName);
    if (customNeed) {
      setPreselectedNeed(customNeed);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setNavScrolled(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.service-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#services',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.why-card', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#pourquoi',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.testimonial-card', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#temoignages',
          start: 'top 80%',
          once: true,
        },
      });
    }, appRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={appRef} className="relative min-h-screen bg-white text-[#0A0B0F]">
      <NoiseOverlay />
      <Navbar isScrolled={navScrolled} />

      <main>
        {/* 1. SECTION HERO (ACCUEIL) */}
        <section
          id="hero"
          ref={heroRef}
          className="relative h-[100dvh] min-h-[680px] w-full overflow-hidden bg-[#0A0B0F]"
        >
          <img
            src={heroPhoto}
            alt="Équipe Patrick Digital à Yaoundé — agence de communication, marketing digital et création de contenus IA"
            className="absolute inset-0 h-full w-full object-cover object-[55%_25%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F] via-[#0A0B0F]/65 to-[#0A0B0F]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A0B0F]/90 via-[#0A0B0F]/55 to-[#2563EB]/20"
          />

          <div className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-end items-start">
            <div className="hero-reveal inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] uppercase tracking-widest mb-5">
              <MapPin className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
              <span>Yaoundé • Quartier Obam, après Nsam Escale (300m AB Petroleum)</span>
            </div>

            <h1 className="text-white max-w-4xl">
              <span className="hero-reveal block font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.06]">
                Propulsez votre marque avec le marketing digital{' '}
                <span className="font-serif italic font-semibold text-[#60A5FA]">
                  et l&apos;intelligence artificielle.
                </span>
              </span>
            </h1>

            <p className="hero-reveal mt-5 sm:mt-6 max-w-2xl text-sm sm:text-base md:text-lg text-white/85 leading-relaxed">
              Patrick Digital accompagne les entreprises, entrepreneurs et marques dans leur développement digital : création de contenus par IA, publicité ciblée, identité visuelle et stratégies orientées résultats.
            </p>

            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="btn-magnetic relative overflow-hidden group rounded-full bg-[#2563EB] text-white px-7 py-4 font-display font-semibold text-sm sm:text-base shadow-lg inline-flex items-center gap-2"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                />
                <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-[#0A0B0F] transition-colors">
                  <span>Découvrir nos services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-magnetic relative overflow-hidden group rounded-full bg-[#25D366] text-white px-7 py-4 font-display font-semibold text-sm sm:text-base inline-flex items-center gap-2.5 shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#128C7E] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                />
                <span className="relative z-10 inline-flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Contactez-nous sur WhatsApp</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. SECTION À PROPOS */}
        <section id="apropos" className="scroll-mt-24 py-24 md:py-32 px-6 sm:px-10 md:px-14 bg-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-mono text-xs uppercase tracking-widest">
                À propos de l&apos;agence
              </span>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0B0F] leading-[1.08]">
                L&apos;alliance de la{' '}
                <span className="font-serif italic font-semibold text-[#2563EB]">
                  créativité stratégique
                </span>{' '}
                et de l&apos;IA appliquée.
              </h2>

              <p className="text-base sm:text-lg text-[#0A0B0F]/75 leading-relaxed">
                Située à <strong>{AGENCY_CONFIG.location}</strong>, <strong>Patrick Digital</strong> est une agence spécialisée dans la communication digitale, le marketing de performance et les solutions créatives propulsées par l&apos;intelligence artificielle.
              </p>

              <p className="text-base text-[#0A0B0F]/70 leading-relaxed">
                Notre mission est claire : aider les entreprises, entrepreneurs et marques à développer durablement leur visibilité et leurs ventes grâce au digital, en combinant expertise terrain, créativité sur mesure et accompagnement personnalisé.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-black/10">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#2563EB] mb-1">
                    Expertise
                  </p>
                  <p className="font-display font-bold text-sm text-[#0A0B0F]">
                    Marketing &amp; IA
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-black/10">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#2563EB] mb-1">
                    Créativité
                  </p>
                  <p className="font-display font-bold text-sm text-[#0A0B0F]">
                    Contenus Distinctifs
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-black/10">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#2563EB] mb-1">
                    Sur mesure
                  </p>
                  <p className="font-display font-bold text-sm text-[#0A0B0F]">
                    Suivi Personnalisé
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-[2.25rem] overflow-hidden border border-black/10 shadow-[0_30px_80px_-30px_rgba(10,11,15,0.25)] bg-[#0A0B0F]">
                <img
                  src={aboutPhoto}
                  alt="Fondateur de Patrick Digital en veste bleue devant le support de services IA"
                  className="w-full h-[380px] sm:h-[460px] object-cover object-[50%_22%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F] via-[#0A0B0F]/20 to-transparent"
                />
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#60A5FA] mb-1">
                    NOTRE MISSION
                  </p>
                  <p className="font-display font-semibold text-base sm:text-lg leading-snug">
                    Transformer votre présence digitale en levier direct de notoriété et de chiffre d&apos;affaires.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SECTION NOS SERVICES */}
        <section id="services" className="scroll-mt-24 py-24 md:py-32 px-6 sm:px-10 md:px-14 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-mono text-xs uppercase tracking-widest mb-4">
                  Nos Services
                </span>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0B0F] leading-[1.08]">
                  Des solutions complètes pour{' '}
                  <span className="font-serif italic font-semibold text-[#2563EB]">
                    dominer votre marché.
                  </span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#0A0B0F]/65 max-w-md">
                Six pôles d&apos;expertise complémentaires pour concevoir votre image, attirer vos clients et maîtriser l&apos;IA.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => {
                const IconComponent = SERVICE_ICONS[service.icon] || Sparkles;
                return (
                  <article
                    key={service.id}
                    className="service-card group flex flex-col justify-between bg-white border border-black/10 rounded-[2rem] p-7 sm:p-8 shadow-[0_18px_45px_-28px_rgba(10,11,15,0.16)] hover:border-[#2563EB]/45 hover:shadow-[0_28px_60px_-28px_rgba(37,99,235,0.22)] transition-[border-color,box-shadow] duration-300"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-black/5 text-[#0A0B0F]/65">
                          {service.tag}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0B0F] mb-3">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#0A0B0F]/70 leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap pt-1">
                      <button
                        type="button"
                        onClick={() => navigateToContactWithService(service.title)}
                        className="nav-link-lift inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2563EB] font-semibold whitespace-nowrap"
                      >
                        <span>Demander ce service</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </button>

                      {service.anchor && (
                        <a
                          href={service.anchor}
                          className="nav-link-lift font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          {service.anchorLabel}
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <AiContentShowcase onRequestService={navigateToContactWithService} />

            <GraphicDesignPricing onRequestService={navigateToContactWithService} />

            <CommunityManagementPacks
              onSelectPack={(packLabel) =>
                navigateToContactWithService(
                  'Community Management',
                  `Je souhaite souscrire au ${packLabel} de Community Management.`
                )
              }
            />

            <FacebookAdsPricing
              onSelectBudget={(budget) =>
                navigateToContactWithService(
                  'Publicité digitale',
                  `Je souhaite lancer une campagne Sponsoring Facebook avec un budget de ${budget}.`
                )
              }
            />
          </div>
        </section>

        {/* 4. SECTION POURQUOI CHOISIR PATRICK DIGITAL ? */}
        <section id="pourquoi" className="scroll-mt-24 py-24 md:py-32 px-6 sm:px-10 md:px-14 bg-white">
          <div className="max-w-7xl mx-auto space-y-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-mono text-xs uppercase tracking-widest mb-4">
                  <Award className="w-3.5 h-3.5" />
                  Pourquoi choisir Patrick Digital ?
                </span>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0B0F] leading-[1.08]">
                  Cinq engagements concrets,{' '}
                  <span className="font-serif italic font-semibold text-[#2563EB]">
                    orientés résultats.
                  </span>
                </h2>
              </div>
              <p className="font-mono text-xs text-[#0A0B0F]/60 max-w-sm uppercase tracking-wider">
                ACCOMPAGNEMENT PERSONNALISÉ POUR ENTREPRENEURS, PME ET GRANDES ENTREPRISES.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {AGENCY_ADVANTAGES.map((adv) => (
                <div
                  key={adv.number}
                  className="why-card rounded-[1.75rem] bg-[#F8FAFC] border border-black/10 p-6 hover:border-[#2563EB]/45 transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#2563EB]">
                      {adv.number} //
                    </span>
                    <h3 className="font-display font-bold text-base text-[#0A0B0F] mt-2 leading-snug">
                      {adv.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#0A0B0F]/70 leading-relaxed">{adv.detail}</p>
                </div>
              ))}
            </div>

            <InteractiveArtifactsGrid />
          </div>
        </section>

        {/* 5. SECTION NOS RÉALISATIONS */}
        <PortfolioSection onSelectProject={navigateToContactWithService} />

        {/* 6. SECTION NOS FORMATIONS */}
        <section id="formations" className="scroll-mt-24 py-24 md:py-32 px-6 sm:px-10 md:px-14 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="rounded-[2.5rem] bg-[#0A0B0F] text-white overflow-hidden border border-black/15 shadow-[0_32px_90px_-30px_rgba(10,11,15,0.45)] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-7 sm:p-11 md:p-14 flex flex-col justify-between gap-8">
                <div>
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#60A5FA] font-mono text-xs uppercase tracking-widest mb-5">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Nos Formations Pratiques
                  </span>

                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08] mb-5">
                    L&apos;intelligence artificielle est{' '}
                    <span className="font-serif italic font-semibold text-[#60A5FA]">
                      au cœur de nos formations.
                    </span>
                  </h2>

                  <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl mb-8">
                    Que vous souhaitiez progresser à votre rythme de n&apos;importe où grâce à nos{' '}
                    <strong className="text-white">formations en ligne disponibles immédiatement</strong>, ou vivre la pratique terrain en salle lors de nos{' '}
                    <strong className="text-white">formations en présentiel</strong>, nous vous transmettons les compétences concrètes qui font la différence aujourd&apos;hui.
                  </p>

                  <div className="grid grid-cols-1 gap-4">
                    {/* 1er bloc : Formations en ligne + bouton jaune Chariow */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-[#FACC15]/35 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#FACC15] font-semibold">
                          {ONLINE_TRAINING_SHOP.badge}
                        </span>
                        <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#FACC15]/15 text-[#FDE047] border border-[#FACC15]/30">
                          {ONLINE_TRAINING_SHOP.format}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                        {ONLINE_TRAINING_SHOP.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                        {ONLINE_TRAINING_SHOP.description}
                      </p>

                      <div className="pt-1">
                        <a
                          href={AGENCY_CONFIG.chariowStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-magnetic relative overflow-hidden group rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#0A0B0F] px-6 py-3.5 font-display font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg transition-colors"
                        >
                          <ShoppingBag className="w-4 h-4 shrink-0" />
                          <span>{ONLINE_TRAINING_SHOP.ctaLabel}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </a>
                      </div>
                    </div>

                    {/* 2e bloc : Formations en présentiel (À venir — CM + IA) */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/15 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#60A5FA] font-semibold">
                            {UPCOMING_ONSITE_TRAINING.sectionTag}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#2563EB] text-white font-semibold">
                            {UPCOMING_ONSITE_TRAINING.status}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#2563EB]/25 text-[#93C5FD]">
                          {UPCOMING_ONSITE_TRAINING.format}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                        {UPCOMING_ONSITE_TRAINING.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                        <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#93C5FD] font-semibold">
                          <Calendar className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
                          <span>{UPCOMING_ONSITE_TRAINING.shortSchedule}</span>
                        </p>
                        <p className="font-mono text-xs text-white/75">
                          {UPCOMING_ONSITE_TRAINING.totalPrice} ({UPCOMING_ONSITE_TRAINING.priceNote})
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                        {UPCOMING_ONSITE_TRAINING.summary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setTrainingModalOpen(true)}
                    className="btn-magnetic relative overflow-hidden group rounded-full bg-[#2563EB] text-white px-7 py-4 font-display font-semibold text-sm sm:text-base inline-flex items-center gap-2"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                    />
                    <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-[#0A0B0F] transition-colors">
                      <span>Détails et modalités</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>

                  <a
                    href={buildWhatsappUrl(
                      'Bonjour Patrick Digital, je souhaite obtenir les informations et réserver ma place pour la formation en présentiel Community Management + IA (du 8 février au 3 avril 2027).'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-magnetic relative overflow-hidden group rounded-full bg-[#25D366] text-white px-6 py-4 font-display font-semibold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#128C7E] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                    />
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Infos sur WhatsApp</span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative bg-[#0E1118] flex items-center justify-center p-6 sm:p-8 lg:p-10 border-t lg:border-t-0 lg:border-l border-white/10">
                <button
                  type="button"
                  onClick={() => setTrainingModalOpen(true)}
                  aria-label="Voir les détails et modalités de la formation Community Management + IA"
                  className="group relative w-full max-w-md rounded-[1.75rem] overflow-hidden border border-white/15 shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <img
                    src={formationCmIaImg}
                    alt="Affiche officielle Formation Community Management + IA Patrick Digital — 8 février au 3 avril 2027 — 80 000 FCFA"
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. SECTION TÉMOIGNAGES */}
        <section id="temoignages" className="scroll-mt-24 py-24 md:py-28 px-6 sm:px-10 md:px-14 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-mono text-xs uppercase tracking-widest mb-4">
                  Témoignages Clients
                </span>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0B0F] leading-[1.08]">
                  La confiance de ceux qui{' '}
                  <span className="font-serif italic font-semibold text-[#2563EB]">
                    avancent avec nous.
                  </span>
                </h2>
              </div>
              <p className="font-mono text-xs text-[#0A0B0F]/60 max-w-sm">
                EMPLACEMENTS MODIFIABLES DANS SRC/DATA/AGENCYCONTENT.JS POUR VOS AVIS CLIENTS RÉELS.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIAL_SLOTS.map((slot) => (
                <article
                  key={slot.id}
                  className="testimonial-card flex flex-col justify-between rounded-[2rem] bg-white border border-black/10 p-7 sm:p-8 shadow-[0_18px_45px_-28px_rgba(10,11,15,0.14)] hover:border-[#2563EB]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-1" aria-label="Note 5 étoiles">
                        {Array.from({ length: slot.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-[#2563EB] text-[#2563EB]"
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#2563EB]/10 text-[#2563EB]">
                        {slot.slotLabel}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-[#0A0B0F]/75 leading-relaxed italic mb-6">
                      {slot.quote}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/10">
                    <p className="font-display font-bold text-sm text-[#0A0B0F]">{slot.author}</p>
                    <p className="font-mono text-[11px] text-[#0A0B0F]/55 mt-0.5">{slot.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. SECTION CONTACT */}
        <ContactSection
          preselectedService={preselectedService}
          preselectedNeed={preselectedNeed}
        />
      </main>

      {/* 9. FOOTER PROFESSIONNEL */}
      <footer className="bg-[#0A0B0F] text-white rounded-t-[3rem] sm:rounded-t-[4rem] pt-16 sm:pt-20 pb-24 sm:pb-12 px-6 sm:px-10 md:px-14">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            <div className="md:col-span-4 space-y-4">
              <PatrickLogo light />
              <p className="text-sm text-white/65 max-w-sm leading-relaxed">
                Agence de communication, de marketing digital et de création de contenus avec l&apos;intelligence artificielle, basée à {AGENCY_CONFIG.location}.
              </p>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-magnetic relative overflow-hidden group inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3 font-display text-xs sm:text-sm font-semibold shadow-md"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#128C7E] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-magnetic"
                />
                <span className="relative z-10 inline-flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Contactez-nous sur WhatsApp</span>
                </span>
              </a>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-widest text-white/45">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="nav-link-lift inline-block text-white/75 hover:text-[#60A5FA]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-widest text-white/45">
                Principaux services
              </h4>
              <ul className="space-y-2 text-sm text-white/75">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => navigateToContactWithService(service.title)}
                      className="nav-link-lift text-left hover:text-[#60A5FA]"
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-widest text-white/45">
                Coordonnées &amp; Réseaux
              </h4>
              <p className="text-sm text-white/80 flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                <span>{AGENCY_CONFIG.location}</span>
              </p>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-sm text-[#25D366] hover:text-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{AGENCY_CONFIG.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${AGENCY_CONFIG.email}`}
                className="block text-sm text-white/75 hover:text-[#60A5FA]"
              >
                {AGENCY_CONFIG.email}
              </a>
              <div className="pt-2">
                <SocialIconLinks darkSurface />
              </div>
            </div>
          </div>

          <div className="pt-8 sm:pr-44 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-mono text-xs text-white/60">
              © 2026 Patrick Digital. Tous droits réservés.
            </p>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#25D366]" />
              </span>
              <span className="font-mono text-xs text-white/85">
                {AGENCY_CONFIG.locationShort}
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Bouton WhatsApp Flottant */}
      <a
        href={buildWhatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactez-nous sur WhatsApp"
        className="btn-magnetic fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 rounded-full bg-[#25D366] text-white px-4 sm:px-5 py-3.5 shadow-[0_16px_40px_-8px_rgba(37,211,102,0.55)] border border-white/25 flex items-center gap-2 hover:bg-[#128C7E]"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span className="hidden sm:inline font-display font-semibold text-sm">
          WhatsApp
        </span>
      </a>

      <TrainingModal
        isOpen={trainingModalOpen}
        onClose={() => setTrainingModalOpen(false)}
        onEnroll={navigateToContactWithService}
      />
    </div>
  );
}
