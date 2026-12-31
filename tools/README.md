# tools

Native, dependency-light utilities for maintaining this repo.

## `validate-skills.mjs`

Lints every `skills/<name>/SKILL.md` against the one schema in [`../AUTHORING.md`](../AUTHORING.md).
Zero dependencies, runs natively on Windows (no bash/WSL needed).

```bash
node tools/validate-skills.mjs          # human-readable
node tools/validate-skills.mjs --json   # machine-readable (CI)
```

Checks: frontmatter present · `name` matches folder + kebab-case · `description` length & trigger
phrasing · forbidden top-level keys · `metadata` keys limited to `source`/`scope` · `scope` valid ·
body under 500 lines. Exit `0` clean, `1` on any error.

## `verifica-diacritice.py` **[RO]**

Proves a font actually covers Romanian `ș`/`ț` with **comma-below** (U+0218–021B), not the Turkish
cedilla. The one check in the whole standard that returns a binary yes/no. Requires `fonttools`
(`pip install fonttools`).

```bash
python tools/verifica-diacritice.py <fonts-directory>
```

Exits non-zero if any glyph is missing — CI-friendly. Run it whenever a brand font changes.

## `privire.py`

Shows where the eye goes, for [`canon/color.md`](../canon/color.md): each image next to its one-glance version, or the
colour script of finished clips. Needs Pillow, numpy, scikit-image; `ffmpeg` from PATH or `FFMPEG=`.

```bash
python3 tools/privire.py imagini out.jpg posts/*.jpg --cols 3
python3 tools/privire.py clip out.png clips/*.mp4 --accent C0392B
```

## `verifica-slop.mjs` **[RO]**

Counts the AI tells that can be counted in a project's sources, against the owner's rules in
`canon/anti-slop.md`, `canon/copy.md` and `canon/interaction.md`. Zero dependencies (Node 18+).
Run it before any visual delivery (directive 10).

```bash
node tools/verifica-slop.mjs <folder|file> [...]     # grouped report, 5 cases per rule
node tools/verifica-slop.mjs <folder> --toate          # every case
node tools/verifica-slop.mjs <folder> --json           # machine-readable
```

Rules: `liniuta-lunga`, `linii`, `majuscule-rarite`, `punct-median`, `font-interzis`, `font-cdn`,
`degrade`, `text-in-degrade`, `umbra-lata`, `date-inventate`, `emoji`, `cursiv-in-titlu`,
`transition-all`, `formule-ai`. Form fields, focus rings and forced-colours blocks are not counted
as lines. Exit `0` clean, `1` with findings, `2` on a usage error. The report is grouped: a count
is not a task list (directive 6).

An exception the owner approved goes in `.verifica-slop-permis` at the root of the checked folder,
one per line: `<rule> <part-of-path> <reason and date>` (`*` for every rule), or on the line itself
with a comment containing `verifica-slop: permis <reason>`. A scrim over a photograph, kept for
legibility, is marked that way.

What it can't see: structure, the photograph, hierarchy, proportions against the reference. Those are
judged on a screenshot, next to the reference.
