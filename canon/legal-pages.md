# Canon — Legal pages (terms, privacy, consumer notices)

> Romania and the EU. Method and dated findings, read on 2026-12-28. Not legal advice: a lawyer signs
> off. Re-read the official text before reusing a date, a size or a link.

## Compare the policy with the code, not with a template

A policy goes stale silently. Before touching the wording, check each claim against the product:

- **Recipients:** SDKs in `package.json`, outbound hosts, environment keys. Error tracking, backup
  storage and the mailbox provider are the three most often forgotten.
- **Browser storage:** search for every `localStorage` / `sessionStorage` key. If the policy says
  "only the following", the list must be complete.
- **Fields:** "optional" in the policy must be optional in the form.
- **Tense:** "we will use X" becomes false the day X goes live.
- **Overclaiming counts too:** do not list data you do not show or transfers that no longer happen.
- **Promised proof:** if the terms say acceptance is recorded, find the write for each moment named.
- **Marketing:** compare the promise with the query that builds the campaign list.

## What changed in 2026 (sites that sell to consumers in Romania)

- **Online withdrawal function**, from 19 June 2026: labelled "retrageți-vă din contract aici", then
  "confirmați retragerea", receipt by email with content, date and time. GEO 34/2014 art. 11^1, added by
  [GEO 18/2026](https://legislatie.just.ro/Public/DetaliiDocument/308474). Fine: 5,000–15,000 lei.
- **Legal guarantee of conformity** for digital services must be mentioned, from 27 September 2026
  (same act). The trader's phone number is required next to the email.
- **SAL pictogram:** 250×50 px, on the home page, linked to `https://reclamatiisal.anpc.ro`
  ([ANPC Order 270/2026](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310590)). SOL is gone.
- **Visible link to anpc.ro** on the home page: ANPC Order 505/2026, read only through
  [juridice.ro](https://www.juridice.ro/849895/anpc-actualizeaza-regulile-de-informare-a-consumatorilor.html).

## Email to account holders

- [CJEU C-654/23](https://eur-lex.europa.eu/legal-content/RO/TXT/HTML/?uri=CELEX:62023CJ0654) (13 Nov 2025): a
  free account can count as a "sale", so similar services may be promoted without prior consent.
- Only if the person can refuse **when the address is collected** and in every message
  ([Law 506/2004 art. 12(2)](https://legislatie.just.ro/Public/DetaliiDocument/56973)). An unsubscribe
  link alone is half of the condition.

## Small firms are not exempt from everything

- **DSA:** hosting user posts needs contact points, moderation rules in the terms, a report mechanism
  and reasons for removal (art. 11–17). The small-firm exemption covers only section 3 (art. 19).
- **Data Act:** chapter VI (switching, art. 23–31) has no small-firm exemption in the current text. Ask a
  lawyer whether the product is a "data processing service".

## Before shipping

- Open every official link; authorities move pages without redirects.
- The full text should be in the server HTML, not only after JavaScript.
- A material change needs a new version number, a stored acceptance and the notice period the terms promise.
