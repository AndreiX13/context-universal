# Canon: Mobile apps (iOS and Android) for an existing web product

> Owner, 24 Dec 2026: "Fa si research pe internet pentru tot ce trebuie, tot ce tine de aplicatii pe
> mobil, de la A la Z" (research everything mobile apps need, A to Z). Method and dated facts from the
> first app we prepared. Store rules change often: re-read the linked pages before each submission.
> All links below were read on 24 Dec 2026.

## 1. Decide what the app is before writing code

- **Do not wrap the website.** Apple rejects "a repackaged website"
  ([Guideline 4.2](https://developer.apple.com/app-store/review/guidelines/)). Build a phone interface
  on the same API: fewer screens, native back gesture, offline reading, push, share, secure sign-in.
- **Four destinations at most** in the bottom bar, only for navigation, never for actions
  ([HIG, Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- **How money is handled decides the review.** Selling digital content in the app means the store's own
  payments. A service sold to organisations can be consumed without buying in the app (Apple 3.1.3(c)
  Enterprise; Google "consumption-only"). Then the app shows no prices, no "subscribe", no link to pay.
  Test it: scan every screen for those words on each run.
- **3.1.3(c) covers organisations only:** "Consumer, single user, or family sales must use in-app purchase".
  If the website also sells to private persons, the app signs up companies only (ask for the company tax ID)
  and a personal account gets the free level in it, from the first screen after sign-in. 3.1.3(f) does not
  help: it lists VoIP, cloud storage, email and web hosting.
- **Leave out what a store forbids even if the site has it:** pages that compile people's data from
  public sources (Apple 5.1.1(viii)), an AI third party without consent (5.1.2(i)), references to the
  other platform (2.3.10).

## 2. Things people forget, that block publishing

| What | Apple | Google |
|---|---|---|
| Delete the account from inside the app | [5.1.1(v)](https://developer.apple.com/support/offering-account-deletion-in-your-app/) | also a public web page ([policy](https://support.google.com/googleplay/android-developer/answer/13327111)) |
| Company account | D-U-N-S number, 99 USD a year | D-U-N-S number, 25 USD once; identical name and address in the payments profile |
| EU trader status (address, phone, email become public) | [DSA](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/) | in the account details |
| Demo account with full data, server on during review | 2.1 | App access |
| Government data | right to show it (5.2.2), proof on request: see section 7 | source link and non-affiliation in the description |
| Testing before production | TestFlight, optional | 12 testers for 14 days, personal accounts only |
| First upload | record made by hand in App Store Connect | first bundle uploaded by hand |

The D-U-N-S number takes the longest (up to 5 working days for Apple, up to 30 days for Google). Ask for
it on day one.

## 3. Technical floor (December 2026)

- iOS: Xcode 26 and iOS 26 SDK now, iOS 27 SDK from April 2027. Privacy manifest for every reason API.
- Android: target API 36 or later, 16 KB memory pages (`zipalign -c -P 16`), R8 on, adaptive icon with a
  monochrome layer. New apps get three signing keys; put all three fingerprints in `assetlinks.json`
  ([Play App Signing](https://support.google.com/googleplay/android-developer/answer/9842756)).
- A Mac without Java cannot run `keytool`. macOS `openssl` makes the same upload key: `openssl req -x509`, then
  `openssl pkcs12 -export -name <alias> -keypbe PBE-SHA1-3DES -certpbe PBE-SHA1-3DES`. The same recipe was run on Linux on
  2026-12-24: Java 25 read the PKCS12 file and `jarsigner` signed with it.
- Vitals that hide an app in Google Play: crashes 1.09%, ANR 0.47%
  ([Android vitals](https://support.google.com/googleplay/android-developer/answer/9844486)).
- Push: send directly to APNs (HTTP/2, ES256 token) and FCM HTTP v1. `AndroidConfigV2` is still a preview
  ([FCM](https://firebase.google.com/docs/cloud-messaging/send/v2-api)). Ask permission only after the
  person turns notifications on in the app.
- Links from emails open the app only if they point straight at the site's domain. A tracking redirect
  opens the browser.

## 4. How we build and test without a Mac full of tools

- Capacitor project in its own folder with its own `package.json`, so the website build is untouched.
- Builds and virtual phones run on GitHub Actions: Linux with KVM for the Android emulator, a macOS image
  for the iPhone simulators. macOS minutes cost ten times the Linux ones, so runs start by hand only.
- A probe server answers with real public data frozen in a file. The same walk through the app runs in
  desktop Chrome (seconds), inside the Android WebView and, as XCUITest, on two iPhone sizes.
- The walk covers what breaks in real life: server down, app killed and reopened, wrong code, no list on
  the free plan, back gesture, link from an email, large text, notification tapped.
- Test the shrunk release build too, not only the debug one.
- Touch gestures can be tested on the desktop: Chrome DevTools `Input.dispatchTouchEvent` sends real touches,
  `Network.emulateNetworkConditions` takes the network away. Keep the paid iPhone minutes for the last check.
- A virtual Android phone starved of CPU during the build shows its own "isn't responding" windows over the
  app. Set `hide_error_dialogs` right after boot and close what is left before taking pictures.

## 5. Store texts and pictures

- Limits, checked by a test: Apple name 30, subtitle 30, promotional text 170, keywords 100 **bytes**,
  description 4000; Google title 30, short description 80, full description 4000.
- No prices, no superlatives, no other store in the texts.
- Screenshots come from the virtual phones, with fictional account names: iPhone 1320×2868 and 1206×2622,
  Google Play 1080×1920, feature graphic 1024×500, no alpha channel.
- Layout reference: Stripe Dashboard (caption top left, phone below, cropped at the bottom).

## 6. Mistakes we made

- A storage plugin's web version used `btoa`, which fails on diacritics: sign-in never finished. Encode
  before storing and never let a storage error block sign-in.
- A route that logs refusals as buying interest was called by the app for people who could not use it.
  Check what each API call records before calling it from a new client.
- A legal figure copied from an old page (years to keep invoices) was out of date. Read the law again
  before repeating a number.
- A tap on a notification with the app fully closed opened the list, not the item. With the SwiftUI/scene
  life cycle, Capacitor starts listening after iOS has already delivered the tap. The app delegate must be the
  `UNUserNotificationCenter` delegate from `didFinishLaunching` and hand the response over later.
- The WebView's own back gesture needs a history entry; a page opened from a notification has none. We follow
  the finger ourselves from the left edge, over the list that is already mounted underneath.
- Refresh token rotation on a phone: the answer gets lost in a tunnel and the user is signed out. Accept the
  parent of a token that was never used, and close the lost one, so one session stays one session. Supabase
  does the same (https://supabase.com/docs/guides/auth/sessions, read 2026-12-24).
- Only 401 and 403 mean "signed out". A 503 or 429 while renewing the session is a passing error.
- `URLSearchParams.size` does not exist on iOS 16: every filter was dropped, with no error. Compare each new
  Web API with the oldest system the app supports.
- TanStack Query: `setQueryData` clears the "invalidated" mark, so a small local patch can cancel a refetch that
  was due; `offlineFirst` pauses retries when offline and leaves the loading state on screen forever.
- A list that shows the first 50 items must say so. An item moved to a final state must still be reachable.
- A legal page opened from the app still had the website's menu and footer, with prices in them (App Store
  3.1.3). Open it with a parameter that hides them.
- A mandatory phone number at sign-up can be refused by Apple (guideline 5.1.1(v): no personal data that the
  core function does not need). Make it optional in the app; the website can keep its own rule.
- The store privacy forms ask what each field is used for by the whole company, not only by the code. If
  anyone calls or writes to new accounts, that use is "Developer's Advertising or Marketing"
  ([App privacy details](https://developer.apple.com/app-store/app-privacy-details/)); declare it in the
  form and in `PrivacyInfo.xcprivacy`.
- Account deletion and the CRM: Apple wants the account removed "along with any data associated with the
  account that the developer isn't legally required to maintain". If the owner wants the person kept in the
  sales records, say it on the deletion screen, give a checkbox that erases them there too, and set a hard end
  date counted from the deletion, not from the last contact.
- If the policy gives a term for backups, some code must enforce it. Delete old copies right after a new one
  is verified, only by our own file-name pattern, and never below a minimum count.

## 7. Romanian public data: the right to show it (sources read 2026-12-24)

- **Procurement notices (SEAP):** published as open data under CC BY 4.0 by the Authority for the
  Digitalization of Romania ([Achiziții publice 2026](https://data.gov.ro/dataset/achizitii-publice-2026)).
  The [licence page](https://data.gov.ro/pages/licence) asks for credit, a link to the licence and a note
  of the changes. Put all three in the app.
- **Law 179/2022** (transposes Directive (EU) 2019/1024): documents of public bodies are reusable for
  commercial or non-commercial purposes (art. 3), free of charge (art. 9)
  ([text](https://legislatie.just.ro/Public/DetaliiDocument/256414)). Logos and personal data are excluded.
- **EU notices (TED):** "can be freely reused, for commercial or non-commercial purposes"
  ([legal notice](https://ted.europa.eu/en/legal-notice)).
- **Invoices:** kept 5 years, counted from 1 July of the year after the financial year ends (Law 36/2023,
  new art. 25 of the Accounting Law 82/1991, [text](https://legislatie.just.ro/Public/DetaliiDocument/263884)).
  Many privacy policies still say 10.

## 8. Interface and motion: what makes an app feel special (read 28 Dec 2026)

> Owner, 28 Dec 2026: "Fa research pe partea de UI UX ... sa avem totul impecabil, smooth ... ceva special,
> inedit". Method: read the platform docs, the award winners and the competitors' store pages, pick **one
> object**, build it with real data, measure it against the current version.

- **One object carries the app.** Flighty follows a flight; every screen, widget and lock screen shows the same
  thing in the same shape ([Behind the Design](https://developer.apple.com/news/?id=970ncww4)). Choose the
  number people open the app for (time left, ACWR, order status), make it the first thing in the row, let it
  grow into the detail page and put it on the lock screen.
- **Check what is already common before calling it new.** Read the competitors' store pages, version notes and
  low-star reviews on the day. An AI assistant and a morning digest were already taken; the lock screen was not.
- **A finite pile beats an endless feed for new items:** one question per item, progress, undo, an end screen.
  Gestures are hard to discover, so every swipe also has a visible button.
- **Row to page:** same `view-transition-name` on the row and the page, and on the number alone. The page must
  have content on the first frame: fill it from the list's cached item (`placeholderData`), otherwise the
  number has nowhere to land. View Transitions need WebView 111+ and iOS 18+; keep a plain fallback.
  Two elements with the same name cancel the whole transition, and a page opened from another page has two. Set
  the names in code only while the row grows, and let every other screen slide in.
- **Springs:** compute the keyframes once and give them to `element.animate`, with the finger's speed as the
  starting velocity. Do not draw with `requestAnimationFrame`: iPhone web views hold it at about 60 a second
  ([WebKit 294338](https://bugs.webkit.org/show_bug.cgi?id=294338)). Android values:
  [Material, Motion](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md).
- **120 Hz iPhones** need `CADisableMinimumFrameDurationOnPhone` in `Info.plist`. Public key; skip plugins that
  use private APIs. Confirm on a real Pro phone.
- **Lock screen, iPhone:** a Live Activity stays active at most 8 hours and carries 4 KB, so it fits the last day,
  not the whole wait. From iOS 26 the app can schedule its start with no server. AlarmKit (iOS 26) rings
  through Silent mode, with consent.
- **Lock screen, Android:** Live Updates (Android 16) are only for something under way that the person started;
  upcoming calendar events are not allowed. Exact alarms are refused by default from Android 14.
- **Native bottom bar with Liquid Glass over a web view:**
  [@capawesome/capacitor-tab-bar](https://capawesome.io/docs/sdks/capacitor/tab-bar/), Capacitor 9, iOS only, version 0.2.
- **Measure before and after with the same script,** CPU slowed 4 times: first data on screen, late frames while
  scrolling, longest frame when a page opens. Report what got slower too.
- **Let the owner hold it.** Serve the built app and the probe API from the Mac over Wi-Fi (`vite preview --host`
  with a proxy to the API) and open it on their own phone. No store, no build minutes. Haptics do not work there.

- On a busy computer frame times lie (38 to 95 ms for the same code). Compare the thread's CPU time instead
  (`tdur` in a Chrome trace), several openings, median.

From prototype to product (28 Dec 2026):
- **Read the real server's routes before trusting the prototype.** The probe server had been kinder than the real
  one: it cleared the "new" mark on a route that does not do that, and it sent a date under another name. Kept
  items would have come back as new. Make the probe server answer exactly like the real one, then test.
- **"Remove" on the phone must mean what it means on the site.** Archiving filled another list; deleting also told
  the automatic search not to add the item again.
- **Fast gestures make many requests.** Send one per card, batch the rest at the end, and check the rate limit.
- **Say what did not reach the server** on the last screen, and let the person take those again.
- **Test the card at 320 x 568 and with text at 150%.** A fixed-height card lost its title and ran over the buttons;
  container queries on the card's height plus an inner scroll fixed both.

Traps while testing in headless Chrome:
- A weak test password opened Chrome's leaked-password warning, which silently blocks every touch. Use a long
  random one and `--disable-features=PasswordLeakDetection`.
- `Page.startScreencast` records at 1x. Start Chrome with `--force-device-scale-factor=2` and set
  `deviceScaleFactor: 0` in the emulation to record at 2x.
- Give every DevTools call a timeout, or one stuck call hangs the whole run.

## 9. Everything the website has, on the phone (read 29 Dec 2026)

> Owner, 29 Dec 2026: "In principiu tot ce avem in platforma trebuie sa fie si in aplicatie. Doar ca in aplicatie
> trebuie sa fie totul mult mai intuitiv, mai personalizat pentru ios sau android" (everything the platform has
> belongs in the app too, but more intuitive and tailored to iOS or Android).

- **Keep one parity table,** read from the code (menu, settings tabs, routes): feature, in the app or not, what it
  becomes on a phone, stage, or the reason it stays out. A new website feature gets its row in the same change.
- **What stores keep out:** prices and credits (Apple 3.1.1), pages that compile personal data even from public
  databases (5.1.1(viii)). AI tools are allowed, with explicit permission before personal data goes to a
  third-party AI (5.1.2(i), [guidelines](https://developer.apple.com/app-store/review/guidelines/), updated 16 Oct
  2026) and an in-app way to report generated content
  ([Google Play](https://support.google.com/googleplay/android-developer/answer/13985936)).
- **One interface, two accents.** The bars are what people notice first. iPhone: centred title, chevron, floating
  tab bar ([HIG](https://developer.apple.com/design/human-interface-guidelines/tab-bars)). Android: title at the
  start, arrow, 64 dp ([App bars](https://developer.android.com/develop/ui/compose/components/app-bars)); bottom bar
  attached to the edge, 80 dp, with a 64 x 32 pill under the active tab
  ([Navigation bar](https://developer.android.com/develop/ui/compose/components/navigation-bar)). Colours and font
  stay the brand's.

Changing the password from inside the app:
- **Read what the server revokes.** Ours forgets push devices together with sessions, so notifications would have
  stopped with no sign. The app registers the phone again right after the change.
- **Requests caught in the middle** still carry the old session. If one of them fails and signs the person out, the
  change looks broken. Let them wait for the new session. The system's "Save password?" sheet brings the app back to
  the front at exactly that moment, which triggers a refresh.
- **Two fields, no "repeat password":** an eye on each field, `autocomplete="current-password"` and `new-password`,
  plus a hidden `username` field so the password manager updates the right account.
- **Saved passwords shared between the site and the app** need `webcredentials` in the Apple association file and
  entitlement, and `delegate_permission/common.get_login_creds` in `assetlinks.json`.

Testing both looks without a phone: inject a fake Capacitor bridge before the page loads (`window.androidBridge` or
`webkit.messageHandlers.bridge`, plus `Capacitor.PluginHeaders`, `nativePromise` and `nativeCallback`). Desktop Chrome
then runs the native code paths: push registration, app resume, secure storage. Remove the fix and run again: the
walk must fail, otherwise it proves nothing.

A walk can pass for the wrong reason (found 29 Dec 2026):
- **Match only the element that carries the text.** A visible parent also "contains" the text of hidden tabs and of
  screens underneath, so a step can pass before the app has done anything. Take the deepest element with the text,
  then check that this element is visible.
- **A walk that fails once is a finding.** Repeat only the failing steps, a dozen times, in parallel; save a
  screenshot at the moment of failure. Ours turned from "once in a while" into 12 out of 12, and the wrong step was
  the test, not the app.
- **Two quick taps interrupt a view transition.** The first one's clean-up must not clear the direction set by the
  second: compare with the current transition first, and catch the rejected `ready` promise.
- **New fields change the store privacy answers.** A company address and turnover fall under "Physical Address" and
  "Other Financial Info" ([Apple](https://developer.apple.com/app-store/app-privacy-details/)).

Old data must say it is old (found 30 Dec 2026):
- **When the server is down, a cached list looks current.** Say since when the data is ("Server not answering. Data
  from today, 11:42") and give a retry button; pull-to-refresh alone is a gesture nobody sees. The time is that of the
  last good answer: a change made on the phone must not make it newer. Example of such a line:
  [Mailtemi](https://mailtemi.com/blog/updated-just-now), where the text stays on the old time when a sync fails.
- **Check what you persist after a failed refresh.** Saving only the queries with status "success" throws away good
  data the moment one refetch fails; keep every query that still has data. Test: server down, app to background,
  restart.
- **Reopening a sheet in the same instant it closes** fails silently if the choice is stored as the same object. Store a
  new object on each opening, and ignore a late `close` event when the dialog is open again. We saw it in 2 of about 30
  runs; provoking it on purpose made it fail every time.

Two good layouts: let the person choose (built 30 Dec 2026):
- **Show the real screen, shrunk, not a drawing.** Render the same components at phone width with the person's own data,
  scale them into two frames, and mark them `inert` and `aria-hidden`. The preview can then never drift from the app.
  References: [Appearance in iPhone Settings](https://support.apple.com/en-us/108350) (two thumbnails with a mark under
  each) and [Display options in Linear](https://linear.app/docs/display-options) (list or board, a personal preference,
  top right).
- **Start with one default and never ask on first launch.** One button where the layout is used, one row in settings.
- **Say what else changes** and where the choice is kept (this phone or the account).
- **The cost is permanent:** every later change is tested in both layouts. Offer two only when both serve a real habit.

Documents that expire, photographed with the phone (built 30 Dec 2026):
- **Ask for the date, compute the deadline.** The person picks the document and the day it was issued; the usual
  validity fills in the rest, marked "check it on the document". A test compares the list with the website's.
- **The photo can stay on the phone.** Then it is not collected data in the store answers, and the text next to the
  button says so. Use a folder the system does not back up, and store a small copy for the list.
- **No camera plugin needed:** `<input type="file" accept="image/*" capture="environment">` opens the camera. iOS
  still needs `NSCameraUsageDescription`. Decode through `<img>`, so the camera's rotation is kept.
- **After a renewal, the old photo must not pass for the new document.** Say that it goes away on save.
- **Reminders belong on the phone:** they ring without a connection. iOS keeps only the soonest 64
  ([Apple](https://developer.apple.com/documentation/uikit/uilocalnotification)), so schedule the nearest ones, one batch at a time, and cancel them at sign-out. Ask for permission after the first deadline is
  saved. The Capacitor plugin adds `SCHEDULE_EXACT_ALARM` on Android; remove it from the manifest when "around 9"
  is good enough, and pass `isExactNotification: false` with `allowWhileIdle: true`.
- **Join the two halves:** on a tender, list the company documents that will no longer be valid on the submission
  day. That is worth more than either list alone.

Long official text on a small screen: a row that already gives the answer ("Required", "Price 85, quality 15") and
opens on tap ([Disclosure controls](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls)).
Native `<details>` does it, with the arrow and the screen reader state for free. While the full record is loading,
show a placeholder: "to be checked" would be a claim about something not read yet.

Text size set in the phone (built 30 Dec 2026):
- **`overflow: hidden` hides the damage.** With the system text at 150%, sums and dates were cut with no visible sign
  and every test still passed. Check every screenshot automatically: an element whose `scrollWidth` is larger than its
  `clientWidth` without an intentional ellipsis is cut; two text rectangles that intersect overlap. Clip rectangles to
  their `line-clamp` box first, or you get false alarms.
- **Prove the check:** remove the fix and see it fail, on both platforms.
- **Switch layout on measured text, not on screen width.** A `ResizeObserver` on a hidden line of digits tells how many
  fit on a row; under the limit, a "large text" variant puts label and value one under the other. The same phone needs
  both layouts, depending on its owner.

Dark mode (built 30 Dec 2026):
- **No switch in the app.** Apple: "Avoid offering an app-specific appearance setting"
  ([HIG, Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode)). Follow the phone.
- **Name colours by role and give each two values.** Classes such as `bg-white` and `text-white` are the ones that
  break: the first is a surface, the second is "text on the dark button", which turns light at night. A raised surface
  gets lighter, not a stronger shadow.
- **The native half is separate work:** launch screen, status bar, the background behind the web view, `theme-color`.
  On Android the web view reports `prefers-color-scheme` from the app theme, so the theme must be DayNight
  ([Android](https://developer.android.com/develop/ui/views/layout/webapps/dark-theme)); in Capacitor see
  [System Bars](https://capacitorjs.com/docs/apis/system-bars).
- **Two automatic checks:** contrast of every visible text against the background actually behind it (4.5:1), and a
  pixel comparison of the light mode before and after, so the old look does not drift.

Reading, searching and calculating next to a website (built 30 Dec 2026):
- **Prices hide inside articles.** A line with the subscription price at the end of news items reaches the app together
  with the text. Search the content, not only the screens, and drop it before display.
- **Company registers contain people.** Sole traders are named after their owner; show them without name and profile.
- **Compare filters, not only screens.** A parity table with "search: done" missed four filters of the website. List
  every field of every form, on both sides.
- **Two endpoints for the same list may name fields differently.** Translate in one place, and make the fake server
  answer like each of them.
- **The phone must not give up before the server.** If a first search can take long, raise the timeout for that request
  only, and after about two seconds say that it can take a while.
- **What was opened once stays readable offline,** with a limit on the number of files, and is deleted with the account.
- **One unit per chart.** Bars in "thousand" next to "million" are read wrong; choose the unit from the largest value.
- **A calculator opened from a record fills itself in** from that record and says where the values come from.
- **A test that waits for a word can pass or fail by accident** when the same word appears on a new button. Wait for the
  whole phrase.

## 10. AI features inside the app (read 30 Dec 2026)

Sources: [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) 5.1.2(i) and 3.1.1,
[HIG, Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai),
[Google Play, AI-generated content](https://support.google.com/googleplay/android-developer/answer/13985936).

- **Ask before every send, on one sheet:** who receives the data (the provider's name and country), what leaves the phone, what does
  not, what it costs. The button says what happens ("Send and analyse"), not "OK".
- **Say what was read and what was not.** Scanned files without text are counted separately and are the user's choice.
- **Reading comes before starting.** First show the results already made on the website; then let people start the few analyses that
  need no upload. Long writing and uploads stay on the computer.
- **Each result says a model made it,** from which documents and when, and shows the quote behind each answer. If the figure is not in the
  quoted text, say so next to it.
- **A report button on each result** (Google asks for it), with ready-made reasons, sent to support.
- **No sale of credits.** The server's "buy more" message must be replaced in the app, and a test checks it.
- **A push notification only to the person who started it,** also when it failed. It opens the result's place, not the home screen.
- **Never retry a start automatically:** each start costs money.
- **Update the store answers in the same change:** privacy form, AI-generated content declaration, review notes.
- **A failed run does not hide the last good one.**
- **Browser tests go stale with the browser and the calendar.** Two of our steps failed because of today's date and because the app read
  the connection state only once in a browser. Before blaming the change, run the same step on the previous version.
