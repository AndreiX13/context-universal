# Canon: Speed (slow queries and page scores)

> Owner, 30 Dec 2026: "Accelereaza cautarea ... obligatoriu. Si verifica si in alte parti sa fie totul la viteza.
> Si scorurile insight sa fie toate 100" (make search fast, check everywhere else, every PageSpeed score 100).
> Method and lessons from one large public-data site. Numbers are ours, measured on 30 Dec 2026.

## 1. Measure the first request, not the second

- The second request comes from memory and hides the problem. Use a word nobody searched before.
- One measurement at a time. Two at once measure each other. So do tests or builds running on the same machine.
- Stay under the site's own rate limit; a 429 page is not a slow page.
- List every route and screen, then sort by the first-request time. The slowest one is rarely the one people complained about.
- From a laptop, every trip to the database adds its own delay (ours: 200-260 ms, 10-40 trips per search). The figure that counts is the database
  time on the first run, and later the time on the live server.
- **A query cut by a time limit disappears from the sum.** The plan shows only the queries that finished, and the page returns an empty list instead
  of an error. Look for cancelled statements before writing that a search is fast.
- Right after a restart the service rebuilds its caches. Wait until the database is quiet, or the "after" figure is worse than real.
- Take the "before" on the live server too, minutes before the release, with common words as well as rare ones. Rare words were never the problem.

## 2. Why a query is slow (all found with `EXPLAIN`)

- **`OR` across two columns** cancels both indexes. Split it: one indexed query per side, then merge.
- **An expression without its own index** (`regexp_replace(code)`, `lower(name)`) reads the whole table.
- **Sorting everything to show twenty.** Add the sort column to the index, or take the first rows of each source and merge.
- **A common word matches millions of rows.** A plain text index still visits all of them. Index the word together with the
  period, walk from the newest period backwards and stop when the page is full.
- **One subquery per row of a list**. Rewrite as one join, and serve the last result while refreshing.
- **Exact totals are expensive.** Count up to a limit and say "over 1,000".
- **Vacuum never runs on big tables** at the default 20% threshold, so index-only scans still open the table. Lower it per table.
- **Ranking people or firms with a common name by a count** stays slow even with a name index: the database counts for thousands of namesakes.
  Keep a small list of those with many links, refreshed on a schedule. If the list has enough matches, it is the answer. Say how old the count can be.
- **Ties need a last sort key** (the id). Without it, two correct versions return different rows and the comparison fails.

## 3. Shipping an index to a live database

1. A migration that runs in a transaction at start-up must not build a large index: the service stays down until it ends.
2. Build it before the release, at night, one at a time, with `CREATE INDEX CONCURRENTLY`. The migration then finds it.
3. Before that night, prove the planner will choose the new index. Fill a local database with a million invented rows, the old indexes and the
   live cost settings, then `EXPLAIN` the real queries. Ours still chose the old text index: the filter matched it too. Adding `|| ''` to
   the filtered expression keeps the old index out. Small test tables hide this.
4. Rehearse the night script end to end on a local database, including a lost connection halfway. Give it stop rules: site down, disk, hour.
   Invented rows do not have common names. Repeat the check on the real database, read only, with the most frequent ones.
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
- **Measure every template on the live site,** not a sample on a local server. Ours: 30 of 86 pages were 100 locally; live, 13 pages of 110 were 85-94.
- **The analytics script can enter the first frame by luck.** When it ran before the first paint, the simulated figure went from 0.8 to 1.7 s. Start it with the
  app, after the first frame; queued events are kept.
- **Read the tool's own dependency graph before fixing.** A correlation that held in 8 runs out of 8 blamed the stylesheet; the graph named the script.
- **List the "largest element" candidates with their sizes** (PerformanceObserver) for the server HTML and the app. The server one must win with a margin,
  since phone fonts differ. Pictures: check the file the phone really picks; 412 px at density 1.75 asks for more than a 640 px file.
- **Test runs count as visits.** Block the analytics endpoint while measuring.
- **Do not chase a score against an intended choice.** A sign-in page with `noindex` cannot score 100 for SEO. Say so.
- **Compare screenshots pixel by pixel.** Speed work must not change the design; the only accepted differences are live values.

## 5. Report

Say what was measured, when, on which server, what changed in behaviour (for example prefix match instead of any match), and what was not measured.
If the approval had a condition ("only if the searches are fast"), read it again before releasing. What stayed slow is said first, and the owner decides.

Tests with a year written in them fail on 1 January. Compute the year, and run the suite with next year's clock before the holidays.
