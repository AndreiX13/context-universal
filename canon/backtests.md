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

## Traps we hit

- **Catch and cost must use the same matching.** In the first run, very broad categories counted for the catch and not for the cost, so the widest rule looked free. Two paths for one rule will drift; use one function for both.
- **A broad category can swallow the precise ones.** Check what happens to narrow choices when a wide one arrives before or after them.
- **A filter applied after a limit can return an empty list.** "Take the newest 36, then drop the old reposts" gives nothing on a day that starts with 100 reposts. Filter while reading, until the list is full.
- **The test covers only winners.** It says what was missed, not whether the extra messages were useful. Say so next to the number.
- **A heavily loaded machine fails tests that pass alone.** Rerun alone before calling it a regression, and before calling it noise.
