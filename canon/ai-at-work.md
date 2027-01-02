# Canon: AI in a small firm, and AI that answers from the law

> Owner, 31 Dec 2026, on screenshots of a LinkedIn post and a TikTok with prompts: "Consulta-le, vezi dacă ne ajută cu
> ceva, eventual fă și research" (look at them, see whether they help us, research if needed). Agent teams:
> [`agents.md`](agents.md). Funding calls: [`funding.md`](funding.md).

## Before quoting an AI adoption figure

Three true figures describe the same country in the same year. Name the definition next to the number.

| Figure for Romania | What it counts | Source |
|---|---|---|
| 61.7% | firms with 10+ employees where anyone uses AI in any form; 13.5% regularly, 3.3% built into processes | Edge Institute and Concordia, 1,003 firms, 30 Jun to 28 Jul 2026 [1] |
| 12.0% (EU 32.5%) | firms with 10+ employees using at least one AI technology on a fixed list, 2026 | Eurostat, 15 Dec 2026 [2] |
| 5.2% (EU 20.0%) | the same Eurostat question, 2025 | Eurostat [2][3] |

- **A viral post ages in weeks.** The one we checked said Romania is at "about a quarter" of the EU rate. True for 2025
  (5.2 against 20.0), no longer for 2026 (12.0 against 32.5, over a third).
- **Find the survey behind the post, then check each sentence.** The post joined "60% of firms" to "employees use
  personal accounts". We did not find that second claim in the parts of the survey we read. The nearest figure is about
  employees, not Romanian firms: 67% of those using AI at work do so from non-corporate accounts (Verizon 2026, read
  only in the press [4]).

## Staff using AI on their own accounts

74% of firms in the survey have no rule at all for responsible use [1]. A ban without an alternative hides the habit.
One page is enough:

1. **What never goes in:** identity documents, personal numbers, salaries, client files, contracts, passwords, keys.
2. **Which tool, on which account:** the firm's account, named. Without one, people use their own.
3. **Who checks the result** before it reaches a client or an authority.

## An assistant that answers from the law

General model plus indexed text, with only the retrieved articles allowed as citations. The weak link is the search,
so test the search alone, without the model.

- **One query per question, never one query for all of them.** Joining the clauses and cutting the text at a fixed length
  searches only the first one or two.
- **Search only the law that governs the case.** Sister laws share their wording and push the right one off the list.
- **Default full-text ranking favours very long texts.** Postgres `ts_rank` ignores length unless told otherwise. BM25,
  written in plain SQL over a few thousand articles, needed no extension.
- **Keep the word counts in memory; do not compute them per query.** The plain SQL took 0.8 s on a laptop and 3 to 10 s on
  the live database. With the counts loaded once and rebuilt only when a law changes, the same eight questions took 0.2
  to 0.6 s live, with identical scores on 570 queries (2 January 2027). Time the same questions live, before and after.
- **People do not use the words of the law.** "10 points per year of experience" shares nothing with the article on
  award criteria. A short, hand-read map from topic to article found what no ranking could.
- **A few core articles always go in.** The handful that the authority itself cites most, taken from its decisions.
- **Strip the portal's amendment notes before cutting the text.** They took 13% of the characters. With the notes gone and
  2,000 characters per article, the cited paragraph reached the model in 84 of 100 cases, against 57.
- **Show as sources only what the text cites,** and flag any article it cites that was not on its list. The list gets
  printed and sent to an authority.

### Measure the error before building the check

On 2 January 2027 we set out to catch wrong legal citations written by a model from memory. On 108 fragments of published
rulings it cited 78 articles: none was missing from the law, none came from the wrong law, 41 were the very article the
authority applied, and on 30 it said it did not know.

- **The real errors were in our own fixed texts.** They cited the general procurement law for every procedure, including
  those under the sectoral law, and applied a turnover cap to concessions, where the law sets none. Check templates first.
- **The same rule has a different number in each sister law.** Keep one table, read from the law, one column per law.
- **Do not warn on relevance guessed by search.** It would have flagged about half of the correct citations. Warn only on
  what is certain: the article or paragraph does not exist, or belongs to another law. Link the rest to the text.
- **Plant errors and count both sides:** 234 of 234 planted errors caught, 0 false warnings on 156 correct citations.

### Test it on decisions, not on your own examples

Published rulings pair a contested clause with the article the authority applied. That is a free answer key.

| Sample | Role | Before | After |
|---|---|---|---|
| 12 clauses written by us | first look | 6 of 12 | 11 of 12 |
| 72 pairs from rulings | tuning | 1 | 47 |
| 54 pairs | showed the missing topics, so tuning too | 0 | 31 |
| 54 pairs, untouched | the figure we quote | 0 | 31 (57%, interval 44 to 70%) |

- **Our own examples flattered the old search:** half right on ours, almost nothing on real text.
- **A sample that changed the design is no longer a check.** Draw a new one.
- **Test each idea before keeping it.** Picking "the relevant paragraph" by shared words did worse than the first 1,200
  characters (51 against 57 of 100), so it was dropped.
- **Say what the test leaves out:** pairs extracted by script carry noise, the governing law was given, and the final text
  written by the model was not scored.

## Prompt lists from social media

Keep one habit: measure, find the actual bottleneck, change it, measure again. Skip "act as a senior architect, refactor
everything" and "swarm this task": both spend a lot and change what already works. Split a file when a task takes you
there anyway.

## Sources

Read on 31 December 2026.

1. Edge Institute, *Artificial Intelligence in Romanian Companies*, resources.edgeinstitute.ro/en/artificial-intelligence-in-romanian-companies
2. Eurostat, *1 in 3 EU businesses used AI in 2026*, 15 Dec 2026, ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2
3. Eurostat API, dataset isoc_eb_ai, E_AI_TANY, 10+ employees
4. Verizon DBIR 2026, quoted by economica.net (a paid article by Adfaber); the report itself was not read
