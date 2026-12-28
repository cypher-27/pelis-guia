import { useEffect, useState, type ReactNode } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Compass,
  Dices,
  Download,
  FileCode2,
  Film,
  Fingerprint,
  FolderOpen,
  Heart,
  KeyRound,
  Link2,
  MoreVertical,
  Plus,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Users,
  Wifi,
} from 'lucide-react';

/** Pulsing finger-tap indicator positioned over any target inside the phone frame */
function TapIndicator({
  top,
  left,
  color = 'white',
}: {
  top: string;
  left: string;
  color?: 'white' | 'blue' | 'green';
}) {
  const ringClass =
    color === 'blue'
      ? 'border-[#0A84FF]'
      : color === 'green'
        ? 'border-[#30D158]'
        : 'border-white';
  const dotClass =
    color === 'blue'
      ? 'bg-[#0A84FF] shadow-[0_0_16px_rgba(10,132,255,0.85)]'
      : color === 'green'
        ? 'bg-[#30D158] shadow-[0_0_16px_rgba(48,209,88,0.85)]'
        : 'bg-white shadow-[0_0_16px_rgba(255,255,255,0.85)]';

  return (
    <div
      className="pointer-events-none absolute z-30"
      style={{ top, left }}
      aria-hidden="true"
    >
      <span
        className={`tap-ring absolute w-8 h-8 rounded-full border-2 ${ringClass}`}
      />
      <span
        className={`tap-dot absolute w-3.5 h-3.5 rounded-full ring-2 ring-black/60 ${dotClass}`}
      />
    </div>
  );
}

/** Sleek, compact Android phone frame sized to fit a single viewport cleanly */
function AndroidFrame({
  vpnActive = false,
  children,
}: {
  vpnActive?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-[244px] sm:w-[260px] rounded-[28px] bg-[#16161B] p-[6px] border border-white/[0.14] shadow-[0_18px_50px_rgba(0,0,0,0.8)]">
      <div className="relative h-[264px] sm:h-[280px] w-full rounded-[22px] bg-[#0B0B0E] overflow-hidden flex flex-col border border-white/[0.06]">
        {/* Android Status Bar */}
        <div className="relative z-20 h-6 px-3.5 flex items-center justify-between text-[9.5px] font-medium text-[#D1D1D6] bg-black/55 shrink-0">
          <span className="tabular-nums">9:41</span>
          <span className="w-2 h-2 rounded-full bg-[#1C1C22] ring-1 ring-white/10" />
          <div className="flex items-center gap-1.5">
            {vpnActive && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#30D158]/20 text-[#30D158] text-[8px] font-semibold animate-pop-in">
                <KeyRound className="w-2.5 h-2.5" />
                VPN
              </span>
            )}
            <Wifi className="w-2.5 h-2.5 text-[#D1D1D6]" />
            <div className="w-3.5 h-2 rounded-[2px] border border-white/50 p-[1px] flex items-center">
              <div className="w-full h-full bg-[#30D158] rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Screen Content */}
        <div className="relative flex-1 overflow-hidden">{children}</div>

        {/* Android Gesture Bar */}
        <div className="h-2.5 bg-black/55 flex items-center justify-center shrink-0">
          <div className="w-14 h-[3px] rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}

/** Auto-advancing sub-step phase selector shown below multi-step mockups */
function PhasePills({
  labels,
  phase,
  onSelect,
}: {
  labels: string[];
  phase: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex items-center justify-center flex-wrap gap-1.5 mt-2.5">
      {labels.map((label, idx) => (
        <button
          key={label}
          type="button"
          onClick={() => onSelect(idx)}
          className={`h-6 px-2.5 rounded-full text-[10.5px] font-medium transition-all cursor-pointer ${
            phase === idx
              ? 'bg-white text-black shadow-sm'
              : 'bg-white/[0.06] text-[#8E8E93] hover:text-white'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function useAutoPhase(count: number, delayMs = 2700) {
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setPhase((p) => (p + 1) % count);
    }, delayMs);
    return () => window.clearInterval(id);
  }, [count, delayMs, paused]);

  const select = (idx: number) => {
    setPhase(idx);
    setPaused(true);
  };

  return { phase, select };
}

/* ========================================================================== */
/* STEP 0: WELCOME                                                            */
/* ========================================================================== */
export function WelcomeMockup() {
  return (
    <div className="relative py-2 flex items-center justify-center">
      <div
        className="pointer-events-none absolute w-48 h-48 rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(245,196,81,0.35) 0%, rgba(191,90,242,0.28) 55%, transparent 75%)',
        }}
      />

      <div className="relative flex items-center justify-center h-[196px] w-[264px]">
        <div className="animate-float-left absolute left-2 top-4 w-[82px] h-[120px] rounded-2xl bg-gradient-to-br from-[#2B1F3D] via-[#171724] to-[#0D0D12] border border-white/15 p-2 flex flex-col justify-between shadow-2xl">
          <span className="self-end px-1.5 py-0.5 rounded-full bg-black/50 text-[8.5px] text-[#F5C451] font-semibold">
            ★ 4.8
          </span>
          <div>
            <div className="w-9 h-1.5 rounded-full bg-white/70 mb-1" />
            <div className="w-6 h-1.5 rounded-full bg-white/30" />
          </div>
        </div>

        <div className="animate-float-right absolute right-2 top-5 w-[82px] h-[120px] rounded-2xl bg-gradient-to-br from-[#162C2B] via-[#141A24] to-[#0D0D12] border border-white/15 p-2 flex flex-col justify-between shadow-2xl">
          <span className="self-end w-4.5 h-4.5 rounded-full bg-[#30D158]/20 text-[#30D158] flex items-center justify-center">
            <Heart className="w-2.5 h-2.5 fill-[#30D158]" />
          </span>
          <div>
            <div className="w-10 h-1.5 rounded-full bg-white/70 mb-1" />
            <div className="w-5 h-1.5 rounded-full bg-white/30" />
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-20 h-20 rounded-[24px] bg-gradient-to-b from-[#2A2A32] to-[#111116] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex items-center justify-center">
            <Film className="w-9 h-9 text-[#F5F5F7]" strokeWidth={1.6} />
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.08] border border-white/12 backdrop-blur-md">
            <Sparkles className="w-3 h-3 text-[#F5C451]" />
            <span className="text-[11px] font-medium text-[#F5F5F7]">
              Pololo &amp; Polola
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* STEP 1: INSTALL WIREGUARD FROM GOOGLE PLAY                                 */
/* ========================================================================== */
export function PlayStoreMockup() {
  const { phase, select } = useAutoPhase(2, 2500);

  return (
    <div>
      <AndroidFrame>
        <div className="p-3.5 h-full flex flex-col bg-[#101114]">
          <div className="flex items-center justify-between text-[10.5px] text-[#8E8E93] mb-3">
            <span className="font-semibold text-[#D1D1D6]">Google Play</span>
            <Search className="w-3.5 h-3.5" />
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#88171A] border border-white/15 flex items-center justify-center shadow-lg shrink-0">
              <ShieldCheck className="w-6 h-6 text-white" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-white leading-tight">WireGuard</p>
              <p className="text-[10px] text-[#30D158] mt-0.5">WireGuard Development Team</p>
              <p className="text-[9.5px] text-[#8E8E93]">Gratis · Sin anuncios</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 my-3 py-2 border-y border-white/[0.07] text-center">
            <div>
              <p className="text-[10.5px] font-semibold text-white">4.7 ★</p>
              <p className="text-[8.5px] text-[#8E8E93]">Reseñas</p>
            </div>
            <div>
              <p className="text-[10.5px] font-semibold text-white">12 MB</p>
              <p className="text-[8.5px] text-[#8E8E93]">Ligera</p>
            </div>
            <div>
              <p className="text-[10.5px] font-semibold text-white">10M+</p>
              <p className="text-[8.5px] text-[#8E8E93]">Descargas</p>
            </div>
          </div>

          <div className="relative mt-auto">
            {phase === 0 ? (
              <div className="h-9 rounded-full bg-[#0A84FF] text-white text-[12.5px] font-semibold flex items-center justify-center shadow-lg">
                Instalar
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="h-9 rounded-full bg-[#30D158] text-black text-[12.5px] font-semibold flex items-center justify-center gap-1.5 animate-pop-in">
                  <Check className="w-4 h-4" strokeWidth={2.6} />
                  <span>Abrir</span>
                </div>
                <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-[#30D158] rounded-full animate-install-bar" />
                </div>
              </div>
            )}
            {phase === 0 && <TapIndicator top="55%" left="62%" color="white" />}
          </div>
        </div>
      </AndroidFrame>

      <PhasePills
        labels={['1. Tocar Instalar', '2. ¡Lista!']}
        phase={phase}
        onSelect={select}
      />
    </div>
  );
}

/* ========================================================================== */
/* STEP 2: IMPORT pelis.conf                                                  */
/* ========================================================================== */
export function ImportConfMockup() {
  const { phase, select } = useAutoPhase(3, 2800);

  return (
    <div>
      <AndroidFrame>
        {phase === 0 && (
          <div className="h-full flex flex-col bg-[#0B141A]">
            <div className="px-3 py-2 bg-[#1F2C34] flex items-center gap-2 border-b border-white/[0.06]">
              <span className="w-6 h-6 rounded-full bg-[#0A84FF] text-white text-[10px] font-semibold flex items-center justify-center">
                P
              </span>
              <div>
                <p className="text-[11.5px] font-semibold text-white leading-tight">Pololo</p>
                <p className="text-[9px] text-[#8696A0]">en línea</p>
              </div>
            </div>

            <div className="p-3 space-y-2 flex-1">
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[#1F2C34] px-2.5 py-2 text-[10.5px] text-[#E9EDEF]">
                Aquí está tu llave para Pelis 🎬
              </div>

              <div className="relative max-w-[94%] rounded-2xl rounded-tl-sm bg-[#1F2C34] p-2 border border-white/10">
                <div className="flex items-center gap-2 rounded-xl bg-black/30 p-2">
                  <div className="w-8 h-8 rounded-lg bg-[#88171A] flex items-center justify-center shrink-0">
                    <FileCode2 className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold text-white truncate">pelis.conf</p>
                    <p className="text-[9px] text-[#8696A0]">1 KB · CONF</p>
                  </div>
                  <div className="w-6.5 h-6.5 rounded-full bg-[#00A884]/20 text-[#00A884] flex items-center justify-center shrink-0">
                    <Download className="w-3.5 h-3.5" />
                  </div>
                </div>
                <p className="text-[9px] text-[#00A884] mt-1.5 flex items-center gap-1">
                  <Check className="w-2.5 h-2.5" />
                  Tócalo para descargarlo
                </p>
                <TapIndicator top="44%" left="82%" color="green" />
              </div>
            </div>
          </div>
        )}

        {phase === 1 && (
          <div className="h-full flex flex-col bg-[#121216] p-3">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[14px] font-semibold text-white">WireGuard</p>
              <MoreVertical className="w-3.5 h-3.5 text-[#8E8E93]" />
            </div>

            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
              <ShieldCheck className="w-7 h-7 text-[#8E8E93] mb-1" />
              <p className="text-[10px] text-[#8E8E93]">Sin túneles todavía</p>
            </div>

            <div className="relative rounded-2xl bg-[#1E1E24] border border-white/12 p-1.5 space-y-1 shadow-2xl mb-10 animate-pop-in">
              <div className="relative flex items-center gap-2 px-2 py-1.5 rounded-xl bg-[#0A84FF]/22 border border-[#0A84FF]/45 text-white">
                <FolderOpen className="w-3.5 h-3.5 text-[#64D2FF] shrink-0" />
                <span className="text-[10px] font-semibold leading-tight">
                  Importar desde archivo o archivo comprimido
                </span>
                <TapIndicator top="52%" left="72%" color="blue" />
              </div>
              <div className="px-2 py-1 text-[9.5px] text-[#8E8E93]">
                Escanear desde código QR
              </div>
            </div>

            <div className="absolute bottom-2.5 right-3 w-9 h-9 rounded-2xl bg-[#0A84FF] text-white flex items-center justify-center shadow-lg">
              <Plus className="w-4.5 h-4.5" />
            </div>
          </div>
        )}

        {phase === 2 && (
          <div className="h-full flex flex-col bg-[#121216] p-3">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[12px] font-semibold text-white">Descargas / Recientes</p>
              <span className="text-[9.5px] text-[#8E8E93]">Archivos</span>
            </div>

            <div className="space-y-2">
              <div className="relative flex items-center gap-2 p-2 rounded-xl bg-[#30D158]/15 border border-[#30D158]/50">
                <div className="w-7.5 h-7.5 rounded-lg bg-[#88171A] flex items-center justify-center shrink-0">
                  <FileCode2 className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-semibold text-white">pelis.conf</p>
                  <p className="text-[9px] text-[#30D158]">Justo ahora · Descargas</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#30D158] shrink-0" />
                <TapIndicator top="52%" left="58%" color="green" />
              </div>

              <div className="flex items-center gap-2 p-2 rounded-xl bg-white/[0.03] opacity-35">
                <div className="w-7 h-7 rounded-lg bg-white/10" />
                <div className="space-y-1 flex-1">
                  <div className="w-20 h-1.5 rounded bg-white/25" />
                  <div className="w-12 h-1.5 rounded bg-white/15" />
                </div>
              </div>
            </div>

            <div className="mt-auto rounded-xl bg-[#30D158]/12 border border-[#30D158]/30 p-2.5 text-center animate-pop-in">
              <p className="text-[10.5px] font-semibold text-[#30D158]">
                ¡Aparecerá el túnel “pelis” en WireGuard!
              </p>
            </div>
          </div>
        )}
      </AndroidFrame>

      <PhasePills
        labels={['1. Bajar de WhatsApp', '2. Tocar +', '3. Elegir pelis.conf']}
        phase={phase}
        onSelect={select}
      />
    </div>
  );
}

/* ========================================================================== */
/* STEP 3: TURN ON VPN SWITCH                                                 */
/* ========================================================================== */
export function ToggleVpnMockup() {
  const { phase, select } = useAutoPhase(2, 2300);
  const isOn = phase === 1;

  return (
    <div>
      <AndroidFrame vpnActive={isOn}>
        <div className="h-full flex flex-col bg-[#121216] p-3.5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[14px] font-semibold text-white">WireGuard</p>
            <MoreVertical className="w-3.5 h-3.5 text-[#8E8E93]" />
          </div>

          <div
            className={`relative rounded-2xl p-3 border transition-all duration-300 flex items-center justify-between ${
              isOn
                ? 'bg-[#30D158]/12 border-[#30D158]/40'
                : 'bg-white/[0.05] border-white/[0.09]'
            }`}
          >
            <div>
              <p className="text-[13.5px] font-semibold text-white">pelis</p>
              <p
                className={`text-[10px] mt-0.5 font-medium transition-colors ${
                  isOn ? 'text-[#30D158]' : 'text-[#8E8E93]'
                }`}
              >
                {isOn ? 'Conectado · Llave activa' : 'Inactivo · Toca para prender'}
              </p>
            </div>

            <div
              className={`relative w-11 h-6.5 rounded-full p-1 transition-colors duration-300 ${
                isOn ? 'bg-[#30D158]' : 'bg-white/20'
              }`}
            >
              <div
                className={`w-4.5 h-4.5 rounded-full bg-white shadow transition-transform duration-300 ${
                  isOn ? 'translate-x-4.5' : 'translate-x-0'
                }`}
              />
            </div>

            {!isOn && <TapIndicator top="50%" left="84%" color="green" />}
          </div>

          <div className="mt-auto rounded-xl bg-white/[0.04] border border-white/[0.07] p-3 space-y-1">
            <div className="flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  isOn ? 'bg-[#30D158]' : 'bg-[#636366]'
                }`}
              />
              <span className="text-[10.5px] font-medium text-[#E5E5EA]">
                {isOn ? '¡Ya puedes entrar a Pelis!' : 'Primera vez: dale en Aceptar'}
              </span>
            </div>
            <p className="text-[10px] text-[#8E8E93] leading-snug">
              {isOn
                ? 'Verás una llavecita arriba. Tu Wi-Fi y datos normales siguen igual de rápidos.'
                : 'Android mostrará “Solicitud de conexión”, solo acepta para activar la llave.'}
            </p>
          </div>
        </div>
      </AndroidFrame>

      <PhasePills
        labels={['1. Tocar switch', '2. ¡Conectado!']}
        phase={phase}
        onSelect={select}
      />
    </div>
  );
}

/* ========================================================================== */
/* STEP 4: OPEN INVITE LINK + REGISTER + FINGERPRINT                          */
/* ========================================================================== */
export function RegisterMockup() {
  const { phase, select } = useAutoPhase(3, 2900);

  return (
    <div>
      <AndroidFrame vpnActive>
        {phase === 0 && (
          <div className="h-full flex flex-col bg-[#0B141A]">
            <div className="px-3 py-2 bg-[#1F2C34] flex items-center gap-2 border-b border-white/[0.06]">
              <span className="w-6 h-6 rounded-full bg-[#0A84FF] text-white text-[10px] font-semibold flex items-center justify-center">
                P
              </span>
              <div>
                <p className="text-[11.5px] font-semibold text-white leading-tight">Pololo</p>
                <p className="text-[9px] text-[#8696A0]">en línea</p>
              </div>
            </div>

            <div className="p-3 space-y-2">
              <div className="relative rounded-2xl rounded-tl-sm bg-[#1F2C34] p-2.5 border border-white/10 space-y-1.5">
                <p className="text-[10.5px] text-[#E9EDEF]">
                  Ya con WireGuard prendido, toca tu link:
                </p>
                <div className="rounded-lg bg-black/35 px-2 py-1.5 flex items-center gap-1.5 text-[#53BDEB]">
                  <Link2 className="w-3 h-3 shrink-0" />
                  <span className="text-[10px] underline truncate">
                    tu-link-privado/?invite=••••
                  </span>
                </div>
                <TapIndicator top="70%" left="55%" color="blue" />
              </div>

              <div className="rounded-xl bg-[#FF9F0A]/12 border border-[#FF9F0A]/30 p-2 text-[9.5px] text-[#FFD60A] leading-snug">
                Si abre dentro de WhatsApp, toca <strong>⋮</strong> y elige{' '}
                <strong>“Abrir en Chrome”</strong>.
              </div>
            </div>
          </div>
        )}

        {phase === 1 && (
          <div className="h-full flex flex-col justify-center bg-black p-3">
            <div className="rounded-2xl bg-[#121216] border border-white/10 p-2.5 space-y-1.5 text-[9.5px]">
              <div className="flex items-center justify-center gap-1.5 pb-0.5">
                <Film className="w-3.5 h-3.5 text-white" />
                <span className="text-[12px] font-semibold text-white">Pelis</span>
              </div>
              <div className="px-2 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-between">
                <span className="text-[#8E8E93]">Invitación:</span>
                <span className="text-[#30D158] font-mono">✓ Lista</span>
              </div>
              <div className="px-2 py-1 rounded-lg bg-white/[0.06] border border-white/15 text-white">
                Usuario: <span className="text-[#D1D1D6]">polola</span>
              </div>
              <div className="px-2 py-1 rounded-lg bg-white/[0.06] border border-white/15 text-white">
                Nombre: <span className="text-[#D1D1D6]">Polola</span>
              </div>
              <div className="px-2 py-1 rounded-lg bg-white/[0.06] border border-white/15 text-white">
                Contraseña: <span className="text-[#D1D1D6]">••••••••</span>
              </div>
              <div className="relative h-7 mt-1 rounded-full bg-white text-black font-semibold flex items-center justify-center text-[10px]">
                Crear cuenta →
                <TapIndicator top="50%" left="68%" color="blue" />
              </div>
            </div>
          </div>
        )}

        {phase === 2 && (
          <div className="h-full flex flex-col items-center justify-center bg-black p-3.5 text-center">
            <div className="w-full rounded-2xl bg-[#121216] border border-white/10 p-3.5 space-y-2.5 animate-pop-in">
              <div className="mx-auto w-11 h-11 rounded-full bg-[#30D158]/15 border border-[#30D158]/40 flex items-center justify-center">
                <Fingerprint className="w-5.5 h-5.5 text-[#30D158]" />
              </div>
              <div>
                <p className="text-[12.5px] font-semibold text-white">Entra con tu huella</p>
                <p className="text-[9.5px] text-[#8E8E93] mt-1 leading-snug">
                  Te ofrecerá guardar tu huella para no volver a escribir contraseña.
                </p>
              </div>
              <div className="relative h-7.5 rounded-full bg-white text-black font-semibold text-[10.5px] flex items-center justify-center gap-1.5">
                <Fingerprint className="w-3.5 h-3.5" />
                <span>Registrar dispositivo</span>
                <TapIndicator top="52%" left="72%" color="green" />
              </div>
            </div>
          </div>
        )}
      </AndroidFrame>

      <PhasePills
        labels={['1. Abrir link', '2. Crear cuenta', '3. Huella']}
        phase={phase}
        onSelect={select}
      />
    </div>
  );
}

/* ========================================================================== */
/* STEP 5: INSTALL PWA ON ANDROID CHROME                                      */
/* ========================================================================== */
export function InstallPwaMockup() {
  const { phase, select } = useAutoPhase(3, 2700);

  return (
    <div>
      <AndroidFrame vpnActive>
        {phase === 0 && (
          <div className="h-full flex flex-col bg-black">
            <div className="relative px-2.5 py-1.5 bg-[#1A1A20] border-b border-white/10 flex items-center gap-2">
              <div className="flex-1 h-6.5 px-2.5 rounded-full bg-black/50 border border-white/10 flex items-center gap-1.5 text-[9.5px] text-[#A1A1A6]">
                <ShieldCheck className="w-3 h-3 text-[#30D158]" />
                <span>Pelis · Chrome</span>
              </div>
              <div className="relative w-6.5 h-6.5 rounded-full bg-white/10 flex items-center justify-center text-white">
                <MoreVertical className="w-3.5 h-3.5" />
                <TapIndicator top="55%" left="50%" color="white" />
              </div>
            </div>

            <div className="p-3 space-y-2.5 opacity-80">
              <div className="h-24 rounded-2xl bg-gradient-to-br from-[#2C223B] to-[#121216] border border-white/10 p-2.5 flex flex-col justify-end">
                <p className="text-[11.5px] font-semibold text-white">Nuestra lista</p>
                <p className="text-[9px] text-[#A1A1A6]">Por ver juntos</p>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-16 rounded-xl bg-white/[0.06]" />
                <div className="h-16 rounded-xl bg-white/[0.06]" />
                <div className="h-16 rounded-xl bg-white/[0.06]" />
              </div>
            </div>
          </div>
        )}

        {phase === 1 && (
          <div className="h-full flex flex-col bg-black relative">
            <div className="px-2.5 py-1.5 bg-[#1A1A20] border-b border-white/10 flex items-center gap-2 opacity-45">
              <div className="flex-1 h-6.5 px-2.5 rounded-full bg-black/50 flex items-center text-[9.5px] text-[#A1A1A6]">
                Pelis · Chrome
              </div>
              <MoreVertical className="w-3.5 h-3.5 text-white" />
            </div>

            <div className="absolute top-1.5 right-2 w-[178px] rounded-2xl bg-[#22222A] border border-white/15 shadow-2xl p-1.5 space-y-0.5 animate-pop-in">
              <div className="px-2 py-1 text-[10px] text-[#8E8E93]">Nueva pestaña</div>
              <div className="relative px-2 py-1.5 rounded-xl bg-[#0A84FF]/22 border border-[#0A84FF]/55 flex items-center gap-1.5 text-white">
                <Smartphone className="w-3.5 h-3.5 text-[#64D2FF] shrink-0" />
                <span className="text-[9.5px] font-semibold leading-tight">
                  Agregar a pantalla principal / Instalar app
                </span>
                <TapIndicator top="55%" left="72%" color="blue" />
              </div>
              <div className="px-2 py-1 text-[10px] text-[#8E8E93]">Compartir…</div>
            </div>

            <div className="mt-auto m-2.5 rounded-xl bg-[#18181E] border border-white/10 p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#141418] border border-white/15 flex items-center justify-center">
                  <Film className="w-3.5 h-3.5 text-white" />
                </div>
                <p className="text-[10.5px] font-semibold text-white">Instalar Pelis</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#0A84FF] text-[9.5px] font-semibold text-white">
                Instalar
              </span>
            </div>
          </div>
        )}

        {phase === 2 && (
          <div className="h-full flex flex-col justify-between p-3.5 bg-gradient-to-b from-[#171525] via-[#101018] to-[#08080B]">
            <div className="text-center">
              <p className="text-[20px] font-light tracking-tight text-white">9:41</p>
              <p className="text-[9.5px] text-[#A1A1A6]">Pantalla de inicio</p>
            </div>

            <div className="grid grid-cols-4 gap-2.5 items-start my-auto">
              <div className="flex flex-col items-center gap-1 opacity-40">
                <div className="w-9 h-9 rounded-xl bg-[#25D366]/35" />
                <span className="text-[8px] text-[#A1A1A6]">Chats</span>
              </div>
              <div className="flex flex-col items-center gap-1 opacity-40">
                <div className="w-9 h-9 rounded-xl bg-[#FF453A]/35" />
                <span className="text-[8px] text-[#A1A1A6]">Música</span>
              </div>
              <div className="flex flex-col items-center gap-1 opacity-40">
                <div className="w-9 h-9 rounded-xl bg-[#0A84FF]/35" />
                <span className="text-[8px] text-[#A1A1A6]">Fotos</span>
              </div>

              <div className="flex flex-col items-center gap-1 animate-pop-in">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#2A2A32] to-[#111115] border-2 border-[#30D158] shadow-[0_0_20px_rgba(48,209,88,0.45)] flex items-center justify-center">
                  <Film className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="text-[9px] font-semibold text-white">Pelis</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#30D158]/15 border border-[#30D158]/35 px-2.5 py-1.5 text-center text-[10px] font-medium text-[#30D158]">
              ¡Ya quedó como app en tu celular!
            </div>
          </div>
        )}
      </AndroidFrame>

      <PhasePills
        labels={['1. Menú ⋮', '2. Instalar app', '3. ¡En Inicio!']}
        phase={phase}
        onSelect={select}
      />
    </div>
  );
}

/* ========================================================================== */
/* STEP 6: INTERACTIVE MINI TOUR OF PELIS                                     */
/* ========================================================================== */
type TourTab = 'shared' | 'explore' | 'library' | 'partner';

const TOUR_INFO: Record<TourTab, { subtitle: string; badge: string }> = {
  shared: {
    subtitle: 'Lista compartida por ver, dado aleatorio y pestaña de vistas juntos.',
    badge: 'Juntos',
  },
  explore: {
    subtitle: 'Busca pelis o series y ve en qué plataforma de México están.',
    badge: 'Explorar',
  },
  library: {
    subtitle: 'Guarda tus vistas, ponles estrellas (1–5 ★) y escribe notas.',
    badge: 'Mi Lista',
  },
  partner: {
    subtitle: 'Checa qué ha visto Pololo, sus estrellas y las que tienen en común.',
    badge: 'Pareja',
  },
};

export function InteractiveTourMockup() {
  const [activeTab, setActiveTab] = useState<TourTab>('shared');
  const [randomTitle, setRandomTitle] = useState('Interstellar');
  const sampleMovies = [
    'Interstellar',
    'Spider-Verse',
    'La La Land',
    'Dune: Parte Dos',
    'Whiplash',
  ];

  function rollRandom() {
    const others = sampleMovies.filter((m) => m !== randomTitle);
    setRandomTitle(others[Math.floor(Math.random() * others.length)]);
  }

  const info = TOUR_INFO[activeTab];

  return (
    <div className="space-y-2.5">
      <AndroidFrame vpnActive>
        <div className="h-full flex flex-col bg-black">
          <div className="px-3 py-1.5 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-4.5 h-4.5 rounded-md bg-[#1C1C22] border border-white/10 flex items-center justify-center">
                <Film className="w-2.5 h-2.5 text-white" />
              </div>
              <span className="text-[11px] font-semibold text-white">Pelis</span>
            </div>
            <span className="w-4.5 h-4.5 rounded-full bg-[#BF5AF2] text-[9px] font-semibold text-white flex items-center justify-center">
              P
            </span>
          </div>

          <div className="flex-1 p-2.5 overflow-hidden">
            {activeTab === 'shared' && (
              <div className="space-y-2 animate-step-in">
                <div className="flex items-center justify-between">
                  <div className="inline-flex p-0.5 rounded-full bg-white/[0.07] text-[9px]">
                    <span className="px-2 py-0.5 rounded-full bg-white text-black font-semibold">
                      Por ver
                    </span>
                    <span className="px-1.5 py-0.5 text-[#8E8E93]">Vistas juntos</span>
                  </div>
                  <button
                    type="button"
                    onClick={rollRandom}
                    className="px-2 py-0.5 rounded-full bg-white/12 hover:bg-white/20 text-[9px] text-white font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Dices className="w-2.5 h-2.5 text-[#F5C451]" />
                    Dado
                  </button>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-[#2B2040] via-[#161620] to-[#0F0F14] border border-white/12 p-2.5 space-y-1">
                  <span className="inline-flex items-center gap-1 text-[8.5px] text-[#F5C451] font-medium">
                    <Sparkles className="w-2.5 h-2.5" />
                    Siguiente juntos
                  </span>
                  <p className="text-[14px] font-semibold text-white leading-tight">
                    {randomTitle}
                  </p>
                  <p className="text-[9px] text-[#A1A1A6]">Toca “Dado” arriba para probar ✨</p>
                </div>
              </div>
            )}

            {activeTab === 'explore' && (
              <div className="space-y-2 animate-step-in">
                <div className="h-7 px-2.5 rounded-xl bg-[#16161B] border border-white/10 flex items-center gap-1.5 text-[9.5px] text-[#8E8E93]">
                  <Search className="w-3 h-3" />
                  <span>Buscar películas o series…</span>
                </div>
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-medium text-white">
                      Disponible en México
                    </span>
                    <span className="text-[9px] text-[#F5C451]">★ 8.4</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {['Netflix', 'Max', 'Prime', 'Disney+'].map((p) => (
                      <span
                        key={p}
                        className="px-2 py-0.5 rounded-md bg-white/10 text-[9px] text-[#E5E5EA]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'library' && (
              <div className="space-y-2 animate-step-in">
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-2.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-medium text-white">Tu calificación</span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-3 h-3 fill-[#F5C451] text-[#F5C451]"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-lg bg-black/40 border border-white/[0.07] p-2 text-[9px] text-[#D1D1D6] italic">
                    “Me encantó el final, hay que verla otra vez”
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'partner' && (
              <div className="space-y-2 animate-step-in">
                <div className="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-0.5 rounded-full bg-white text-black">
                  <span className="w-4.5 h-4.5 rounded-full bg-[#0A84FF] text-white text-[9px] font-semibold flex items-center justify-center">
                    P
                  </span>
                  <span className="text-[10px] font-semibold">Pololo</span>
                </div>
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-2.5 space-y-1.5">
                  <p className="text-[10px] font-medium text-white">
                    Ve sus pelis vistas y las que tienen en común
                  </p>
                  <div className="flex items-center gap-1.5 text-[9px] text-[#A1A1A6]">
                    <span className="px-2 py-0.5 rounded-md bg-white/10 text-white">Vistas</span>
                    <span className="px-2 py-0.5 rounded-md bg-[#BF5AF2]/25 text-[#E5B8FF]">
                      En común
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Bottom Tab Bar */}
          <div className="grid grid-cols-4 h-11 bg-[#0D0D10] border-t border-white/[0.08] shrink-0">
            {(
              [
                { id: 'shared', label: 'Juntos', icon: Heart },
                { id: 'explore', label: 'Explorar', icon: Compass },
                { id: 'library', label: 'Mi Lista', icon: Bookmark },
                { id: 'partner', label: 'Pareja', icon: Users },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#6E6E73] hover:text-[#A1A1A6]'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      active && t.id === 'shared' ? 'fill-white' : ''
                    }`}
                  />
                  <span className="text-[8px] font-medium">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </AndroidFrame>

      {/* Active tab description card */}
      <div className="rounded-2xl bg-[#121216] border border-white/[0.08] px-3.5 py-2.5 text-center">
        <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#F5C451] mb-0.5">
          {info.badge} · Toca las pestañas del cel
        </span>
        <p className="text-[12.5px] text-[#D1D1D6] leading-snug">{info.subtitle}</p>
      </div>
    </div>
  );
}
