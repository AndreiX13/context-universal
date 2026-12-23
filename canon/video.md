# Canon — Short videos (clips)

> Owner, 23 Dec 2026: "la clipurile pe care le facem, indiferent de proiect, ne trebuie un intro cu
> hook captivant si outro prin care sa zicem sa ne urmareasca" (every clip we make, whatever the
> project, needs an intro with a captivating hook and an outro that asks people to follow us). And:
> "Tot research ul pe care il faci ramane in memorie si in instructiuni, ca sa folosim si in alte
> proiecte." Applies to every clip we make in code (Remotion) or edit, on any channel.
> All links below were read on 23 Dec 2026.

## The four parts of every clip

1. **The hook, 0–5 seconds.** One statement that is surprising and true, on real moving footage, said
   by the voice and written on screen at the same time.
   - A statement, not a question. In 1.2 million brand posts, opening with a question lowered
     engagement on all seven networks measured, and a bold statement did better
     ([Vista Social, 26 Nov 2026](https://www.martechcube.com/?p=328362); a vendor's correlation, not an
     experiment).
   - TikTok asks for the proposition in the first 3 seconds and the hook in the first 6
     ([TikTok](https://ads.tiktok.com/help/article/creative-best-practices?lang=en)).
   - Good material: a real figure with its period, a real case with its value, a belief the viewer
     holds that is wrong. The source sits in the script, next to the line.
   - Frame 0 already carries the full text, the exact figure and the brand mark. It is also the
     thumbnail, so no counter runs through a wrong number there.
2. **One idea in the middle**, with the main point in the first half: under one minute, people watch 52%
   on average ([Wistia, 2026](https://wistia.com/blog/optimal-video-length)).
3. **What makes us different**, in one sentence, in every clip that presents a product or a service. Say
   what we do, checked in the product or in its price page. No competitor names, no "the only one", no
   "the cheapest": we have not seen the inside of the others.
4. **The outro, the last 4–6 seconds: "Urmărește-ne".** Said and written, in the form
   "Urmărește-ne pentru mai multe … despre <subiect>" (follow us for more … about the subject), plus a
   true reason not to miss the next one ("Următoarea poate fi din domeniul tău."). No announced rhythm
   ("every week"): it ties us down and gives nobody a reason to follow (owner, 23 Dec 2026: "trebuie sa
   facem un FOMO", we need some FOMO). The fear must be true: no invented numbers, no false deadline.
   - The offer or the price comes before it, in its own scene. One request per screen.
   - Keep it neutral ("Urmărește-ne", not "Abonează-te" or "like and share"), so the same file works
     on every network.
   - Evidence: a call to action at the end went with 11% more engagement on YouTube (Vista Social,
     above). For a "follow" request alone we found no independent study, and practitioners say it
     helps specialist accounts most
     ([Journalism.co.uk](https://www.journalism.co.uk/are-call-to-actions-on-social-videos-worth-it/)).
     So we measure it: followers gained per clip.

This outro is part of the video. The rule against a signature line in post descriptions (directive 13)
stays as it is.

## Real footage first

- Each scene that names something from the real world shows it filmed; a photo only when no footage can
  be found. Interface scenes stay interface.
- **What may be downloaded automatically:** Wikimedia Commons, CC0 or public domain only
  (`filetype:video incategory:"CC-Zero" construction`), one request every 5–6 seconds. Pexels, Pixabay,
  Unsplash and Mixkit are downloaded by hand by the owner; never work around a site's check.
- Read the licence on each file's own page and write it in `SURSE.md`, next to the files.
- Crop out shop names, brands and number plates. People in stock footage are never presented as our
  team, and foreign footage is never presented as a Romanian project.
- One look for all footage: the same colour table, a flat veil under the text, common grain.

## Voice, sound, text

- The script is a table: seconds, voice, screen, source of the claim. It is approved before the voice.
- At most about 130 words for 60 seconds. Numbers written as words for the voice.
- A person speaking went with 14% more engagement on TikTok and 18% on YouTube; clips with music only
  did 10–15% worse. Captions on screen: +12% on YouTube, +9% on Instagram and TikTok (Vista Social).
- A generated voice needs a licence for commercial use and the platform's AI label (Meta, TikTok).
- Final level −14 LUFS, peak −1 dBTP; music 14–16 LU under the voice; at most 11 sound effects.

- **A generated voice can leak the next line.** With text-to-speech that receives the following text as
  context, a take sometimes ends with the first sound of the next line (found 23 Dec 2026: one "L" of
  0.1 s, after 0.4 s of silence, heard as a stutter). Every take is checked at its end: a short sound
  that touches the end of the file after at least 0.15 s of silence is cut, and the build stops if one is
  left. Look at the end of every take, not only at the one that was reported.

## Cuts and transitions

- **The plain cut is the base.** In six product launch clips broken down shot by shot on
  [Cutsheet](https://cutsheet.studio/launch-videos) (read 23 Dec 2026), it was the most frequent
  transition in all six; an object that turns into another appeared in two of six
  ([Mercury Books](https://cutsheet.studio/launch-videos/mercury-books-launch-video-2026),
  [Attio](https://cutsheet.studio/launch-videos/attio-ask-universal-context-launch-video-2026)).
- **Cut on match, a few times per clip.** One object of the old scene becomes an object of the new one: same
  place, similar shape ([School of Motion](https://www.schoolofmotion.com/blog/match-cuts)). Cut while it
  moves fastest: in a move of 12 frames, cut on frame 6. "Use match cuts sparingly, with purpose"
  ([Adobe](https://www.adobe.com/creativecloud/video/discover/match-cut)). It must also mean something: the
  row chosen in a list is the title of the email.
- **Cuts land on whole frames.** Background and text use the same rounded frame number; otherwise one of them
  changes a frame early and the viewer sees a flash. Check frames -2, -1, 0 and +1 around every cut in the
  rendered file.
- **What we do not know:** we found no study that measures whether transitions raise watch time in clips under
  90 seconds. They are a matter of clarity and craft; the published clips' own statistics decide.

## Before it leaves

- Cuts fall on the beat, measured on the music file. One frame every half second is checked from the
  rendered file, not from the preview.
- `node tools/verifica-slop.mjs <folder>` comes out at zero.
- Every figure is read again from its source on the day of publishing.
- Checklist: hook in frame 0; statement, not question; real footage; the difference said; price scene;
  "Urmărește-ne" with a reason; licences written; nothing published without the owner's yes.
