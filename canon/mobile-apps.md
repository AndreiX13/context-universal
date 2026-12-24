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
- The privacy form said "app functionality" for name, email and phone, while the sales team calls new
  accounts. That use is "Developer's Advertising or Marketing"
  ([App privacy details](https://developer.apple.com/app-store/app-privacy-details/)); declare it in the
  form and in `PrivacyInfo.xcprivacy`. Ask who inside the company uses each field, not only what the code does.
- Account deletion and the CRM: Apple wants the account removed "along with any data associated with the
  account that the developer isn't legally required to maintain". If the owner wants the person kept in the
  sales records, say it on the deletion screen, give a checkbox that erases them there too, and set a hard end
  date counted from the deletion, not from the last contact.
- A promise about backups ("deleted after 30 days") was written while nothing deleted them. Delete old copies
  right after a new one is verified, only by our own file-name pattern, and never below a minimum count.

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
