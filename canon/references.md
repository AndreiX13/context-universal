# Canon: References

> How design is made in the owner's projects: from a real reference, measured, and shown next to the
> result. This is directive 7 written out as a method. Owner rules: 7–8 Nov 2026 (rebuild real
> sections, keep their measured proportions), 15 Nov 2026 (never Anthropic's design guidance),
> 23 Nov 2026 (measured values win over canon's scale), 29 Nov 2026 (zero AI slop, stay current).

## The method

1. **One reference per section.** A real, live site (or a quality template repo) of the same kind:
   same trade, same surface (form, record page, landing, email). Not a Dribbble shot, not a template
   marketplace, not an AI generator, not the model's own taste.
2. **Measure it.** Computed styles at 1440 and 390 px: font family, size, weight, line height,
   letter spacing, colours, spacing, button height and radius, and the ratio between photograph and
   background. Tools: the Computed tab in Chrome DevTools, a `getComputedStyle` script, or REA's
   `inspect-web-page` on Chrome started with `--remote-debugging-port` (endpoint `127.0.0.1`, not
   `localhost`). Save the measurements as JSON next to the screenshots.
3. **Rebuild it faithfully.** Structure, measured proportions, and the relationship between
   photograph and background. Our identity and our content go in; nothing is "adapted" or invented.
   Copying the structure without the proportions was rejected ("făcut în Paint", 8 Nov 2026).
4. **The measured values win** over [`typography.md`](typography.md)'s scale and
   [`spacing-8pt.md`](spacing-8pt.md)'s grid. Those apply only where the reference gives no value.
5. **Ask before changing the reference's ground.** If our identity turns its light background dark
   (or the reverse), ask the owner first and recommend the faithful version.
6. **Show the source map.** The reference screenshot next to ours, section by section, in a local
   HTML page the owner can open. A section without a reference doesn't ship.
7. **Check before delivery.** `node tools/verifica-slop.mjs <folder>` at zero, then the four
   self-checks in [`anti-slop.md`](anti-slop.md), then the owner's eye on a screenshot.

## Trends

Owner, 29 Nov 2026: "Vreau să fim la zi cu tendințele din UI UX. Vreau să nu avem nici măcar 1% ai
slop în proiecte." A trend is what models learn first, so **a trend is never a rule here.** A new,
good, real site enters the list below after it has been measured. A rule changes only when a vetted
source changes; the sources are checked once a month ([`docs/sources-watch.md`](../docs/sources-watch.md)).

## Vetted references, by surface

| Surface | Reference | What was measured or read |
|---|---|---|
| Forms, onboarding, public-service pages, error handling | GOV.UK Design System (`alphagov/govuk-frontend`, MIT) | Body **19/25 px at every width**, small 16/20. Headings, phone → tablet: 21/25 → 24/30, 27/30 → 36/40, 32/35 → 48/50. Spacing scale 5, 10, 15, 20, 25, 30, 40, 50, 60 px (the larger steps shrink on phones). Read from `settings/_typography-responsive.scss` and `_spacing.scss` on 29 Nov 2026. Patterns: error summary, one question per page. |
| Company and record pages with dense data | Pappers.fr | Measured 18 Nov 2026: page `#F4F5F7`, white card, radius 12, outline `0.5px #DDE0E7`; label 14/20 grey `#505661`, value 15/20 at weight 400, body 15/24, title 18/28, small line 12/16; card padding 16, 64 px between cards. Used on depuneri.ro. |
| "What's new" emails and feature pages | Framer's monthly email (structure) and Programa's email (screenshots) | Short intro; per feature a highlighted title (18 px in email, larger on a site), one or two factual sentences, the screenshot below; an "other improvements" list at the end. Screenshots are the real product with real data, on a blurred brand photograph, 1400×800, full width, radius 8, JPEG about 80%. Not taken: the 1px image border, underlined links, a button under every feature. Owner, 15–16 Nov 2026. |
| Map of Romania by county | rezultatevot.ro | Measured 26 Nov 2026: county shapes with a white 1px border, a stepped legend, the label on hover, a click opens the county. Geometry: ANCPI via geo-spatial.org (OGL-ROU, attribution required). |
| Interaction on any surface | Vercel Web Interface Guidelines (MIT) and UI UX Pro Max (MIT) | Distilled in [`interaction.md`](interaction.md). Functional rules only, not aesthetics. |
| Home-page section that opens public data or free tools | ons.gov.uk, "Main figures" | Measured 28 Dec 2026 at 1440 px: tiles without outline or radius, padding 16, gap 16; title 30/40 at 700, label 18/32 grey, figure 60/82 at 600; one dark tile leads to local data. Each tile carries today's figure, so the section shows the data instead of listing links. Write next to a figure what it counts. |
| Directory of many tools | ahrefs.com/free-seo-tools | Measured 28 Dec 2026 at 1440 px: group name on the left (320 px, 48/48), tools in two 340 px columns, name 32/34, description 16/24. Its hairlines between groups are not taken; space does the same job. |
| Frequently asked questions | qonto.com/en/pricing; stotles.com | Measured 28 Dec 2026 at 1440 px: title on the left (Qonto 40/48 at 600), list on the right (774 px), question 24/32 at 600, answer 16/26, first question open. Stotles adds a way to reach a person under the title. Replaces the centred stack of identical cards. The visible text and the FAQ JSON-LD must stay the same. |
| Photographs | The client's own; Wikimedia Commons | CC0 or public domain, licence checked on the file page; the 2013–2017 CC0 Unsplash archive is kept on Commons. Agents never collect from Pexels, Unsplash or Pixabay (their terms forbid automated collection). |

## Not references, and why

- **Anthropic's design guidance** (system-prompt aesthetics, artifact-design, frontend-design) and
  anything built on it. That includes **Impeccable** (`pbakaus/impeccable`, about 119k stars): its
  README says "Impeccable started from Anthropic's frontend-design skill". Owner rule, 15 Nov 2026.
- **Generators that deal a style:** taste-skill from 2.5 on (`Leonxlnx/taste-skill`, Nov 2026) picks
  Google Fonts pairings and palettes "by trade" and puts an entrance animation on every hero. That is
  invention without a reference, with free trendy fonts. Only the idea behind its `copy-tells.md`
  (count the tells, a cluster is the signal) is used, in [`copy.md`](copy.md).
- **New "anti-slop" repos without measurements** (the ones found on 29 Nov 2026 had 6–23 stars and
  were written with AI).
- **The "Design" section of Vercel's guidelines** (layered shadows with borders, "crisp borders"):
  it conflicts with the owner's no-lines rule. The rest of that document is used.
- **Template marketplaces, Dribbble shots, AI mockups, vibe-coded GitHub templates.**

---
*Authored for this repo from the owner's rules. Values cited from GOV.UK Frontend (Crown copyright,
MIT) and from measurements taken on the live sites named above.*
