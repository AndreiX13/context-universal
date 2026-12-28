# Canon — Honesty

> The most original rule set in the whole collection, from standard-design/03-onestitate. It is not
> about design polish — it's about a product not lying to its user. It matters most in a safety
> product, but it applies to anything that shows state, data, or guidance.

## Nothing looks live unless it is

- **If it isn't live, don't make it look live.** Stale state must declare how stale it is
  ("updated 3 min ago"), never present cached data as current.
- A pulsing dot, a "live" label, a moving spinner on static content — all lie about freshness.

## Every state = mark + text

- **Never color alone. Never even icon alone.** Every state carries a **visible mark AND words.** A
  red dot is not a status; "Offline — last seen 09:12" is.
- This is also an accessibility floor (color-blind users, screen readers) — but the point is
  honesty: the state is legible without decoding.

## One role per element

- A status pill states **state**. A button states **action.** No element does both; no redundancy;
  no truncation that hides the real value.
- Don't draw a **dead button** — a control that looks pressable but does nothing. Every affordance
  must act. Every instruction ("call dispatch") must have an on-screen object to act on.

## Signals, not verdicts

- On public-source, scraped, or inferred data, present **signals with their source and date** —
  never a categorical verdict. "Registered 2019 · 2 filings on record (public registry, checked
  2026-08-05)", not "Legitimate ✓".
- Let the user judge; give them the evidence, not your conclusion dressed as fact.

## A public total is only as good as its largest rows

Lesson from a production check, 23 Dec 2026: a headline sum built from public procurement data was inflated by two
mistyped records that made up over a tenth of it. It had been on the site for months.

- **Read the 20 largest rows before you publish a sum.** Typing errors (cents instead of units, an ID in the value
  column) always end up at the top.
- **For "a typical X", use the median, not the mean.** Here the mean was 17 times the median.
- **One number, one label.** The same field was shown on two pages under two different names; one was wrong.
- **Tie a price to the plan's name in code,** so changing the highlighted plan can't leave the wrong label behind.
- **A list and the page it links to use the same query.** Otherwise the row and the page disagree.
- **When you check new code against real data, bypass every saved copy.** A cached page proves only the old code.

### Derived answers: percentages, counts, dates (24 Dec 2026)

Same product, next day: sentences computed on the page from data already loaded were wrong, while the data was right.

- **A percentage takes its top and bottom from the same query.** "The top 3 suppliers hold 3%" divided a list without
  joint ventures by a total that had them; the real figure was 82%.
- **The length of a list with a LIMIT is not a count.** "Clients (6)" was the page size. Send the real count along.
- **"Most often" needs its own sort.** Looking for it inside a top 12 by value gives the wrong name.
- **Import date is not publication date.** Check a displayed date on rows imported in bulk, not only on today's.
- **A period in a caption ("last 5 years") must be a filter in the query,** or be written from the oldest row.
- **Merging two sources needs a duplicate check first.** About a quarter of the second source repeated the first.
- **The same fact, one place.** Status, warning, summary and score read one value, or a bankrupt company is "active".
- **Read the whole row before you call a jump an error.** A contract that went from 1.4 to 3.6 billion looked like a
  typo; its title listed two lots, so the larger figure was the full notice.
- **A search box in a list must find what the site-wide search finds.** Common names worked in one and not the other.
- **Need more from a rate-limited source? Audit the requests you already make.** Most re-read the same records; moving
  those to the missing ones filled the gap with no extra calls.
- **Before merging, build without what only your machine has.** A package installed locally, but not declared, kept
  every local test green while the CI build failed.

## No technical leakage on screen

- Internal statuses (`in_transit`, `pending_2fa`, enum values, stack traces) never reach the user.
  Translate them to a plain present-tense sentence in the user's language; the technical detail goes
  to the log.
- Find leaks with **grep, not memory** — search the codebase for the raw enum strings before
  shipping.

## Why this is a rule, not a preference

A user makes decisions on what the screen tells them. In a safety context those decisions have real
stakes. A screen that overstates certainty, hides staleness, or shows a dead control is not a polish
bug — it's the product being dishonest at the moment it's trusted most.

---
*From: standard-design/03-onestitate (owner). Generalized from Safe Life to any product that shows
state or data.*
