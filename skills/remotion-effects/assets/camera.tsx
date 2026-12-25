// Remotion effects, 60 fps, probed on 4.0.550 (24 Dec 2026). Written for this repo; ideas and formulas credited in SKILL.md.
// Formula `zbor` vine din d3-interpolate, zoom.js, ISC © 2010-2026 Mike Bostock. Restul codului e al nostru; ideile au sursa în document.
import React from 'react';
import {AbsoluteFill, Easing, HtmlInCanvas, Img, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {evolvePath, getLength, getPointAtLength} from '@remotion/paths';
import {noise2D} from '@remotion/noise';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {lensBlur} from '@remotion/effects/lens-blur';
export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export type E = (x: number) => number;
export type R = {x: number; y: number; w: number; h: number};
export type P = {children: React.ReactNode};
export const useT = () => { const f = useCurrentFrame(); const {fps, width: W, height: H} = useVideoConfig(); return {f, fps, W, H, t: f / fps}; };
/** progres 0→1 de la secunda `de`, în `d` secunde */
export const pr = (t: number, de: number, d: number, easing: E = Easing.inOut(Easing.cubic)) => interpolate(t, [de, de + d], [0, 1], {easing, ...CL});
/** scala în logaritm */
export const sLog = (a: number, b: number, p: number) => a * (b / a) ** p;
/** resort critic, formă închisă; urmari = trece prin ținte [[t, valoare], …] fără oprire */
export const resort = (t: number, w: number) => (t <= 0 ? 0 : 1 - (1 + w * t) * Math.exp(-w * t));
export const urmari = (t: number, ch: [number, number][], w: number) =>
  ch.slice(1).reduce((v, [tk, y], i) => v + (y - ch[i][1]) * resort(t - tk, w), ch[0][1]);
/** ține ținta destul de departe de margine */
export const tin = (v: number, s: number, L: number) => Math.min(Math.max(v, L / 2 / s), L - L / 2 / s);
/** (x, y) în mijlocul cadrului, la scala s */
export const cadru = (x: number, y: number, s: number, W: number, H: number) => ({
  transformOrigin: '0 0', transform: `translate(${W / 2 - x * s}px, ${H / 2 - y * s}px) scale(${s})`});
/** originea fixă a unui zoom 1→S care aduce v în centru, fără margini goale */
export const fix = (v: number, S: number, L: number) => Math.min(Math.max((v * S - L / 2) / (S - 1), 0), L);

export type Cheie = {t: number; x: number; y: number; s: number};
export const ZoomEcran: React.FC<P & {chei: Cheie[]; w?: number}> = ({chei, w = 8, children}) => {
  const {t, W, H} = useT();
  const pe = (g: (c: Cheie) => number) => urmari(t, chei.map((c): [number, number] => [c.t, g(c)]), w);
  const s = Math.exp(pe((c) => Math.log(c.s)));
  return <AbsoluteFill style={cadru(pe((c) => tin(c.x, c.s, W)), pe((c) => tin(c.y, c.s, H)), s, W, H)}>{children}</AbsoluteFill>;
};
// chei: [{t:0,x:960,y:540,s:1},{t:1.2,x:1310,y:300,s:1.8},{t:3.4,x:1200,y:700,s:1.8},{t:5.6,x:960,y:540,s:1}]

export const Camera: React.FC<P & {x: number; y: number; de?: number; pana?: number; la?: number; d: number; easing?: E}> =
  ({x, y, de = 1, pana = 1.1, la = 0, d, easing = Easing.linear, children}) => {
    const {t, W, H} = useT(); const S = Math.max(de, pana);
    return <AbsoluteFill style={{transformOrigin: `${fix(x, S, W)}px ${fix(y, S, H)}px`,
      transform: `scale(${sLog(de, pana, pr(t, la, d, easing))})`}}>{children}</AbsoluteFill>;
  };

export const PrinObiect: React.FC<{A: React.ReactNode; B: React.ReactNode; r: Omit<R, 'h'>; la: number; d?: number; easing?: E}> =
  ({A, B, r, la, d = 0.9, easing = Easing.bezier(0.6, 0, 0.2, 1)}) => {
    const {t, W, H} = useT(); const S = W / r.w, o = S / (S - 1);
    if (t >= la + d) return <AbsoluteFill>{B}</AbsoluteFill>;
    return (
      <AbsoluteFill style={{transformOrigin: `${r.x * o}px ${r.y * o}px`, transform: `scale(${sLog(1, S, pr(t, la, d, easing))})`}}>
        {A}
        <div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: (r.w * H) / W, overflow: 'hidden'}}>
          <div style={{position: 'relative', width: W, height: H, transformOrigin: '0 0', transform: `scale(${1 / S})`}}>{B}</div>
        </div>
      </AbsoluteFill>
    );
  };

export const Detaliu: React.FC<P & {r: R; la: number; pana: number; S?: number}> = ({r, la, pana, S = 1.5, children}) => {
  const {t, W, H} = useT(); const p = pr(t, la, 1) * (1 - pr(t, pana, 0.8));
  return (
    <AbsoluteFill style={{transformOrigin: `${fix(r.x + r.w / 2, S, W)}px ${fix(r.y + r.h / 2, S, H)}px`, transform: `scale(${sLog(1, S, p)})`}}>
      <AbsoluteFill style={{filter: p > 0 ? `blur(${6 * p}px) brightness(${1 - 0.2 * p})` : undefined}}>{children}</AbsoluteFill>
      {p > 0 && <AbsoluteFill style={{clipPath: `inset(${r.y}px ${W - r.x - r.w}px ${H - r.y - r.h}px ${r.x}px round 14px)`}}>{children}</AbsoluteFill>}
    </AbsoluteFill>
  );
};

// formula: d3-interpolate, zoom.js, ISC © 2010-2026 Mike Bostock; punct = [x, y, lățimea văzută]
export const zbor = (a: number[], b: number[], p: number, rho = 1) => {
  const [x0, y0, w0] = a, [x1, y1, w1] = b, d = Math.hypot(x1 - x0, y1 - y0), r2 = rho * rho;
  if (d < 1) return [x1, y1, sLog(w0, w1, p)];
  const q = w1 * w1 - w0 * w0, k = (r2 * d) ** 2;
  const g0 = -Math.asinh((q + k) / (2 * w0 * r2 * d)), g1 = -Math.asinh((q - k) / (2 * w1 * r2 * d));
  const g = g0 + p * (g1 - g0), c = Math.cosh(g0), u = (w0 / (r2 * d)) * (c * Math.tanh(g) - Math.sinh(g0));
  return [x0 + u * (x1 - x0), y0 + u * (y1 - y0), (w0 * c) / Math.cosh(g)];
};
export const Zbor: React.FC<P & {a: number[]; b: number[]; la: number; d: number}> = ({a, b, la, d, children}) => {
  const {t, W, H} = useT(); const [x, y, w] = zbor(a, b, pr(t, la, d)); const s = W / Math.min(w, W);
  return <AbsoluteFill style={cadru(tin(x, s, W), tin(y, s, H), s, W, H)}>{children}</AbsoluteFill>;
};

export const taiePe = (t: number, la: number, S = 1.2) => t < la
  ? 1 + 0.015 * pr(t, la - 0.17, 0.17, Easing.quad)
  : S * (1 + 0.02 * pr(t, la, 0.2, Easing.out(Easing.quad)));

export const Asezare: React.FC<P & {la?: number}> = ({la = 0, children}) => {
  const {f, fps, W, H} = useT(); const inalt = H > W;
  const q = 1 - spring({frame: f - la * fps, fps, config: {mass: 1, damping: 21, stiffness: 110}});
  const rx = (inalt ? 6 : 3) + 24 * q, ry = (inalt ? 0 : 10) - 14 * q;
  return (
    <AbsoluteFill style={{perspective: inalt ? 2000 : 1600}}>
      <AbsoluteFill style={{opacity: Math.min(1, (1 - q) * 4), transform:
        `translateY(${H * 0.35 * q}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${-6 * q}deg) scale(${1 + 0.08 * q})`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** `baza` 1,08 la o fotografie pe tot cadrul: neclaritatea subțiază marginile, iar scala le scoate din cadru. */
export const plan = (k: number, baza = 1): React.CSSProperties => ({
  filter: k > 0.999 ? undefined : `blur(${16 * (1 - k)}px) brightness(${0.6 + 0.4 * k})`, transform: `scale(${baza * (0.97 + 0.05 * k)})`});
export const Focus: React.FC<{fata: React.ReactNode; spate: React.ReactNode; la: number}> = ({fata, spate, la}) => {
  const {t} = useT(); const p = pr(t, la, 0.7);
  return <><AbsoluteFill style={plan(p, 1.08)}>{spate}</AbsoluteFill><AbsoluteFill style={plan(1 - p)}>{fata}</AbsoluteFill></>;
};
export const FotoFocus = ({src, r}: {src: string; r: number}) =>
  <Img src={src} effects={[lensBlur({radius: r, irisShape: 'circle', repeatEdgePixels: true})]} />;

export const Straturi: React.FC<{str: {z: number; el: React.ReactNode}[]; d: number; drum?: number}> = ({str, d, drum = 0.16}) => {
  const {t, W} = useT(); const p = pr(t, 0, d, Easing.bezier(0.45, 0, 0.2, 1));
  return <>{[...str].sort((a, b) => b.z - a.z).map(({z, el}, i) => {
    const s = z / (z - 0.16 * p);
    return <AbsoluteFill key={i} style={{transform: `translateX(${((0.5 - p) * drum * W * s) / z}px) scale(${s * (1 + drum / z)})`}}>{el}</AbsoluteFill>;
  })}</>;
};

export const orbita = (t: number, T = 11, a = 4) =>
  `rotateY(${a * Math.sin((2 * Math.PI * t) / T)}deg) rotateX(${(a / 2) * Math.cos((2 * Math.PI * t) / T)}deg)`;
export const zg = (ax: string, t: number) => [[7, 0.15], [4, 0.8], [1, 1.2]].reduce((v, [a, hz], i) => v + a * noise2D(ax + i, t * hz, 0), 0) / 12;
export const inMana = (t: number, px = 8) =>
  `translate(${px * zg('x', t)}px, ${px * 0.7 * zg('y', t)}px) rotate(${0.15 * zg('r', t)}deg) scale(1.02)`;

export const Lupa: React.FC<P & {x: number; y: number; lx: number; ly: number; la: number; r?: number; z?: number}> = ({x, y, lx, ly, la, r = 180, z = 1.8, children}) => {
  const {t, W, H} = useT(); const p = pr(t, la, 0.3, Easing.out(Easing.cubic));
  return (<>
    <AbsoluteFill style={{filter: `brightness(${1 - 0.2 * p})`}}>{children}</AbsoluteFill>
    {p > 0 && <div style={{position: 'absolute', left: -r, top: -r, width: 2 * r, height: 2 * r, borderRadius: '50%', overflow: 'hidden', background: '#fff',
      transform: `translate(${x + (lx - x) * p}px, ${y + (ly - y) * p}px) scale(${0.3 + 0.7 * p})`}}>
      <div style={{position: 'relative', width: W, height: H, transformOrigin: '0 0', transform: `translate(${r - z * x}px, ${r - z * y}px) scale(${z})`}}>{children}</div>
    </div>}
  </>);
};

/** Rampa de viteză: `v` = viteza la secunda t (1 = normal). Accelerarea merge pe orice filmare; încetinirea curată cere sursă la 60 fps sau mai mult.
 *  Doar cu OffthreadVideo: `Video` din @remotion/media refuză o viteză care se schimbă (probat pe 4.0.550). */
export const accelereaza = (t: number) => interpolate(t, [0, 0.8, 1.03, 1.33, 1.67], [1, 1, 5, 5, 1], CL);
export const incetineste = (t: number) => interpolate(t, [0.4, 0.9, 1.9, 2.3], [1, 0.25, 0.25, 1], CL);
export const Rampa: React.FC<{src: string; v?: (t: number) => number}> = ({src, v = accelereaza}) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig(); let sursa = 0; for (let i = 0; i < f; i++) sursa += v(i / fps);
  return <Sequence from={f}><OffthreadVideo src={src} trimBefore={Math.round(sursa)} playbackRate={v(f / fps)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence>;
};

export const lovitura = (t: number, la: number) => t < la + 0.2 ? sLog(1, 2.3, pr(t, la, 0.2, Easing.poly(4))) : sLog(2.3, 2.2, pr(t, la + 0.2, 0.17, Easing.out(Easing.cubic)));
export const Crash: React.FC<P & {x: number; y: number; la: number}> = ({x, y, la, children}) => {
  const {t, fps, W, H} = useT(); const s = lovitura(t, la), ox = fix(x, 2.3, W), oy = fix(y, 2.3, H);
  const amount = Math.min(90, 0.5 * Math.min(W, H) * Math.max(0, Math.log(s / lovitura(t - 1 / fps, la))));
  return (
    <HtmlInCanvas width={W} height={H} effects={[zoomBlur({amount, center: [ox / W, oy / H], samples: 48, disabled: amount < 1})]}>
      <AbsoluteFill style={{transformOrigin: `${ox}px ${oy}px`, transform: `scale(${s})`}}>{children}</AbsoluteFill>
    </HtmlInCanvas>
  );
};

export const Vertigo: React.FC<{fundal: React.ReactNode; subiect: React.ReactNode; d: number; g?: number}> = ({fundal, subiect, d, g = 2}) => {
  const {t} = useT(); const D = sLog(1, 2, pr(t, 0, d));
  return <><AbsoluteFill style={{transform: `scale(${(D * (1 + g)) / (D + g)})`}}>{fundal}</AbsoluteFill><AbsoluteFill>{subiect}</AbsoluteFill></>;
};

/** Cursorul-ghid: cursorul arată, camera îl urmează cu 0,07 s mai târziu; zborul ține ~0,7 s, oprirea cel puțin 0,8 s.
 *  Ideea și duratele: `cursor-flyover` din video-shotcraft (Apache-2.0); cod scris de noi. `cursor` primește mărimea constantă pe ecran. */
export const Ghid: React.FC<P & {opriri: Cheie[]; cursor: React.ReactNode; dx?: number; dy?: number}> = ({opriri, cursor, dx = 0, dy = 0, children}) => {
  const {t, W, H} = useT();
  const pe = (g: (c: Cheie) => number, dt: number, w: number) => urmari(t - dt, opriri.map((c): [number, number] => [c.t, g(c)]), w);
  const s = Math.exp(pe((c) => Math.log(c.s), 0.07, 8));
  return (
    <AbsoluteFill style={cadru(pe((c) => tin(c.x, c.s, W), 0.07, 8), pe((c) => tin(c.y, c.s, H), 0.07, 8), s, W, H)}>
      {children}
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${pe((c) => c.x + dx, 0, 10)}px, ${pe((c) => c.y + dy, 0, 10)}px) scale(${1 / s})`}}>{cursor}</div>
    </AbsoluteFill>
  );
};

/** Linia care duce: o linie (bara de progres, țeava, drumul) iese din scena A și desenează conturul din scena B; camera merge cu vârful ei.
 *  Lumea are două ecrane alăturate; `d` e traseul în px, pornit din A. Ideea: `line-carry-transition` din video-shotcraft (Apache-2.0); cod scris de noi. O dată pe film. */
export const LiniaDuce: React.FC<{A: React.ReactNode; B: React.ReactNode; d: string; la: number; dur?: number; cul: string; gros?: number}> = ({A, B, d, la, dur = 1.6, cul, gros = 14}) => {
  const {t, W, H} = useT(); const p = pr(t, la, dur, Easing.bezier(0.45, 0, 0.2, 1));
  const L = getLength(d), poz = (q: number) => getPointAtLength(d, L * q)?.x ?? 0;
  // camera: vârful liniei stă la 60% din lățime cât traversează, apoi rămâne pe B
  let x = 0; for (let i = 0; i <= 60; i++) x = Math.max(x, Math.min(W, poz((p * i) / 60) - 0.6 * W));
  const fin = pr(t, la + dur * 0.35, dur * 0.65, Easing.inOut(Easing.cubic)); x = Math.max(0, x) * (1 - fin) + W * fin;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 2 * W, height: H, transform: `translateX(${-x}px)`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H}}>{A}</div>
        <div style={{position: 'absolute', left: W, top: 0, width: W, height: H}}>{B}</div>
        <svg width={2 * W} height={H} style={{position: 'absolute', left: 0, top: 0}}><path d={d} fill="none" stroke={cul} strokeWidth={gros} strokeLinecap="round" strokeLinejoin="round" {...evolvePath(p, d)} /></svg>
      </div>
    </AbsoluteFill>
  );
};
