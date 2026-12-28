import { useState, type ReactNode } from 'react';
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
  Heart,
  KeyRound,
  Link2,
  MoreVertical,
  Search,
  ShieldCheck,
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
  phaseKey,
  children,
}: {
  vpnActive?: boolean;
  phaseKey?: string | number;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-[244px] sm:w-[260px] rounded-[28px] bg-[#16161B] p-[6px] border border-white/[0.14] shadow-[0_18px_50px_rgba(0,0,0,0.8)]">
      <div className="relative h-[256px] sm:h-[272px] w-full rounded-[22px] bg-[#0B0B0E] overflow-hidden flex flex-col border border-white/[0.06]">
        {/* Android Status Bar */}
        <div className="relative z-20 h-6 px-3.5 flex items-center justify-between text-[9.5px] font-medium text-[#D1D1D6] bg-black/75 shrink-0">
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

        {/* Animated Screen Content */}
        <div key={phaseKey} className="relative flex-1 overflow-hidden animate-phase-in">
          {children}
        </div>

        {/* Android Gesture Bar */}
        <div className="h-2.5 bg-black/75 flex items-center justify-center shrink-0">
          <div className="w-14 h-[3px] rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* STEP 0: WELCOME                                                            */
/* ========================================================================== */
export function WelcomeMockup() {
  return (
    <div className="relative py-1 flex items-center justify-center">
      <div
        className="pointer-events-none absolute w-48 h-48 rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(255,69,58,0.28) 0%, rgba(191,90,242,0.28) 50%, transparent 75%)',
        }}
      />

      <div className="relative flex items-center justify-center h-[182px] w-[264px]">
        <div className="animate-float-left absolute left-2 top-3 w-[80px] h-[116px] rounded-2xl bg-gradient-to-br from-[#2B1F3D] via-[#171724] to-[#0D0D12] border border-white/15 p-2 flex flex-col justify-between shadow-2xl">
          <span className="self-end px-1.5 py-0.5 rounded-full bg-black/50 text-[8.5px] text-[#F5C451] font-semibold">
            ★ 5.0
          </span>
          <div>
            <div className="w-9 h-1.5 rounded-full bg-white/70 mb-1" />
            <div className="w-6 h-1.5 rounded-full bg-white/30" />
          </div>
        </div>

        <div className="animate-float-right absolute right-2 top-4 w-[80px] h-[116px] rounded-2xl bg-gradient-to-br from-[#2C1824] via-[#181424] to-[#0D0D12] border border-white/15 p-2 flex flex-col justify-between shadow-2xl">
          <span className="self-end w-4.5 h-4.5 rounded-full bg-[#FF453A]/20 text-[#FF453A] flex items-center justify-center">
            <Heart className="w-2.5 h-2.5 fill-[#FF453A]" />
          </span>
          <div>
            <div className="w-10 h-1.5 rounded-full bg-white/70 mb-1" />
            <div className="w-5 h-1.5 rounded-full bg-white/30" />
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-19 h-19 rounded-[22px] bg-gradient-to-b from-[#2A2A32] to-[#111116] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex items-center justify-center">
            <Film className="w-8.5 h-8.5 text-[#F5F5F7]" strokeWidth={1.6} />
          </div>
          <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.08] border border-white/12 backdrop-blur-md">
            <Heart className="w-3 h-3 fill-[#FF453A] text-[#FF453A]" />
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
/* STEP 1: INSTALL WIREGUARD FROM GOOGLE PLAY (Real screenshot!)              */
/* ========================================================================== */
export function PlayStoreMockup({ phase }: { phase: number }) {
  return (
    <AndroidFrame phaseKey={`ps-${phase}`}>
      <div className="relative h-full w-full bg-[#131314]">
        <img
          src="./screens/play.webp"
          alt="WireGuard en Google Play"
          className="w-full h-full object-cover object-top"
        />

        {phase === 0 ? (
          <>
            <TapIndicator top="38%" left="72%" color="blue" />
            <div className="absolute inset-x-2.5 bottom-2.5 rounded-xl bg-black/82 backdrop-blur-md border border-white/15 px-2.5 py-1.5 text-center text-[10px] text-[#E5E5EA]">
              Es esta del <strong className="text-white">dragón rojo</strong> · dale en{' '}
              <strong className="text-[#64D2FF]">Instalar</strong>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 bg-black/55 backdrop-blur-[1.5px] flex items-end p-3">
            <div className="w-full rounded-2xl bg-[#121216]/95 border border-[#30D158]/45 p-3 text-center space-y-1.5 animate-pop-in">
              <div className="mx-auto w-8 h-8 rounded-full bg-[#30D158]/20 text-[#30D158] flex items-center justify-center">
                <Check className="w-4.5 h-4.5" strokeWidth={2.6} />
              </div>
              <p className="text-[11.5px] font-semibold text-white">¡WireGuard lista!</p>
              <p className="text-[9.5px] text-[#A1A1A6]">
                Cuando termine de instalarse, ya podemos cargar tu llave.
              </p>
            </div>
          </div>
        )}
      </div>
    </AndroidFrame>
  );
}

/* ========================================================================== */
/* STEP 2: IMPORT pelis.conf (Real WireGuard bottom sheet screenshot!)        */
/* ========================================================================== */
export function ImportConfMockup({ phase }: { phase: number }) {
  return (
    <AndroidFrame phaseKey={`imp-${phase}`}>
      {phase === 0 && (
        <div className="h-full flex flex-col bg-[#0B141A]">
          <div className="px-3 py-2 bg-[#1F2C34] flex items-center gap-2 border-b border-white/[0.06]">
            <span className="w-6 h-6 rounded-full bg-[#0A84FF] text-white text-[10px] font-semibold flex items-center justify-center">
              P
            </span>
            <div>
              <p className="text-[11.5px] font-semibold text-white leading-tight">Pololo ❤️</p>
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
        <div className="relative h-full w-full bg-[#0E0E13]">
          <img
            src="./screens/wg_import.webp"
            alt="Menú de importar archivo en WireGuard"
            className="w-full h-full object-cover object-bottom"
          />
          <div className="absolute inset-x-2.5 top-2.5 rounded-xl bg-white/[0.08] backdrop-blur-md border border-white/12 px-2.5 py-2 text-center">
            <p className="text-[10px] font-medium text-white">
              Al tocar el botón <strong className="text-[#64D2FF]">“+”</strong> en WireGuard sale esto:
            </p>
            <p className="text-[9px] text-[#A1A1A6] mt-0.5">
              En español: “Importar desde archivo o archivo comprimido”
            </p>
          </div>
          <TapIndicator top="67%" left="38%" color="blue" />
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

          <div className="mt-auto rounded-xl bg-[#30D158]/12 border border-[#30D158]/30 p-2 text-center animate-pop-in">
            <p className="text-[10.5px] font-semibold text-[#30D158]">
              ¡Listo! Ya aparecerá “pelis” en WireGuard
            </p>
          </div>
        </div>
      )}
    </AndroidFrame>
  );
}

/* ========================================================================== */
/* STEP 3: TURN ON VPN SWITCH (Real WireGuard Pelis switch screenshot!)       */
/* ========================================================================== */
export function ToggleVpnMockup({ phase }: { phase: number }) {
  const isOn = phase === 1;

  return (
    <AndroidFrame vpnActive={isOn} phaseKey={`vpn-${phase}`}>
      <div className="relative h-full w-full bg-[#0E0E13]">
        <img
          src="./screens/wg_switch.webp"
          alt="Túnel Pelis encendido en WireGuard"
          className="w-full h-full object-cover object-top"
        />

        {!isOn ? (
          <>
            <TapIndicator top="22%" left="89%" color="green" />
            <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/[0.07] backdrop-blur-md border border-white/12 p-2.5 space-y-1">
              <p className="text-[10.5px] font-semibold text-white">
                Toca el switch de “Pelis”
              </p>
              <p className="text-[9.5px] text-[#A1A1A6] leading-snug">
                La primera vez Android te pedirá permiso (“Solicitud de conexión”), solo dale en{' '}
                <strong className="text-white">Aceptar</strong>.
              </p>
            </div>
          </>
        ) : (
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#30D158]/16 backdrop-blur-md border border-[#30D158]/45 p-2.5 space-y-1 animate-pop-in">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#30D158] shrink-0" />
              <p className="text-[10.5px] font-semibold text-[#30D158]">
                ¡Conectado! Llave activa
              </p>
            </div>
            <p className="text-[9.5px] text-[#E5E5EA] leading-snug">
              Verás una llavecita arriba en tu cel. Tu internet normal sigue igual de rápido.
            </p>
          </div>
        )}
      </div>
    </AndroidFrame>
  );
}

/* ========================================================================== */
/* STEP 4: OPEN INVITE LINK + REGISTER + FINGERPRINT                          */
/* ========================================================================== */
export function RegisterMockup({ phase }: { phase: number }) {
  return (
    <AndroidFrame vpnActive phaseKey={`reg-${phase}`}>
      {phase === 0 && (
        <div className="h-full flex flex-col bg-[#0B141A]">
          <div className="px-3 py-2 bg-[#1F2C34] flex items-center gap-2 border-b border-white/[0.06]">
            <span className="w-6 h-6 rounded-full bg-[#0A84FF] text-white text-[10px] font-semibold flex items-center justify-center">
              P
            </span>
            <div>
              <p className="text-[11.5px] font-semibold text-white leading-tight">Pololo ❤️</p>
              <p className="text-[9px] text-[#8696A0]">en línea</p>
            </div>
          </div>

          <div className="p-3 space-y-2">
            <div className="relative rounded-2xl rounded-tl-sm bg-[#1F2C34] p-2.5 border border-white/10 space-y-1.5">
              <p className="text-[10.5px] text-[#E9EDEF]">
                Ya con WireGuard prendido, abre tu invitación ❤️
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
              <span className="text-[#30D158] font-mono">✓ Ya viene lista</span>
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
                Te ofrecerá guardar tu huella para entrar en un toque después.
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
  );
}

/* ========================================================================== */
/* STEP 5: INSTALL PWA ON ANDROID CHROME (Real Chrome menu screenshot!)       */
/* ========================================================================== */
export function InstallPwaMockup({ phase }: { phase: number }) {
  return (
    <AndroidFrame vpnActive phaseKey={`pwa-${phase}`}>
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
              <div className="h-14 rounded-xl bg-white/[0.06]" />
              <div className="h-14 rounded-xl bg-white/[0.06]" />
              <div className="h-14 rounded-xl bg-white/[0.06]" />
            </div>
          </div>
        </div>
      )}

      {phase === 1 && (
        <div className="relative h-full w-full bg-black">
          <img
            src="./screens/chrome_menu.webp"
            alt="Menú de Chrome Android para instalar aplicación"
            className="w-full h-full object-cover object-center"
          />
          <TapIndicator top="48%" left="62%" color="blue" />
          <div className="absolute left-2 bottom-10 max-w-[140px] rounded-xl bg-black/85 backdrop-blur-md border border-[#0A84FF]/45 px-2 py-1.5 text-[9px] text-[#E5E5EA] leading-tight shadow-lg">
            En español: <strong className="text-[#64D2FF]">Agregar a pantalla principal / Instalar app</strong>
          </div>
        </div>
      )}

      {phase === 2 && (
        <div className="h-full flex flex-col justify-between p-3.5 bg-gradient-to-b from-[#171525] via-[#101018] to-[#08080B]">
          <div className="text-center">
            <p className="text-[19px] font-light tracking-tight text-white">9:41</p>
            <p className="text-[9px] text-[#A1A1A6]">Pantalla de inicio</p>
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
            ¡Ya quedó como app en tu celular! ❤️
          </div>
        </div>
      )}
    </AndroidFrame>
  );
}

/* ========================================================================== */
/* STEP 6: INTERACTIVE MINI TOUR OF PELIS                                     */
/* ========================================================================== */
type TourTab = 'shared' | 'explore' | 'library' | 'partner';

const TOUR_INFO: Record<TourTab, { subtitle: string; badge: string }> = {
  shared: {
    subtitle: 'Nuestra lista por ver, el dado aleatorio para decidir y el historial de vistas juntos.',
    badge: 'Juntos',
  },
  explore: {
    subtitle: 'Busca cualquier peli o serie y checa en qué plataforma de México está.',
    badge: 'Explorar',
  },
  library: {
    subtitle: 'Guarda lo que ya viste, ponle estrellas (1–5 ★) y escribe tus notas.',
    badge: 'Mi Lista',
  },
  partner: {
    subtitle: 'Ve qué pelis he visto yo, mis calificaciones y las que tenemos en común.',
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
              <div className="space-y-2 animate-phase-in">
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
                    Siguiente para ver juntos
                  </span>
                  <p className="text-[14px] font-semibold text-white leading-tight">
                    {randomTitle}
                  </p>
                  <p className="text-[9px] text-[#A1A1A6]">Toca “Dado” arriba para probar ✨</p>
                </div>
              </div>
            )}

            {activeTab === 'explore' && (
              <div className="space-y-2 animate-phase-in">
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
              <div className="space-y-2 animate-phase-in">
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
                    “Me encantó, hay que verla otra vez ❤️”
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'partner' && (
              <div className="space-y-2 animate-phase-in">
                <div className="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-0.5 rounded-full bg-white text-black">
                  <span className="w-4.5 h-4.5 rounded-full bg-[#0A84FF] text-white text-[9px] font-semibold flex items-center justify-center">
                    P
                  </span>
                  <span className="text-[10px] font-semibold">Pololo</span>
                </div>
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-2.5 space-y-1.5">
                  <p className="text-[10px] font-medium text-white">
                    Mis pelis vistas y las que tenemos en común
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
                  <span className="text-[8.5px] font-medium">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </AndroidFrame>

      <div className="rounded-2xl bg-[#121216] border border-white/[0.08] px-3.5 py-2.5 text-center">
        <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#F5C451] mb-0.5">
          {info.badge} · Toca las pestañas del cel
        </span>
        <p className="text-[12.5px] text-[#D1D1D6] leading-snug">{info.subtitle}</p>
      </div>
    </div>
  );
}
