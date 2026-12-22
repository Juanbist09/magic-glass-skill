// MagicGlass.tsx — componentes Remotion con el estilo magic-glass.
// Copia este archivo a src/ de tu proyecto Remotion. Los colores salen de THEMES
// (los mismos 10 colores base que magic-glass.css): cambia o añade un tema ahí.
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export type Theme = {
  bg: string; ink: string; mut: string; c1: string; c2: string; c3: string;
  warm: string; warm2: string; onWarm: string; tint: string; key: string;
};

export const THEMES: Record<string, Theme> = {
  aurora:     {bg:'#080c1c', ink:'#f4f6ff', mut:'#a9b2d6', c1:'#6ea8ff', c2:'#a05bff', c3:'#ff9ec8', warm:'#ffe2a3', warm2:'#f0a85a', onWarm:'#2a1c00', tint:'#ffffff', key:'#ffd54a'},
  'noir-gold':{bg:'#07070a', ink:'#f7f1e3', mut:'#b9ad94', c1:'#f0c872', c2:'#c8902e', c3:'#fff3cf', warm:'#ffe2a3', warm2:'#d9a441', onWarm:'#2a1c00', tint:'#ffecc8', key:'#ffd54a'},
  ocean:      {bg:'#04121c', ink:'#effaff', mut:'#9fc0cf', c1:'#4fd1ff', c2:'#17c3b2', c3:'#8f9bff', warm:'#7ff0e0', warm2:'#1fa8d6', onWarm:'#022028', tint:'#ffffff', key:'#7ff0e0'},
  rose:       {bg:'#14070f', ink:'#fff1f6', mut:'#d4a9bb', c1:'#ff7eb6', c2:'#b45cff', c3:'#ffc2a8', warm:'#ffd1e3', warm2:'#ff6fa5', onWarm:'#3a0018', tint:'#ffffff', key:'#ffd1e3'},
};

export const fontFamily = 'Inter, system-ui, sans-serif';
const mix = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
const glass = (t: Theme): React.CSSProperties => ({
  background: mix(t.bg, 0.4), backdropFilter: 'blur(18px) brightness(0.94)',
  border: `1.5px solid ${mix(t.tint, 0.22)}`,
  boxShadow: `inset 0 1px 0 ${mix(t.tint, 0.25)}, 0 10px 30px rgba(0,0,0,0.25)`,
});

export type Word = {text: string; start: number; end: number; key?: boolean};

/** Burbuja de subtítulos: pop con spring, palabras no dichas al 60 %. */
export const Burbuja: React.FC<{words: Word[]; from: number; theme?: Theme; accent?: boolean; scale?: number}> =
({words, from, theme = THEMES.aurora, accent, scale = 1}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / fps;
  const pop = spring({frame: frame - Math.round(from * fps), fps, config: {damping: 12, stiffness: 180}, durationInFrames: 7});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 64 * scale}}>
      <div style={{...glass(theme), ...(accent ? {background: `linear-gradient(135deg, ${mix(theme.c1, .5)}, ${mix(theme.c2, .4)})`} : {}),
        borderRadius: 28 * scale, padding: `${12 * scale}px ${27 * scale}px`, maxWidth: 785 * scale,
        fontFamily, fontWeight: 700, fontSize: 34 * scale, color: 'white', textShadow: '0 2px 6px rgba(0,0,0,0.45)',
        transform: `scale(${interpolate(pop, [0, 1], [0.8, 1])})`, opacity: pop}}>
        {words.map((w, i) => (
          <span key={i} style={{opacity: t >= w.start ? 1 : 0.6, color: w.key ? theme.key : undefined}}>{w.text}{' '}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Etiqueta de nombre estilo iOS: entra deslizándose y sale a los `holdSec`. */
export const NombreTag: React.FC<{nombre: string; detalle?: string; color?: string; theme?: Theme; holdSec?: number; scale?: number}> =
({nombre, detalle, color, theme = THEMES.aurora, holdSec = 1, scale = 1}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const entra = spring({frame, fps, config: {damping: 200}});
  const sale = interpolate(frame, [holdSec * fps, holdSec * fps + 10], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const dot = color ?? theme.c1;
  return (
    <div style={{position: 'absolute', left: 40 * scale, top: 36 * scale, ...glass(theme),
      display: 'flex', alignItems: 'center', gap: 16 * scale, padding: `${14 * scale}px ${28 * scale}px`, borderRadius: 999,
      fontFamily, fontWeight: 600, fontSize: 28 * scale, color: 'white',
      opacity: entra * sale, transform: `translateX(${interpolate(entra, [0, 1], [-40, 0])}px)`}}>
      <span style={{width: 18 * scale, height: 18 * scale, borderRadius: 99, background: dot, boxShadow: `0 0 14px ${dot}`}} />
      {nombre}{detalle ? <span style={{opacity: .65, fontWeight: 500, fontSize: '.8em'}}>· {detalle}</span> : null}
    </div>
  );
};

/** Intro: fondo navy con auras del tema y título. */
export const Intro: React.FC<{titulo: string; subtitulo?: string; theme?: Theme; scale?: number}> =
({titulo, subtitulo, theme = THEMES.aurora, scale = 1}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const a = spring({frame, fps, config: {damping: 200}}), b = spring({frame: frame - 5, fps, config: {damping: 200}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '8%', color: theme.ink,
      background: `radial-gradient(60% 70% at 30% 20%, ${mix(theme.c1, .35)}, transparent 70%), radial-gradient(50% 60% at 80% 90%, ${mix(theme.c2, .3)}, transparent 70%), #0b1f4a`}}>
      <div style={{fontFamily: 'Manrope, ' + fontFamily, fontWeight: 800, fontSize: 72 * scale, letterSpacing: '-.03em', opacity: a, transform: `translateY(${(1 - a) * 18}px)`}}>{titulo}</div>
      {subtitulo ? <div style={{fontFamily, fontSize: 26 * scale, opacity: .75 * b, marginTop: 14 * scale}}>{subtitulo}</div> : null}
    </AbsoluteFill>
  );
};

/** Cierre con texto grande: fondo oscurecido, pop por palabra, claves en color `key`. */
export const Cierre: React.FC<{words: Word[]; from: number; theme?: Theme; scale?: number}> =
({words, from, theme = THEMES.aurora, scale = 1}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const oscuro = interpolate(frame, [from * fps, from * fps + 12], [0, 0.55], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: `rgba(0,0,0,${oscuro})`, justifyContent: 'center', alignItems: 'center', padding: 80 * scale}}>
      <div style={{fontFamily, fontWeight: 700, fontSize: 60 * scale, color: 'white', textAlign: 'center', lineHeight: 1.2}}>
        {words.map((w, i) => {
          const p = spring({frame: frame - Math.round(w.start * fps), fps, durationInFrames: 8});
          return <span key={i} style={{display: 'inline-block', marginRight: '.25em', opacity: p, transform: `scale(${interpolate(p, [0, 1], [0.8, 1])})`, color: w.key ? theme.key : undefined}}>{w.text}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};
