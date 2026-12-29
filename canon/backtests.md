# Canon: Backtests for rules that choose

For any rule that picks things for a person: alert filters, recommended categories, ranked lists. Learned on a public-procurement alert product, 28 December 2026.

## The method

1. **Freeze a date.** Build the choice only with what was known then. Lookup tables built from history are rebuilt up to that date too, otherwise the answer leaks in.
2. **Count what happened after.** Take outcomes that started after the date and ask how many the rule would have caught.
3. **Put the cost next to the catch.** A wider rule always catches more. Report messages per day beside the catch rate, as a median and for the busiest tenth of users.
4. **Split the groups.** People with history and people without it are two different products. One average hides the weak one.
5. **Give the interval.** Resample people, not events: one busy person must not decide the result.
6. **Compare variants on the same sample.** A difference between two samples proves nothing.
7. **Confirm on people the tuning never saw.** Ours fell from 8.5 points on the tuning sample to 4.1 on fresh companies. Quote the second number.
8. **Check the simulation against the real code** on a few cases before believing a number. Explain every difference.

## Ranked lists

- **Compare with chance first.** A top-five hit rate means nothing until you know what a random five from the same list would catch.
- **Ask two questions, in order:** is the right answer in the list at all, then how high does it sit. A better order cannot repair a list that leaves the answer out.
- **Test one signal at a time, and check it on both halves of the sample.** On first sales to public bodies, size, frequency and number of suppliers ordered the list equally well (10%); putting the seller's own town first took it to 18%, against 4% by chance.
- **Name the list for what it is.** At 18% it says whom to contact, not who will buy.

## Signals that announce an event

For "A happened, so B will follow" (28 December 2026: a design bought directly, then the works tender).

- **Run it backwards.** Match the same signals to events dated before them, over an equal window. Those cannot be consequences, so the rate you get is coincidence. Ours: 2% backwards, 16–18% forwards.
- **Keep the signals that had no chance to match.** Leaving out buyers that never published a tender lifted our rate from 23% to 26%.
- **Give both directions.** "One design in four reaches a tender" and "one tender in four had a visible design" answer different questions.
- **Read thirty pairs by eye** before trusting a text match.
- **Compare with any month before promising a month.** Rare purchases came back in the same month (plus or minus one) 28% of the time, against 17% for any month. That is a hint, not a date.

## Traps we hit

- **Catch and cost must use the same matching.** In the first run, very broad categories counted for the catch and not for the cost, so the widest rule looked free. Two paths for one rule will drift; use one function for both.
- **A broad category can swallow the precise ones.** Check what happens to narrow choices when a wide one arrives before or after them.
- **A filter applied after a limit can return an empty list.** "Take the newest 36, then drop the old reposts" gives nothing on a day that starts with 100 reposts. Filter while reading, until the list is full.
- **The test covers only winners.** It says what was missed, not whether the extra messages were useful. Say so next to the number.
- **A heavily loaded machine fails tests that pass alone.** Rerun alone before calling it a regression, and before calling it noise.
- **One event published many times.** Framework agreements post a notice for each contract. Counted per notice, a buyer's own history looked like the best predictor (72%); counted once per procedure, it fell to 60%, and the category did better (69%).
- **A rule proven on one market may fail on the next.** Our "few bidders" sign worked on large tenders and vanished on small ones, where the users are. Test where it will be used.
- **A source that returns zero rows is an error, not a zero.** One quarterly file had another separator and other column names; the reader finished without complaint.
- **Check what a missing field does to a test.** "Same town" scored 4% because most buyers had no town in the data, not because distance is irrelevant.

## A second official source as the answer key (added 2026-12-29)

- **Look for the same fact, coded, somewhere else.** A text rule that decides whether a tender asks for past experience was checked against the EU notice of the same tender, where the buyer picks a criterion code (field BT-809). 1,122 notices were read in under 20 seconds through the public TED API, with no request to the national portal.
- **Read both kinds of disagreement.** "Rule yes, code no" gave 16 records, 6 of them true errors. "Code yes, text silent" gave 18: the buyer ticked experience but wrote about samples or licences. The second kind is a decision for the owner, not a bug to fix quietly.
- **Judge the full text, not the saved quote.** One saved quote looked like a false alarm; the full text asked for works worth millions.
- **Correcting old records has its own cost.** Raising a rule version may trigger a full re-read of the source. Check what the version number starts before changing it.
