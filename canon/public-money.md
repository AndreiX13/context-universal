# Canon: Rankings and tables from public spending data

> Owner, 25 Dec 2026: "vreau să facem paginile autorităților să arate foarte ușor și desfășurat top 10
> firme către care s-au dus banii" (authority pages should show, easily and in full, the top 10 firms the
> money went to). Applies to any ranking built from public procurement or other open data.

## The rules

1. **Audit the data before drawing the table.** Compare your database with the official bulk files by record
   code, not by monthly totals. A ranking built on a gap is wrong in a way nobody can see.
2. **Look for four faults.** Months with almost no rows. Shifted columns (a supplier name made only of
   digits, a value that is really a date). Values above the legal ceiling for that procedure. Rows
   counted twice, or a shared contract added in full to every winner.
3. **Wrong values are listed, not summed.** Say how many there are and which ones.
4. **All money, one list.** Tenders and direct purchases together, with a column for each. A top built on
   tenders alone hides firms that live from many small purchases.
5. **Consortium contracts stand apart.** The amount belongs to the group, so it goes to no single firm. Show
   them in their own table: they are often the largest contracts.
6. **Write the base next to the number.** Period, contract types, kind of value (awarded, estimated, paid),
   with or without VAT, source, date of the data. Two honest tables differ when these differ.
7. **"The first 10 took X% of Y" goes above the table.** Then each firm opens to its contracts.
8. **The table leaves the page easily.** Spreadsheet download and copy, with filters and source written inside.
9. **No accusation.** Amounts, dates, source. Never "suspicious" or "favoured".

## Faults to look for in bulk imports (25 Dec 2026)

Each of these can go unnoticed for a long time, because the pages still look full.

- **One winner kept per notice.** If the notice number is the unique key, a notice with many lots or many
  winners keeps only its first row. Key contracts by notice, authority, contract number and winner.
- **Old notice numbers repeat.** Two authorities can share a number, and one record replaces the other.
  Before joining two tables by a number, count how many buyers share it. The key is number plus buyer, in the
  import, in every join and in the "fill the blanks" step. Without it, one record keeps its name and takes the date,
  the tender and the bid count of another (seen 28 Dec 2026).
- **Name and tax number must come from the same row.** When the winner has no code in the file, leave it empty. A code
  borrowed from the next row puts a foreign builder's bridge on a furniture maker's page. Check every pair against the
  file, largest amounts first.
- **After a bulk correction, export again and repeat the whole comparison.** Build the key from another column than
  the first time. That is how a few rows matched to the wrong buyer were found and restored from the saved copy.
- **Day and month swapped.** Files switch between day-first and month-first. Decide per file, from a value
  above 12, and check that every date falls inside the file's own quarter. If the first rows only hold days
  1-12, they prove nothing: let the quarter in the file name decide (26 Dec 2026, one file was sorted by day).
- **"Missing" can mean "undated".** Rows without a date vanish from monthly counts. Search by code before
  saying that data is missing.
- **The same purchase under two identifiers.** Live rows and bulk rows may use different keys. Match them
  before an import, or it doubles them.
- **A re-import that only fills blanks repairs nothing wrong.** Bad values need their own correction.
- **A whole file type never imported.** List what the publisher offers and tick each type.
- **Yearly totals do not add up to a grand total.** A notice whose contract is amended comes back in later
  files. Count distinct records over all years, or the total and the gap are both inflated.
- **A consortium on one line.** Some files list "Consortium of A and B" once, under the leader's tax number.
  Look at the name too, not only for several winners on the same contract.
- **Do not put a date in the key.** One later file left the contract date empty, so the same contract looked
  new. Key by number and keep the last known date.
- **Amounts change between files.** Keep the newest file's value, whatever the import order.
- **One amount in two currencies.** The same figure listed once in local currency and once in dollars is
  unclear. List it apart until a document settles it.
- **Two formats of one file can differ.** The CSV held records that the spreadsheet did not. Read both.
- **A comma inside a text shifts the row.** A code or quantity lands in the amount column and one row can add
  millions. Compare the total before and after the repair.
- **Impossible amounts have a newer version.** Before setting a row aside, look for the same code in later files.
- **The publisher errs too.** One quarter was a copy of the next; one file had unquoted commas while a second
  copy was clean. Files are also replaced later: record size and date, and compare again.

Run the comparison monthly by script and send an alert above 1%.

## Repairing a live database (26 Dec 2026)

1. **Dry run first,** row by row: old value, new value. That file is also the backup.
2. **Write only where the old value is still there.** A row changed meanwhile by someone else stays untouched.
3. **Small batches that give way.** Stop when visitors' queries wait, and start again from the saved position.
4. **Read back every row** and compare it field by field with the official file. Counts alone hide wrong values.
5. **Close the sum.** Rows in the file = rows in the database + rows set aside. Look for the difference even if
   it is five rows in a million.

### Check with a second reader, not with the importer (27 Dec 2026)

A table was declared identical to the official files because the same importer had read both sides. A reader
written from scratch found the faults that both sides shared.

- **Count record starts in the raw file** with a separate script, then compare with the rows imported. The two
  numbers must be equal, file by file.
- **Zero rows is a fault, not a result.** Three quarterly files had no header and another separator.
- **A line break inside unquoted text** splits a row. Join the pieces, but never when the next line already
  looks like a new record: a leftover joined to it shifts every column.
- **Letters: read the bytes.** Older files were in Windows-1252, a later one in Windows-1250, with a few UTF-8
  lines mixed in. "½", "Ø" and "²" settle the first, the national letters the second. Decide line by line.
- **Header typos.** One missing letter in a column name left the buyer's tax number empty for nine years.
- **Files saved through a spreadsheet** carry trailing commas and `#NUM!` in place of amounts. The amount is lost
  at the source: leave it empty and say so.

## Ranking the winners: what one test page hid (28 Dec 2026)

Measured on all official contract files, about 2.4 million contracts. The first authority looked right; the faults showed
on the next three. Always try the table on at least four buyers of different kinds.

- **Wrong amounts: compare with the buyer's own estimate.** Plot the ratio on all files before
  choosing the limit. Ours had a peak at 4.5–5.5: good contracts whose estimate was written in euro and labelled in the
  local currency. Above 6 start the amounts with one extra digit, near 100 and 1,000 the ones with a lost decimal point.
  A limit set at 5, from the first sample, would have thrown out good contracts. When the
  estimate itself is tiny (1, 185), the estimate is wrong, not the contract: use the test only from a sensible minimum.
  A few hundred contracts held tens of billions. List them beside the table, with both numbers; do not add them.
- **The same figure in two currencies** on one contract is one contract. Keep the local currency.
- **A personal identity number can sit in the "tax number" field.** The state published thousands. Drop it when reading,
  never send it in an API answer or a link, show initials. Foreign tax numbers can have the same length: also check
  that the birth date inside is possible.
- **Foreign firms come with several codes** (with and without the country prefix). Merge by name when the code is not in
  the national register, and check the control digit before linking a bare number as a local firm.
- **A comma is not a joint venture.** A quarter of the names caught by that rule were single firms ("Construction,
  Installation and Assembly", "..., Inc"). Use the words for partnership, or two legal forms in one name.
- **Two firms, same notice, same amount, no contract number:** a joint venture only for large sums; under a million they are
  separate lots.
- **The same contract in a later file, with the firm's code written another way** (leading zeros, a country prefix, the
  buyer's own number by mistake) escapes the replace-by-key rule and is counted twice, often with the old amount next to
  the updated one. Few rows, but the largest contracts. Keep the newest file per notice, contract number and firm, matching
  the firm by digits without leading zeros and by name.
- **One contract with no estimate, larger than everything else together,** cannot be proved wrong. Add it, and say so in a
  note under the table. Some are true (a nuclear plant), some are surely typing errors (a village school).
- **When filling a column later, use the full unique key.** Contract and amount together; the contract alone gave the wrong
  title to thousands. Count again with a separate script before publishing.
- **Several versions of one official file:** take each missing field from whichever version has it.
- **Test the finished code on the live database, read only, on the ten largest buyers.** Two faults showed only there.
- **Close the sum by a second path.** Raw contracts plus direct purchases, minus each excluded item by name, must give the
  page total to the last unit.

## One firm's page: all its contracts, each once (29 Dec 2026)

- **Check how many winners a table can hold.** A table with one row per award notice shows about half of a firm's contracts:
  one notice may carry dozens of contracts and winners. Compare random firms with the raw file before trusting the page.
- **The same sum may be written twice at the source.** Three forms, all large: an addendum that repeats the whole contract
  value; call-off contracts that each carry the framework ceiling; one contract with its number written two ways ("01", "1").
  Show the rows, leave the repeats out of the total, and say so in one sentence with the count and the amount.
- **Decide with evidence inside the notice,** never by size alone: the declared framework, the estimate, the word
  "addendum". Without a declared framework, cut nothing.
- **A fix for a winner's code needs proof on the same row:** the exact registered name. A renamed firm is not an error.
- **Link contract changes by contract number,** not by notice. By notice alone, a firm's page shows its rivals' addenda.
- **One prepared table for the firm page and the authority page.** If each reads its own source, they disagree in public.
- **Recount in another program** and explain every difference before publishing.
- **Test the write, not only the calculation.** A ranking was fixed for speed and still did not save: a few hundred firms had
  a tax number and no name, and one empty name cancelled the whole write. Rehearse the full calculation and the full save.
- **A stale table must report itself.** The page kept showing an old ranking for days, with no error anywhere.

### Filling a period the state did not publish

- The EU's Tenders Electronic Daily keeps monthly archives with the original award notices, with exact sums and tax
  numbers, for contracts above the EU threshold.
- **Use a control month** where the state file exists. It shows how well the match works and what TED has that the state
  file lacks (one month measured: about 11% of notices).
- **Match whole notices,** not single rows: a notice is either all there or missing. Then search for duplicates by authority
  and sum, ignoring firm and number. That second search found notices whose authority had no code in TED.
- **In the months measured, a Romanian award with no value was a framework** and one with a value almost never was.
  Over several years this breaks at large sums (29 Dec 2026): when the text mentions a framework or a call-off and the sum
  is above one million, show the row and leave it out of the total. Calibrate the rule on years where the state states the
  type, by bands of amount, not by row count.
- **Compare a year with all later files, not only with its own** (29 Dec 2026). The state publishes many contracts more than
  a year late. Against the files of the same year, one year seemed to miss over twice the value it really missed.
- **Prove "missing" with a second key.** Take one month with an official number in both sources and look for each notice by it.
- **Say why a contract is missing.** Some never went through the national system: the buyer sent them straight to TED. The
  sentence "the state file is incomplete" is then false; "they do not appear in the state files" is true.
- **Exclude duplicates by the same key you found them with,** then run the search again. An exclusion by an internal id
  that the table had changed removed nothing, and only the second search showed it.
- **The same sum, another number, another year** is a yearly renewal, not a duplicate.
- **Change the sentence on the page before the data.** A sentence naming one period is wrong the minute more years arrive.
- **Rehearse the write with the same script** on a local copy: write, read every row back, compare every authority and firm
  before and after. Counts and sums may only grow.
- **Name the second source beside the figures,** and say what is still missing: contracts under the threshold.

## What others do (read 25 Dec 2026)

| Site | Worth taking |
|---|---|
| USAspending (agency page) | year filter at the top, award types as tabs, sortable table, a note on the data under it |
| Hlídač státu (authority page) | yearly totals with the current year darker, areas with amounts, suppliers on their own page, email alerts |
| Gobierto Contratación | "main awardees" with count and amount, share taken by the first 5 and 10, link to the awards |

## What reporters needed (three Romanian articles, 2026)

A list with both parties and their tax numbers, date, object, value and a link to the source; ready totals per
authority, supplier, pair and year; the period and filters stated. None of the articles had such a table.

## Not verified

No measured effect of these pages on traffic or on press citations was found.
