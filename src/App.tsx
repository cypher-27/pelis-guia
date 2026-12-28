import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ExternalLink,
  Film,
  HelpCircle,
  Heart,
  RotateCcw,
  Sparkles,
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
  tip?: string;
  nextLabel: string;
}

const STEPS: StepDef[] = [
  {
    id: 'welcome',
    tag: 'Bienvenida',
    title: 'Hola, Polola 🎬',
    description:
      'Pololo hizo una app privada para guardar nuestras películas y series, ver en qué plataforma están y elegir qué ver juntos.',
    bullets: [
      'Toma solo ~2 minutos dejarla lista en tu Android.',
      'Si cambias de app (WhatsApp o Play Store), esta guía guarda tu progreso.',
    ],
    nextLabel: 'Empezar',
  },
  {
    id: 'wireguard-install',
    tag: 'Paso 1 de 6',
    title: 'Descarga WireGuard',
    description:
      'Como Pelis es privada (solo para nosotros dos), usamos WireGuard como llave segura para poder entrar.',
    tip: 'Es gratis, súper ligera y sin anuncios. Toca el botón de abajo para abrirla directo en Google Play.',
    nextLabel: 'Ya la instalé',
  },
  {
    id: 'import-conf',
    tag: 'Paso 2 de 6',
    title: 'Agrega el archivo pelis.conf',
    description: 'Pololo te mandó un archivo llamado pelis.conf en WhatsApp. Vamos a cargarlo en WireGuard:',
    bullets: [
      'En WhatsApp, toca pelis.conf para descargarlo.',
      'Abre WireGuard y toca el botón azul “+” abajo a la derecha.',
      'Elige “Importar desde archivo o archivo comprimido” y selecciona pelis.conf.',
    ],
    nextLabel: 'Ya agregué pelis.conf',
  },
  {
    id: 'toggle-vpn',
    tag: 'Paso 3 de 6',
    title: 'Prende la llave (VPN)',
    description:
      'En WireGuard ya verás el túnel llamado “pelis”. Solo toca el switch para prenderlo.',
    bullets: [
      'La primera vez Android pedirá permiso de conexión: dale en “Aceptar”.',
      'Solo se usa para Pelis: tu WhatsApp, Instagram y demás apps siguen igual de rápidas.',
    ],
    tip: 'Cuando quieras entrar a Pelis asegúrate de tener este switch prendido (puedes apagarlo cuando gustes).',
    nextLabel: 'Ya está prendida',
  },
  {
    id: 'register',
    tag: 'Paso 4 de 6',
    title: 'Crea tu cuenta en Pelis',
    description:
      'Con WireGuard prendido, toca el link de invitación que te mandó Pololo en WhatsApp.',
    bullets: [
      'Tu código de invitación ya vendrá lleno automáticamente.',
      'Elige tu usuario, tu nombre, una contraseña (mín. 8 caracteres) y tu color.',
      'Al terminar te ofrecerá guardar tu huella para entrar en un toque después.',
    ],
    tip: 'Importante: si WhatsApp abre el link en su mini navegador, toca ⋮ arriba a la derecha y elige “Abrir en Chrome”.',
    nextLabel: 'Ya creé mi cuenta',
  },
  {
    id: 'install-pwa',
    tag: 'Paso 5 de 6',
    title: 'Pon Pelis en tu pantalla de inicio',
    description:
      'Para no abrir el navegador cada vez, puedes dejar Pelis como una app normal en tu celular:',
    bullets: [
      'Con Pelis abierto en Chrome, toca los 3 puntitos (⋮) arriba a la derecha.',
      'Toca “Agregar a la pantalla principal” o “Instalar aplicación”.',
      'Confirma en “Instalar” y aparecerá el ícono de Pelis en tu inicio.',
    ],
    nextLabel: '¡Ya tengo el ícono!',
  },
  {
    id: 'tour',
    tag: 'Paso 6 de 6 · ¡Listo!',
    title: 'Así se usa Pelis',
    description:
      'Toca las pestañas dentro del celular de abajo para conocer cada sección de nuestra app:',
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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(step));
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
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
      className="min-h-[100dvh] bg-black text-[#F5F5F7] flex flex-col relative overflow-x-hidden"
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

      {/* Sticky Header + Interactive Progress Bar */}
      <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-2xl border-b border-white/[0.07]">
        <div className="max-w-md mx-auto px-4 pt-3 pb-2.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setCelebrated(false);
                setStep(0);
              }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-b from-[#26262C] to-[#121216] border border-white/12 flex items-center justify-center">
                <Film className="w-3.5 h-3.5 text-[#F5F5F7]" strokeWidth={1.9} />
              </div>
              <span className="text-[14.5px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                Pelis
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/[0.07] text-[#A1A1A6]">
                Guía Android
              </span>
            </button>

            <span className="text-[12px] font-medium text-[#8E8E93] tabular-nums">
              {step + 1} / {STEPS.length}
            </span>
          </div>

          {/* Clickable Segmented Progress Pills */}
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
                className="py-1 cursor-pointer group"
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

      {/* Main Step Card */}
      <main className="relative z-10 flex-1 w-full max-w-md mx-auto px-4 pt-5 pb-28">
        <div key={current.id} className="animate-step-in space-y-5">
          {/* Heading */}
          <div className="text-center space-y-1.5 px-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/[0.08] text-[11px] font-medium text-[#D1D1D6]">
              {isLast ? (
                <Heart className="w-3 h-3 fill-[#FF453A] text-[#FF453A]" />
              ) : (
                <Sparkles className="w-3 h-3 text-[#F5C451]" />
              )}
              <span>{current.tag}</span>
            </span>

            <h1 className="text-[25px] sm:text-[27px] font-semibold tracking-[-0.03em] text-white leading-tight">
              {current.title}
            </h1>

            <p className="text-[14px] text-[#A1A1A6] leading-relaxed">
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
              className="w-full h-12 rounded-2xl bg-[#0A84FF] hover:bg-[#0A84FF]/90 active:scale-[0.99] text-white font-semibold text-[14.5px] flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(10,132,255,0.35)] transition-all"
            >
              <span>Abrir WireGuard en Google Play</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {/* Bullets checklist */}
          {current.bullets && current.bullets.length > 0 && (
            <div className="rounded-2xl bg-[#121216] border border-white/[0.08] p-4 space-y-2.5">
              {current.bullets.map((line, i) => (
                <div key={line} className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-white/[0.08] text-[11px] font-semibold text-[#F5F5F7] flex items-center justify-center shrink-0 tabular-nums">
                    {i + 1}
                  </span>
                  <p className="text-[13.5px] text-[#E5E5EA] leading-snug">{line}</p>
                </div>
              ))}
            </div>
          )}

          {/* Helpful Tip Box */}
          {current.tip && (
            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-[12.5px] text-[#A1A1A6] leading-relaxed">
              <strong className="text-[#F5F5F7] font-medium">Tip: </strong>
              {current.tip}
            </div>
          )}

          {/* Final Step: Celebration Banner + Troubleshooting Accordion */}
          {isLast && (
            <div className="space-y-3">
              {celebrated && (
                <div className="relative overflow-hidden rounded-2xl bg-[#30D158]/15 border border-[#30D158]/40 p-4 text-center space-y-1.5 animate-pop-in">
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-around">
                    {['🍿', '🎬', '✨', '❤️', '🎞️'].map((emoji, idx) => (
                      <span
                        key={idx}
                        className="animate-confetti text-[18px]"
                        style={{ animationDelay: `${idx * 120}ms` }}
                      >
                        {emoji}
                      </span>
                    ))}
                  </div>
                  <p className="text-[16px] font-semibold text-[#30D158]">
                    ¡Todo listo, Polola! 🍿
                  </p>
                  <p className="text-[13px] text-[#E5E5EA] leading-relaxed">
                    Ya puedes abrir el ícono de <strong>Pelis</strong> en tu celular (con
                    WireGuard prendido) y ver qué ponemos hoy.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCelebrated(false);
                      setStep(0);
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#A1A1A6] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Ver la guía desde el principio</span>
                  </button>
                </div>
              )}

              {/* Troubleshooting accordion */}
              <div className="rounded-2xl bg-[#121216] border border-white/[0.08] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowHelp((v) => !v)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#E5E5EA]">
                    <HelpCircle className="w-4 h-4 text-[#8E8E93]" />
                    <span>¿Algo no carga o te atoraste?</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8E8E93] transition-transform ${
                      showHelp ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {showHelp && (
                  <div className="px-4 pb-4 pt-1 border-t border-white/[0.06] space-y-2 text-[12.5px] text-[#A1A1A6] leading-relaxed">
                    <p>
                      <strong className="text-white">1. No abre Pelis:</strong> entra a
                      WireGuard y revisa que el switch de <strong>pelis</strong> esté prendido
                      (debe verse la llavecita arriba).
                    </p>
                    <p>
                      <strong className="text-white">2. No sale “Instalar app”:</strong> si
                      abriste el link dentro de WhatsApp, toca <strong>⋮</strong> y dale en{' '}
                      <strong>“Abrir en Chrome”</strong> primero.
                    </p>
                    <p>
                      <strong className="text-white">3. ¿Sigue sin abrir?</strong> Mándale
                      captura a Pololo y lo arregla en 1 minuto.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Fixed Frosted Bottom Navigation */}
      <footer className="fixed bottom-0 inset-x-0 z-30 bg-[#0A0A0C]/88 backdrop-blur-2xl border-t border-white/[0.08] pb-safe">
        <div className="max-w-md mx-auto px-4 pt-3 flex items-center gap-2.5">
          {!isFirst && (
            <button
              type="button"
              onClick={() => {
                setCelebrated(false);
                setStep((s) => Math.max(0, s - 1));
              }}
              className="h-12 px-4 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-[#F5F5F7] text-[14px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors shrink-0 cursor-pointer"
              aria-label="Paso anterior"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Atrás</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleNext}
            className={`flex-1 h-12 px-5 rounded-full font-semibold text-[14.5px] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer ${
              isLast && celebrated
                ? 'bg-[#30D158] text-black hover:bg-[#30D158]/90'
                : 'bg-white text-black hover:bg-white/90'
            }`}
          >
            {isLast && celebrated ? (
              <>
                <Check className="w-4.5 h-4.5" strokeWidth={2.5} />
                <span>¡Listo!</span>
              </>
            ) : (
              <>
                <span>{current.nextLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}
