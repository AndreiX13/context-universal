// Remotion effects, 60 fps, probed on 4.0.550 (24 Dec 2026). Written for this repo; ideas and formulas credited in SKILL.md.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import type {TransitionPresentation, TransitionPresentationComponentProps} from '@remotion/transitions';
import {slide} from '@remotion/transitions/slide';
import {interpolatePath} from '@remotion/paths';

export const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Tăietura la viteză egală. u = 0 în repaus, 1 în clipa tăieturii.
export type Taiere = {x?: number; y?: number; iesire?: number; intrare?: number; blur?: number;
  la?: number; putere?: number; stinge?: boolean};
export const Taietura: React.FC<TransitionPresentationComponentProps<Taiere>> = ({
  children, presentationDirection, presentationProgress: p, passedProps}) => {
  const {x = 0, y = 0, iesire = 1, intrare = 1, blur = 0, la = 0.5, putere = 5, stinge = true} = passedProps;
  const iese = presentationDirection === 'exiting';
  const u = iese
    ? interpolate(p, [0, la], [0, 1], {...C, easing: Easing.in(Easing.poly(putere))})
    : interpolate(p, [la, 1], [1, 0], {...C, easing: Easing.out(Easing.poly(putere))});
  const semn = iese ? 1 : -1;
  const scara = 1 + ((iese ? iesire : intrare) - 1) * u;
  const opac = !stinge ? 1 : iese
    ? interpolate(p, [0, la], [1, 0.15], C)
    : interpolate(p, [la, la + (1 - la) * 0.4], [0.35, 1], C);
  return (
    <AbsoluteFill style={{
      visibility: (iese ? p < la : p >= la) ? 'visible' : 'hidden', opacity: opac,
      transform: u ? `translate(${semn * u * x}px, ${semn * u * y}px) scale(${scara})` : undefined,
      filter: u && blur ? `blur(${u * blur}px)` : undefined}}>{children}</AbsoluteFill>
  );
};
export const taietura = (props: Taiere = {}): TransitionPresentation<Taiere> => ({component: Taietura, props});

// Scena nouă se descoperă printr-o formă; cea veche poate reacționa în spate.
export type Forma = (q: number, W: number, H: number) => React.CSSProperties;
export type Mascare = {forma: Forma; spate?: (q: number) => React.CSSProperties};
export const Masca: React.FC<TransitionPresentationComponentProps<Mascare>> = ({
  children, presentationDirection, presentationProgress: q, passedProps}) => {
  const {width, height} = useVideoConfig();
  const stil = presentationDirection === 'entering'
    ? (q < 1 ? passedProps.forma(q, width, height) : {})
    : (q > 0 ? passedProps.spate?.(q) ?? {} : {});
  return <AbsoluteFill style={stil}>{children}</AbsoluteFill>;
};
export const masca = (props: Mascare): TransitionPresentation<Mascare> => ({component: Masca, props});

export type Cutie = {x: number; y: number; w: number; h: number; r: number};
export const cutie = (c: Cutie): Forma => (q, W, H) => {
  const k = 1 - q;
  return {clipPath: `inset(${c.y * k}px ${(W - c.x - c.w) * k}px ${(H - c.y - c.h) * k}px ${c.x * k}px round ${c.r * k}px)`};
};
/** 1. Obiectul devine scena: `c` = locul obiectului în scena veche. Duratele din fișier sunt în cadre la 60 fps. */
export const dinObiect = (c: Cutie) => (
  <TransitionSeries.Transition
    timing={linearTiming({durationInFrames: 39, easing: Easing.bezier(0.65, 0, 0.35, 1)})}
    presentation={masca({forma: cutie(c),
      spate: (q) => ({filter: `blur(${15 * q}px)`, transform: `scale(${1 + 0.06 * q})`})})} />
);

/** 2. Tăietura pe curbă, spre stânga. Fundalul stă în afara seriei. */
export const PE_CURBA = (
  <TransitionSeries.Transition timing={linearTiming({durationInFrames: 40})}
    presentation={taietura({x: -230, blur: 8})} />
);

/** 3. Zoom prin. */
export const ZOOM_PRIN = (
  <TransitionSeries.Transition timing={linearTiming({durationInFrames: 36})}
    presentation={taietura({iesire: 1.2, intrare: 0.75, blur: 10, la: 1 / 3, putere: 4})} />
);

/** 4. Zoom invers, pentru concluzie. */
export const ZOOM_INVERS = (
  <TransitionSeries.Transition timing={linearTiming({durationInFrames: 34})}
    presentation={taietura({iesire: 0.9, intrare: 1.25, blur: 10, la: 12 / 34, putere: 4})} />
);

export const Comun: React.FC<{start: number; durata: number; de: Cutie; la: Cutie;
  a: React.ReactNode; b: React.ReactNode}> = ({start, durata, de, la, a, b}) => {
  const f = useCurrentFrame();
  const q = interpolate(f, [start, start + durata], [0, 1], {...C, easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const v = (k: keyof Cutie) => de[k] + (la[k] - de[k]) * q;
  return (
    <div style={{position: 'absolute', width: v('w'), height: v('h'), borderRadius: v('r'),
      overflow: 'hidden', transform: `translate(${v('x')}px, ${v('y')}px)`}}>{q < 0.5 ? a : b}</div>
  );
};

export const cerc = (x: number, y: number): Forma => (q, W, H) => ({
  clipPath: `circle(${q * Math.hypot(Math.max(x, W - x), Math.max(y, H - y))}px at ${x}px ${y}px)`});
/** 6. Iris din punctul atins. */
export const dinPunct = (x: number, y: number, d = 27) => (
  <TransitionSeries.Transition timing={linearTiming({durationInFrames: d, easing: Easing.bezier(0.7, 0, 0.2, 1)})} presentation={masca({forma: cerc(x, y)})} />
);

/** 7. Whip curat. */
export const WHIP = (
  <TransitionSeries.Transition presentation={slide({direction: 'from-right'})}
    timing={linearTiming({durationInFrames: 30, easing: Easing.bezier(0.7, 0, 0.2, 1)})}
    motionBlur={{shutterAngle: 180, samples: 32}} />
);

/** 8. Schimbare de focus. */
export const REFOCUS = (
  <TransitionSeries.Transition timing={linearTiming({durationInFrames: 24})}
    presentation={taietura({iesire: 1.05, intrare: 0.97, blur: 12, putere: 3, stinge: false})} />
);

export const Cuvinte: React.FC<{text: string; intra: number; iese: number; dx?: number}> = ({
  text, intra, iese, dx = 230}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps; // intra, iese: secunde
  return (
    <div style={{display: 'flex', gap: '0.28em', whiteSpace: 'nowrap'}}>
      {text.split(' ').map((cuvant, i) => {
        const s = intra + (0.05 * (1 - 0.84 ** i)) / 0.16;
        const e = iese + i * 0.022;
        const a = interpolate(t, [s, s + 0.3], [1, 0], {...C, easing: Easing.out(Easing.poly(5))});
        const z = interpolate(t, [e, e + 0.34], [0, 1], {...C, easing: Easing.in(Easing.poly(5))});
        const opac = t < s ? 0 : (1 - 0.65 * a) * interpolate(t, [e, e + 0.18], [1, 0], C);
        return <span key={i} style={{opacity: opac, transform: `translateX(${dx * (a - z)}px)`}}>{cuvant}</span>;
      })}
    </div>
  );
};

export const Cortina: React.FC<{culoare: string; zimti?: number}> = ({culoare, zimti = 0}) => {
  const {durationInFrames: d} = useVideoConfig();
  const p = useCurrentFrame() / (d - 1);
  const o = {...C, easing: Easing.bezier(0.65, 0, 0.35, 1)};
  const sus = interpolate(p, [0, 0.44], [100 + zimti, -zimti], o);
  const jos = interpolate(p, [0.56, 1], [100 + zimti, -zimti], o);
  const margine = (y: number, id: string) => Array.from({length: 49}, (_, i) =>
    `${(i / 48) * 100}% ${y + (random(id + i) - 0.5) * 2 * zimti}%`);
  return <AbsoluteFill style={{background: culoare,
    clipPath: `polygon(${[...margine(sus, 's'), ...margine(jos, 'j').reverse()].join(',')})`}} />;
};
/** 10. Cortina de culoarea brandului; `zimti` 1–1,5 = margine de hârtie. */
export const cortina = (culoare: string, zimti = 0) => (
  <TransitionSeries.Overlay durationInFrames={48}><Cortina culoare={culoare} zimti={zimti} /></TransitionSeries.Overlay>
);

export const moale = (unghi = 90, margine = 18): Forma => (q) => {
  const m = -margine + q * (100 + margine);
  const g = `linear-gradient(${unghi}deg, #000 ${m}%, transparent ${m + margine}%)`;
  return {maskImage: g, WebkitMaskImage: g};
};
/** 11. Ștergere moale: timp care trece. */
export const STERGERE = (
  <TransitionSeries.Transition timing={linearTiming({durationInFrames: 48, easing: Easing.bezier(0.65, 0, 0.35, 1)})} presentation={masca({forma: moale(100)})} />
);

export const Usi: React.FC<TransitionPresentationComponentProps<Record<string, never>>> = ({
  children, presentationDirection, presentationProgress: q}) => {
  if (presentationDirection === 'entering') {
    return <AbsoluteFill style={q < 1 ? {clipPath: `inset(0 ${50 * (1 - q)}%)`} : {}}>{children}</AbsoluteFill>;
  }
  return (
    <>
      <AbsoluteFill style={q > 0 ? {clipPath: 'inset(0 50% 0 0)', transform: `translateX(${-50 * q}%)`} : {}}>{children}</AbsoluteFill>
      {q > 0 ? <AbsoluteFill style={{clipPath: 'inset(0 0 0 50%)', transform: `translateX(${50 * q}%)`}}>{children}</AbsoluteFill> : null}
    </>
  );
};
export const usi = (): TransitionPresentation<Record<string, never>> => ({component: Usi, props: {}});

export const FormaInForma: React.FC<{a: string; b: string; start: number; durata: number; culoare: string}> = (p) => {
  const q = interpolate(useCurrentFrame(), [p.start, p.start + p.durata], [0, 1],
    {...C, easing: Easing.bezier(0.65, 0, 0.35, 1)});
  return <svg viewBox="0 0 100 100" width="100%"><path d={interpolatePath(q, p.a, p.b)} fill={p.culoare} /></svg>;
};

/** 14. `px, py` cade în plinul literei: raza plină în jurul lui × 40 trebuie să treacă de cel mai depărtat colț. Se măsoară pe un cadru, nu din ochi. */
export const Litera: React.FC<{text: string; x: number; y: number; px: number; py: number;
  marime: number; font: string; culoare: string}> = (p) => {
  const {width, height, durationInFrames: d} = useVideoConfig();
  const q = interpolate(useCurrentFrame(), [0, d - 1], [0, 1], {...C, easing: Easing.bezier(0.5, 0, 0.75, 0)});
  return (
    <svg width={width} height={height} style={{position: 'absolute'}}>
      <mask id="litera" maskUnits="userSpaceOnUse" x={0} y={0} width={width} height={height}>
        <rect width={width} height={height} fill="#fff" />
        <text x={p.x} y={p.y} fontSize={p.marime} fontFamily={p.font} fontWeight={700} fill="#000" textRendering="geometricPrecision"
          transform={`translate(${p.px} ${p.py}) scale(${40 ** q}) translate(${-p.px} ${-p.py})`}>{p.text}</text>
      </mask>
      <rect width={width} height={height} fill={p.culoare} mask="url(#litera)" />
    </svg>
  );
};

export const Lumina: React.FC<{putere?: number; rgb?: string}> = ({putere = 0.35, rgb = '255,219,168'}) => {
  const {durationInFrames: d} = useVideoConfig();
  const c = interpolate(useCurrentFrame(), [0, d - 1], [-40, 140], {...C, easing: Easing.inOut(Easing.sin)});
  return <AbsoluteFill style={{mixBlendMode: 'screen', background:
    `linear-gradient(110deg, rgba(${rgb},0) ${c - 35}%, rgba(${rgb},${putere}) ${c}%, rgba(${rgb},0) ${c + 35}%)`}} />;
};
/** 15. Lumină caldă, o dată pe clip. */
export const LUMINA = <TransitionSeries.Overlay durationInFrames={54}><Lumina /></TransitionSeries.Overlay>;
/** 12. Uși. */
export const PRIN_USI = (
  <TransitionSeries.Transition timing={linearTiming({durationInFrames: 36, easing: Easing.bezier(0.76, 0, 0.24, 1)})} presentation={usi()} />
);
