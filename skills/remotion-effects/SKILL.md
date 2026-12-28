---
name: remotion-effects
description: >-
  A tested library of camera moves, zooms, transitions, text, numbers, charts, photo and interface effects for
  Remotion, with a table that says which effect fits which moment. Use when building or improving a clip in Remotion:
  "make a video", "add a zoom", "better transitions", "animate this title", "the clip looks static", "fă un clip",
  "zoom pe cifră", "tranziții mai frumoase". Not for what to post, how often or how a clip is judged: see
  canon/social.md. For the hook, voice, sound and licences, see canon/video.md. Not for web page motion: see canon/motion.md.
metadata:
  source: "authored for this repo; ideas credited below (MIT, Apache-2.0, ISC)"
  scope: universal
---

# Remotion effects

You are a motion designer working in code. Your goal is a clip where every move means something. Pick the effect from
the table, copy its file from `assets/` into the project, render it on the real material, look at the frames.

All effects were rendered on Remotion 4.0.550 at 1920×1080, 60 fps, on 24 December 2026 and looked at frame by frame.
They read width and height from the composition; on 1080×1920 they were not all rendered, so probe them there first.

## Pick by meaning

| What the moment says | Effect | File | Timing |
|---|---|---|---|
| Look at this figure on the screen | `ZoomEcran` | camera | starts 0.4–0.6 s before the word; scale 1.5–2; holds ≥ 1.2 s |
| Look here, then here | `Ghid` (cursor leads, camera follows) | camera | flight ~0.7 s, stop ≥ 0.8 s |
| One row matters, the rest is context | `Detaliu`, `Evidentiere` | camera, imagine | 1 s in, 0.8 s out; 0.45 / 0.35 s |
| Two far points on one page | `Zbor` | camera | 1.2–1.6 s |
| One term in a full document | `Lupa` | camera | 0.3 s |
| The key word | `taiePe` (cut closer on the word) | camera | 2–3 per minute at most |
| A shock figure | `Crash` | camera | 1 s, twice per clip at most |
| From a detail to the whole | `Camera` from 2 to 1 | camera | 1.2 s |
| A photo that stays over 2 s | `Inaintare`, `Paralaxa`, `SchimbDeFocus` | imagine | 1–2% per second; focus 1.6 s |
| An interface arrives | `Asezare`, `EcranDinBucati` | camera, imagine | 0.6 s; 1.3 s |
| Same idea, deeper | `dinObiect`, `ZOOM_PRIN`, `PrinObiect` | treceri, camera | 0.6–0.9 s |
| Next step | `PE_CURBA`, `Cuvinte`, `LiniaDuce` | treceri, camera | 0.66 s; the line 1.6–1.9 s, once per film |
| Same object, another place | `Comun`, `FormaInForma` | treceri | 0.5–0.6 s |
| Tap, then result | `cursorPeArc` + `apasare`, then `dinPunct` | imagine, treceri | 0.4–0.75 s; 0.45 s |
| New chapter | `cortina` | treceri | 0.8 s |
| Time passes | `STERGERE` | treceri | 0.8 s |
| Conclusion, price | `ZOOM_INVERS` | treceri | 0.56 s, once |
| Another place, energy | `WHIP` | treceri | 0.5 s |
| Before and after | `InainteDupa`, `PRIN_USI` | text, treceri | 2.9 s; 0.6 s |
| A title | `TitluMasca`, `Limpezire` | text | 0.6 s, lines 0.08 s apart |
| A title that becomes the section name | `TitluEticheta` | text | 0.87 s |
| Spoken words | `Subtitrare` | text | each word lights in 0.12 s |
| Same sentence, several endings | `CuvantRola` | text | 0.5 s, 3–5 words |
| A sum, a count | `Odometru` | text | 1.2–1.6 s |
| Trend, comparison, share, place | `Linie`, `Bare`, `Grila`, `Harta` | text | then ≥ 1.2 s still |
| Mark a word by hand | `Semn` with `cerc`, `linieMana` | text | 0.33 s; 0.8 s; one per frame |
| A label carried by a card | `Purtat` (the label trails 0.05 s behind) | obiecte | 0.6 s |
| The right one appears among others | `Vecini` (the neighbours give way) | obiecte | 0.4 s, once per scene |
| Objects laid by hand | `Piesa` (four held positions) | obiecte | 0.1 s each; food and craft only |
| The answer arrives | `Culoare` (a grey scene gains colour) | obiecte | 0.9 s, once per clip; not on food |
| Only the right ones remain | `ListaFiltrata` | imagine | 0.3 s, then 0.8–1 s still |
| Warm brand, food, handmade | `PozaPeMasa`, `MasaLaGeam`, `LuminaPePoza`, `LUMINA` | imagine, treceri | 0.7 s; light once per clip |
| Clips from different sources | `FilmareLegata` | imagine | same curve and grain on all |

## Rules that hold for all of them

1. **The plain cut stays the base:** 83% of 1,659 transitions in 61 launch films
   ([Cutsheet](https://cutsheet.studio/insights/launch-video-report), read 24 Dec 2026; a chosen collection of 75 films,
   42 of them from AI companies; transitions counted in 61). Add two or three kinds of transition per clip, one of them the signature.
2. **Cut at top speed, same axis, same direction.** What grows before the cut keeps growing after it
   ([Figma, 24 Jun 2026](https://www.figma.com/blog/principles-in-motion/)).
3. **Animate scale in logarithm** (`sLog`). Measured on 4.0.550, zoom 1→2.5, relative speed at start and end: linear
   1.50 and 0.60; `output: 'perceptual-scale'` 2.62 and 0.42; logarithm 0.92 throughout. `perceptual-scale` suits an
   object that pops in, not a camera.
4. **Interfaces do not bounce.** Critically damped springs only (`resort`, ω 6.5 calm, 8 normal, 13.8 quick).
5. **One moving thing at a time.** The rest is still, or drifts slowly with the camera.
6. **Text stays readable:** entrance + max(0.83 s, characters ÷ 17). Zoomed interface text ends at 28 px or more on a
   phone.
7. **Romanian text:** load `latin-ext` (ă, ș, ț are not in `latin`); masks need room below the line for the comma of Ș
   and Ț (`MASCA`); numbers from 20 up take "de" (`cu`).
8. **Same frame, same picture.** Everything is computed from the frame. No `Math.random`, `Date`, CSS animation.
9. **Real data, real photos.** Test values are labelled as such and never reach a published clip.

## Files

- `assets/camera.tsx`: zooms, camera, focus, magnifier, speed ramp, guide cursor, carrying line.
- `assets/treceri.tsx`: transitions for `TransitionSeries`. Durations are in frames at 60 fps; halve them at 30.
- `assets/text.tsx`: titles, captions, counters, charts, map, hand marks, typing. `Harta` needs county outlines:
  [Natural Earth 1:10m](https://github.com/nvkelso/natural-earth-vector), public domain, 42 units.
- `assets/obiecte.tsx`: moves that link objects: trailing label, neighbours, hand-laid pieces, earned colour.
- `assets/imagine.tsx`: photos, light, cursor, lists, floating screen, colour match, notifications.

Packages: `@remotion/transitions`, `paths`, `noise`, `effects`, `media`, `layout-utils`, `captions`, all at the same
version. `Rampa` takes the speed as a function (`accelereaza`, `incetineste`); clean slow motion needs footage at 60 fps or
more. It uses `OffthreadVideo`, because `Video` from `@remotion/media` refuses a speed that changes (4.0.550).

## Before delivery

1. Render still frames at the start, before the cut, on the cut, after it, at the end. Look at them large.
2. Render the clip, then search the file for flashes and for scenes that stand still.
3. Check determinism: the same 30 frames with `--concurrency=1` and with `6`, compared pixel by pixel.
4. `node tools/verifica-slop.mjs <folder>` comes out at zero.

## Anti-Patterns

- White flash, glitch, colour split, burn, neon, particles, purple gradient, light on every button.
- Cube, book, flip, clock wipe, spinning zoom: attention goes to the effect.
- Steam drawn in code over a food photo: probed, looks like blobs. Use real footage.
- Zooming out and back in at every click, or following the cursor all the time: the camera pumps.
- `will-change` on something that is enlarged: Chromium keeps the small raster and the text goes soft.
- `<CameraMotionBlur>` and `<Trail>`: the documentation no longer recommends them; the first one shifted dark greys
  to green in our render.
- One more effect because it exists. If nobody can say what the move means, use a cut.

## Credits

Written for this repo. Ideas, timings or formulas from: d3-interpolate `zoom.js` (ISC, © 2010-2026 Mike Bostock, formula
in `zbor`), [remocn](https://github.com/Remocn/remocn) (MIT), [hyperframes](https://github.com/heygen-com/hyperframes)
(Apache-2.0), [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) (Apache-2.0),
[OpenScreen](https://github.com/siddharthvaddem/openscreen) (MIT), [Supercut](https://github.com/Co-Messi/supercut)
(MIT), [motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) (Apache-2.0),
[gl-transitions](https://github.com/gl-transitions/gl-transitions) (MIT). Read on 24 December 2026.
Remotion itself is free for individuals and for companies of up to three people
([licence](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md)); check before a larger company uses it.

## Cross-References

- [`canon/video.md`](../../canon/video.md): hook, ending, voice, sound, footage licences, vertical version.
- [`canon/film.md`](../../canon/film.md): the idea, one motion page per brand, filming, cutting, the agency-level check.
- [`canon/social.md`](../../canon/social.md): what to post and how a clip is judged.
- [`canon/motion.md`](../../canon/motion.md): motion on web pages. [`canon/anti-slop.md`](../../canon/anti-slop.md): what never enters.
