import React, { useEffect, useState } from 'react';
import { Activity, Check, Cpu, Layers } from 'lucide-react';

const SHUFFLER_ITEMS = [
  {
    id: 'ai-contents',
    title: 'Contenus & Avatars IA',
    metric: 'PRODUCTION x5',
    tag: 'STUDIO IA',
    detail: 'Visuels publicitaires & vidéos social media',
  },
  {
    id: 'meta-ads',
    title: 'Campagnes Facebook & IG Ads',
    metric: 'ACQUISITION',
    tag: 'PERFORMANCE',
    detail: 'Ciblage précis orienté leads & ventes',
  },
  {
    id: 'ai-consulting',
    title: 'Stratégie & Prompt Engineering',
    metric: 'SUR MESURE',
    tag: 'EXPERTISE',
    detail: 'Workflows IA appliqués au développement commercial',
  },
];

const TELEMETRY_MESSAGES = [
  {
    segment: 'Entrepreneurs',
    code: 'ENT-LAUNCH',
    text: '[ENTREPRENEUR] > Identité visuelle + affiches & contenus IA prêts pour lancer vos ventes.',
  },
  {
    segment: 'PME',
    code: 'PME-GROWTH',
    text: '[PME] > Community Management + campagnes Facebook & Instagram Ads orientées résultats.',
  },
  {
    segment: 'Grandes Entreprises',
    code: 'CORP-SCALE',
    text: '[GRANDE ENTREPRISE] > Formations IA équipes + stratégie digitale multi-canaux déployée.',
  },
];

const WEEK_DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const SPRINT_STEPS = [
  { dayIndex: 1, label: 'Stratégie & Prompting' },
  { dayIndex: 3, label: 'Production Visuels IA' },
  { dayIndex: 4, label: 'Lancement Campagne Ads' },
];

export function InteractiveArtifactsGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <DiagnosticShufflerCard />
      <TelemetryTypewriterCard />
      <ProtocolSchedulerCard />
    </div>
  );
}

function DiagnosticShufflerCard() {
  const [cards, setCards] = useState(SHUFFLER_ITEMS);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const cycleNow = () => {
    setCards((prev) => {
      const next = [...prev];
      next.unshift(next.pop());
      return next;
    });
  };

  return (
    <article className="why-card flex flex-col justify-between bg-white border border-black/10 rounded-[2rem] p-7 shadow-[0_20px_50px_-24px_rgba(10,11,15,0.12)] hover:border-[#2563EB]/40 transition-colors">
      <div>
        <div className="flex items-center justify-between mb-5">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#0A0B0F]/70">
            <Cpu className="w-3.5 h-3.5 text-[#2563EB]" />
            Marketing &amp; IA
          </span>
          <button
            type="button"
            onClick={cycleNow}
            className="nav-link-lift font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#2563EB]/10 text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors"
          >
            Permuter ↻
          </button>
        </div>

        <div className="relative h-60 sm:h-52 mb-5 select-none">
          {cards.map((item, idx) => {
            const isFront = idx === 0;
            return (
              <div
                key={item.id}
                onClick={cycleNow}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    cycleNow();
                  }
                }}
                style={{
                  transform: `translateY(${idx * 15}px) scale(${1 - idx * 0.055})`,
                  zIndex: 30 - idx * 10,
                  opacity: 1 - idx * 0.18,
                }}
                className={`shuffler-card cursor-pointer absolute inset-x-0 top-0 rounded-[1.5rem] p-5 border ${
                  isFront
                    ? 'bg-[#0A0B0F] text-white border-[#2563EB]/60 shadow-xl'
                    : 'bg-[#F8FAFC] text-[#0A0B0F] border-black/10 shadow-md'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full ${
                      isFront ? 'bg-[#2563EB] text-white' : 'bg-black/5 text-[#0A0B0F]'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isFront ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                    }`}
                  >
                    {item.metric}
                  </span>
                </div>
                <p className="font-display font-semibold text-base tracking-tight mb-1">
                  {item.title}
                </p>
                <p className={`text-xs leading-relaxed ${isFront ? 'text-white/75' : 'text-[#0A0B0F]/65'}`}>
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-black/10">
        <h3 className="font-display text-lg font-bold tracking-tight text-[#0A0B0F] mb-1.5">
          Expertise Digitale &amp; IA
        </h3>
        <p className="text-sm text-[#0A0B0F]/70 leading-relaxed">
          Synergie entre production créative par intelligence artificielle et acquisition publicitaire ciblée.
        </p>
      </div>
    </article>
  );
}

function TelemetryTypewriterCard() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    const currentText = TELEMETRY_MESSAGES[msgIndex].text;
    let timeout;

    if (charCount < currentText.length) {
      timeout = setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 32);
    } else {
      timeout = setTimeout(() => {
        setCharCount(0);
        setMsgIndex((i) => (i + 1) % TELEMETRY_MESSAGES.length);
      }, 2200);
    }

    return () => clearTimeout(timeout);
  }, [charCount, msgIndex]);

  const activeMessage = TELEMETRY_MESSAGES[msgIndex];
  const typedText = activeMessage.text.slice(0, charCount);

  return (
    <article className="why-card flex flex-col justify-between bg-white border border-black/10 rounded-[2rem] p-7 shadow-[0_20px_50px_-24px_rgba(10,11,15,0.12)] hover:border-[#2563EB]/40 transition-colors">
      <div>
        <div className="flex items-center justify-between mb-5">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#0A0B0F]/70">
            <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
            Solutions Adaptées
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#0A0B0F] text-white">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563EB] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563EB]" />
            </span>
            Flux en Direct
          </span>
        </div>

        <div className="bg-[#0A0B0F] text-white rounded-[1.5rem] p-5 mb-5 border border-black/20 min-h-[14.5rem] sm:h-52 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[10px] font-mono text-white/45 pb-2.5 mb-2.5 border-b border-white/10">
              <span>PATRICK.DIGITAL // {activeMessage.code}</span>
              <span className="text-[#60A5FA]">YAOUNDÉ</span>
            </div>
            <p className="font-mono text-xs leading-relaxed text-white/95 min-h-[4.25rem]">
              {typedText}
              <span className="inline-block w-2 h-4 ml-1 align-middle bg-[#2563EB] animate-blink-cursor" />
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-white/10">
            {TELEMETRY_MESSAGES.map((item, idx) => (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setMsgIndex(idx);
                  setCharCount(0);
                }}
                className={`font-mono text-[10px] px-2.5 py-1 rounded-full transition-all ${
                  idx === msgIndex
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-white/10 text-white/60 hover:text-white'
                }`}
              >
                {item.segment}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-black/10">
        <h3 className="font-display text-lg font-bold tracking-tight text-[#0A0B0F] mb-1.5">
          Entrepreneurs, PME &amp; Grandes Entreprises
        </h3>
        <p className="text-sm text-[#0A0B0F]/70 leading-relaxed">
          Un accompagnement personnalisé calibré à votre taille, vos ressources et vos objectifs de croissance.
        </p>
      </div>
    </article>
  );
}

function ProtocolSchedulerCard() {
  const [stepIdx, setStepIdx] = useState(0);
  const [phase, setPhase] = useState('idle');
  const [activeDays, setActiveDays] = useState([1]);
  const [savedNotice, setSavedNotice] = useState(false);

  const targetStep = SPRINT_STEPS[stepIdx];

  useEffect(() => {
    const timers = [];

    const runCycle = () => {
      setSavedNotice(false);
      setPhase('move-day');

      timers.push(setTimeout(() => setPhase('press-day'), 750));
      timers.push(
        setTimeout(() => {
          setActiveDays((prev) =>
            prev.includes(targetStep.dayIndex) ? prev : [...prev, targetStep.dayIndex]
          );
          setPhase('move-save');
        }, 1150)
      );
      timers.push(setTimeout(() => setPhase('press-save'), 1900));
      timers.push(
        setTimeout(() => {
          setSavedNotice(true);
          setPhase('saved');
        }, 2200)
      );
      timers.push(
        setTimeout(() => {
          setPhase('idle');
          setStepIdx((prev) => {
            const next = (prev + 1) % SPRINT_STEPS.length;
            if (next === 0) setActiveDays([]);
            return next;
          });
        }, 3600)
      );
    };

    const startTimeout = setTimeout(runCycle, 400);
    return () => {
      clearTimeout(startTimeout);
      timers.forEach(clearTimeout);
    };
  }, [stepIdx, targetStep.dayIndex]);

  const dayTargetPercent = 8 + targetStep.dayIndex * 13.4;
  let cursorStyle = { left: '12%', top: '12%', opacity: 0, transform: 'scale(1)' };
  if (phase === 'move-day') {
    cursorStyle = { left: `${dayTargetPercent}%`, top: '42%', opacity: 1, transform: 'scale(1)' };
  } else if (phase === 'press-day') {
    cursorStyle = { left: `${dayTargetPercent}%`, top: '42%', opacity: 1, transform: 'scale(0.86)' };
  } else if (phase === 'move-save') {
    cursorStyle = { left: '72%', top: '80%', opacity: 1, transform: 'scale(1)' };
  } else if (phase === 'press-save') {
    cursorStyle = { left: '72%', top: '80%', opacity: 1, transform: 'scale(0.86)' };
  } else if (phase === 'saved') {
    cursorStyle = { left: '78%', top: '86%', opacity: 0, transform: 'scale(0.95)' };
  }

  return (
    <article className="why-card flex flex-col justify-between bg-white border border-black/10 rounded-[2rem] p-7 shadow-[0_20px_50px_-24px_rgba(10,11,15,0.12)] hover:border-[#2563EB]/40 transition-colors">
      <div>
        <div className="flex items-center justify-between mb-5">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#0A0B0F]/70">
            <Activity className="w-3.5 h-3.5 text-[#2563EB]" />
            Orienté Résultats
          </span>
          <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#2563EB]/10 text-[#2563EB]">
            Sprint Créatif
          </span>
        </div>

        <div className="relative bg-[#F8FAFC] border border-black/10 rounded-[1.5rem] p-5 mb-5 min-h-[14.5rem] sm:h-52 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#0A0B0F]/55">
              {targetStep.label}
            </span>
            {savedNotice && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#2563EB] bg-[#2563EB]/10 px-2 py-0.5 rounded-full">
                <Check className="w-3 h-3" />
                Validé
              </span>
            )}
          </div>

          <div className="grid grid-cols-7 gap-1.5 my-2">
            {WEEK_DAYS.map((day, index) => {
              const isSelected = activeDays.includes(index);
              const isPressing = phase === 'press-day' && targetStep.dayIndex === index;
              return (
                <button
                  key={`${day}-${index}`}
                  type="button"
                  onClick={() =>
                    setActiveDays((prev) =>
                      prev.includes(index) ? prev.filter((d) => d !== index) : [...prev, index]
                    )
                  }
                  className={`h-10 rounded-xl font-mono text-xs font-semibold flex items-center justify-center transition-all duration-300 border ${
                    isPressing ? 'scale-95' : 'scale-100'
                  } ${
                    isSelected
                      ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                      : 'bg-white text-[#0A0B0F]/70 border-black/10 hover:border-[#2563EB]/40'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-black/10">
            <span className="font-mono text-[11px] text-[#0A0B0F]/60">
              {activeDays.length} jalon{activeDays.length > 1 ? 's' : ''} planifié
              {activeDays.length > 1 ? 's' : ''}
            </span>
            <span
              className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] font-medium transition-all duration-200 ${
                phase === 'press-save' ? 'scale-95 bg-[#2563EB]' : 'scale-100 bg-[#0A0B0F]'
              } text-white`}
            >
              Sauvegarder
            </span>
          </div>

          <div
            aria-hidden="true"
            style={cursorStyle}
            className="pointer-events-none absolute z-20 transition-all duration-700 ease-out"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="drop-shadow-md">
              <path
                d="M4.5 3.5L18.5 11.2L11.6 13.3L9.4 20.2L4.5 3.5Z"
                fill="#0A0B0F"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-black/10">
        <h3 className="font-display text-lg font-bold tracking-tight text-[#0A0B0F] mb-1.5">
          Créativité &amp; Exécution Rythmée
        </h3>
        <p className="text-sm text-[#0A0B0F]/70 leading-relaxed">
          Une feuille de route claire et des livrables réguliers pour transformer votre audience en clients.
        </p>
      </div>
    </article>
  );
}
