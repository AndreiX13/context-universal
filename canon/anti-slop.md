# Canon — Anti-Slop

> The quality bar that makes output look **made, not generated.** Merged from Hallmark's 58-gate
> slop test, modern-frontend's `forbidden.md`, standard-design's *anti-generic-AI* catalog, and
> interface-design's *deslop* pass. This is the checklist; the `web-design` skill carries the long
> per-gate reference for landing pages, but every skill and every deliverable answers to this file.

## How to read this list

It is a list of **symptoms, not a task list.** A detector (or this doc) flagging 95 things does
not mean 95 fixes — it usually means ~18 real issues repeated. Group findings, verify the concrete
value, and **do not break a motivated, deliberate choice to please a context-blind rule.** A bold
decision the designer made on purpose is not slop. Slop is the *default nobody chose.*

**Owner rules win.** Where a dated owner rule and one of the source repos disagree, the owner rule
is the one written here, with its date. The approved exceptions are listed by name; nothing else is
an exception. The target is zero AI tells in every project (owner, 29 Nov 2026), so run
`node tools/verifica-slop.mjs <folder>` before any visual delivery: what it can count must come out
at zero, and what it can't count is judged on a screenshot by the owner.

**The core test:** *if another AI given a similar prompt would produce substantially the same
output, you have failed.* Everything below is a way that failure shows up.

## Visual tells (the fastest giveaways)

- **Purple→blue / pink gradient hero.** The single most-recognized AI aesthetic. One anchor hue,
  one accent, no gradient background on heroes.
- **`background-clip: text` gradient headline.** Banned outright. Signals "AI-generated" faster
  than almost anything.
- **Three equal columns, icon-above-heading feature grid.** The carbon-copy feature section. Break
  the symmetry or change the shape.
- **Card-in-card.** A card nested inside another card. Use one card and separate its rows with
  space or a background step, not lines.
- **Colored side-stripe cards** (a thick accent bar down the left edge). One of the most
  recognizable generated-UI marks.
- **Centered-everything `100vh` hero.** Auto-fails. Centre at most two elements; break alignment
  for the rest.
- **Glassmorphism, aurora/mesh blobs, floating orbs, pulsing dots, glossy-orb buttons.** All
  decoration nobody chose.
- **Wide-blur drop shadows** standing in for structure. Structure comes from space and surface
  steps. Pick one depth strategy and don't mix.
- **Decorative dot grids** behind content (owner, 11 Oct 2026).

## No thin lines **[owner rule]**

Owner, 11 Oct 2026, for post images, post copy and websites: "Vreau să scoți liniile subțiri și tot
ce ține de AI GENERIC". Repeated for latoma.ro on 24 Oct 2026.

- **Banned:** hairline dividers, `border-t` / `border-b` separators, `divide-x` / `divide-y`, 1px
  rings around cards, rules under headings, lines between list rows or between steps, accent bars,
  frames around images. Separate by **space** or an **alternating background**.
- **The only approved exceptions:**
  - depuneri.ro, the board table keeps its row and column lines, dark header and frame (11 Oct 2026);
  - depuneri.ro, the company and authority cards keep the Pappers outline, `0.5px #DDE0E7` on
    `#F4F5F7` (18 Nov 2026);
  - Thomas Instalvis posts, the line motif (white bundles in the corners on the navy field,
    25 Nov 2026: "Cred că se potrivesc doar la Thomas. Nu facem în altă parte.").
- **Not decoration, so not covered by the ban:** the focus ring; the visible boundary of a form field
  (WCAG 2.2, 1.4.11 asks for 3:1 contrast on it, and a fill works as well as an outline); lines that
  carry data, such as chart lines and map borders.

## Color

- **OKLCH only.** One accent, maximum two. The accent occupies **≤3% of any viewport**.
- **No pure `#000` / `#fff` on screens**, because they read flat and synthetic. Exceptions:
  documents (offers, contracts, estimates; Times New Roman, black text, owner rule 20 Nov 2026), a
  measured reference that uses them, and a deliberate owner choice.
- **No zero-chroma greys.** Tint every neutral toward the anchor hue (minimum ~0.005 chroma). Warm
  neutrals over cold greys unless the brand is deliberately clinical.
- Full color rules → [`canon/color.md`](color.md).

## Icons & chrome

- **Don't mix icon libraries.** Pick one set, use it throughout.
- **No emoji as feature / step / tier icons** (✨🚀⚡🔥🎯✅). The sparkle-emoji shortcut is the
  cliché of the era.
- **No re-drawn UI chrome** — no hand-built fake browser bars, phone frames, or code-window
  headers around your content. It's a photo of a picture frame inside a real frame.

## Typography

- **Banned as brand/identity fonts:** Inter, Roboto, Open Sans, Lato, Poppins, Montserrat, DM Sans,
  Manrope, Plus Jakarta, Geist, Space Grotesk, Instrument Serif, Fraunces, Satoshi, General Sans,
  and system-ui-as-the-only-stack (the six from Geist on were added by the owner, 8 Nov 2026). A
  dropped font CDN must not leave you on the generic system stack: **embed brand fonts, never load
  them from a CDN.**
- **Premium sites:** a foundry font, or a free font outside these lists, with the reason written
  down. Of 17 premium sites measured on 8 Nov 2026, none used a free Google font as its main face.
- **The only approved font exception:** PT Performance Lab keeps Schibsted Grotesk + Geist (Geist
  Mono only for years and codes), chosen on 28 Sep 2026 and kept by the owner on 30 Nov 2026.
- **Max 3 families** (display + body + one outlier). Four is slop.
- **No italicized word inside an otherwise-upright heading** (`Built to <em>think</em>`) — one of
  the most reliable AI tells.
- **No eyebrows, no kickers, no label bands** (owner, 11 Oct 2026): no small tag above a heading, no
  middle-dot kicker (`Faza 1 · Descoperă`), no grey band of letter-spaced capitals
  (`uppercase tracking-wide`) as a section title, no tag-left / heading-right section header. Not
  bypassable by "match the reference."
- Full type rules → [`canon/typography.md`](typography.md).

## Copy

- **Banned opening lines:** "Built for the modern team," "Unleash your X," "Where X meets Y,"
  "Empower your…," "Reimagine the way you…," "Supercharge your workflow," "Innovative solutions,"
  "Seamless integration," "In today's digital landscape," "Next-generation."
- **No fabricated proof.** "+47% conversion," "trusted by 50,000+ teams," "10× faster" are slop the
  moment they're invented. Use a real number with its source and date, or leave a visible gap
  (`[de completat: sursa]`) and ask. Owner rule, 22 Nov 2026: "niciodată nu mergem pe presupuneri".
- **No "Click here," no "Oops!/Uh oh!,"** no exclamation marks in errors, no humor on a frustration
  path. Errors state *what happened / why / what to do.*
- Full copy rules → [`canon/copy.md`](copy.md).

## Motion tells

- **No `transition: all`.** No universal `hover:scale-105` on everything. No bounce/overshoot/elastic
  easing on serious UI. Full rules → [`canon/motion.md`](motion.md).

## Structure (the deepest tell)

Two different briefs must not yield the same **hero → 3-feature → CTA → footer** rhythm. Vary the
*macrostructure*, not just the colors. A colour-swap of the same skeleton is still slop.

**The shuffle test (24 Dec 2026).** Reorder the sections of a landing page in your head. If nothing breaks, the page is a
list, not a story. Fix it with one thread:

- **One real object, carried from the hero to the last section** (a case, an order, a project), whose state changes as you
  scroll. Every feature appears at the moment that object needs it, and prices show how far each plan takes it.
- **References read on 24 Dec 2026:** linear.app (the same project in the hero and further down), stotles.com ("One platform,
  from first signal to signed contract."), gov.uk step by step (named steps, one under another), deel.com (Today, Hours
  later, Tomorrow), sendcloud.com (Checkout to Returns).
- **Before moving a section, write the map:** each old section, its new place, and what gets lost on the way.
- **Two-tone headlines** (second half in grey or in the accent) repeated on every section are a tell. Use one colour.
- A public list of the tells: [utsubo.com](https://www.utsubo.com/blog/built-with-ai-trust-signals-2026) (23 Jun 2026).

**Checking a whole site.** Measure every page at 320, 390, 820, 1280 and 1440 px and count the distinct H1 styles, text
sizes, button shapes and left margins: the drift shows in the counts, not in single screenshots. Then look by eye at list
rows on the phone, and at floating buttons over drawers and pagination. Take delivery screenshots while really
scrolling; full-page captures leave lazy images blank.

**Comparing before and after (24 Dec 2026).** Three mistakes caught on a real repair, now rules:

- Check that every page really loaded in both runs (page height, H1) before adding up totals: one page that failed to
  render made a count look better than it was. Report totals without the pages that were not meant to change.
- One outlier can carry an average: total page height fell 26%, but only 3% without a single legal text. Give both.
- Before saying "done", go back to the written list and tick it row by row. Two items were still open.

**One thread, but not on the landing page by default (24 Dec 2026).** The owner of the project rejected the carried object
on the home page because it took too much room there. Offer it first for a feature or product page, and keep it short.

**Floating buttons on the phone.** Hide the support button while a drawer or dialog is open, and keep row actions on the
left, under the deadline or price, so the bottom-right corner stays free.

## Fake data

- **Nothing invented, not even "realistic" values.** No `John Doe` / `Acme` / `Nexus`, no made-up
  figures, round or precise, no stand-in photos or avatars (`picsum.photos`, `i.pravatar.cc`).
  Every figure, name and picture comes from a source that was read (the client, the database, the
  document) or is a visibly marked gap: `[de completat: …]`. Owner rule, 22–23 Nov 2026.
- **Photos:** the client's own, or chosen from Wikimedia Commons with a CC0 / public-domain licence
  checked on the file page (including the 2013–2017 CC0 Unsplash archive kept there). Agents don't
  search or download from Pexels, Unsplash or Pixabay, whose terms forbid automated collection; the
  owner downloads those by hand.

## The four self-checks before you ship

1. **Swap test** — would another AI on a similar prompt produce roughly this? If yes, fail.
2. **Squint test** — blur your eyes: the hierarchy should survive and nothing should jump out wrong.
3. **Signature test** — point to 5 specific elements that could only belong to *this* product.
4. **Token test** — read the CSS variable names aloud. `--ink` / `--parchment` (a world) beats
   `--gray-700` / `--surface-2` (a template).

---
*Synthesized from: hallmark/slop-test + anti-patterns (Together AI, MIT) · modern-frontend/forbidden
(attribution unresolved) · standard-design/02-anti-generic-ai (owner) · interface-design/design-deslop
(Damola Akinleye, MIT).*
