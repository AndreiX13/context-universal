# Canon — Color

> Single source of truth for color and depth. Merged from hallmark/color, interface-design,
> standard-design, and modern-frontend. Semantic-color rules for Safe Life are flagged **[RO]**.

## Space & distribution

- **Work in OKLCH.** Perceptually even lightness/chroma; predictable dark-mode derivation.
- **60 / 30 / 10** — 60% dominant surface, 30% secondary, 10% accent. One accent used with intent.
- **The accent occupies ≤3% of any viewport.** If it's everywhere, it's not an accent.

## Neutrals

- **No pure `#000` / `#fff` on screens.** They read flat and synthetic. Exceptions: documents
  (Times New Roman, black text, owner rule 20 Nov 2026), a measured reference that uses them, and a
  deliberate owner choice.
- **Tint every neutral toward the anchor hue** (minimum ~0.005 chroma). Warm neutrals by default;
  cold greys only when the product is deliberately clinical.
- Text has four levels, not two: primary · secondary · tertiary · muted.

## Depth — pick ONE strategy, don't mix

Choose a single depth language for the whole surface:

1. **Surface-color shifts** (the default): each level a few % lighter or darker.
2. **Subtle shadows:** tight, short-offset.
3. **Layered shadows:** the elevation recipe below.

Never combine two. Mixing is a top generated-UI tell. **Borders are not a depth strategy here:** thin
lines are banned by owner rule (11 Oct 2026); the rule and its only exceptions are in
[`canon/anti-slop.md`](anti-slop.md#no-thin-lines-owner-rule).

- **Surface elevation:** each step only a few % lightness. Dark: base → +7% → +9% → +12%.
  Sidebars are the **same canvas**, set apart by space or one surface step, not by a border or a
  different hue. Inputs sit slightly *darker* (inset). Dropdowns one level above their parent.
- **Elevation shadow recipe** (when you choose layered shadows), without the `0 0 0 1px` ring the
  source repos add, because a 1px ring is a line:
  ```css
  /* light */ box-shadow: 0 1px 2px -1px rgba(0,0,0,.06), 0 2px 4px rgba(0,0,0,.04);
  /* dark  */ /* shadows barely read on dark: use one surface step instead */
  ```

## Colour that leads the eye (31 December 2026)

> For posts, covers, clips, first screens. The question is not "which colours are nice" but **"where does the eye go
> first, and is that the thing we want seen?"** Started from how Pixar works, checked against attention studies, then
> measured on our own material.

### The rules

1. **Say in words where the eye must land,** before choosing any colour: "on the ham", "on the figure". One place per image.
2. **Quiet the surroundings; do not shout louder.** Ratatouille's kitchen is almost black and white, so that "your eyes
   go right to the food" (production designer, below). Salience grows with the difference from the surroundings **and** with how
   alike the surroundings are among themselves (Wolfe & Horowitz).
3. **The product and its ground never share a hue.** Reddish meat on a wine-red ground, gold on beige: the object sinks.
   Change the ground (pale wall, black, grey, water), not the saturation of the product.
4. **The accent is a spice.** Used everywhere, it stops being a signal. If the photo already has a large patch in the
   accent's hue, choose another photo or crop it out.
5. **Brand colour on a band, a sign or a word, not poured over the whole picture.** In 100 ms exposures the colour of the *central object*
   carried the meaning; filling the background with the brand colour did not pay off (Wedel & Pieters).
6. **A clip has a colour script:** one strip, one colour per half second, drawn from the storyboard and again from the render. **The
   strongest colour belongs to the moment that matters** (the figure, the turn), and is held back until then. WALL-E has no green
   until the plant appears.
7. **Motion beats colour.** If something else moves, the eye goes there, whatever the palette. After a cut it goes to the centre first.
8. **Mood through light before hue.** Sad or serious: less light, less colour. Action: same lighting, more contrast and more colour.
9. **Real photographs keep their own variety.** Quiet does not mean flat: posts with more colour variation did better in one field
   study, a middle level in another. Do not reduce everything to one hue.
10. **No "colour that sells".** The figures contradict each other (table). Never promise a result from a hue.

### Food

Pixar named three things that make food look good: **softness** (light passes through it; what blocks light looks like plastic),
**reflection** (moisture; a broad soft reflection, not a hard white spot, which reads as rubber) and **saturation** (freshness). In practice:
soft light from the side or behind, a moist surface, a neutral ground, and saturation raised **on the product only**. It helps more
when the food is small in the frame; close up it is "not as necessary" (Liu).

### What catches

1. Something that moves (clips). 2. One thing unlike everything around it: colour, size, direction. 3. An object recognised in a
tenth of a second. 4. A face: it rose with success among breakout thumbnails, high contrast did not. The order is
ours; each piece has its source below. The words are in [`canon/social.md`](social.md).

### The check: one glance

`python3 tools/privire.py imagini out.jpg *.jpg` puts each image next to its 48 px, blurred version. **In the small one you must still
be able to say what the object is.** If not: another photo, a tighter crop or a quieter ground. `tools/privire.py clip out.png *.mp4 --accent <hex>` draws the
colour script of finished clips and says when the accent fills the frame.

It shows contrast, not real gaze: even good salience models predict eye movements only "modestly well" (Wolfe & Horowitz).

### Measured on our own material (31 December 2026)

- **Meat on a wine-red ground:** one hue covered 70% of the image (6 posts); on three natural grounds, 39%. The colour distance between
  product and ground was 17–22 in Lab a/b against 23–38. Boxes placed by hand, few images: an indication, not a threshold.
- **32 finished clips had the same colour script:** footage, then pale graphics, then the brand colour filling the frame for the offer and the ending
  (median: from 83% of the clip, 4.2 s). The middle, where the figure is, had almost no colour (median chroma 4 against 49). The strongest colour was
  spent on us, not on the story. Whether moving it helps retention is **not tested yet**.

### Sources (read 31 December 2026)

| Source | What it says | Kind |
|---|---|---|
| [Harley Jessup, production designer, Ratatouille](https://animationartconservation.com/ratatouille.html) | limited palette; saturated colours "like a spice"; neutral kitchen so the eye goes to food and faces | interview |
| [Danielle Feinberg, Pixar, on TED Ideas](https://ideas.ted.com/how-color-helps-a-movie-tell-its-story/) | no green before WALL-E's plant; dull colours at Mr. Incredible's desk; colour scripts | interview |
| [WIRED excerpt on Pixar](https://getpocket.com/explore/item/how-pixar-uses-hyper-colors-to-hack-your-brain) | Coco already uses every colour, so sadness is told with less light | reporting |
| [RenderMan on Incredibles 2](https://renderman.pixar.com/stories/incredible-cinematography) | action scenes: more contrast and colour over the same lighting | studio article |
| [Xenakis & Tomson, food in Ratatouille](https://beforesandafters.com/2020/07/22/retro-renderman-shading-food-for-ratatouille/) | softness, reflection, saturation | SIGGRAPH course notes |
| [Wolfe & Horowitz 2017](https://search.bwh.harvard.edu/new/pubs/FiveFactors_Wolfe-Horowitz_2017.pdf) | colour, motion, orientation and size are the four undoubted guides of attention | review, full text |
| [Mital et al. 2011](https://homepages.inf.ed.ac.uk/rhill2/pubs/Mital_(2011)_Clustering_of_gaze_during_dynamic_scene_viewing.pdf) | gaze in video (0.5 = chance): motion 0.67, colour contrast 0.61, colour itself 0.53–0.55 | eye tracking, full text |
| [Wedel & Pieters 2015](https://www.sciencedaily.com/releases/2014/12/141210131344.htm) | rules 5 and "a tenth of a second" | press release; paper not read |
| [Liu et al. 2022](https://news.osu.edu/how-color-in-photos-can-make-food-look-tastier/) | saturated food photos look fresher, raise the intention to order | press release; intention, not sales |
| [Kanuri et al. 2024](https://www.futurity.org/social-media-images-color-engagement-3256832-2/) | more colour variation, more attention and engagement | press release; field posts + eye tracking |
| [NC State on Instagram](https://news.ncsu.edu/?p=529732) | light and colour variety works best at a middle level (about 3% more likes) | press release; correlation |
| [vidIQ, 500 breakout thumbnails, 2026](https://vidiq.com/research/youtube-thumbnail-study/) | faces 69% → 80% in the top 50; high contrast 56% → 46% | vendor; winners only, no comparison group |

**They contradict each other on "the best colour":** [Curalate 2013](https://martech.org/why-so-sad-curalate-study-finds-blue-hues-get-more-likes-on-instragram/) (vendor) found blue and low
saturation ahead on Instagram, the opposite on Pinterest; [Flickr 2015](https://blog.flickr.net/?p=67326) found warm ahead of cool. All correlations.

**Not known:** we found no controlled experiment on the colour of Instagram or TikTok covers, and none on a single accent against full
colour. The accent-at-the-key-moment rule comes from film practice, not from retention data.

## Dark mode

- Lean on **surface steps**, not shadows (shadows barely read on dark) and not borders.
- **Desaturate semantic colors** — full-chroma red/green vibrate on dark. Shift lightness, not hue.
- Warm-not-white body text on near-black (`#e8ddd3`-ish over `#0a0a0a`), never `#fff` on `#000`.
- No flat-black + neon glow; no purple/blue AI glow.

## Semantic color

- Color is never the only signal. **Every state = mark + text** (see [`canon/honesty.md`](honesty.md)).
- Reserve semantic hues for meaning, not decoration.

### Safe Life lock **[RO]**
- **Red is EXCLUSIVELY the SOS button + countdown.** Nothing else may be red.
- **Green = confirmed safety.** **Amber = system warning.**
- Light/warm client identity (dark mode was rejected as a generic-AI signature for this product).
- No package/stock icons or emoji as decoration.

---
*Synthesized from: hallmark/color (Together AI, MIT) · interface-design (Damola Akinleye, MIT) ·
standard-design (owner) · modern-frontend (attribution unresolved) · colour and attention: sources in the section.*
