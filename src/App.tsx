import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Film,
  HelpCircle,
  Heart,
  RotateCcw,
  Sparkles,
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

interface StepDef {
  id: string;
  tag: string;
  title: string;
  description: string;
  bullets?: string[];
  nextLabel: string;
}

const STEPS: StepDef[] = [
  {
    id: 'welcome',
    tag: 'Bienvenida',
    title: 'Hola, Polola 🎬',
    description:
      'Pololo hizo una app privada para guardar nuestras películas y series y elegir qué ver juntos.',
    bullets: [
      'Toma ~2 minutos dejarla lista en tu Android.',
      'Si cambias a WhatsApp o Play Store, esta guía recuerda tu paso.',
    ],
    nextLabel: 'Empezar',
  },
  {
    id: 'wireguard-install',
    tag: 'Paso 1 de 6',
    title: 'Descarga WireGuard',
    description:
      'Es la llave privada (gratis y sin anuncios) para que solo tú y Pololo puedan entrar a Pelis.',
    nextLabel: 'Ya la instalé',
  },
  {
    id: 'import-conf',
    tag: 'Paso 2 de 6',
    title: 'Carga pelis.conf',
    description: 'Usa el archivo pelis.conf que Pololo te mandó en WhatsApp:',
    bullets: [
      'Toca pelis.conf en WhatsApp para descargarlo.',
      'Abre WireGuard → toca “+” → “Importar desde archivo”.',
      'Elige pelis.conf en tus Descargas.',
    ],
    nextLabel: 'Ya agregué pelis.conf',
  },
  {
    id: 'toggle-vpn',
    tag: 'Paso 3 de 6',
    title: 'Prende la llave (VPN)',
    description: 'En WireGuard toca el switch de “pelis” para prenderlo.',
    bullets: [
      'La primera vez Android pedirá permiso: dale en “Aceptar”.',
      'Solo se usa para Pelis; tus demás apps siguen igual de rápidas.',
    ],
    nextLabel: 'Ya está prendida',
  },
  {
    id: 'register',
    tag: 'Paso 4 de 6',
    title: 'Crea tu cuenta',
    description: 'Con WireGuard prendido, abre el link de invitación de WhatsApp:',
    bullets: [
      'Si abre dentro de WhatsApp, toca ⋮ → “Abrir en Chrome”.',
      'Pon tu usuario, nombre y contraseña (mín. 8 caracteres).',
      'Al terminar, guarda tu huella para entrar en un toque.',
    ],
    nextLabel: 'Ya creé mi cuenta',
  },
  {
    id: 'install-pwa',
    tag: 'Paso 5 de 6',
    title: 'Instálala como app',
    description: 'Con Pelis abierto en Chrome, déjala en tu pantalla de inicio:',
    bullets: [
      'Toca los 3 puntitos (⋮) arriba a la derecha en Chrome.',
      'Elige “Agregar a pantalla principal” o “Instalar aplicación”.',
      'Toca “Instalar” y listo, ya tienes el ícono de Pelis.',
    ],
    nextLabel: '¡Ya tengo el ícono!',
  },
  {
    id: 'tour',
    tag: 'Paso 6 de 6 · ¡Listo!',
    title: 'Así se usa Pelis',
    description: 'Prueba las pestañas del cel para conocer nuestra app:',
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

  const [showHelp, setShowHelp] = useState(false);
  const [celebrated, setCelebrated] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(step));
    } catch {
      // ignore
    }
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowHelp(false);
        setCelebrated(false);
        return;
      }
      if (e.key === 'ArrowRight' && step < STEPS.length - 1) setStep((s) => s + 1);
      if (e.key === 'ArrowLeft' && step > 0) setStep((s) => s - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  const current = STEPS[step];
  const isFirst = step === 0;
  const isLast = step === STEPS.length - 1;

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 55) return;
    if (dx < 0 && step < STEPS.length - 1) setStep((s) => s + 1);
    if (dx > 0 && step > 0) setStep((s) => s - 1);
  }

  function handleNext() {
    if (!isLast) {
      setStep((s) => s + 1);
    } else {
      setCelebrated(true);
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
              onClick={() => {
                setCelebrated(false);
                setStep(0);
              }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-6.5 h-6.5 rounded-lg bg-gradient-to-b from-[#26262C] to-[#121216] border border-white/12 flex items-center justify-center">
                <Film className="w-3.5 h-3.5 text-[#F5F5F7]" strokeWidth={1.9} />
              </div>
              <span className="text-[14px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                Pelis
              </span>
              <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-white/[0.07] text-[#A1A1A6]">
                Android
              </span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHelp(true)}
                className="inline-flex items-center gap-1 text-[11.5px] text-[#8E8E93] hover:text-white transition-colors cursor-pointer"
                aria-label="Ayuda"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Ayuda</span>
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
                onClick={() => {
                  setCelebrated(false);
                  setStep(idx);
                }}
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

      {/* Main Locked-Viewport Stage (fits cleanly without scroll on modern phones) */}
      <main
        ref={mainRef}
        className="relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar w-full max-w-md mx-auto px-4 py-3 flex flex-col"
      >
        <div
          key={current.id}
          className="animate-step-in my-auto flex flex-col gap-3.5"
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

            <p className="text-[13px] text-[#A1A1A6] leading-snug">
              {current.description}
            </p>
          </div>

          {/* Animated Phone Mockup */}
          <div>
            {step === 0 && <WelcomeMockup />}
            {step === 1 && <PlayStoreMockup />}
            {step === 2 && <ImportConfMockup />}
            {step === 3 && <ToggleVpnMockup />}
            {step === 4 && <RegisterMockup />}
            {step === 5 && <InstallPwaMockup />}
            {step === 6 && <InteractiveTourMockup />}
          </div>

          {/* Direct Google Play CTA on Step 1 */}
          {step === 1 && (
            <a
              href={WIREGUARD_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-2xl bg-[#0A84FF] hover:bg-[#0A84FF]/90 active:scale-[0.99] text-white font-semibold text-[14px] flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(10,132,255,0.35)] transition-all"
            >
              <span>Abrir WireGuard en Google Play</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {/* Compact Bullets Checklist */}
          {current.bullets && current.bullets.length > 0 && (
            <div className="rounded-2xl bg-[#121216] border border-white/[0.08] px-3.5 py-3 space-y-2">
              {current.bullets.map((line, i) => (
                <div key={line} className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-4.5 h-4.5 rounded-full bg-white/[0.09] text-[10.5px] font-semibold text-[#F5F5F7] flex items-center justify-center shrink-0 tabular-nums">
                    {i + 1}
                  </span>
                  <p className="text-[12.5px] text-[#E5E5EA] leading-snug">{line}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation Bar (part of flex-col so it never covers content) */}
      <footer className="relative z-20 shrink-0 bg-[#0A0A0C]/92 backdrop-blur-2xl border-t border-white/[0.08] pb-safe">
        <div className="max-w-md mx-auto px-4 pt-2.5 flex items-center gap-2.5">
          {!isFirst && (
            <button
              type="button"
              onClick={() => {
                setCelebrated(false);
                setStep((s) => Math.max(0, s - 1));
              }}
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
            {isLast ? <Check className="w-4 h-4" strokeWidth={2.5} /> : <ArrowRight className="w-4 h-4" />}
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
              {['🍿', '🎬', '✨', '❤️', '🎞️'].map((emoji, idx) => (
                <span
                  key={idx}
                  className="animate-confetti text-[20px]"
                  style={{ animationDelay: `${idx * 120}ms` }}
                >
                  {emoji}
                </span>
              ))}
            </div>

            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#30D158]/15 border border-[#30D158]/40 flex items-center justify-center">
              <Check className="w-7 h-7 text-[#30D158]" strokeWidth={2.5} />
            </div>

            <h2 className="text-[21px] font-semibold tracking-[-0.025em] text-white">
              ¡Todo listo, Polola! 🍿
            </h2>
            <p className="text-[13.5px] text-[#D1D1D6] leading-relaxed">
              Ya puedes abrir el ícono de <strong>Pelis</strong> en tu celular (con WireGuard
              prendido) y elegir qué vemos hoy.
            </p>

            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => setCelebrated(false)}
                className="w-full h-11 rounded-full bg-[#30D158] text-black font-semibold text-[14px] cursor-pointer"
              >
                ¡Entendido!
              </button>
              <button
                type="button"
                onClick={() => {
                  setCelebrated(false);
                  setStep(0);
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
            className="w-full max-w-md rounded-t-[28px] sm:rounded-[28px] bg-[#121216] border border-white/12 p-5 pb-7 sm:pb-5 space-y-4 animate-step-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4.5 h-4.5 text-[#F5C451]" />
                <h2 className="text-[16px] font-semibold text-white">¿Algo no carga?</h2>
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
                revisa que el switch de <strong>pelis</strong> esté prendido (verás una llavecita
                arriba en tu celular).
              </p>
              <p>
                <strong className="text-white">2. No sale “Instalar app”:</strong> si abriste el
                link dentro de WhatsApp, toca <strong>⋮</strong> arriba y elige{' '}
                <strong>“Abrir en Chrome”</strong> primero.
              </p>
              <p>
                <strong className="text-white">3. ¿Sigue sin abrir?</strong> Mándale captura a
                Pololo y lo arregla en 1 minuto.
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
