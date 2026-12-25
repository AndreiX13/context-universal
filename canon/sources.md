# Canon — Sources next to every claim

> Owner rule, 6 Dec 2026: "atunci când cer ceva, vreau surse verificabile lângă fiecare afirmație"
> (when I ask for something, I want verifiable sources next to every claim).
> It applies to every project and every answer, document, proposal, call sheet and memory note made
> for the owner. It is the visible half of prime directive 1: checking a claim is not enough, the
> owner must be able to check it too.

## What counts as a verifiable source

Something the owner can open and check on his own, without asking how it was found:

- **A web page:** the exact link and the date it was read.
- **A file:** the path, plus the page, sheet and cell, or line (`src/lib/queue.ts:42`,
  `offer.pdf, p. 3`, `prices.xlsx, sheet Supplier, C14`).
- **Code and GitHub:** the commit, the pull request, or the file on `main`.
- **A database or an API:** the query or the route and the time it was run, so it can be run again.
- **A drawing:** the sheet and the measuring method (see [`quantities.md`](quantities.md)).
- **The owner:** his message, quoted, with its date.
- **A calculation:** the formula or the script and its inputs, each input with its own source.

## What is not a source

- Memory ("I know that…"), a summary of an earlier session, a note written from memory.
- Another AI's answer, or an agent's report that nobody checked against the source.
- Search-result snippets, "from"-prices, ranges, "usually", "in general".
- A copy of the source when the source itself can be read (see [`quantities.md`](quantities.md):
  verify against the primary source).

## Where the source goes

- **Next to the claim**, in brackets or as a note on the same line or row. A single list of sources
  at the end does not meet the rule: the reader can't tell which claim each source backs.
- In a table, a column for the source, filled on every row.
- One source may back several claims in the same sentence; a new claim in a new sentence names its
  own source, or says it shares the previous one.

## When there is no source

- Write **"unverified"** next to the claim, with the reason ("the database read was refused",
  "the supplier page shows no price"). Never fill the gap with a quiet estimate.
- An estimate that can't be avoided is written as an estimate, with who confirms it.

## Documents that leave the company

Owner decision, 18 Dec 2026: a document for a client or a third party (an offer, a proposal, a
contract, an estimate) carries no sources: no source list at the end and no numbered references.
Every source, public ones included, goes to the source sheet kept alongside the document, in the
internal folder. Every claim still has its source; the owner sees all of them there. The text may
still name a law when that is part of what it says ("art. 210 of Law 98/2016").

Replaced: 6 Dec 2026, public sources (law article, notice number, data sheet) stayed in the document
and only the internal ones went to the source sheet.

## Self-check before anything is sent

Read the answer or the document one claim at a time: does each one have its source beside it, and
does the source say what the claim says? If not, find the source, fix the claim, or mark it
unverified. A new rule applies backwards to the work in progress, not only to what comes next.

## Example (the paths are illustrative)

Bad: "The queue only takes companies without an account, so the request never reaches it."

Good: "The call queue only takes companies without an account (`src/lib/queue.ts:126`, read on
4 Dec 2026), so the request never reached it; the team saw it only as a signal in the daily view
(`src/lib/signals.ts:236`). How many requests were missed: unverified, the database read was refused."

---
*From: owner rule, 6 Dec 2026. Extends prime directive 1 ("a rule without proof is an opinion") and
the no-assumptions rule behind directive 9.*

## Official data files: read them, then prove you read them right

Learned on 25 Dec 2026 from the quarterly contract files on data.gov.ro ([2023](https://data.gov.ro/dataset/achizitii-publice-2023), [2024](https://data.gov.ro/dataset/achizitii-publice-2024)),
read file by file. The same publisher changes the file from one quarter to the next.

- **Day and month:** the extension does not tell the order. One quarter writes `31/03/2022`, the next
  writes `12/27/2022`, both as `.xls`. Take the order from the file: a second part above 12 can only be
  a day. Then store ISO dates. A swapped date is still a valid date, so nothing fails.
- **Column names:** the same column has a new name, or a typo, in another quarter. After each import,
  count the empty values per column and per file; a column that is suddenly empty was not read.
- **Several rows per notice:** lots, winners and later contracts share one notice number. Decide which
  row gives the date and the value before you add anything up.
- **The check:** read the file a second time with separate code and compare row by row. Comparing the
  database with itself does not find a swapped date.
