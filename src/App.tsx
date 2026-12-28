import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Film,
  Heart,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import {
  ImportConfMockup,
  InstallPwaMockup,
  InteractiveTourMockup,
  PlayStoreMockup,
  RegisterMockup,
  ToggleVpnMockup,
  WelcomeMockup,
} from './components/PhoneMockups';

const STORAGE_KEY = 'pelis_guia_step_v1';
const WIREGUARD_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.wireguard.android';
const PHASE_MS = 3200;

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
    tag: 'Hecho para ti ❤️',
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
    nextLabel: 'Ya la instalé',
  },
  {
    id: 'import-conf',
    tag: 'Paso 2 de 6',
    title: 'Carga tu llave (pelis.conf)',
    description: 'Vamos paso a paso con el archivo pelis.conf que te mandé en WhatsApp:',
    subSteps: [
      { cue: '1. En WhatsApp', text: 'Toca el archivo pelis.conf para descargarlo en tu cel.' },
      { cue: '2. En WireGuard', text: 'Toca el botón azul “+” → “Importar desde archivo”.' },
      { cue: '3. En tus archivos', text: 'Selecciona pelis.conf en Descargas y ¡listo!' },
    ],
    nextLabel: 'Ya agregué pelis.conf',
  },
  {
    id: 'toggle-vpn',
    tag: 'Paso 3 de 6',
    title: 'Prende la llave (VPN)',
    description: 'Ya te aparecerá el túnel “pelis” en WireGuard. Solo actívalo:',
    subSteps: [
      { cue: 'Primero', text: 'Toca el switch de “pelis” (si Android pide permiso, dale Aceptar).' },
      { cue: '¡Listo!', text: 'Verás una llavecita arriba. Tu internet normal sigue igual de rápido.' },
    ],
    nextLabel: 'Ya está prendida',
  },
  {
    id: 'register',
    tag: 'Paso 4 de 6',
    title: 'Crea tu cuenta',
    description: 'Ya con la llave prendida, abre el link de invitación que te mandé en WhatsApp:',
    subSteps: [
      { cue: '1. Abre el link', text: 'Si abre en WhatsApp, toca ⋮ arriba → “Abrir en Chrome”.' },
      { cue: '2. Tus datos', text: 'Pon tu usuario, nombre y contraseña (el código ya viene lleno).' },
      { cue: '3. Tu huella', text: 'Guarda tu huella al terminar para entrar siempre en un toque.' },
    ],
    nextLabel: 'Ya creé mi cuenta',
  },
  {
    id: 'install-pwa',
    tag: 'Paso 5 de 6',
    title: 'Déjala como app en tu cel',
    description: 'Con Pelis abierto en Chrome, guárdala en tu pantalla de inicio:',
    subSteps: [
      { cue: '1. Menú Chrome', text: 'Toca los 3 puntitos (⋮) arriba a la derecha.' },
      { cue: '2. Instalar', text: 'Toca “Agregar a pantalla principal” o “Instalar aplicación”.' },
      { cue: '3. ¡Hecho!', text: 'Confirma en “Instalar” y ya tendrás el ícono de Pelis.' },
    ],
    nextLabel: '¡Ya tengo el ícono!',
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
  const [step, setStep] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      if (Number.isInteger(saved) && saved >= 0 && saved < STEPS.length) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 0;
  });

  const [dir, setDir] = useState<1 | -1>(1);
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [celebrated, setCelebrated] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  const current = STEPS[step];
  const phaseCount = current.subSteps?.length ?? 0;
  const isFirst = step === 0;
  const isLast = step === STEPS.length - 1;

  // Reset sub-step animation when changing step
  useEffect(() => {
    setPhase(0);
    setPaused(false);
    try {
      localStorage.setItem(STORAGE_KEY, String(step));
    } catch {
      // ignore
    }
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [step]);

  // Synchronized auto-advance between phone mockup and active instruction row
  useEffect(() => {
    if (phaseCount <= 1 || paused) return;
    const id = window.setInterval(() => {
      setPhase((p) => (p + 1) % phaseCount);
    }, PHASE_MS);
    return () => window.clearInterval(id);
  }, [phaseCount, paused, step]);

  function goToStep(nextIdx: number) {
    if (nextIdx === step || nextIdx < 0 || nextIdx >= STEPS.length) return;
    setCelebrated(false);
    setDir(nextIdx > step ? 1 : -1);
    setStep(nextIdx);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowHelp(false);
        setCelebrated(false);
        return;
      }
      if (e.key === 'ArrowRight' && step < STEPS.length - 1) goToStep(step + 1);
      if (e.key === 'ArrowLeft' && step > 0) goToStep(step - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 55) return;
    if (dx < 0 && step < STEPS.length - 1) goToStep(step + 1);
    if (dx > 0 && step > 0) goToStep(step - 1);
  }

  function handleNext() {
    if (!isLast) {
      goToStep(step + 1);
    } else {
      setCelebrated(true);
    }
  }

  function selectSubStep(idx: number) {
    setPhase(idx);
    setPaused(true);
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
              <div className="w-6.5 h-6.5 rounded-lg bg-gradient-to-b from-[#26262C] to-[#121216] border border-white/12 flex items-center justify-center">
                <Film className="w-3.5 h-3.5 text-[#F5F5F7]" strokeWidth={1.9} />
              </div>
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
            {STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === step}
                aria-label={s.title}
                onClick={() => goToStep(idx)}
                className="py-0.5 cursor-pointer group"
              >
                <div
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx < step
                      ? 'bg-[#30D158]'
                      : idx === step
                        ? 'bg-white'
                        : 'bg-white/15 group-hover:bg-white/30'
                  }`}
                />
              </button>
            ))}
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
              {isFirst || isLast ? (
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

          {/* Animated Phone Mockup (synced with phase) */}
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

          {/* Synchronized Interactive Sub-Steps List (Steps 1–5) */}
          {current.subSteps && current.subSteps.length > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10.5px] text-[#8E8E93]">
                  Toca cualquier paso para verlo con calma
                </span>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#A1A1A6] hover:text-white cursor-pointer"
                >
                  {paused ? (
                    <>
                      <Play className="w-3 h-3 fill-current" />
                      <span>Reanudar</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3" />
                      <span>Pausar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-1.5">
                {current.subSteps.map((sub, idx) => {
                  const isActive = idx === phase;
                  const isDone = idx < phase;
                  return (
                    <button
                      key={sub.cue}
                      type="button"
                      onClick={() => selectSubStep(idx)}
                      className={`relative w-full text-left overflow-hidden rounded-xl px-3 py-2 border transition-all duration-300 flex items-start gap-2.5 cursor-pointer ${
                        isActive
                          ? 'bg-white/[0.09] border-white/25 shadow-sm'
                          : isDone
                            ? 'bg-[#121216]/90 border-white/[0.07] opacity-80 hover:opacity-100'
                            : 'bg-[#121216]/70 border-white/[0.06] opacity-55 hover:opacity-90'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4.5 h-4.5 rounded-full text-[10px] font-semibold flex items-center justify-center shrink-0 transition-colors ${
                          isDone
                            ? 'bg-[#30D158]/20 text-[#30D158]'
                            : isActive
                              ? 'bg-white text-black'
                              : 'bg-white/[0.09] text-[#A1A1A6]'
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3" strokeWidth={2.6} /> : idx + 1}
                      </span>

                      <p className="text-[12px] leading-snug flex-1">
                        <span
                          className={`font-semibold mr-1 ${
                            isActive ? 'text-white' : 'text-[#D1D1D6]'
                          }`}
                        >
                          {sub.cue}:
                        </span>
                        <span className={isActive ? 'text-[#F5F5F7]' : 'text-[#A1A1A6]'}>
                          {sub.text}
                        </span>
                      </p>

                      {/* Smooth progress bar at the bottom of the active sub-step */}
                      {isActive && !paused && (
                        <div
                          key={`prog-${step}-${phase}`}
                          className="animate-step-progress absolute bottom-0 left-0 right-0 h-[2px] bg-white/75"
                          style={{ animationDuration: `${PHASE_MS}ms` }}
                        />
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
              onClick={() => goToStep(step - 1)}
              className="h-11 px-4 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-[#F5F5F7] text-[13.5px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors shrink-0 cursor-pointer"
              aria-label="Paso anterior"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Atrás</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleNext}
            className="flex-1 h-11 px-5 rounded-full bg-white text-black hover:bg-white/90 font-semibold text-[14px] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{current.nextLabel}</span>
            {isLast ? (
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
                onClick={() => goToStep(0)}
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
                checa que el switch de <strong>pelis</strong> esté prendido (debe verse una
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
