# Canon: Speed (slow queries and page scores)

> Owner, 30 Dec 2026: "Accelereaza cautarea ... obligatoriu. Si verifica si in alte parti sa fie totul la viteza.
> Si scorurile insight sa fie toate 100" (make search fast, check everywhere else, every PageSpeed score 100).
> Method and lessons from one large public-data site. Numbers are ours, measured on 30 Dec 2026.

## 1. Measure the first request, not the second

- The second request comes from memory and hides the problem. Use a word nobody searched before.
- One measurement at a time. Two at once measure each other. So do tests or builds running on the same machine.
- Stay under the site's own rate limit; a 429 page is not a slow page.
- List every route and screen, then sort by the first-request time. The slowest one is rarely the one people complained about.

## 2. Why a query is slow (all found with `EXPLAIN`)

- **`OR` across two columns** cancels both indexes. Split it: one indexed query per side, then merge.
- **An expression without its own index** (`regexp_replace(code)`, `lower(name)`) reads the whole table.
- **Sorting everything to show twenty.** Add the sort column to the index, or take the first rows of each source and merge.
- **A common word matches millions of rows.** A plain text index still visits all of them. Index the word together with the
  period, walk from the newest period backwards and stop when the page is full.
- **One subquery per row of a list**. Rewrite as one join, and serve the last result while refreshing.
- **Exact totals are expensive.** Count up to a limit and say "over 1,000".
- **Vacuum never runs on big tables** at the default 20% threshold, so index-only scans still open the table. Lower it per table.

## 3. Shipping an index to a live database

1. A migration that runs in a transaction at start-up must not build a large index: the service stays down until it ends.
2. Build it before the release, at night, one at a time, with `CREATE INDEX CONCURRENTLY`. The migration then finds it.
3. Before that night, prove the planner will choose the new index. Fill a local database with a million invented rows, the old indexes and the
   live cost settings, then `EXPLAIN` the real queries. Ours still chose the old text index: the filter matched it too. Adding `|| ''` to
   the filtered expression keeps the old index out. Small test tables hide this.
4. Rehearse the night script end to end on a local database, including a lost connection halfway. Give it stop rules: site down, disk, hour.
5. Check free disk first. Run `EXPLAIN` again; an index the planner ignores is removed, not shipped.
6. Reading production to measure and changing it are two separate approvals.

## 4. Page score 100 (Lighthouse, mobile)

- **The full stylesheet blocks the first frame.** Put the few rules the first frame needs in the HTML, load the rest without blocking.
  Prove it with a script: every element keeps its position before and after the stylesheet applies.
- **The largest picture must be in the server HTML,** with its size, a phone-sized file and the same address the app uses later.
  A 640 px cover from our own domain moved one article from 98 to 100.
- **Reserve the height of text that loads later.** Otherwise the footer jumps (layout shift 0.47–0.61 before, 0 after).
- **The placeholder element must be at least as large as the real one,** or the app's version becomes the "largest" and arrives late.
- **Compare before and after on the same local HTTP/2 server** that answers as the real domain. The final figure comes from the live site:
  three runs, median. 99 and 100 swap on their own.
- **Do not chase a score against an intended choice.** A sign-in page with `noindex` cannot score 100 for SEO. Say so.
- **Compare screenshots pixel by pixel.** Speed work must not change the design; the only accepted differences are live values.

## 5. Report

Say what was measured, when, on which server, what changed in behaviour (for example prefix match instead of any match), and what was not measured.
