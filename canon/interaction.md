# Canon: Interaction

> How things behave, not how they look: forms, focus, states, feedback, locale. Distilled from the
> Vercel Web Interface Guidelines (MIT, read 29 Nov 2026) and the Critical and High rules of UI UX
> Pro Max's `ux-guidelines.csv` (MIT, 141 rules, read 29 Nov 2026), checked against WCAG 2.2. These
> are functional rules, so they apply on top of any reference; they never decide the look.

## Forms

- **Every field has a visible label**, above or beside it, tied to the control (`<label for>` or
  wrapping). A placeholder is not a label; it shows an example value and ends with `…`.
- **Errors sit under their own field**, linked with `aria-describedby`, and say what to do. After a
  failed submit, show an **error summary at the top**, move focus to it, and link each item to its
  field (GOV.UK pattern).
- **Clear the error as soon as it is fixed** (on input, at the latest on blur). Keep every value the
  user typed after a failed submit; only secret fields are emptied.
- **Don't pre-disable the submit button.** Let an incomplete form be sent so the errors show. Disable
  it only while the request is in flight, with a loading state that keeps the original label.
- **Don't block typing or paste.** Accept the input, then validate. Password managers, pasted
  one-time codes and passkeys must work.
- **The right keyboard:** correct `type`, `inputmode`, `autocomplete` and `name`. Spellcheck off for
  emails, codes and usernames. Trim trailing spaces before validating.
- **Inputs are at least 16 px on phones**, otherwise iOS Safari zooms in on focus.
- **Enter submits** a single-field form; in a `<textarea>`, Ctrl/⌘+Enter submits.
- **Warn before leaving** a form with unsaved changes.

## Focus and keyboard

- **Every flow works from the keyboard,** in the visual order. Use native elements before ARIA:
  `<button>` for actions, `<a>` for navigation (so Ctrl/⌘+click and middle-click work).
- **A visible focus ring on every control**, with `:focus-visible`. Sticky headers and overlays never
  cover the focused element (`scroll-padding-top`, `scroll-margin-top` on anchored headings).
- **Dialogs:** focus moves in on open, Tab stays inside, Escape closes, focus returns to the trigger.
- **Drag, swipe and pinch** always have a button or keyboard alternative.
- **A skip link** to the content, and one `<h1>` with no skipped heading levels.

## Targets

- **44×44 px on phones**; on the web never under 24×24 px (WCAG 2.2, 2.5.8). If the visible target
  is smaller, expand its hit area. No dead zones: the label and its checkbox share one target.

## States and feedback

- **Design every state:** empty, sparse, dense, loading, error. **No dead ends:** every screen offers
  a next step or a way back.
- **Loading:** skeletons that match the final layout exactly (no jump). Delay a spinner by about
  150–300 ms and keep it at least 300–500 ms, so a fast answer doesn't flicker.
- **Async updates are announced** with a polite `aria-live` region (toasts, inline validation,
  "3 rezultate").
- **Errors stay visible** until fixed or dismissed; they don't vanish with a timer.
- **Confirm or offer Undo** before anything destructive or irreversible.
- **Optimistic updates** where success is likely; on failure, roll back and say so.
- **Colour is never the only signal:** a mark and words (see [`honesty.md`](honesty.md)).

## Content that resists real data

- **Long values wrap:** `overflow-wrap: anywhere` on long tokens (CUI, IBAN, URLs, company names),
  `min-width: 0` on flex and grid children. Truncate only with a visible way to the full text.
- **Test short, average and very long content,** at 320, 390, 768 and 1440 px. Nothing scrolls
  sideways.
- **No layout shift from images:** explicit dimensions; preload only what is above the fold.

## Romanian formats **[RO]**

- **Numbers and dates through `Intl` with `ro-RO`**, never by hand. Checked on 29 Nov 2026 in Node:
  `12345.67` → `12.345,67`; `1234.5` → `1234,5` (ro-RO groups only from five digits); a date →
  `29 nov. 2026`.
- **Number and unit stay together** with a non-breaking space: `250&nbsp;lei`, `12&nbsp;px`,
  `10&nbsp;MB`. Brand and product names that a browser might translate get `translate="no"`.
- **Currency in one context uses either 0 or 2 decimals,** never both.
- **The language comes from the browser's settings** (`Accept-Language`), never from IP or GPS.

## Motion and media

- Animate only `transform` and `opacity`; never `transition: all`. Honour `prefers-reduced-motion`
  (rules in [`motion.md`](motion.md)).
- **No autoplay** except short, muted, non-essential loops; anything moving over 5 s next to other
  content has pause, stop or hide (WCAG 2.2.2). Carousels stop on hover and focus.
- **Video instead of animated GIF** (`<video autoplay muted loop playsinline>`), with a still for
  reduced motion.

## Maps and charts

- A map is a labelled region with a short text summary and a list alternative; markers are
  focusable; the attribution stays visible. Colour by rate or share, not raw totals, on a
  single-hue sequential ramp; never colour alone, pair it with a label or pattern.

---
*Synthesized from: vercel-labs/web-interface-guidelines (MIT); nextlevelbuilder/ui-ux-pro-max-skill
`data/ux-guidelines.csv`, Critical and High rows (MIT); the GOV.UK Design System error summary
pattern (MIT); WCAG 2.2 (W3C).*
