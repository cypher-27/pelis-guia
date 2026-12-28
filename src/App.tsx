import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  ExternalLink,
  Heart,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { PelisIcon } from './components/PelisIcon';
import {
  ImportConfMockup,
  InstallPwaMockup,
  InteractiveTourMockup,
  PlayStoreMockup,
  RegisterMockup,
  ToggleVpnMockup,
  WelcomeMockup,
} from './components/PhoneMockups';

const STORAGE_KEY = 'pelis_guia_state_v3';
const WIREGUARD_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.wireguard.android';

interface PersistedState {
  step: number;
  maxUnlockedStep: number;
  doneMap: Record<string, number[]>;
}

function loadPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      const step =
        typeof parsed.step === 'number' &&
        Number.isInteger(parsed.step) &&
        parsed.step >= 0 &&
        parsed.step < STEPS.length
          ? parsed.step
          : 0;
      const maxUnlockedStep =
        typeof parsed.maxUnlockedStep === 'number' &&
        Number.isInteger(parsed.maxUnlockedStep) &&
        parsed.maxUnlockedStep >= step &&
        parsed.maxUnlockedStep < STEPS.length
          ? parsed.maxUnlockedStep
          : step;
      const doneMap =
        parsed.doneMap && typeof parsed.doneMap === 'object' ? parsed.doneMap : {};
      return { step, maxUnlockedStep, doneMap };
    }
  } catch {
    // ignore storage errors
  }
  return { step: 0, maxUnlockedStep: 0, doneMap: {} };
}

interface SubStep {
  cue: string;
  text: string;
}

interface StepDef {
  id: string;
  tag: string;
  title: string;
  description: string;
  subSteps?: SubStep[];
  nextLabel: string;
}

const STEPS: StepDef[] = [
  {
    id: 'welcome',
    tag: 'Bienvenida',
    title: 'Hola, Polola 🎬',
    description:
      'Hice esta app privada solo para nosotros dos: para guardar nuestras pelis y series y elegir qué ver juntos.',
    nextLabel: 'Empezar paso a paso',
  },
  {
    id: 'wireguard-install',
    tag: 'Paso 1 de 6',
    title: 'Descarga WireGuard',
    description:
      'Como nuestra app es privada, esta app chiquita y gratis funciona como tu llave para poder entrar:',
    subSteps: [
      { cue: 'Primero', text: 'Toca el botón azul de abajo para abrir WireGuard en Google Play.' },
      { cue: 'Luego', text: 'Dale en “Instalar” y espera unos segundos a que se baje.' },
    ],
    nextLabel: 'Siguiente: Cargar llave',
  },
  {
    id: 'import-conf',
    tag: 'Paso 2 de 6',
    title: 'Carga tu llave (pelis.conf)',
    description: 'Vamos paso a paso con el archivo pelis.conf que te mandé en WhatsApp:',
    subSteps: [
      { cue: '1. En WhatsApp', text: 'Toca el archivo pelis.conf para descargarlo en tu cel.' },
      { cue: '2. En WireGuard', text: 'Toca el botón “+” → “Importar desde archivo”.' },
      { cue: '3. En tus archivos', text: 'Selecciona pelis.conf en Descargas y ¡listo!' },
    ],
    nextLabel: 'Siguiente: Prender VPN',
  },
  {
    id: 'toggle-vpn',
    tag: 'Paso 3 de 6',
    title: 'Prende la llave (VPN)',
    description: 'Ya te aparecerá el túnel “Pelis” en WireGuard. Solo actívalo:',
    subSteps: [
      { cue: 'Primero', text: 'Toca el switch de “Pelis” (si Android pide permiso, dale Aceptar).' },
      { cue: '¡Listo!', text: 'Verás una llavecita arriba. Tu internet normal sigue igual de rápido.' },
    ],
    nextLabel: 'Siguiente: Crear cuenta',
  },
  {
    id: 'register',
    tag: 'Paso 4 de 6',
    title: 'Crea tu cuenta',
    description: 'Ya con la llave prendida, abre el link de invitación que te mandé en WhatsApp:',
    subSteps: [
      { cue: '1. Abre el link', text: 'Si abre en WhatsApp, toca ⋮ → “Abrir en Chrome”.' },
      { cue: '2. Tus datos', text: 'Pon tu usuario, nombre y contraseña (el código ya viene lleno).' },
      { cue: '3. Tu huella', text: 'Guarda tu huella al terminar para entrar siempre en un toque.' },
    ],
    nextLabel: 'Siguiente: Instalar app',
  },
  {
    id: 'install-pwa',
    tag: 'Paso 5 de 6',
    title: 'Déjala como app en tu cel',
    description: 'Con Pelis abierto en Chrome, guárdala en tu pantalla de inicio:',
    subSteps: [
      { cue: '1. Menú Chrome', text: 'Toca los 3 puntitos (⋮) en Chrome.' },
      { cue: '2. Instalar', text: 'Toca “Agregar a pantalla principal” o “Instalar aplicación”.' },
      { cue: '3. ¡Hecho!', text: 'Confirma en “Instalar” y ya tendrás el ícono de Pelis.' },
    ],
    nextLabel: 'Siguiente: Ver cómo se usa',
  },
  {
    id: 'tour',
    tag: 'Paso 6 de 6 · ¡Bienvenida!',
    title: 'Así se usa Pelis',
    description: 'Toca las pestañas dentro del cel para ver todo lo que podemos hacer juntos:',
    nextLabel: '¡Listo, a ver pelis!',
  },
];

export function App() {
  const [initial] = useState<PersistedState>(loadPersistedState);
  const [step, setStep] = useState<number>(initial.step);
  // Track the furthest slide unlocked so Polola can jump back freely without skipping ahead
  const [maxUnlockedStep, setMaxUnlockedStep] = useState<number>(initial.maxUnlockedStep);
  // Track completed (green) sub-step indices for each slide ID
  const [doneMap, setDoneMap] = useState<Record<string, number[]>>(initial.doneMap);
  const [dir, setDir] = useState<1 | -1>(1);
  const [phase, setPhase] = useState(0);
  const [showHelp, setShowHelp] = useState(false);
  const [celebrated, setCelebrated] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  const current = STEPS[step];
  const subSteps = current.subSteps ?? [];
  const totalSubs = subSteps.length;
  const doneSubs = doneMap[current.id] ?? [];
  const allSubsDone = totalSubs === 0 || doneSubs.length >= totalSubs;

  const isFirst = step === 0;
  const isLast = step === STEPS.length - 1;

  useEffect(() => {
    setPhase(0);
    setMaxUnlockedStep((prev) => Math.max(prev, step));
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [step]);

  useEffect(() => {
    try {
      const payload: PersistedState = { step, maxUnlockedStep, doneMap };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [step, maxUnlockedStep, doneMap]);

  const clearSlidesFrom = useCallback((fromSlideIdx: number) => {
    setDoneMap((prev) => {
      const next = { ...prev };
      for (let i = fromSlideIdx; i < STEPS.length; i++) {
        delete next[STEPS[i].id];
      }
      return next;
    });
    setMaxUnlockedStep(fromSlideIdx);
  }, []);

  const goToStep = useCallback(
    (nextIdx: number) => {
      if (nextIdx === step || nextIdx < 0 || nextIdx >= STEPS.length) return;
      // Block jumping forward past current step unless all sub-steps are green
      if (nextIdx > step && nextIdx > maxUnlockedStep && !allSubsDone) return;
      setCelebrated(false);
      setDir(nextIdx > step ? 1 : -1);
      // When going back to an earlier slide, uncheck that slide and everything after it
      if (nextIdx < step) {
        clearSlidesFrom(nextIdx);
      }
      setStep(nextIdx);
    },
    [step, maxUnlockedStep, allSubsDone, clearSlidesFrom]
  );

  const handleContinue = useCallback(() => {
    if (isLast) {
      setCelebrated(true);
      return;
    }

    // No sub-steps (Welcome screen) -> go straight to Step 1
    if (totalSubs === 0) {
      setMaxUnlockedStep((m) => Math.max(m, step + 1));
      setDir(1);
      setStep(step + 1);
      return;
    }

    // All sub-steps already green -> advance to next slide!
    if (allSubsDone) {
      setMaxUnlockedStep((m) => Math.max(m, step + 1));
      setDir(1);
      setStep(step + 1);
      return;
    }

    // Otherwise mark current sub-step green and move to the next pending sub-step
    const nextDone = doneSubs.includes(phase) ? doneSubs : [...doneSubs, phase];
    setDoneMap((prev) => ({ ...prev, [current.id]: nextDone }));

    const nextPending = subSteps.findIndex((_, idx) => !nextDone.includes(idx));
    if (nextPending !== -1) {
      setPhase(nextPending);
    }
  }, [isLast, totalSubs, allSubsDone, step, doneSubs, phase, current.id, subSteps]);

  const handleBack = useCallback(() => {
    setCelebrated(false);
    if (totalSubs > 0) {
      // If current sub-step is already green (e.g. all completed), uncheck it first
      if (allSubsDone) {
        const targetPhase = Math.max(0, totalSubs - 1);
        setDoneMap((prev) => {
          const next = { ...prev };
          for (let i = step + 1; i < STEPS.length; i++) delete next[STEPS[i].id];
          next[current.id] = (prev[current.id] ?? []).filter((i) => i < targetPhase);
          return next;
        });
        setMaxUnlockedStep(step);
        setPhase(targetPhase);
        return;
      }
      if (phase > 0) {
        const prevPhase = phase - 1;
        setDoneMap((prev) => {
          const next = { ...prev };
          for (let i = step + 1; i < STEPS.length; i++) delete next[STEPS[i].id];
          next[current.id] = (prev[current.id] ?? []).filter((i) => i < prevPhase);
          return next;
        });
        setMaxUnlockedStep(step);
        setPhase(prevPhase);
        return;
      }
    }
    if (step > 0) {
      goToStep(step - 1);
    }
  }, [totalSubs, allSubsDone, phase, step, current.id, goToStep]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowHelp(false);
        setCelebrated(false);
        return;
      }
      if (e.key === 'ArrowRight') handleContinue();
      if (e.key === 'ArrowLeft') handleBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleContinue, handleBack]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 55) return;
    if (dx < 0) handleContinue();
    if (dx > 0) handleBack();
  }

  function selectSubStep(idx: number) {
    // If she taps a sub-step that is already green, uncheck it and everything after it
    if (doneSubs.includes(idx)) {
      setDoneMap((prev) => {
        const next = { ...prev };
        for (let i = step + 1; i < STEPS.length; i++) delete next[STEPS[i].id];
        next[current.id] = (prev[current.id] ?? []).filter((i) => i < idx);
        return next;
      });
      setMaxUnlockedStep(step);
      setPhase(idx);
      return;
    }
    // Tapping the currently active unchecked sub-step marks it green and advances
    if (idx === phase) {
      const nextDone = [...doneSubs, idx];
      setDoneMap((prev) => ({ ...prev, [current.id]: nextDone }));
      const nextPending = subSteps.findIndex((_, i) => !nextDone.includes(i));
      if (nextPending !== -1) setPhase(nextPending);
      return;
    }
    setPhase(idx);
  }

  // Dynamic primary button text so Polola always knows exactly what the button will do
  let ctaLabel = current.nextLabel;
  let ctaShowsCheck = isLast;
  if (totalSubs > 0 && !allSubsDone) {
    const simulatedNextDone = doneSubs.includes(phase) ? doneSubs : [...doneSubs, phase];
    const nextPendingIdx = subSteps.findIndex((_, idx) => !simulatedNextDone.includes(idx));
    if (nextPendingIdx === -1) {
      ctaLabel = `Listo, marcar paso ${phase + 1}`;
      ctaShowsCheck = true;
    } else {
      ctaLabel = `Listo, ver paso ${nextPendingIdx + 1}`;
    }
  }

  return (
    <div
      className="h-[100dvh] w-full bg-black text-[#F5F5F7] flex flex-col relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top ambient cinema glow */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(255,255,255,0.075) 0%, rgba(0,0,0,0) 70%)',
        }}
      />

      {/* Compact Top Header + Progress Pills */}
      <header className="relative z-20 shrink-0 bg-black/80 backdrop-blur-2xl border-b border-white/[0.07]">
        <div className="max-w-md mx-auto px-4 pt-2.5 pb-2 space-y-2">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => goToStep(0)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <PelisIcon className="w-7 h-7" />
              <span className="text-[14px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                Pelis
              </span>
              <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-white/[0.07] text-[#A1A1A6]">
                Para Polola
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowHelp(true)}
                className="inline-flex items-center gap-1 text-[11.5px] text-[#A1A1A6] hover:text-white transition-colors cursor-pointer"
                aria-label="¿Dudas?"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>¿Dudas?</span>
              </button>
              <span className="text-[11.5px] font-medium text-[#8E8E93] tabular-nums">
                {step + 1}/{STEPS.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5" role="tablist" aria-label="Pasos de la guía">
            {STEPS.map((s, idx) => {
              const unlocked = idx <= maxUnlockedStep || (idx === step + 1 && allSubsDone);
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  disabled={!unlocked}
                  aria-selected={idx === step}
                  aria-label={s.title}
                  onClick={() => goToStep(idx)}
                  className={`py-0.5 group ${unlocked ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                >
                  <div
                    className={`h-1 rounded-full transition-all duration-300 ${
                      idx < step
                        ? 'bg-[#30D158]'
                        : idx === step
                          ? allSubsDone && totalSubs > 0
                            ? 'bg-[#30D158]'
                            : 'bg-white'
                          : unlocked
                            ? 'bg-white/30 group-hover:bg-white/50'
                            : 'bg-white/12'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Locked-Viewport Stage */}
      <main
        ref={mainRef}
        className="relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar w-full max-w-md mx-auto px-4 py-2.5 flex flex-col"
      >
        <div
          key={current.id}
          className={`${dir === 1 ? 'animate-slide-right' : 'animate-slide-left'} my-auto flex flex-col gap-3`}
        >
          {/* Heading */}
          <div className="text-center space-y-1 px-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/[0.08] text-[10.5px] font-medium text-[#D1D1D6]">
              {isLast ? (
                <Heart className="w-2.5 h-2.5 fill-[#FF453A] text-[#FF453A]" />
              ) : (
                <Sparkles className="w-2.5 h-2.5 text-[#F5C451]" />
              )}
              <span>{current.tag}</span>
            </span>

            <h1 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.03em] text-white leading-tight">
              {current.title}
            </h1>

            <p className="text-[12.5px] text-[#A1A1A6] leading-snug">
              {current.description}
            </p>
          </div>

          {/* Animated Phone Mockup */}
          <div>
            {step === 0 && <WelcomeMockup />}
            {step === 1 && <PlayStoreMockup phase={phase} />}
            {step === 2 && <ImportConfMockup phase={phase} />}
            {step === 3 && <ToggleVpnMockup phase={phase} />}
            {step === 4 && <RegisterMockup phase={phase} />}
            {step === 5 && <InstallPwaMockup phase={phase} />}
            {step === 6 && <InteractiveTourMockup />}
          </div>

          {/* Step 0: 3-Part Visual Roadmap + Warm Note */}
          {step === 0 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: ShieldCheck, label: '1. Llave VPN', color: 'text-[#30D158]' },
                  { icon: UserPlus, label: '2. Tu cuenta', color: 'text-[#0A84FF]' },
                  { icon: Smartphone, label: '3. App en cel', color: 'text-[#F5C451]' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-[#121216] border border-white/[0.08] py-2.5 px-2 flex flex-col items-center gap-1.5 text-center"
                    >
                      <Icon className={`w-4.5 h-4.5 ${item.color}`} />
                      <span className="text-[11px] font-medium text-[#E5E5EA]">{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-2.5 text-center text-[12px] text-[#D1D1D6] leading-snug">
                Toma ~2 minutos y si en cualquier paso tienes duda, dime y lo vemos juntos ❤️
              </div>
            </div>
          )}

          {/* Step 1: Direct Google Play CTA */}
          {step === 1 && (
            <a
              href={WIREGUARD_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-10.5 rounded-2xl bg-[#0A84FF] hover:bg-[#0A84FF]/90 active:scale-[0.99] text-white font-semibold text-[13.5px] flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(10,132,255,0.35)] transition-all"
            >
              <span>Abrir WireGuard en Google Play</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {/* Gated Manual Sub-Steps Checklist (Steps 1–5) */}
          {totalSubs > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10.5px] text-[#8E8E93]">
                  {allSubsDone
                    ? '¡Todos listos! Ya puedes avanzar ✓'
                    : 'Completa cada punto para avanzar'}
                </span>
                <span
                  className={`text-[10.5px] font-medium tabular-nums ${
                    allSubsDone ? 'text-[#30D158]' : 'text-[#8E8E93]'
                  }`}
                >
                  {doneSubs.length}/{totalSubs} ✓
                </span>
              </div>

              <div className="space-y-1.5">
                {subSteps.map((sub, idx) => {
                  const isActive = idx === phase;
                  const isDone = doneSubs.includes(idx);
                  return (
                    <button
                      key={sub.cue}
                      type="button"
                      onClick={() => selectSubStep(idx)}
                      className={`relative w-full text-left overflow-hidden rounded-xl px-3 py-2 border transition-all duration-200 flex items-center gap-2.5 cursor-pointer ${
                        isDone
                          ? isActive
                            ? 'bg-[#30D158]/16 border-[#30D158]/55 shadow-sm'
                            : 'bg-[#30D158]/10 border-[#30D158]/30 hover:border-[#30D158]/50'
                          : isActive
                            ? 'bg-white/[0.1] border-white/35 shadow-sm'
                            : 'bg-[#121216]/75 border-white/[0.07] opacity-70 hover:opacity-100 hover:border-white/15'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-[10.5px] font-semibold flex items-center justify-center shrink-0 transition-colors ${
                          isDone
                            ? 'bg-[#30D158] text-black'
                            : isActive
                              ? 'bg-white text-black'
                              : 'bg-white/[0.1] text-[#D1D1D6]'
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3" strokeWidth={2.8} /> : idx + 1}
                      </span>

                      <p className="text-[12px] leading-snug flex-1">
                        <span
                          className={`font-semibold mr-1 ${
                            isDone ? 'text-[#30D158]' : isActive ? 'text-white' : 'text-[#D1D1D6]'
                          }`}
                        >
                          {sub.cue}:
                        </span>
                        <span
                          className={
                            isDone
                              ? 'text-[#E5E5EA]'
                              : isActive
                                ? 'text-[#F5F5F7]'
                                : 'text-[#A1A1A6]'
                          }
                        >
                          {sub.text}
                        </span>
                      </p>

                      {!isDone && !isActive && (
                        <ChevronRight className="w-3.5 h-3.5 text-[#636366] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation Bar */}
      <footer className="relative z-20 shrink-0 bg-[#0A0A0C]/92 backdrop-blur-2xl border-t border-white/[0.08] pb-safe">
        <div className="max-w-md mx-auto px-4 pt-2.5 flex items-center gap-2.5">
          {!isFirst && (
            <button
              type="button"
              onClick={handleBack}
              className="h-11 px-4 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-[#F5F5F7] text-[13.5px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors shrink-0 cursor-pointer"
              aria-label="Paso anterior"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Atrás</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleContinue}
            className={`flex-1 h-11 px-5 rounded-full font-semibold text-[14px] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer ${
              totalSubs > 0 && allSubsDone
                ? 'bg-[#30D158] text-black hover:bg-[#30D158]/90 shadow-[0_6px_22px_rgba(48,209,88,0.3)]'
                : 'bg-white text-black hover:bg-white/90'
            }`}
          >
            <span>{ctaLabel}</span>
            {ctaShowsCheck ? (
              <Check className="w-4 h-4" strokeWidth={2.5} />
            ) : (
              <ArrowRight className="w-4 h-4" />
            )}
          </button>
        </div>
      </footer>

      {/* Celebration Modal Overlay */}
      {celebrated && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/75 backdrop-blur-md"
          onClick={() => setCelebrated(false)}
        >
          <div
            className="relative w-full max-w-sm overflow-hidden rounded-[28px] bg-[#121216] border border-[#30D158]/35 p-6 text-center space-y-3 shadow-[0_32px_90px_rgba(0,0,0,0.9)] animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-around">
              {['🍿', '❤️', '🎬', '✨', '🎞️'].map((emoji, idx) => (
                <span
                  key={idx}
                  className="animate-confetti text-[20px]"
                  style={{ animationDelay: `${idx * 120}ms` }}
                >
                  {emoji}
                </span>
              ))}
            </div>

            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FF453A]/15 border border-[#FF453A]/35 flex items-center justify-center">
              <Heart className="w-7 h-7 fill-[#FF453A] text-[#FF453A]" />
            </div>

            <h2 className="text-[21px] font-semibold tracking-[-0.025em] text-white">
              ¡Todo listo, Polola! 🍿
            </h2>
            <p className="text-[13.5px] text-[#D1D1D6] leading-relaxed">
              Ya puedes abrir el ícono de <strong>Pelis</strong> en tu celular (con WireGuard
              prendido). ¿Qué vemos hoy? ❤️
            </p>

            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => setCelebrated(false)}
                className="w-full h-11 rounded-full bg-[#30D158] text-black font-semibold text-[14px] cursor-pointer"
              >
                ¡A ver pelis!
              </button>
              <button
                type="button"
                onClick={() => {
                  setDoneMap({});
                  setMaxUnlockedStep(0);
                  goToStep(0);
                }}
                className="w-full h-9 rounded-full text-[12.5px] text-[#8E8E93] hover:text-white inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ver la guía desde el principio</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Troubleshooting Help Modal Overlay */}
      {showHelp && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-5 bg-black/75 backdrop-blur-md"
          onClick={() => setShowHelp(false)}
        >
          <div
            className="w-full max-w-md rounded-t-[28px] sm:rounded-[28px] bg-[#121216] border border-white/12 p-5 pb-7 sm:pb-5 space-y-4 animate-phase-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-4.5 h-4.5 fill-[#FF453A] text-[#FF453A]" />
                <h2 className="text-[16px] font-semibold text-white">
                  ¿Te atoraste en algo?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                aria-label="Cerrar"
                className="w-8 h-8 rounded-full bg-white/[0.08] text-[#D1D1D6] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-[13px] text-[#A1A1A6] leading-relaxed">
              <p>
                <strong className="text-white">1. No abre Pelis:</strong> entra a WireGuard y
                checa que el switch de <strong>Pelis</strong> esté prendido (debe verse una
                llavecita arriba).
              </p>
              <p>
                <strong className="text-white">2. No sale “Instalar app”:</strong> si abriste el
                link dentro de WhatsApp, toca <strong>⋮</strong> arriba y elige{' '}
                <strong>“Abrir en Chrome”</strong> primero.
              </p>
              <p>
                <strong className="text-white">3. ¿Cualquier otra duda?</strong> Escríbeme o
                mándame captura por WhatsApp y lo vemos juntos al momento ❤️
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="w-full h-10 rounded-full bg-white text-black font-semibold text-[13.5px] cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
