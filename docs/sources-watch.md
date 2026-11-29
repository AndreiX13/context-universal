# Sources watch

The vetted design and UX sources, with the version last read. Owner, 29 Nov 2026: stay current with
UI/UX, with zero AI slop. **Once a month** (the first Monday, with the memory round), check each
source for changes since the commit below. Read the diff or the changelog, then propose to the owner
only what changed and what it would change in `canon/`. Nothing is copied in without the owner's
"da". A trend is never a rule; a new real site becomes a reference only after it has been measured
([`canon/references.md`](../canon/references.md)).

How to check one source: `gh api repos/<owner>/<repo>/commits?per_page=1` for the latest commit,
then `gh api repos/<owner>/<repo>/compare/<last-read>...<latest>` for what changed.

## Used

| Source | Feeds | Last read | Commit |
|---|---|---|---|
| [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) (MIT) | `canon/interaction.md` | 29 Nov 2026 | `434b7f9` (5 Oct 2026) |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT), `src/ui-ux-pro-max/data/ux-guidelines.csv`, 141 rules | `canon/interaction.md` (Critical and High) | 29 Nov 2026 | `968fb31` (29 Nov 2026) |
| [alphagov/govuk-frontend](https://github.com/alphagov/govuk-frontend) (MIT), `src/govuk/settings/` | `canon/references.md` (forms) | 29 Nov 2026 | `186a1fc` (27 Nov 2026) |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (MIT), `references/copy-tells.md` only | `canon/copy.md` (the idea of counting tells) | 29 Nov 2026 | `952435f` (27 Nov 2026), version 2.5.1 |
| [AndreiX13/anti-slop](https://github.com/AndreiX13/anti-slop) (the owner's copy) | `canon/anti-slop.md` | 29 Nov 2026 | `91f12ec` (29 Sep 2026) |
| [AndreiX13/taste-skill](https://github.com/AndreiX13/taste-skill) (the owner's copy, before 2.5) | hero discipline, one main action | 29 Nov 2026 | `717446e` (9 Oct 2026) |
| W3C WCAG 2.2 | `canon/interaction.md` | 29 Nov 2026 | Recommendation |

## Checked and excluded (don't re-propose unless the owner asks)

| Source | Why | Checked |
|---|---|---|
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | README: "Impeccable started from Anthropic's frontend-design skill" (owner rule, 15 Nov 2026) | 29 Nov 2026, `89dd7ea` |
| Leonxlnx/taste-skill as a whole (2.5 and later) | a generator: deals Google Fonts pairings and palettes by trade, an entrance animation on every hero | 29 Nov 2026 |
| New GitHub "anti-slop" skill repos | 6–23 stars, written with AI, no measurements | 29 Nov 2026 |
| anthropics/skills (frontend-design) | owner rule, 15 Nov 2026 | 29 Nov 2026 |
