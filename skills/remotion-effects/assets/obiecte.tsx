// Efecte după studiouri (24 dec 2026): mișcări care se leagă între ele. Codul e scris de noi; sursele au dat doar ideea.
import React from 'react';
import {AbsoluteFill, Easing, random} from 'remotion';
import {pr, useT, type P} from './camera';

export const MUTARE = Easing.bezier(0.33, 0, 0.67, 1);

/** Cât rămâne în urmă un obiect purtat de altul: 0,05 s, cel mult `max` px. */
export const urmare = (poz: (t: number) => number, t: number, lag = 0.05, max = 24) => max * Math.tanh((poz(t - lag) - poz(t)) / max);
/** 1. Urmarea: cardul conduce, eticheta vine puțin după el. */
export const Purtat: React.FC<{corp: React.ReactNode; eticheta: React.ReactNode; dx: number; la: number; d?: number}> =
  ({corp, eticheta, dx, la, d = 0.6}) => {
    const {t} = useT(); const x = (s: number) => dx * pr(s, la, d, MUTARE);
    return <div style={{position: 'relative', width: 'fit-content', transform: `translateX(${x(t)}px)`}}>{corp}
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${urmare(x, t)}px)`}}>{eticheta}</div></div>;
  };

/** Impuls: vârf la 1/w secunde, apoi revine la zero. */
export const atins = (t: number, w = 14) => (t <= 0 ? 0 : w * t * Math.exp(1 - w * t));
/** 2. Vecinii răspund: la (x, y) apare ceva, iar obiectele din jur se dau puțin la o parte și revin. O dată pe scenă. */
export const Vecini: React.FC<{el: {x: number; y: number; c: React.ReactNode}[]; x: number; y: number; la: number; A?: number}> = ({el, x, y, la, A = 28}) => {
  const {t} = useT();
  return <>{el.map((e, i) => {
    const dx = e.x - x, dy = e.y - y, r = Math.hypot(dx, dy) || 1;
    const q = (A * Math.exp(-r / 420) * atins(t - la - r / 3200)) / r;
    return <div key={i} style={{position: 'absolute', left: e.x, top: e.y, transform: `translate(-50%, -50%) translate(${dx * q}px, ${dy * q}px)`}}>{e.c}</div>;
  })}</>;
};

const POZE = [0, 0.62, 0.92, 1];
/** 3. Patru poziții: obiect pus cu mâna, ca în stop-motion. Carmangerie și cofetărie; nu pe interfață, cifre sau peste filmare. */
export const Piesa: React.FC<P & {i: number; la: number; dy?: number; tine?: number}> = ({i, la, dy = 260, tine = 0.1, children}) => {
  const {t} = useT(); const k = Math.min(3, Math.floor((t - la) / tine + 1e-6)); if (k < 0) return null;
  const z = (ax: string, a: number) => (random(`${ax}-${i}-${k}`) * 2 - 1) * a;
  return <div style={{transform: `translate(${z('x', 2)}px, ${dy * (POZE[k] - 1) + z('y', 2)}px) rotate(${z('r', 1.2)}deg)`}}>{children}</div>;
};

/** 4. Culoarea câștigată: scena gri prinde culoare din (x, y), când vocea spune de ce. O dată pe clip; nu pe mâncare. Desenează scena de două ori. */
export const Culoare: React.FC<P & {x: number; y: number; la: number; d?: number}> = ({x, y, la, d = 0.9, children}) => {
  const {t, W, H} = useT();
  const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)), r = (R / 0.86) * pr(t, la, d, MUTARE);
  return <><AbsoluteFill style={{filter: 'grayscale(1)'}}>{children}</AbsoluteFill>
    {t >= la ? <AbsoluteFill style={{maskImage: `radial-gradient(circle at ${x}px ${y}px, #000 ${r * 0.86}px, transparent ${r + 0.01}px)`}}>{children}</AbsoluteFill> : null}</>;
};
