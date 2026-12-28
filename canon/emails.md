# Canon — Emails that bring a customer forward

> Owner, 23 Dec 2026: research on the marketing and sales side of emails, "pentru rata de conversie cat
> mai mare" (for the highest possible conversion rate), and "tot research-ul pe care îl faci la un
> proiect poate fi util și pentru celelalte" (research done for one project can serve the others).
> Applies to any lifecycle email, in any project: welcome, unfinished sign-up, reminders, summaries,
> upgrade. The templates in [`skills/emails`](../skills/emails/SKILL.md) are a starting point; where
> they disagree with this file (for example 5–7 onboarding emails), this file wins.

## The rules

1. **Find where people stop, before writing.** Count, per email: sent, clicked, and did the thing it
   asked for. If people get the email and nobody does the thing, the obstacle is usually after the
   click (a login, a form that starts from step one), and no wording fixes it.
2. **Do the choice for them, let them confirm.** Propose the option from real data, already ticked,
   and ask for one click. Say where the proposal comes from. Never pre-tick anything that costs money
   or gives a consent.
3. **One click means one click.** The button opens a page that already knows who they are (signed
   link, no password) with the action button visible on the first phone screen. The action runs on the
   press, never on opening the link: mail scanners open links by themselves. The link can do only that
   one thing, and only while it is still needed.
4. **One email, one obstacle, one button.** A second link may exist, but it doesn't look like a button.
5. **A number is counted on exactly what the sentence names.** If the email lists three categories,
   the figure is for those three, not for the ten behind them. Re-count from the source for each send.
6. **Real things, not promises.** Two real items with a value and a deadline say more than "many
   opportunities". Say what depends on others (eligibility, terms) in the same email.
7. **Few reminders, and the last one says it is the last.** At most two for the same thing, never two
   emails in one day, not within six days of another email that asked for the same thing.
8. **Working days.** No marketing email on weekends or public holidays. The window for each email is
   wide enough to survive a long holiday, and it is still sent only once.
9. **Don't ask for what you already have,** and don't offer free what belongs to a paid plan.
10. **Plain layout.** Text, one accent colour, no decorative images.
11. **Never say what you saw them do.** "We noticed you didn't finish" is surveillance; say what is
    waiting for them instead.
12. **Measure the outcome.** Delivered, clicked and did it, for every email type. Opens are unreliable
    (blocked or automatic pixels). With small numbers, compare counts and don't declare a winner.

## What the evidence says (read 23 Dec 2026)

| Finding | How solid | Source |
|---|---|---|
| A preselected option is chosen more often (58 studies, d = 0.68) | meta-analysis | [Behavioural Public Policy, 2019](https://www.cambridge.org/core/journals/behavioural-public-policy/article/when-and-why-defaults-influence-decisions-a-metaanalysis-of-default-effects/67AF6972CFB52698A60B6BD94B70C2C0) |
| Progress already started: 34% finished, against 19% | one field experiment | [Nunes and Drèze, 2006](https://www.eurekalert.org/news-releases/904084) |
| More reminders raise unsubscribes | field experiment | [Damgaard and Gravert, 2018](https://econpapers.repec.org/RePEc:eee:pubeco:v:157:y:2018:i:c:p:15-26) |
| Recipient's name in the subject: opens +20%, leads +31%, unsubscribes −17% | field experiment | [Sahni et al., 2018](https://econpapers.repec.org/RePEc:inm:ormksc:v:37:y:2018:i:2:p:236-258) |
| Simple emails get more clicks than image-heavy ones | vendor tests, old | [HubSpot](https://blog.hubspot.com/marketing/plain-text-vs-html-emails-data) |
| Free to paid: median 8% within six months (B2B software) | survey, a benchmark only | [Growth Unhinged](https://growthunhinged.com/p/free-to-paid-conversion-report) |

**Not proven, don't quote:** "one button brings 371% more clicks" (no traceable study); "7 times more
likely if you call within the hour" (only second-hand figures found). No rigorous public study was
found showing how much onboarding emails raise activation, so never promise the owner a percentage.

## Social network icons in the footer (read 26 Dec 2026)

- **Where:** in emails people receive regularly (digests, summaries, news, welcome), under the contact
  lines. Never in an email that asks for one thing (password, payment, upgrade): rule 4 wins.
- **How:** one row of small icons aligned with the rest of the footer, no text next to them.
- **Use the official files, only scaled down.** Don't redraw or recolour them. What each brand page says:
  - LinkedIn allows the [in] logo "in a series of social media icons" and in email signatures, in blue,
    black or white only ([LinkedIn](https://brand.linkedin.com/in-logo)).
  - Facebook: "Do not recolor our logo to your own brand colors", at least 16 px wide
    ([Meta](https://www.meta.com/brand/resources/facebook/logo/)).
  - YouTube: red, almost black or white. The page gives a 100 px digital minimum, which no icon row can
    meet; tell the owner ([YouTube](https://brand.youtube/youtube-icon)).
  - TikTok: "Don't redraw, recolor, or modify them", with written permission. The page is written for apps
    and states no exception for a link to your own profile
    ([TikTok](https://developers.tiktok.com/doc/getting-started-design-guidelines)).
- **Dark mode:** give each icon its own tile. Colour logos on a white tile, or white logos on a dark tile.
  A dark logo on a transparent background disappears.
- **Never delete or rename the hosted files:** emails already sent keep loading them.
- **Publish the images before the emails that use them,** and compare the live files with yours.
- **PNG, not SVG,** at 3x. Outlook on Windows blocks remote images, and `alt` text doesn't fit a 28 px
  square: give it the network names as text links in an `<!--[if mso]>` block.
- **No `align="left"` on the icon table:** it floats, and the text below climbs next to the icons.
- The footer counts towards Gmail's size limit. Re-measure long digests after adding it.

## Linking to clips (read 28 Dec 2026)

- **The clip answers the question the reader has at that moment.** One clip, one line of text with its length
  ("In 34 seconds: how long you have to appeal"). Link to the clip, not the profile. "Follow us" stays with the icons.
- **Personal messages: answer in writing first, then add the clip.** The reader must not need it to get the answer.
- **Not in** urgent alerts, password, payment or upgrade emails: rule 4 wins. Check what the clip says too: a clip that
  quotes a price does not go to people who already pay it.
- **A clip-style picture is not a proven lift.** [Wistia](https://wistia.com/blog/testing-video-thumbnails-in-emails)
  ran seven 50/50 tests and saw about 25% more clicks, fading when the same people got it again.
  [Wave.video](https://wave.video/blog/images-or-videos-in-email-marketing) found the same 1% click rate with and without
  a play button. Both sell video tools **[vendor tests]**. Start with the text line and count clicks.
- **We found no source showing that clicks from email help TikTok's own distribution.** With a small list, the gain
  is trust, not views: say so before building.
- **On your own site, play your own file.** A TikTok embed brings a third-party script, may need consent and an
  exception in the site's security policy.
- **Open every link on a phone, logged out, before sending.** An age-restricted clip may not play there (not tested).

## Check before sending

- Open the exact email a real recipient would get, with today's data, and follow the button to the end
  on a phone.
- List every email the same person receives in the next four weeks, with dates, in one table.
- Re-count each number from its source.
