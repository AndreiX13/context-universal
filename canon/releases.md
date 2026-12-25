# Canon: Releasing a website without breaking open pages

> From two defects and one self-breaking test found on a live React site on 24 and 25 Dec 2026,
> reproduced locally with two real builds before the fix. Applies to any site whose files carry a
> hash in the name (`index-AbC123.js`). Tested with Vite only.

## The minute after a release

- **The trap.** A release deletes the old hashed files. A page prepared from a cached `index.html`
  (server cache, CDN, an open tab) still asks for the old script, gets a 404 and stays without an
  application: the text shows, the menu and the buttons are dead.
- **Best case: keep the old files** for at least one release. When the host deletes them, the server
  answers for them.
- **Answering for a missing hashed file:** refresh the cached `index.html` at once, then, only for the
  entry script and stylesheet the server remembers serving, answer with a pointer to the new file
  (`import "/assets/index-NEW.js";` or `@import url("…css");`). The first form needs a page that
  loads the script with `type="module"`. Limit the forced refreshes (one every
  2 seconds is enough) and the list of remembered files.
- **Never guess.** A hashed file the server does not remember stays a 404. An arbitrary path must not
  receive code.
- **A 404 on a hashed file is `Cache-Control: no-store`.** With `max-age`, the browser remembers
  "missing" and the page stays broken after the server has recovered.
- **Hashes are case-sensitive.** Match on the raw path, before any lower-casing of URLs.
- **No automatic reload loops.** A page that reloads itself loses what the visitor was typing.
- **Know the limit:** a list kept in memory is empty after the server restarts.

## Checking a release

- **Compare the live commit** (`/health`) and the hash of the live script with what was merged.
- **Check twice:** right away, and again after about ten minutes, when the caches have turned over.
- **Simulate the release with two real builds,** the old and the new, and compare the old server with
  the fixed one. Clear the browser cache between runs; a remembered 404 makes both look the same.
- **A restart interrupts what is running.** Before a release, check that no mass email or import is
  in progress.

## Tests that break on their own

- **A test with a fixed date and the real clock has an expiry date.** "Older than 120 days" turns red
  120 days after the example, on a day when nobody changed anything.
- **Freeze the clock** in every test that compares dates (`vi.useFakeTimers({ now, toFake: ['Date'] })`).
- **Find them ahead of time:** run the whole suite with the clock moved forward 60 and 200 days.
