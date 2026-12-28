// Remotion effects, 60 fps, probed on 4.0.550 (24 Dec 2026). Written for this repo; ideas and formulas credited in SKILL.md.
import React from 'react';
import { AbsoluteFill, Easing, Freeze, Img, interpolate, random, Solid, useCurrentFrame, useVideoConfig } from 'remotion';
import { Video } from '@remotion/media';
import { linearProgressiveBlur } from '@remotion/effects/linear-progressive-blur';
import { outline } from '@remotion/effects/outline';
import { colorCorrection } from '@remotion/effects/color-correction';
import { curves } from '@remotion/effects/curves';
import { vignette } from '@remotion/effects/vignette';
import { noise } from '@remotion/effects/noise';
import { paper } from '@remotion/effects/paper';
import { evolve } from '@remotion/effects/evolve';
export const LIN = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const ASEZARE = Easing.bezier(0.28, 0.98, 0.7, 0.93); // intrări
export const DRUM = Easing.bezier(0.37, 0.63, 0.75, 1);      // cursor, cameră
export const BLAND = Easing.bezier(0.35, 0.07, 0.65, 0.93); // focus, lumină
export const PLECARE = Easing.bezier(0.56, 0, 0.74, 0.39);   // ieșiri
export const useT = () => useCurrentFrame() / useVideoConfig().fps; // secunde
export const p = (t: number, la: number, d: number, easing = ASEZARE) =>
  interpolate(t, [la, la + d], [0, 1], { ...LIN, easing });

export const Inaintare: React.FC<{ src: string; d: number; centru?: string }> = ({ src, d, centru = '50% 45%' }) => {
  const t = useT();
  // Poza stă la 110% și urcă spre 1: nu depășim niciodată mărimea rasterizată.
  const s = 0.93 * (1 / 0.93) ** interpolate(t, [0, d], [0, 1], LIN); // în logaritm: viteză egală la ochi
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Img src={src} style={{
        position: 'absolute', left: '-5%', top: '-5%', width: '110%', height: '110%', objectFit: 'cover',
        transformOrigin: centru, transform: `perspective(1000px) scale(${s})`, willChange: 'transform',
      }} />
    </AbsoluteFill>
  );
};

export type Strat = { src: string; adanc: number }; // 1 = subiectul; 2.4 = fundalul; 0.8 = prim-planul
export const Paralaxa: React.FC<{ straturi: Strat[]; d: number; lateral?: number; inainte?: number }> = ({
  straturi, d, lateral = 0.024, inainte = 0.06,
}) => {
  const { width } = useVideoConfig();
  const m = p(useT(), 0, d, Easing.inOut(Easing.sin));
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {[...straturi].sort((a, b) => b.adanc - a.adanc).map(({ src, adanc }) => {
        const s = adanc / (adanc - m * inainte);              // cameră reală: 1/adâncime
        const x = (-(m - 0.5) * lateral * width * s) / adanc;
        return <Img key={src} src={src} style={{
          position: 'absolute', left: '-4%', top: '-4%', width: '108%', height: '108%', objectFit: 'cover',
          transform: `perspective(1000px) translateX(${x}px) scale(${s})`, willChange: 'transform',
        }} />;
      })}
    </AbsoluteFill>
  );
};

/** O singură poză: claritatea trece din prim-plan (jos) în spate (sus). */
export const SchimbDeFocus: React.FC<{ src: string; la: number; d?: number; blur?: number }> = ({ src, la, d = 1.6, blur = 26 }) => {
  const e = p(useT(), la, d, BLAND);
  return (
    <AbsoluteFill style={{ transform: `scale(${1.02 - 0.02 * e})` }}>
      <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} effects={[
        linearProgressiveBlur({ start: [0.5, 0.85], end: [0.5, 0.2], startBlur: blur * e, endBlur: blur * (1 - e) }),
      ]} />
    </AbsoluteFill>
  );
};

export const useLumina = (la: number, d = 1.6) => interpolate(p(useT(), la, d, BLAND), [0, 1], [-30, 130]); // % din lățime
/** x = centrul obiectului, în % din lățimea cadrului */
export const Luminat: React.FC<{ lx: number; x: number; children: React.ReactNode }> = ({ lx, x, children }) => {
  const { width: W, height: H } = useVideoConfig();
  const dist = lx - x;
  const g = Math.max(0, 1 - Math.abs(dist) / 26);
  const sx = -Math.max(-30, Math.min(30, dist)) * 0.0005 * W; // umbra fuge de lumină
  const sy = (0.008 + 0.007 * g) * H, blur = (0.034 + 0.024 * g) * H;
  return (
    <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden',
      boxShadow: `${sx}px ${sy}px ${blur}px rgba(20,16,12,.13), 0 1px 3px rgba(20,16,12,.08)` }}>
      {children}
      <AbsoluteFill style={{ opacity: g * 0.34, mixBlendMode: 'soft-light', background: 'linear-gradient(115deg, #fff6e6, transparent 75%)' }} />
    </div>
  );
};
/** Peste o fotografie: aceeași lumină, difuză. */
export const LuminaPePoza: React.FC<{ lx: number }> = ({ lx }) => (
  <AbsoluteFill style={{ mixBlendMode: 'soft-light', opacity: 0.45,
    background: `linear-gradient(105deg, transparent ${lx - 38}%, #ffe3b8 ${lx}%, transparent ${lx + 38}%)` }} />
);

export type Punct = readonly [number, number];
/** Arc: punctul de control iese lateral cu 12% din distanță. */
export const cursorPeArc = (t: number, la: number, a: Punct, b: Punct, arc = 0.12) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const d = interpolate(Math.hypot(dx, dy), [200, 1400], [0.4, 0.75], LIN); // drum lung = timp mai lung
  const e = p(t, la, d, DRUM);
  const c = [a[0] + dx / 2 - dy * arc, a[1] + dy / 2 + dx * arc];
  const q = (i: 0 | 1) => (1 - e) ** 2 * a[i] + 2 * (1 - e) * e * c[i] + e * e * b[i];
  return { x: q(0), y: q(1), ajunge: la + d };
};
/** Apăsarea: întoarce scările pentru cursor și buton, plus momentul răspunsului. */
export const apasare = (t: number, la: number) => ({
  cursor: interpolate(t, [la, la + 0.067, la + 0.167], [1, 0.88, 1], LIN),
  buton: interpolate(t, [la + 0.033, la + 0.1, la + 0.3], [1, 0.965, 1], LIN),
  apasat: t >= la + 0.067, // culoarea butonului se schimbă într-un cadru
  raspuns: la + 0.167,     // de aici pornește ce a produs clicul
});

export type Rand = { id: string; ramane: boolean; continut: React.ReactNode };
export const ListaFiltrata: React.FC<{ randuri: Rand[]; la: number; h: number }> = ({ randuri, la, h }) => {
  const t = useT();
  let y = 0;
  return (
    <div style={{ position: 'relative', height: h * randuri.length }}>
      {randuri.map((r, i) => {
        const start = la + i * 0.02;
        const loc = r.ramane ? 1 : 1 - p(t, start + 0.067, 0.3);   // spațiul se închide după ce rândul pălește
        const op = r.ramane ? 1 : interpolate(t, [start, start + 0.133], [1, 0], LIN);
        const sus = y;
        y += h * loc;
        return <div key={r.id} style={{ position: 'absolute', left: 0, right: 0, height: h, opacity: op,
          transform: `translateY(${sus}px)`, willChange: 'transform' }}>{r.continut}</div>;
      })}
    </div>
  );
};
/** Gol → plin: decalaj neuniform (3, 2, 2… cadre la 30 fps). */
export const intrareRand = (t: number, la: number, i: number) => {
  const start = la + (i === 0 ? 0 : 0.1 + (i - 1) * 0.067);
  return { opacity: p(t, start, 0.17), transform: `translateY(${28 * (1 - p(t, start, 0.4))}px)` };
};

export const PozaPeMasa: React.FC<{ src: string; i: number; la: number; x: number; y: number; w?: number }> = ({ src, i, la, x, y, w = 520 }) => {
  const e = p(useT(), la, 0.7, Easing.bezier(0.16, 1, 0.3, 1));
  const sus = 1 - e;                                        // înălțimea față de masă
  const final = (random(`rot-${i}`) - 0.5) * 9;             // ±4,5°
  const umbra = `drop-shadow(0 ${4 + 34 * sus}px ${6 + 44 * sus}px rgba(20,14,6,${0.34 - 0.16 * sus}))`;
  if (e === 0) return null;
  return (
    <AbsoluteFill style={{ filter: umbra, opacity: Math.min(1, e * 2.5) }}>
      <div style={{ position: 'absolute', left: x, top: y, width: w, padding: 20, background: '#fffdfa',
        transform: `translate(${-260 * sus}px, ${140 * sus}px) rotate(${final - 12 * sus}deg) scale(${1 + 0.14 * sus})`, willChange: 'transform' }}>
        <Img src={src} style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', display: 'block' }} />
      </div>
    </AbsoluteFill>
  );
};

// Aburul desenat (rețeta 8 din cercetare) a fost probat pe 24.12.2026 și scos: se vede ca niște pete. La mâncare caldă folosim filmare reală.

export const Evidentiere: React.FC<{ la: number; pana: number; zona: { x: number; y: number; w: number; h: number }; raza?: number; children: React.ReactNode }> = ({
  la, pana, zona: z, raza = 16, children,
}) => {
  const t = useT();
  const e = p(t, la, 0.45, BLAND) - p(t, pana, 0.35, PLECARE);
  const decupaj = `inset(${z.y}px calc(100% - ${z.x + z.w}px) calc(100% - ${z.y + z.h}px) ${z.x}px round ${raza}px)`;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: `blur(${4 * e}px) brightness(${1 - 0.38 * e})` }}>{children}</AbsoluteFill>
      {e > 0 && (
        <AbsoluteFill style={{ transformOrigin: `${z.x + z.w / 2}px ${z.y + z.h / 2}px`, transform: `scale(${1 + 0.035 * e})`,
          filter: `drop-shadow(0 ${18 * e}px ${36 * e}px rgba(10,12,18,${0.28 * e}))` }}>
          <AbsoluteFill style={{ clipPath: decupaj }}>{children}</AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export type Bucata = { x: number; y: number; z: number; el: React.ReactNode }; // z: 0 = fundalul ecranului, 30–70 = carduri
export const EcranDinBucati: React.FC<{ bucati: Bucata[]; la: number; w: number; h: number }> = ({ bucati, la, w, h }) => {
  const t = useT();
  const cam = p(t, la, 1.3);
  const strans = p(t, la + 0.5, 0.9); // la final straturile se lipesc de ecran
  return (
    <AbsoluteFill style={{ perspective: 2400, alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'relative', width: w, height: h, transformStyle: 'preserve-3d',
        transform: `rotateX(${14 - 10 * cam}deg) rotateY(${-24 + 17 * cam + 0.25 * (t - la)}deg) scale(${0.92 + 0.08 * cam})` }}>
        {bucati.map((b, i) => {
          const e = p(t, la + 0.1 + i * 0.08, 0.5);
          const z = b.z * (1.6 - 1.3 * strans);
          return <div key={i} style={{ position: 'absolute', left: b.x, top: b.y, opacity: Math.min(1, e * 3),
            transform: `translateZ(${z + 60 * (1 - e)}px)`, boxShadow: b.z ? `0 ${z * 0.4}px ${z}px rgba(18,20,28,.16)` : undefined }}>{b.el}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Inghetat: React.FC<{ cadru: number; decupaj: string; t: number; children: React.ReactNode }> = ({ cadru, decupaj, t, children }) => {
  const e = p(t, 0, 0.4);
  return <>
    <AbsoluteFill style={{ filter: `brightness(${1 - 0.4 * e}) saturate(${1 - 0.5 * e})` }}><Freeze frame={cadru}>{children}</Freeze></AbsoluteFill>
    <Img src={decupaj} effects={[outline({ width: 7 * e, color: '#f6f1e8' })]} style={{ position: 'absolute', width: '100%',
      height: '100%', transform: `scale(${1 + 0.05 * e + 0.012 * t})`, willChange: 'transform' }} />
  </>;
};

export type Potrivire = { exposure?: number; temperature?: number; tint?: number; saturation?: number };
export const FilmareLegata: React.FC<{ src: string; potrivire: Potrivire }> = ({ src, potrivire }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <Video src={src} muted objectFit="cover" style={{ width: '100%', height: '100%' }} effects={[
    colorCorrection(potrivire),                                                    // diferit pe fiecare clip
    curves({ points: [[0, 0.02], [0.25, 0.22], [0.75, 0.79], [1, 0.98]], amount: 0.8 }), // comun: același film
    vignette({ amount: 0.16, radius: 0.75, feather: 0.5 }),
    noise({ amount: 0.035, seed: Math.floor((f / fps) * 24) }),                    // granulație la 24/s
  ]} />;
};

export const MasaLaGeam: React.FC<{ hartie?: string; umbra?: number }> = ({ hartie = '#f7f2e9', umbra = 0.13 }) => {
  const { width, height } = useVideoConfig();
  const t = useT();
  const x = -4 + 0.35 * t, y = 0.6 * Math.sin(t / 3); // soarele se mută, frunzișul respiră
  return (
    <AbsoluteFill>
      <Solid width={width} height={height} color={hartie} effects={[
        paper({ colorFront: '#e9e1d3', colorBack: hartie, contrast: 0.16, roughness: 0.25, fiber: 0.2, crumples: 0.06, folds: 0, drops: 0, seed: 6 }),
      ]} />
      <AbsoluteFill style={{ mixBlendMode: 'multiply', opacity: umbra, filter: `blur(${height * 0.02}px)`,
        transform: `translate(${x}%, ${y}%) rotate(-14deg) scale(1.5)`,
        background: 'repeating-linear-gradient(90deg, #4a3a28 0 3%, transparent 3% 19%), repeating-linear-gradient(0deg, #4a3a28 0 4%, transparent 4% 34%)' }} />
    </AbsoluteFill>
  );
};

/** Notificări în teanc: cele vechi coboară odată cu intrarea celei noi. */
export const TeancNotificari: React.FC<{ mesaje: React.ReactNode[]; la: number; pas?: number; h: number; w?: number }> = ({ mesaje, la, pas = 0.55, h, w = 720 }) => {
  const t = useT();
  return (
    <div style={{ position: 'relative', width: w, height: h * 1.5 }}>
      {mesaje.map((m, i) => {
        const e = p(t, la + i * pas, 0.45);
        if (e === 0) return null;
        const nivel = mesaje.reduce<number>((s, _, j) => (j > i ? s + p(t, la + j * pas, 0.45) : s), 0);
        return <div key={i} style={{ position: 'absolute', inset: 0, height: h, zIndex: i,
          opacity: Math.min(1, e * 2.5) * Math.max(0, Math.min(1, 3 - nivel)),
          transform: `translateY(${-h * 0.6 * (1 - e) + 26 * nivel}px) scale(${1 - 0.05 * nivel})`,
          borderRadius: h * 0.2, background: '#fff', boxShadow: '0 8px 24px rgba(18,20,28,.10)' }}>{m}</div>;
      })}
    </div>
  );
};
/** Imaginea se dezvăluie de la stânga, cu margine moale. */
export const Dezvaluire: React.FC<{ src: string; la: number }> = ({ src, la }) => (
  <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    effects={[evolve({ progress: p(useT(), la, 0.9, BLAND), direction: 'left', feather: 0.25 })]} />
);
