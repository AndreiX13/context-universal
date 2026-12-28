# Canon — News written with AI, and ads next to it

> Owner, 25 Dec 2026: a team lead over the news agents, "agents write the news, the lead approves and
> posts it", tied to AdSense, "vreau să faci research". Applies to any site that publishes news or
> articles written with AI. Agent teams in general are in `agents.md`, sources in
> [`sources.md`](sources.md). All pages below were read on 25 Dec 2026.

## The rules

1. **A person reads the substance before publication.** An AI lead may pick, reject, ask for rewrites
   and prepare the packet. The last click belongs to someone who has read it.
2. **No person, no ad.** Pages nobody has read carry no ad unit, whatever wrote them.
3. **Name who answers for it.** A public page says who is editorially responsible, how the news is made,
   what the AI does, and how to ask for a correction. No invented authors, and the AI is not an author.
4. **Raw text is caught by code, not by an agent.** Broken links, line breaks inside titles, empty
   fields and duplicates are counted by a script before anything goes out.
5. **A silent pipeline is a broken pipeline.** Log each failure where someone sees it, and alert when a
   writer has produced nothing for a set number of days. "Running" is not "producing".
6. **Measure readers before adding writers.** Ad income is readers times rate. With few readers, a
   second writing agent adds cost and no income; distribution comes first.
7. **Ad income never picks the subject.** The lead sees what people read, not what a page earned.
8. **Add something the source does not have:** your own data, what changes for the reader, the steps.
   A rewritten press release is not news.

## What the texts say

| Claim | Exact words | Source |
|---|---|---|
| Ads need a human pass | "Don't place ads on automatically generated content without manual review or curation." | [Google publisher policies](https://support.google.com/publisherpolicies/answer/11112688) |
| Thin pages, before approval | "Don't place the ad code on auto-generated pages or pages with little to no original content." | [AdSense](https://support.google.com/adsense/answer/81904) |
| Search asks for the same | "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness before publishing." | [Google Search](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) |
| AI itself is allowed | "Appropriate use of AI or automation is not against our guidelines." | [Google Search blog](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content) |
| EU label, in force since 2 Aug 2026 | Text on matters of public interest is labelled as AI-made, unless it had human review and a person or company holds editorial responsibility | [AI Act, art. 50(4)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) |
| An AI checking an AI is not review | "automated review processes or cursory editorial approval without substantive engagement by the human reviewer [...] cannot fulfil the conditions for human review" | [Commission guidelines C/2026/6005, point 135](http://publications.europa.eu/resource/oj/C_202606005) |
| Say who is responsible | "the identity and contact details of the legal person, the natural person or the function with editorial responsibility should be made publicly available on an easily findable location" | same guidelines |

Interpretation, not a quote: Google does not define "manual review". That an AI lead does not count is
our reading of the word, supported by the EU text.

## What newsrooms do

- AP, Reuters, the BBC and Schibsted keep a person at publication; the cheapest check goes first and the
  people who answer for the story go last.
- Newsrooms with no person at publication exist (Reuters Institute, 16 Oct 2026). They are small, they
  publish a charter, and a named founder answers for them.
- Failures worth remembering: a template placeholder printed in a sports story (Gannett, 2023);
  corrections on 41 of 77 AI articles that did have an editor (CNET, 2023); invented authors (Sports
  Illustrated, 2023).

## The smallest setup that works

Collector (code) → writer → checker with exact quotes → **lead** (is it worth it, what do we add, is the
title fair, is the subject sensitive) → one packet to the person: the story, why it matters, three things
to check with the quote beside each → publish → the social post for it.

The lead rejects, asks for at most two rewrites, orders the queue. It never publishes, never edits its
own rules, never touches the ad account. Rejections carry a reason, or it has nothing to learn from.

## Not verified

- Google's position on content reviewed by another AI: no explicit text found.
- Revenue per thousand views for small Romanian trade sites: no source found, so no estimate is given.
