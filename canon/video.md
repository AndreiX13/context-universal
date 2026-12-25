# Canon — Short videos (clips)

> Owner, 23 Dec 2026: "la clipurile pe care le facem, indiferent de proiect, ne trebuie un intro cu
> hook captivant si outro prin care sa zicem sa ne urmareasca" (every clip we make, whatever the
> project, needs an intro with a captivating hook and an outro that asks people to follow us). And:
> "Tot research ul pe care il faci ramane in memorie si in instructiuni, ca sa folosim si in alte
> proiecte." Applies to every clip we make in code (Remotion) or edit, on any channel.
> All links below were read on 23 Dec 2026.
> What to post, how often and how to judge it: [`social.md`](social.md). Paid ads: [`ads.md`](ads.md).

## The four parts of every clip

1. **The hook, 0–5 seconds.** One statement that is surprising and true, on real moving footage, said
   by the voice and written on screen at the same time.
   - A statement, not a question. In 1.2 million brand posts, opening with a question lowered
     engagement on all seven networks measured, and a bold statement did better
     ([Vista Social, 26 Nov 2026](https://www.martechcube.com/?p=328362); a vendor's correlation, not an
     experiment).
   - **The first second (24 Dec 2026, in test until 7 Jan 2027):** at most 8–9 words, spoken within about 3 seconds,
     and the first word is about the viewer, not about the market or the law. The voice starts within 0.1 s. The
     footage keeps its own colours and is already moving; one line sits on a brand-colour band; the logo is small and
     low. We measured 915 Shorts on 20 channels in dry niches: most of the ones far above their channel's median open
     on a person talking to the camera (a correlation; weak clips have people too). Two tender platforms that publish
     one template with no person have medians of 19 and 3 views.
   - **Footage keeps its own colours from the first frame to the last** (owner, 25 Dec 2026). Never tint it in the
     brand colour (duotone, multiply layers), and never open tinted and then switch to natural: it reads as a fault.
     The brand colour belongs on bands, marks, the cover and the closing scene. Check the rendered file: a frame where
     more than 60% of the pixels share one saturated hue and still has photographic texture is tinted footage.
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

- **A generated voice can misread a word, and a transcript can hide it.** The Romanian "OPT" (eight), written in capitals
  for emphasis, was spelled out as "O-P-T"; the speech-to-text model still wrote "opt", because it repairs what it
  hears. Owner, 25 Dec 2026: "sa nu se mai repete vreodata" (never again). Two gates, both automatic:
  - **Before generating,** a script refuses capitals on short words (under 5 letters or 2 syllables), digits, symbols,
    abbreviations and any acronym that has no written reading ("DUAE" is sent as "du-a-e").
  - **After generating,** every take is scored four ways: the word as written against the same word spelled out;
    the probability of each word; the time spent per letter; a free transcript compared with the script, numbers
    compared as values. The build refuses a take that has not passed.
  - **The gates are tested first,** on takes with known faults and takes the owner approved: 23 of 23 correct.
- **A pronunciation dictionary, not a warning.** Acronyms differ: some are read as a word (Romanian CUI, SEAP, CAEN), some
  letter by letter with the letters' names (CPV, TVA), some in English (IT = "ai ti"). One file lists each acronym with
  its kind, what is sent to the voice, what stays on screen, and the wrong reading the gate looks for. Tested on three
  voices, 25 Dec 2026: CUI and DUAE in capitals were spelled out by all three; written as "cui" and "du-a-e", none did.
  A hyphen can change a sound ("ai-ti" came out as "aiți", "ai ti" did not). Where a transcript writes the same thing for
  both readings, measure the sound itself (the first vowel of "ai ti" is open, that of "it" is closed).
- **One take per clip, with a direction on every line.** Lines bought one by one all start and end alike, and sound read
  word by word. The whole script goes in one request, each line with a short direction for tone that follows the meaning
  ("matter-of-fact, clear", then "warm, encouraging"). Measured on one clip and one voice: the pitch difference between
  lines rose from 0.2 to 1.1 semitones, the pace from 4.2 to 4.8 syllables per second. Then cut the take into lines at
  the silence measured in the audio: the returned timings were 0.1–0.2 s late, and cutting by them left the start of the
  next line at the end of the previous one. A line is verified again after every new cut.
- **More than one voice:** each voice has a role (numbers and law; stories and courage; explanations), and the same voice
  never runs two days in a row. The clip keeps one voice from start to end.
- **Choosing a voice:** the same two sentences for every candidate, all brought to the same loudness, because the
  louder one sounds better. Measure background noise, pace and pitch range, leave out voices people know from
  television, then let the owner choose by ear.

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
- **How the match is built** (approved by the owner on 23 Dec 2026, for every project). The object is drawn once
  in its own size and flown between its place in the old scene and its place in the new one, both computed from
  the scene's own camera, never typed by eye. The cut falls in the middle of the flight; the object is hidden in
  both scenes while it flies. Two or three per clip, each with a meaning.
- **The larger count agrees** (read 24 Dec 2026): in 61 launch films with 1,659 transitions, 83% were plain cuts,
  dissolves 5%, blur 3%, shared element 3%, matching shapes 2%, zoom through 2%, whip 1%
  ([Cutsheet](https://cutsheet.studio/insights/launch-video-report); a chosen collection, mostly software). Their rule:
  plain cut plus one signature transition.
- **Which effect for which moment**, with tested code: the [`remotion-effects`](../skills/remotion-effects/SKILL.md)
  skill. Owner, 24 Dec 2026: "Vreau sa ai in biblioteca cele mai noi si mai estetice animatii si tranzitii pentru
  remotion, zoom uri etc." (have the newest and most beautiful animations and transitions in the library).
- **The idea, the filming, the finish:** [`film.md`](film.md).
- **What we do not know:** we found no study that measures whether transitions raise watch time in clips under
  90 seconds. They are a matter of clarity and craft; the published clips' own statistics decide.

## Motion inside a scene

**Text that belongs to the place** (48 short clips of a Romanian creator studio, public frames read on 25 Dec 2026; the clips
were not watched in motion): the title sits on the wall or the beam, in its perspective, and the person walks in front of it.
The list grows line by line with the voice. The caption has at most five words and one bigger key word. Three fixed zones: title
on top, face in the middle, caption below. The effect alone brought no views: clips with text in the scene had a median of 2,389,
all 48 had 2,313. The subject decided: the four clips on how an ordinary thing is made had 5,809 to 18,274.

> Owner, 23 Dec 2026, on the six proposals made after studying launch clips: "Da, poti face toate punctele
> mentionate mai sus si sa tii cont de ele si pe viitor pentru alte proiecte" (yes, do all the points above, and
> keep them in mind for other projects too).

1. **Match cuts**, two or three per clip (above).
2. **The ending stays alive.** The last seconds never stand still: the reason to follow changes in place, a
   word at a time, and stops when the voice says it.
3. **The camera goes where the voice is.** When the voice names a figure, the frame moves to that figure and the
   rest goes slightly out of focus. The figure is complete at least one second before the cut.
4. **Focus changes, like a lens.** A photo is sharp when it appears and leaves focus when the interface comes in
   front of it.
5. **Real footage instead of photos**, wherever a licensed clip exists.
6. **Words light up with the voice** in the vertical version (below).

7. **Nothing waits for the voice.** Owner, 25 Dec 2026, about a white card that stood still until the voice reached
   it: "Asta plictiseste si da si impresia de neterminat" (it is boring and looks unfinished). A card, chart or
   screen starts doing something the moment it appears, and what it does belongs to the sentence being heard: a form
   fills itself in, a list reorders, a lens searches, coins move along the path. No blank card, no skeleton rows that
   wait, no finished graphic that just stands there.

The drawing should not hold still for more than 0.6 s. Measure it with the camera push, the grain and the lit words
switched off, because those three hide a dead graphic: two clips that looked alive had 16.3 s out of 29.4 and 10.1 s
out of 27.0 with nothing moving in the drawing (25 Dec 2026). After the rework, seven clips have no such pause.
Counters never pass through a value that would be false on screen ("0%", or a "1" on a card that ends at 3).

## The vertical version (TikTok, Shorts, Reels)

- **Rearranged, never cropped.** Same voice, same timing, same facts; every scene is laid out again for
  1080×1920. Lists and timelines stand up, cards stack, the phone moves to the middle.
- **The safe area**, measured on TikTok's own template (In-Feed, 23 Dec 2026): text between x 120 and 960,
  y 240 and 1260; below y 840 the right side ends at 780, because of the buttons.
- **The spoken text sits at the top**, in groups of at most 48 characters, broken at sentences, then at picture
  cuts, never inside quotation marks. The whole group is visible from the start; each word changes colour when it
  is said. Only the colour changes, the lines do not move.
- **Zoomed interface lives inside a window** with rounded corners under the spoken text, so the camera can go in
  without covering the words. No row may be cut in half by the edge of the window.
- **Frame 0** has the complete hook, the exact figure and the brand mark.
- **The cover is a separate image**, in the style of the project's posts, 1080×1920 (2160×3840 for YouTube), with
  everything that matters between rows 285 and 1635, so the profile grid does not cut it. It is set while
  uploading: in TikTok Studio on the web it could not be changed after posting (seen 24 December 2026). YouTube asks
  for a phone-verified channel before it accepts a custom Shorts thumbnail.
- **Seven clips in one sitting** (25 Dec 2026), what the control frames caught before rendering:
  - Unspoken words are grey. Over a photo they disappear unless the plain veil is at least 0.55, even when the
    photo is out of focus.
  - The last word of a sentence never goes alone into the next group: the next picture cut may fall on it.
  - When an object flies from one scene to the next, the original is hidden for exactly the length of the flight.
    A shorter flight leaves an empty scene for a few frames.
  - A card that waits for the voice is a fault, with or without skeleton rows (rule 7 in "Motion inside a scene").
  - What the card says changes together with the voice. A line left over from the previous sentence reads as a
    mistake.

## Listening without ears

- An assistant cannot hear the clip. Before delivery, a local speech-to-text model transcribes the final mix
  without being given the script, and the result is compared word by word with the script. Numbers written in
  digits are expected differences; anything added, missing or repeated is a fault. The owner still listens.
- Stillness is measured on the edges of objects (text, cards), not averaged over the frame: on a plain
  background the average reports "still" while the shot moves, and hides a real stop behind a moving photo.
  A scene that stops for more than 0.3 s gets a slow push-in of 1–2% per second.

## Scheduling on TikTok and Shorts (pages read on 23 December 2026)

- **YouTube:** a Short longer than one minute with an active copyright claim is blocked worldwide
  (YouTube Help 15424877). Upload as private first, and keep a second mix without music ready.
- **TikTok:** after scheduling, the caption, the clip and the time cannot be edited, only deleted and uploaded
  again. The official pages disagree on how far ahead (10 or 30 days), so plan at most 10.
- **TikTok:** promoting your own business requires the content disclosure setting, "Your brand". **The
  AI label stays off** (owner, 23 Dec 2026): our clips use real footage and a generic narrator voice, and TikTok's
  Creator Academy says disclosure isn't needed for "generic text-to-speech (TTS) narration, when the TTS isn't a
  recognizable voice". The label cannot be removed after posting. YouTube asks only about real people, altered
  places, invented realistic scenes and generated music. A clip with realistic AI images, or with a known
  person's voice, does need the label: tell the owner before posting, and prefer real footage.
- **Music:** the TikTok commercial library may not be used outside TikTok. One file for every network needs
  music licensed for all of them.
- **Links** in comments and in Shorts descriptions are not clickable: "the link is in our profile".
- **Posting times** rest on vendor correlations only. Pick fixed slots, read the numbers after 10 days, and let
  the first four weeks be the baseline.
- Each post is a folder: clip, clip without music, cover (the first frame), caption, title, first comment,
  subtitles. The calendar page and the folders are generated from one list, so they cannot disagree.

## Before it leaves

- Cuts fall on the beat, measured on the music file. One frame every half second is checked from the
  rendered file, not from the preview.
- `node tools/verifica-slop.mjs <folder>` comes out at zero.
- Every figure is read again from its source on the day of publishing.
- Checklist: hook in frame 0; statement, not question; real footage; the difference said; price scene;
  "Urmărește-ne" with a reason; licences written; nothing published without the owner's yes.
- **Free the disk before a long render.** Remotion copies the whole `public/` folder into the system temp folder
  at every render and every still, and leaves it there: 61 copies had filled 9 GB, and a finished render died at
  the last step with "No space left on device" (24 Dec 2026). With no render running, delete the
  `remotion-webpack-bundle-*` folders that hold this project's files. Two renders in parallel: check that **both**
  exit codes are 0, not only the last one.
