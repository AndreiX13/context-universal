# Canon: Detail pages

> One record opened from a list: a tender, an order, a listing, a client. How to choose the container,
> what comes first, and how to turn an official text into facts without inventing any. Measured and
> read on 28 Dec 2026.

## Panel or page

- **A side panel when people go through many records one after another**, and the list behind it still
  helps them. **A full page when the record has many sections or tabs, or needs its own address.**
  ([saasframe.io](https://www.saasframe.io/md/blog/saas-detail-page-design-examples),
  [saasui.design](https://www.saasui.design/blog/saas-slide-over-drawer-panel-ux-patterns))
- **When both jobs exist, build one component with two modes**, not two screens. The panel carries
  "previous / next", Escape and a link to the full page; the page keeps the open tab, the position in
  the list and the way back, filters included.
- **Moving to the next record keeps the tab open**, so people can compare the same thing across records.
- Keyboard shortcuts never fire while the person is typing, and never assume the event target is an
  element.

## What comes first

- **State, title, the two numbers that decide, the action.** Bring a Trailer puts the amount and the time
  left on one row under the title. Measured there: title 32/38 px on desktop and 22/26 px on phones;
  facts box 300 px beside a 620 px text column.
- **Titles written by others can be very long.** Cap them at three lines, with a control that shows the
  rest. Before the change, one real title filled the whole first phone screen.
- **The facts box holds what changes the decision**, in pairs of label and value. On phones it comes
  before the long text; contact details come last.
- **Never repeat a fact** already in the head of the page inside the tabs.
- **A photograph stays clean**: no dark layer, no text over it apart from a small label. On phones it goes
  under the numbers. A picture of the wrong trade is worse than no picture.
- **When the record is closed**, the countdown becomes the date; the state is already in the label.

## Turning an official text into facts

- **Take the fact from a structured field; show the text under it.** A short list made from fields can be
  checked line by line. A generated summary cannot, and may need a label.
- **Test the field against the text before you trust it.** In 100 notices, a field said "no guarantee" 86
  times, and in 7 of those the text still mentioned one. So "required" is shown, "not required" never is.
- **Show a sum only when the sentence has one sum and is about that subject.** Otherwise say that it is
  required and show the paragraph.
- **Cutting sentences at a full stop breaks on abbreviations** ("no. 2/2017", "art. 178"). Test the cut on
  real texts, in every place that does it: the same bug was fixed on the server and still lived in the page.
- **Missing data is named, with where to find it.** Do not fill the page to look complete.
- **One way to count days.** The list and the detail page use the same function, or they will disagree.
- **What people see, search engines get too**: same facts in the server HTML and in the structured data.

## Checks

- Real records of every kind: long title, many lots, no description, closed, changed deadline.
- Contrast, no sideways scroll at 390 px, and every shortcut pressed in a real browser.
- **Open the record's address directly on the live site**, not only from the list. Client-side navigation hides a route
  the server does not know: the page worked from the list and returned 404 on reload and in a shared link (28 Dec 2026).
- Give every photograph the narrowest category it really shows; the longest matching code wins, and a category without an
  honest picture stays without one.
- **The record must not wait for the lists under it.** Similar items and history scan a whole category and are slow exactly
  when nobody has opened it lately. Load them after the record, and request a list only if the page will show it: measure
  first how often it is fetched and then hidden. Draw the placeholder with the same table, so the page barely moves.

## Before calling it done (added 2026-12-28)

- **Open the record with the least data, not only the richest one.** Every section title must disappear, or be followed by one useful sentence, when its content is empty. A component that returns nothing still leaves the title its parent wrote.
- **Press every button until its result shows.** A button named after a tab ("Upload in Submission") says nothing; name the action ("Upload the documents") and do it in place. Switching tabs and scrolling to a box that loads later fails silently on a slow request.
- **A category photo appears only on categories that say the same thing.** Keep an explicit "no photo" entry for the sub-categories the parent's photo would misrepresent, then count the effect on a few hundred real records.
- **On a phone, a separator after an inline button falls to the start of the next line.** Put the separator and the trailing word inside the same inline element.

## Text taken from an official form (added 2026-12-29)

- **Judge the closed state, not the open one.** Official forms put their own field names first ("List and brief description of selection criteria"), so a box cut at four lines shows the form and hides the requirement. Capture the section as it looks before any click, on at least ten real records.
- **Quote the sentence that carries the number.** Find the sentence with the amount or the period, then the one that defines the key term, and quote both word for word. When there are two requirements (design and works), show both; one alone misleads. When nothing is found, show the criterion name and invent nothing.
- **Move, never drop.** After reordering, check by script that every line of the source is still on the page. In the case behind this note: 392 sections, 0 lines lost.
- **Tune on one set, report on another.** The rule found the sentence in 48 of 50 records used for tuning, and in 61 of 66 records it had never seen, 4 of them weak.
- **A record where the rule finds nothing is worth reading.** Several turned out to be wrong labels upstream, not failures of the rule.
