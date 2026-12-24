// Remotion effects, 60 fps, probed on 4.0.550 (24 Dec 2026). Written for this repo; ideas and formulas credited in SKILL.md.
import React from 'react';
import {Easing, interpolate, interpolateColors, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {evolvePath, getLength, getPointAtLength, getTangentAtLength} from '@remotion/paths';
import {measureText} from '@remotion/layout-utils';
import {createTikTokStyleCaptions, type Caption} from '@remotion/captions';
export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const INTRA = Easing.bezier(0.22, 1, 0.36, 1), IESE = Easing.bezier(0.55, 0, 1, 0.45), MUTA = Easing.bezier(0.65, 0, 0.35, 1);
export const useT = () => useCurrentFrame() / useVideoConfig().fps;
/** progres 0→1 de la secunda `la`, în `d` secunde */
export const pr = (t: number, la: number, d: number, easing: (x: number) => number = INTRA) => interpolate(t, [la, la + d], [0, 1], {...CL, easing});
export const MASCA = 'inset(-0.12em -0.1em -0.22em)'; // loc pentru Ă Â Î sus și Ș Ț jos
export const ABS = {position: 'absolute', left: 0, top: 0} as const;

export const TitluMasca = ({randuri, la, pana}: {randuri: string[]; la: number; pana: number}) => {
  const t = useT();
  return <>{randuri.map((r, i) => {
    const y = (1 - pr(t, la + i * 0.08, 0.6) - pr(t, pana - 0.35 + i * 0.03, 0.3, IESE)) * 135;
    return <div key={r} style={{clipPath: MASCA, lineHeight: 1.12, whiteSpace: 'nowrap'}}><div style={{transform: `translateY(${y}%)`}}>{r}</div></div>;
  })}</>;
};

export const Subtitrare = ({captions, marime = 64}: {captions: Caption[]; marime?: number}) => {
  const ms = useT() * 1000;
  const {pages} = React.useMemo(() => createTikTokStyleCaptions({
    captions: captions.map((c) => ({...c, pageBreakAfter: /[.!?;:]$/.test(c.text)})),
    combineTokensWithinMilliseconds: 2400, breakOnSilenceAfterMilliseconds: 350}), [captions]);
  const pag = pages.filter((x) => x.startMs - 80 <= ms).pop();
  if (!pag || ms > pag.startMs + pag.durationMs + 250) return null;
  return <div style={{width: 860, textAlign: 'center', textWrap: 'balance', fontSize: marime, fontWeight: 800, lineHeight: 1.16}}>
    {pag.tokens.map((x, i) => <span key={i} style={{whiteSpace: 'pre-wrap', opacity: interpolate(ms - x.fromMs, [-60, 60], [0.45, 1], CL)}}>{x.text}</span>)}
  </div>;
};

export const TitluEticheta = ({text, la, de, spre, marime, mic = 0.25}: {text: string; la: number; de: [number, number]; spre: [number, number]; marime: number; mic?: number}) => {
  const p = pr(useT(), la, 0.87, Easing.bezier(0.6, 0, 0.18, 1));
  const [x, y] = [0, 1].map((k) => de[k] + (spre[k] - de[k]) * p);
  return <div style={{...ABS, fontSize: marime, whiteSpace: 'nowrap', transformOrigin: '0 0',
    transform: `translate(${x}px, ${y}px) scale(${1 + (mic - 1) * p}) translate(${-50 * (1 - p)}%, -50%)`}}>{text}</div>;
};

export const Linie = ({date, la, W, H, max, cul, dur = 1.5, children}: {date: number[]; la: number; W: number; H: number; max: number; cul: string; dur?: number; children: (v: number, x: number, y: number) => React.ReactNode}) => {
  const id = React.useId(), t = useT(), xs = date.map((_, i) => (i / (date.length - 1)) * W), ys = date.map((v) => H - (v / max) * H);
  const x = W * pr(t, la, dur, MUTA), y = interpolate(x, xs, ys, CL), d = xs.map((q, i) => `${i ? 'L' : 'M'} ${q} ${ys[i]}`).join(' ');
  return <div style={{position: 'relative', width: W, height: H}}>
    <svg width={W} height={H} style={{overflow: 'visible'}}>
      <clipPath id={id}><rect x={-20} y={-20} width={x + 20} height={H + 40} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={`${d} L ${W} ${H} L 0 ${H} Z`} fill={cul} opacity={0.14 * pr(t, la + dur * 0.6, 0.6)} />
        <path d={d} fill="none" stroke={cul} strokeWidth={9} strokeLinejoin="round" />
      </g>
      <circle cx={x} cy={y} r={13} fill={cul} />
    </svg>
    {children(interpolate(x, xs, date, CL), x, y)}
  </div>;
};

export type Bara = {e: string; v: number; ales?: boolean};
export const Bare = ({date, la, W, H, scrie, gri, accent}: {date: Bara[]; la: number; W: number; H: number; scrie: (n: number) => string; gri: string; accent: string}) => {
  const t = useT(), max = Math.max(...date.map((d) => d.v)), b = W / date.length, gata = la + 1.1 + date.length * 0.12;
  return <div style={{position: 'relative', width: W, height: H, textAlign: 'center', fontVariantNumeric: 'tabular-nums'}}>
    <div style={{position: 'absolute', bottom: 0, width: W * pr(t, la, 0.5), height: 3, backgroundColor: gri}} />
    {date.map((d, i) => {
      const p = pr(t, la + 0.5 + i * 0.12, 0.7, MUTA);
      return <div key={d.e} style={{position: 'absolute', bottom: 0, left: b * (i + 0.16), width: b * 0.68, height: (d.v / max) * H * 0.82 * p, borderRadius: '10px 10px 0 0',
        backgroundColor: d.ales ? interpolateColors(pr(t, gata, 0.35), [0, 1], [gri, accent]) : gri}}>
        <div style={{position: 'absolute', bottom: '100%', width: '100%', opacity: pr(t, la + 0.6 + i * 0.12, 0.25)}}>{scrie(Math.round(d.v * p))}</div>
        <div style={{position: 'absolute', top: '100%', width: '100%', opacity: pr(t, la + 0.2 + i * 0.05, 0.3)}}>{d.e}</div>
      </div>;
    })}
  </div>;
};

export const ROLA = (u: number) => 0.7 * Easing.out(Easing.poly(5))(u) + 0.3 * Easing.out(Easing.back(1.7))(u);
export const CuvantRola = ({cuvinte, la, font}: {cuvinte: string[]; la: number[]; font: {fontFamily: string; fontSize: number; fontWeight: number}}) => {
  const t = useT(), lat = cuvinte.map((text) => measureText({text, ...font, validateFontIsLoaded: true}).width);
  const poz = la.reduce((s, x) => s + pr(t, x, 0.5, ROLA), 0);
  const width = la.reduce((s, x, i) => s + (lat[i + 1] - lat[i]) * pr(t, x, 0.5, MUTA), lat[0]);
  return <span style={{...font, position: 'relative', display: 'inline-block', width, height: '1.12em', lineHeight: 1.12, clipPath: MASCA, verticalAlign: 'bottom'}}>
    {cuvinte.map((c, i) => <span key={c} style={{...ABS, whiteSpace: 'nowrap', transform: `translateY(${(i - poz) * 135}%)`, opacity: Math.max(0, 1 - 0.8 * Math.abs(i - poz))}}>{c}</span>)}
  </span>;
};

export const cerc = (w: number, h: number, seed: string) => Array.from({length: 41}, (_, i) => {
  const a = -2.2 + (i / 40) * 7, k = 1 + (random(`${seed}${i % 10}`) - 0.5) * 0.05 + i / 800;
  return `${i ? 'L' : 'M'} ${(w / 2) * (1 + k * Math.cos(a))} ${(h / 2) * (1 + k * Math.sin(a))}`;
}).join(' ');
export const linieMana = (w: number) => `M 0 5 C ${w * 0.3} -5 ${w * 0.65} 7 ${w} -3`;
export const Semn = ({d, la, dur = 0.33, gros = 10, cul}: {d: string; la: number; dur?: number; gros?: number; cul: string}) => {
  const p = pr(useT(), la, dur, MUTA);
  return p === 0 ? null : <path d={d} fill="none" stroke={cul} strokeWidth={gros} strokeLinecap="round" strokeLinejoin="round" {...evolvePath(p, d)} />;
};

export const nr = new Intl.NumberFormat('ro-RO'), reguli = new Intl.PluralRules('ro-RO');
export const lung = new Intl.NumberFormat('ro-RO', {notation: 'compact', compactDisplay: 'long', maximumFractionDigits: 1});
export const cu = (n: number, unu: string, multe: string) => (n === 1 ? `1 ${unu}` : `${nr.format(n)} ${reguli.select(n) === 'other' ? 'de ' : ''}${multe}`);
export const peScurt = (n: number) => (n < 1000 ? cu(n, 'leu', 'lei') : `${lung.format(n)} de lei`);
/** coloana k pornește doar când cea din dreapta trece de la 9 la 0 */
export const coloana = (v: number, k: number) => { const x = v / 10 ** k, prag = k ? 1 - 10 ** -k : 0; return Math.floor(x) + Math.max(0, ((x % 1) - prag) / (1 - prag)); };
export const Odometru = ({v, cifre, lat = 0.7}: {v: number; cifre: number; lat?: number}) => (
  <span style={{display: 'inline-flex', fontVariantNumeric: 'tabular-nums', lineHeight: 1.1}}>
    {Array.from({length: cifre}, (_, j) => cifre - 1 - j).map((k) => {
      const p = coloana(v, k), b = Math.floor(p);
      return <React.Fragment key={k}>
        <span style={{position: 'relative', width: `${lat}em`, height: '1.1em', overflow: 'hidden'}}>
          {[0, 1].map((n) => <span key={n} style={{...ABS, transform: `translateY(${(n - p + b) * 100}%)`}}>{k > 0 && b + n === 0 ? '' : (b + n) % 10}</span>)}
        </span>
        {k > 0 && k % 3 === 0 ? <span style={{opacity: Math.min(1, p)}}>.</span> : null}
      </React.Fragment>;
    })}
  </span>
);

export const Grila = ({total, alese, col, la, aprinde, d, gri, accent}: {total: number; alese: number; col: number; la: number; aprinde: number; d: number; gri: string; accent: string}) => {
  const t = useT();
  return <div style={{display: 'grid', gridTemplateColumns: `repeat(${col}, ${d}px)`, gap: d * 0.36}}>{Array.from({length: total}, (_, i) => {
    const p = pr(t, la + i * Math.min(0.03, 0.8 / total), 0.4), a = i < alese ? pr(t, aprinde + i * Math.min(0.06, 1.2 / alese), 0.33) : 0;
    return <div key={i} style={{height: d, borderRadius: d * 0.24, opacity: p, transform: `scale(${(0.6 + 0.4 * p) * (1 + 0.14 * Math.sin(Math.PI * a))})`, backgroundColor: interpolateColors(a, [0, 1], [gri, accent])}} />;
  })}</div>;
};

export const Leaga = ({a, b, la, dur = 0.7, arc = 0.22, cul}: {a: [number, number]; b: [number, number]; la: number; dur?: number; arc?: number; cul: string}) => {
  const p = pr(useT(), la, dur, MUTA), dx = b[0] - a[0], dy = b[1] - a[1];
  const c = (k: number) => `${a[0] + dx * k + dy * arc} ${a[1] + dy * k - dx * arc}`, d = `M ${a[0]} ${a[1]} C ${c(0.3)} ${c(0.7)} ${b[0]} ${b[1]}`;
  const s = getLength(d) * p, q = getPointAtLength(d, s), v = getTangentAtLength(d, Math.max(1, s - 1));
  if (p === 0 || !q || !v) return null;
  return <g fill="none" stroke={cul} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} {...evolvePath(p, d)} />
    <path d="M -26 -18 L 0 0 L -26 18" transform={`translate(${q.x} ${q.y}) rotate(${(Math.atan2(v.y, v.x) * 180) / Math.PI})`} />
  </g>;
};

export type Judet = {cod: string; d: string; cx: number; cy: number; v: number};
export const Harta = ({j, ales, la, max, culori}: {j: Judet[]; ales: string; la: number; max: number; culori: [string, string]}) => {
  const t = useT(), o = j.find((x) => x.cod === ales); if (!o) throw new Error(`Județ lipsă: ${ales}`);
  const dist = (x: Judet) => Math.hypot(x.cx - o.cx, x.cy - o.cy), dm = Math.max(...j.map(dist)), sus = pr(t, la + 1.4, 0.45);
  return <>{[...j.filter((x) => x !== o), o].map((x) => <path key={x.cod} d={x.d} stroke="#fff" strokeWidth={2}
    fill={interpolateColors(pr(t, la + (0.9 * dist(x)) / dm, 0.4) * (x.v / max), [0, 1], culori)}
    style={{transformBox: 'fill-box', transformOrigin: 'center', transform: x === o ? `translateY(${-10 * sus}px) scale(${1 + 0.08 * sus})` : undefined}} />)}</>;
};

export const Greutate = ({text, la, din = 250, spre = 750}: {text: string; la: number; din?: number; spre?: number}) => {
  const t = useT(), g = (w: number) => ({gridArea: '1/1', fontVariationSettings: `"wght" ${Math.round(w)}`});
  return <span style={{whiteSpace: 'pre'}}>{Array.from(text.normalize('NFC')).map((c, i) => <span key={i} style={{display: 'inline-grid', justifyItems: 'center'}}>
    <span style={{...g(spre), visibility: 'hidden'}}>{c}</span><span style={g(din + (spre - din) * pr(t, la + i * 0.04, 0.5))}>{c}</span>
  </span>)}</span>;
};

/** secunda la care apare fiecare semn */
export const orar = (text: string, la: number, seed: string, pas = 0.07) => { let t = la; const s = Array.from(text.normalize('NFC'));
  return s.map((c, i) => { const inainte = s[i - 1] ?? '';
    t += pas * (0.6 + 0.8 * random(`${seed}-${i}`)) + (/[.!?]/.test(inainte) ? 0.3 : /[,;:]/.test(inainte) ? 0.16 : 0); return {c, t}; }); };
export const scris = (o: {c: string; t: number}[], t: number) => o.filter((x) => x.t <= t).map((x) => x.c).join('');

/** 14. Neclaritatea care se strânge: tot blocul odată, o frază scurtă. */
export const Limpezire: React.FC<{la: number; pana?: number; children: React.ReactNode}> = ({la, pana = 1e9, children}) => {
  const t = useT(), a = pr(t, la, 0.75), z = pr(t, pana, 0.5, IESE);
  return <div style={{opacity: a * (1 - z), filter: a < 1 || z > 0 ? `blur(${14 * (1 - a) + 10 * z}px)` : undefined, transform: `translateY(${14 * (1 - a) - 10 * z}px) scale(${1.01 - 0.01 * a})`}}>{children}</div>;
};
/** 12. Înainte și după: `x` = locul mânerului, în % din lățime. */
export const manerul = (t: number, la: number) => interpolate(t, [la, la + 0.4, la + 0.65, la + 1.25, la + 2.85], [8, 76, 70, 70, 40], {...CL, easing: [Easing.out(Easing.cubic), Easing.inOut(Easing.quad), Easing.linear, MUTA]});
export const InainteDupa: React.FC<{la: number; inainte: React.ReactNode; dupa: React.ReactNode}> = ({la, inainte, dupa}) => {
  const x = manerul(useT(), la);
  return <div style={{position: 'absolute', inset: 0}}>
    <div style={{position: 'absolute', inset: 0}}>{dupa}</div>
    <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - x}% 0 0)`}}>{inainte}</div>
    <div style={{position: 'absolute', top: 0, bottom: 0, left: `${x}%`, width: 6, marginLeft: -3, backgroundColor: '#fff'}} />
  </div>;
};
