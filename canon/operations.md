# Canon: Running a small product like a large firm

> Owner, 29 Dec 2026: "Platforma trebuie să se comporte ca o platformă a unei firme cu 1.000 de angajați. Totul
> trebuie să fie profesional" (the platform has to behave like that of a 1,000-person company). Applies to any
> online product with paying customers. Release mechanics: [`releases.md`](releases.md). Legal pages and claims:
> [`honesty.md`](honesty.md).

## The idea

Large firms feel professional because they are **predictable**, not because they have more features. An answer
arrives when promised, a release stops when a test fails, the customer can see whether the service is up, and the
paper a big client asks for already exists. A team of one or two can do all of it.

**Behave like, never pretend to be.** No invented teams, no round-the-clock support nobody staffs, no uptime
percentage nobody measures.

## The rules

1. **One response time, the same everywhere, and something that watches it.** Count working hours, promise a first
   answer rather than a fix, and keep the internal target tighter than the public one. A promise without a check that
   lists overdue messages is a wish. PostHog publishes 72, 48, 24 and 8 hours by plan, Monday to Friday, and says
   plainly that it offers no weekend support [1].
2. **"Could not check" is never reported as "nothing found".** A check that swallows its own error reassures exactly
   when it should warn. Give the failure its own state and its own text, then test it by breaking the query.
3. **A green build says how many tests it skipped.** Tests that need a database, a key or a package are often skipped
   in CI without anyone noticing. Read the skipped count, run those tests on a schedule, and look at the oldest one.
4. **The release waits for the tests.** GOV.UK: automate testing, and do not move a version on before it was tested
   at an earlier stage [2]. Prove it with two timestamps: when the version went live and when its tests ended. On
   Render, "After CI Checks Pass" deploys only if all checks pass, and does not deploy if it finds none [3]. If the CI
   minutes run out, automatic releases stop too: know the manual path first.
5. **Something outside your own hosting checks that you are up.** External checks keep working when the
   infrastructure goes down [4]. Pair them with a public status page.
   If a monitor already exists, read the address it watches. One pointed at the host's own address misses a CDN
   failure, and one pointed at a liveness path stays green while the database is down.
6. **The outage message is written before the outage.** Acknowledge early, state the impact, promise the next update
   and keep that rhythm [5]. Keep a separate text for "our supplier is down".
7. **Decide in advance what gets a written review:** visible downtime, any data loss, a rollback, a monitoring
   failure. Causes, not culprits [6].
8. **A silent paying customer is a call this week.** Compare an account with its own past, not with others [7]. With
   a handful of customers, one signal is enough; scores with weights are for hundreds.
9. **Papers a larger client asks for exist before the request:** the data processing agreement, the list of
   subprocessors, a security page that states only what is true.
10. **Accessibility is measured, and an exemption is read in the law itself.** In Romania, Law 232/2022, art. 4 (5)
    exempts service microenterprises from the requirements "in paragraph (3)", and paragraph (3) is about urban and
    regional transport [8]. Guides online present it as a general exemption. Ask a lawyer before relying on it.
11. **Someone else could run it for two weeks.** Two pages: who has access to what, and what to do when the owner is
    away. Each person keeps a local copy, in case the online one is unreachable [4].
12. **Error pages belong to the product:** the 404 and the "too many requests" page speak the customer's language.

## When a server runs out of memory (measured 2 Jan 2027, our own incident)

1. **Read two weeks of the memory graph, not the last hour.** Frequent deploys restart the process and hide slow growth.
   Ours only showed once nothing had been deployed for two days.
2. **Separate the slope from the jump.** The slope is a cache without a limit; the jump is one job. They add up, and
   the last job in line gets blamed.
3. **Match the minute of the jump with the log.** The last line printed before the crash, and the success line that is
   missing, name the job. Then check what that job was supposed to leave behind: here, two nightly backups were missing.
4. **"It streams" is a claim to measure.** On Node 24.24.0, `fetch` with a stream as body kept the whole file in memory
   (597 of 600 MB alive after garbage collection). `https.request` with `pipeline` kept 14 MB.
5. **Limit caches in bytes, not in keys.** One value can be 8 MB. A key that contains a moving cursor never gets reused,
   so old entries stay until restart.
6. **The test measures live memory after garbage collection,** on the real function, and must fail on the old code.

## How to audit a product against this bar

1. Measure before reading opinions: load times, automated accessibility on phone and desktop, keyboard, forms, error
   pages, release timestamps, failed and skipped tests.
2. For every "missing" item, write down the search that was made in the code and in the notes. In our first audit, 3
   of 20 proposals already existed, fully or in part.
3. Run the tests CI skips. Separate timeouts on a busy machine from real failures by repeating them in small groups.
4. End with one ordered list: what, why, size, what the owner has to do. Add a list of what is *not* proposed.

## Sources, read 29 Dec 2026

1. PostHog Handbook, Customer support: https://posthog.com/handbook/support/customer-support
2. GOV.UK Service Manual, Deploying software regularly: https://www.gov.uk/service-manual/technology/deploying-software-regularly
3. Render, Deploys: https://render.com/docs/deploys
4. GOV.UK Service Manual, Monitoring the status of your service: https://www.gov.uk/service-manual/technology/monitoring-the-status-of-your-service
5. Atlassian Statuspage, Incident communication tips: https://support.atlassian.com/statuspage/docs/incident-communication-tips
6. Google SRE Book, Postmortem Culture: https://sre.google/sre-book/postmortem-culture/ ; the tighter internal target in rule 1: https://sre.google/sre-book/service-level-objectives/
7. PostHog Handbook, Health tracking: https://posthog.com/handbook/cs-and-onboarding/health-tracking
8. Law 232/2022, official portal: https://legislatie.just.ro/Public/DetaliiDocument/257778
