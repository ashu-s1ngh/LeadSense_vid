# LeadSense walkthrough and lessons

A guide to how the project works, why it is built this way, and what was learned while working on it. Updated with every task. Dated history is in `PROJECT_JOURNAL.md`; open work is in `TODO_CHECKLIST.md`.

Last updated: 2026-11-28, checkout `leadsense-video-next` (product video: V1.14 done, the last headline says where the product runs and is no longer the tagline, the end card has no verb, the address stands a little longer; text animatic v0.8). Before that: 2026-11-28, checkout `leadsense-video-next` (product video: V1.19 done, the film's line draws the outline of the dashboard window, the fixed chart is out of the film, and the film waits for one product fix fewer). Before that: 2026-11-28, checkout `leadsense-video-work` (product video: V1.18 done, six pictures that showed more than the product does are decided: two dropped, one redrawn, two kept, the chart split off). Before that: 2026-11-28, checkout `leadsense-video-work` (product video: V1.17 done, the plan's list of claims says what the product does today and which product items the film waits for). Before that: 2026-11-28, checkout `leadsense-video-work` (product video: V1.16 done, lines fade out instead of popping and no frame before the end card is empty). Before that: 2026-11-28, checkout `leadsense-video-work` (product video: V1.13 done, the caption over the dashboard says what the viewer gets). Before that: 2026-11-28, checkout `leadsense-video-work` (product video: V1.12 done, the film's first line no longer promises paid work). Before that: 2026-11-28, checkout `leadsense-video-dev` (product video: the owner handed the design decisions to the agent; review by a subagent and tests planned as items; V1.6 done, a line that replaces another now pushes it out; V1.8 done, the video's timing file has tests; V1.7 done, headlines break between phrases; V1.9 done, two subagents reviewed the text animatic; V1.10 done, the plan's rules and tables agree with the script). Before that: 2026-11-28, checkout `leadsense-video-alt` (product video: text animatic made, item V1.4; second round of research written into the plan and the todo list). Before that: 2026-11-27, checkout `leadsense-video` (product video: project set up, whole production planned in `saas-video/PRODUCTION_PLAN.md`). Before that: eighth pass (base commit `9819002`; test harness, S1, S14, S2, S3, S5 and S6 done; independent test run merged in).

## 1. What LeadSense does

It looks for open GitHub issues that mention a keyword, gives each one a "comfort score" from the owner's skill levels, stores them in SQLite, and shows them on a dashboard.

```text
         every 60 minutes (setting)              button on the dashboard
APScheduler ───────────────► auto_sync_github_gigs      POST /leads/sync
                                     │                         │
                                     ▼                         ▼
                         GitHubProvider.fetch_leads(keyword)  (aiohttp → api.github.com/search/issues)
                                     │
                                     ▼
                         ProgressionEngine.calculate_score(tech_stack)
                                     │
                                     ▼
                         Lead rows in SQLite (async SQLAlchemy, unique url)
                                     │
                                     ▼
                         GET /leads/  ──►  frontend/index.html (fetch, table, chart)
```

## 2. File map

| File | Job |
|---|---|
| `app/main.py` | Builds the FastAPI app, the CORS allow-list, the write check for foreign origins, `build_scheduler()` and the lifespan that starts and stops the scheduler. Routes `/` and `/health`. |
| `app/api/leads.py` | `POST /leads/` (manual create), `GET /leads/` (list, newest first), `POST /leads/sync` (fetch from GitHub now; 422 for a bad keyword, 429 or 502 with a fixed sentence when GitHub fails). |
| `app/core/config.py` | `Settings` (pydantic-settings, reads `.env`): `PROJECT_NAME`, `Database_URL`, `CORS_ORIGINS` (validated allow-list), `SYNC_INTERVAL_MINUTES` (floor 5), `SCHEDULER_ENABLED`, `DB_ECHO`. |
| `app/db/base.py`, `models.py`, `session.py` | Declarative base, the `Lead` table, the async engine, the `get_db` dependency. |
| `app/schemas/lead.py` | `LeadCreate` (input) and `LeadResponse` (output). |
| `app/services/github.py` | `GitHubProvider.fetch_leads`: checks the keyword (`KEYWORD_PATTERN`), sends one search request, maps items to `LeadCreate`. Raises `RateLimitError` or `ProviderError` on failure. |
| `app/services/scorer.py` | `ProgressionEngine`: skill table and `calculate_score`. |
| `app/services/automation.py` | The scheduled job: same flow as the sync route, with its own session. |
| `alembic/` | Migrations: `9a07757368b9` creates `leads`, `26fbbbaef957` adds `author`. |
| `frontend/index.html` | Single-page dashboard: Tailwind (CDN), vanilla JS, calls `http://127.0.0.1:8000`. |
| `temp.py` | Scratch script for Hacker News. Not part of the app. |
| `tests/conftest.py` | Test harness: network guard, in-memory database, API client, fake GitHub. |
| `tests/test_smoke.py` | 9 smoke tests for the harness and the main paths. |
| `tests/test_security.py` | One short test per security defence (S1, S14, S2, S3, S5, S6 so far). |
| `pytest.ini`, `requirements-dev.txt` | Test settings and test-only dependencies. |
| `saas-video/` | The product video as a Remotion (React) project, separate from the app. `PRODUCTION_PLAN.md` is the plan, `TODO.md` the work list and `HOW_TO_PLAY.md` the guide to watching it; `src/scenes/` has one file per scene; `src/timeline.ts` holds the beat lengths and the script lines with their frames; `src/TextAnimatic.tsx` shows those lines alone on the 45 s timeline; `.agents/skills/` holds the agent skills used to write it. |

## 3. Architectural decisions already in the code, with their trade-offs

- **FastAPI with async SQLAlchemy and `aiosqlite`.** One event loop serves requests, the GitHub call and the scheduler, so a slow GitHub response does not block the API. Cost: everything touching the database must be `async`, tests need an async-aware setup, and SQLite still allows only one writer at a time.
- **SQLite file database.** No server to run, fits a personal tool. Cost: weak type enforcement (`String(255)` is not enforced), one writer, in-memory databases need `StaticPool` to be shared between connections in tests.
- **Engine created at import time** (`app/db/session.py`). Simple. Cost: settings must be in place before the first `import app`, which is why tests must set the database URL at the very top of `conftest.py`.
- **Scheduler inside the web process** (APScheduler in the lifespan). No extra worker to run. Cost: every server process runs its own copy of the job (so `--workers 2` doubles the GitHub calls), and tests must avoid starting the lifespan.
- **Uniqueness by URL** (unique index plus a "select first" check). Simple and good enough for one process. Cost: the check-then-insert is not atomic, and repeats inside one batch are not caught by the check.
- **Alembic for schema changes.** History of the table is reviewable. Cost: every model change needs a migration; nothing checks today that models and migrations agree.
- **Static dashboard, separate from the API.** Can be opened without a build step. Cost: needs CORS, and opening it from `file://` gives the origin `null`, which is why CORS was set to `*`.

### Decisions made during this work

- **Who may call the API from a browser (S1, S14).** One setting, `CORS_ORIGINS`, is the single list of trusted pages. It is used twice: `CORSMiddleware` decides who may *read* answers, and `reject_foreign_origin_writes` decides who may *send* writes. Wildcards and `null` are refused at start-up. Requests with no `Origin` header (curl, scripts, the scheduled job) are not affected. Cost: the dashboard can no longer be opened from disk; it is served on port 5500.

- **What a client is told when GitHub fails (S2).** Two fixed sentences: 429 "GitHub rate limit reached. Try again later." and 502 "Could not fetch leads from GitHub." The real error is written to the server log. The route catches every exception, so nothing unexpected can reach a client.
- **What may be searched for (S3).** One allow-list pattern, `KEYWORD_PATTERN`, kept next to the code that builds the GitHub query. It is checked at the route (422) and again inside the provider (`ValueError`), so the scheduled job and future callers are covered. Cost: unusual keywords are refused until the pattern is widened.

- **How often GitHub is called in the background (S5).** `SYNC_INTERVAL_MINUTES`, default 60, never below 5. One run at a time, missed runs merged, first run one interval after start-up. `SCHEDULER_ENABLED=false` runs the API with no background calls. Cost: no automatic fetch right after start-up; the dashboard button does that.
- **SQL logging (S6).** Off by default, `DB_ECHO=true` turns it on for debugging.

```text
browser request
   |
   v
reject_foreign_origin_writes   POST/PUT/... with an Origin not on the list -> 403
   |
   v
CORSMiddleware                 adds allow-origin only for listed origins; preflight 400 for others
   |
   v
routes
```

## 4. What the audit found (2026-11-27)

Confirmed by running the app offline against an in-memory database with GitHub mocked:

1. **The sync button is broken.** The route passes `score=` to `Lead`, the column is `comfort_score`. Any new lead gives a 500. The scheduled job has its own copy of the same loop without the typo, so background sync works. Two copies of one rule drifted apart.
2. **All leads share one timestamp.** `default=datetime.now(timezone.utc)` runs once when the module is imported. A default must be a function to be called per row.
3. **Scores are sums.** Three known skills gave 12 on a scale described as 0 to 5.
4. **Manual leads are never scored**, and a repeated URL gives a 500 instead of a clear 409.
5. **CORS trusts every origin with credentials**, and internal exception text is sent to clients.
6. **`echo=True`** prints every SQL statement and value.

Seen in the code, not yet run: 30-second scheduler interval left from testing, no timeout or rate-limit handling in the GitHub client, unvalidated `keyword`, UTF-16 `requirements.txt` with many unused pins.

A second probe added: a 2 MB lead with 5,000 tags is stored, an empty title is accepted, any `Host` header is accepted, `/docs` and `/openapi.json` are open, and responses carry no security headers.

What is already good: the dashboard escapes every value before writing HTML, external links use `noopener noreferrer`, `.gitignore` covers env files, databases and keys, the git history holds no secrets, unknown input fields (`id`, `comfort_score`) are ignored, `javascript:` URLs are rejected, and a JSON body sent as `text/plain` is refused.

### Independent test (2026-11-27, seventh pass)

A separate agent that had not seen these docs tested the project and reported 25 findings; the new ones were re-run before being accepted. The security defences built so far held. The main gaps it found:

1. **One long non-ASCII URL takes the lead list down for good** (S34). Input is checked before encoding, the stored value is longer, and the response checks again.
2. **The sync button is still broken, and no test covers it** (B1). The suite was green the whole time.
3. **The test database was configured differently from the real one** (1.3), hiding a failure when GitHub repeats a URL in one batch (B2).
4. **The dashboard shows invented data**: a fixed chart, static "Live sync" and "Engine active" badges, a "/ 10" score scale (Q13, B5), and a "Top stack" card that breaks on tags named like built-in object members (Q12).
5. Smaller ones: no upper limit on the sync interval (B12), `%` in the database URL breaks Alembic (B13), the origin list accepts values that can never match (S35).

## 5. Threat model (first version, for the owner to review: checklist S30)

**What is worth protecting**
- The lead list (integrity: no junk or hostile rows; availability: the table stays usable).
- The GitHub quota and, later, the GitHub token and the Discord webhook URL.
- The owner's machine and browser session, since the API runs on `127.0.0.1` next to everything else.

**Who can attack, and how**

| Attacker | Way in | Today | Checklist |
|---|---|---|---|
| A web page open in the owner's browser | Calls `http://127.0.0.1:8000` from script | Closed by S1 and S14 (2026-11-27): cannot read answers, writes get 403. Before: could read all leads, add leads, trigger sync | S1, S14 done; S10 open |
| A hostile site using DNS rebinding | Makes its own name point to `127.0.0.1` | Works, any `Host` is accepted | S10 |
| A stranger writing a GitHub issue | Title, login and URL are stored and shown | Escaped on the dashboard; no length or shape checks; one odd item blocks the whole sync; one long non-ASCII URL takes the lead list down; would reach Discord later | S34, S15, S24, S26 |
| Anyone on the network, if the server is started with `--host 0.0.0.0` | Direct HTTP | Full read and write, no login | S17, S12 |
| A compromised package or CDN | Code runs in the app or in the dashboard | 70 pinned packages, most unused; Tailwind loaded from a CDN | S21, S22, S13, S23 |
| Another user on the same machine | Reads the database file or the console log | Default file permissions. SQL is no longer echoed (S6 done) | S25 |
| The owner's own mistakes | Token pasted into code, leftover test values | `.gitignore` helps; no scan. The 30-second interval is fixed and a floor of 5 minutes now stops a repeat (S5 done) | S19, S32 |

**Why the order in the checklist**
1. First close what a web page can do today without the owner noticing (S1, S14), and what leaks (S2, S6).
2. Then limit what any caller can send or cause (S3, S7, S16, S9, S11) and make the GitHub client safe (S4, S15).
3. Then reduce the amount of third-party code (S21, S22, S13, S23).
4. Login (S12) is the strongest single defence but is on hold by the owner's choice, so the server must stay on `127.0.0.1` until then.

**Out of scope for now:** multi-user accounts, encryption of the database file, attacks needing local admin rights.

## 6. Lessons so far

- **A value written as `default=f()` is computed once; `default=f` is computed per row.** This applies to SQLAlchemy columns, Pydantic fields and Python function arguments alike. The same family of bug is `default=[]`, one list shared by everything.
- **Duplicate logic hides bugs.** The job worked, so the project looked healthy, while the route copy was broken. One shared function plus one test for each caller removes the whole class.
- **A keyword argument typo on an ORM model fails only at run time.** No test meant nobody saw it. A single route test with a fake GitHub would have caught it.
- **A config typo can pass silently.** `from_attribute` (missing `s`) is ignored by Pydantic; the code only works because FastAPI turns that option on itself.
- **`allow_origins=["*"]` with `allow_credentials=True` is not "open for development".** Starlette answers by echoing the caller's origin, so every site gets full access.
- **Never return `str(e)` to a client.** Log it, send a fixed sentence.
- **Leftover test values ship.** `minutes=0.5` had a comment to change it later. A setting with a safe default cannot be forgotten this way.
- **Testing an app with a scheduler and an import-time engine:** set the database URL before importing the app, use an in-memory SQLite engine with `StaticPool`, override `get_db`, and create `TestClient(app)` without `with` so the lifespan (and scheduler) never run. Block `socket.socket.connect` so a missed mock fails loudly instead of calling the internet.
- **Keeping everything inside the repo takes explicit settings:** `TMPDIR`, pip's cache and config, pytest's cache and Python's bytecode all default to other places or leave files behind.
- **A script outside the repo root needs `PYTHONPATH`.** The probe in `.venv/tmp` could not import `app` until the root was put on the path.
- **Uncommitted work is fragile.** Earlier work on this project lived only in one folder's working tree and is absent from this checkout. Small commits after each finished item would have carried it over.
- **CORS is not a firewall.** It decides who may read an answer, not who may send a request. A request with no body and no special header (`POST /leads/sync`) is sent by the browser from any page. Stopping it needs a server-side check of the `Origin` header, or a login.
- **A local server is not private.** Every page in the browser can reach `127.0.0.1`, and DNS rebinding can make a hostile site look same-origin unless the `Host` header is checked.
- **Data fetched from an API is still user input.** Issue titles and logins are written by strangers. Validate them like a form field, and think about every place they travel to later (HTML, logs, chat messages).
- **Check what the framework already does before adding a defence.** The probe showed that unknown fields are dropped, `javascript:` URLs are refused and wrong content types are rejected. Those need a test to keep them, not new code.
- **Plan the security of a feature with the feature.** The Discord, provider and desktop items each have a gate item written before any code exists.
- **Look for lost work inside git first.** Branches, stash, worktrees and the remote can all be checked without leaving the repository. `git log --all` also includes tool snapshot refs, which can show working-tree text that was never committed.
- **A long list needs an order.** 62 open items are only useful with a stated order and small, self-contained entries; otherwise the list itself becomes the obstacle.

- **A network guard must cover DNS, not only connections.** An unmocked HTTP call looks up the host name first. Blocking only `connect` would still let that lookup leave the machine.
- **"Block everything" can break the test runner itself.** asyncio on Windows uses a loopback connection internally. The guard therefore blocks everything except loopback.
- **Test the test tools.** The guard has its own test, and it was checked by switching the guard off and watching that test fail. A guard nobody has seen fail proves nothing.
- **One fake that records its use is enough.** A single small class stands in for both the HTTP session and its response, and keeps the arguments it was given, so later tests can check timeouts and headers without new machinery.
- **Strict settings cut both ways.** pydantic-settings refuses unknown keys in `.env`. That catches typos, but one stray key stops the app at import.

- **The origin `null` is not "nobody".** Pages opened from disk and sandboxed frames on any website all send `Origin: null`. Allowing it to make `file://` work would allow far more than the one local file.
- **Do not trust `Host` to prove same-origin.** In a DNS-rebinding attack the attacker controls both `Origin` and `Host`, so comparing them proves nothing. Compare against a fixed list.
- **Lists in environment variables need care.** pydantic-settings expects JSON for a list field. `NoDecode` plus a small validator gives the plain comma-separated form people actually type.
- **Fail at start-up, not at request time.** A bad `CORS_ORIGINS` stops the app with a clear sentence. A security setting that is silently ignored is worse than a crash.
- **A mutation check can lie.** `if False and a or b` still runs `b`. After mutating, confirm that every test meant to fail did fail.
- **Security fixes can change how the product is used.** Closing CORS ended "open the HTML file". The README was changed in the same step, so the instructions never describe something that no longer works.

- **Allow what is known to be safe instead of escaping what is known to be dangerous.** The keyword rule lists the permitted characters. There is no quote or colon to escape, so there is no escaping bug to make.
- **Validate at the edge and again at the point of use.** The edge check gives a good error message; the inner check protects callers that never pass the edge (the scheduled job). One shared constant keeps them equal.
- **Regex details matter for security.** Python's `$` matches before a final newline, so use `fullmatch`. Pydantic's engine has no lookahead, so the "not blank" rule was written as a first-character class.
- **Status codes are part of the design.** 502 for "the service behind me failed" and 429 for "wait" let a client react correctly without reading any text.
- **Make test doubles behave like the real thing where it matters.** Real HTTP headers ignore case; a plain dict in the fake would have passed tests that fail against GitHub.
- **Two layers show their value in mutation runs.** With the route check removed, the provider check still stopped every bad keyword. Defence in depth is visible, not just claimed.

- **Turn a "remember to change this" comment into a rule the program enforces.** The 30-second interval had a comment asking for 60. A setting with a safe default and a floor cannot be forgotten.
- **Think about restarts when choosing "run at start-up".** With auto-reload, start-up happens on every file save. A job that runs at start-up would call GitHub each time.
- **Pull construction out of start-up code to make it testable.** `build_scheduler()` returns an object that can be inspected without running it. No sleeping, no clocks.
- **Test what ships, not what the test environment sets.** The `defaults` fixture removes every environment value before building `Settings`, so a test fails when a shipped default becomes unsafe.
- **Limits inside one process do not hold across processes.** `max_instances=1` cannot see a second worker's scheduler.
- **Keep debugging aids, but off.** SQL echo is one setting away, instead of deleted or always on.

- **Get someone who has not seen your notes to test the work.** The independent tester found a critical bug that two audits by the author missed, and a flaw in the test harness itself. Hiding the notes cost some repeated findings and was worth it.
- **Check a reviewer's report before acting on it.** Every new finding was re-run here first. All held this time; the habit is what matters.
- **A green suite only proves what the tests ask.** 55 tests passed with the main feature broken, because every test was about a defence or the harness. Each documented feature needs at least one test that uses it the way a user does.
- **Test doubles must be configured like the real thing.** The test session used default options, the real one `autoflush=False`. Build both from one shared set of options, so they cannot drift.
- **What goes in must be able to come out.** Input was validated in one form (before encoding) and output in another (after). Validate the exact value that will be stored, and never let reading stored data fail on a rule that writing did not enforce.
- **One bad record should cost one record.** A single bad row made the whole list fail; a single bad GitHub item made the whole batch fail. Skip and count the bad one.
- **Limits need both ends.** The sync interval had a floor but no ceiling, and a huge value crashed start-up in another library.
- **Do not use a plain object as a counter for outside data in JavaScript.** Keys such as `constructor` already exist on it. Use a `Map`.
- **Placeholder UI becomes a bug when it looks real.** A fixed chart and "Live sync" badge tell the user something that is not true.

- **When merging a review, map every finding to an item.** The first merge covered each headline but missed eight sub-points. A table "finding → checklist item" makes gaps visible and lets anyone check the claim "everything is in".
- **End a work session by checking what is still running.** Background tasks, helper agents, servers and open ports were listed and found clean. Processes that belong to other projects were identified and left alone; never stop a process before knowing whose it is.
- **A health check must test what the app needs.** "Can I reach the database" passes on an empty database; "can I read the table I serve" does not.

### Lessons from the product video (2026-11-27)

- **A coding agent makes video by writing code.** There is no video generator inside. Remotion turns React components into frames; the agent's job is the code, the timing and looking at rendered frames.
- **In a rendered video, time is the frame number.** CSS transitions and `@keyframes` run on the browser clock, which the renderer does not follow, so they come out wrong. Every value is computed from `useCurrentFrame()` with `interpolate()`.
- **A skill from the internet is code you are about to trust.** The official skills were installed as they are. The third-party pack wanted its own script to run before every build, so only its text was kept, as reading.
- **Point `HOME`, `TMPDIR` and the npm cache inside the repo** before running `npx`. That keeps the "stay in the repo" rule true for tools that like to write to the home folder.
- **Look at frames, not at code, to judge motion.** Both faults in the first scene (off-centre lockup, ring crossing the text) were invisible in the source and obvious in a still.
- **Take the look from the product.** Colours, fonts, logo and wording copied from the dashboard make the video feel like the same thing, and avoid inventing claims.
- **The video found a product inconsistency.** The README says the score is out of 5; the dashboard prints "/ 10" and has a "Score 7+" filter (owner decision D1; already in the checklist under B5).

### Lessons from planning the video (2026-11-27)

- **A video is decided on paper.** Brief, script, look, timing: each is approved before the next starts, because a word costs a minute to change in a document and a rebuilt scene once it moves. The plan has five such gates.
- **Write the on-screen words first and count them.** About 50 words fit in 45 seconds when the viewer must also watch the picture. A narrated script would hold twice as many.
- **Look for the idea inside the product.** The logo, the tagline and the chart already shared one shape, a line. Following it gave the concept and every transition.
- **A claims register is a test suite for marketing.** Listing each statement with its source showed that the main one (score 0 to 5) is true of the design but not yet of the code. Without the list it would have shipped.
- **Keep one list per subject.** Two todo lists for the same work drift apart. The root checklist points to the video's list and carries only the counts.
- **Plan the other formats before building.** A layout with the picture on top and the caption below can be re-cut to square or vertical; a layout designed only for wide screens has to be rebuilt.

### Lessons from checking the video (2026-11-27)

- **A clamped `interpolate` holds its first value before the range starts.** `[36, 60] → [0.55, 0]` is 0.55 at frame 0. An element that should be invisible until its cue needs a keyframe that says so: `[33, 34.5, 54] → [0, 0.55, 0]`.
- **Always look at frame 0 and at the frames where two animations meet.** Both code faults were there, and none of the first frames picked for viewing (20, 40, 50, 119) showed them.
- **A rule that cannot be measured will be broken by its author.** "Readable for 0.4 s per word" sounded fine and five beats failed it. "2 frames per character from the last word landing" can be checked by a ten-line script.
- **Read the exit code, not the tail of the output.** `npm run lint | tail -1` always succeeds.
- **Lint is not formatting.** The template's `lint` script runs ESLint and `tsc` only; Prettier has to be run on its own.
- **Images can be measured without an image library.** A PNG is zlib plus five row filters; forty lines of Python gave the exact pixel column where the wordmark ends.

### Lessons from the second check and the working method (2026-11-27)

- **A check done by hand twice should become a command.** The plan's arithmetic was verified by throw-away scripts in two sessions. `npm run check` now does it in a second, every time, and the plan cannot drift from itself unnoticed.
- **Motion faults live between frames.** A lull of half a second was invisible in every single frame and obvious on a strip of thirty. Review motion as a strip, and let a script count empty and frozen frames.
- **Check the order of decisions, not only their content.** The sound decision was due after the timing lock, although the track's tempo sets the timing. A plan can be right in every number and wrong in its sequence.
- **Try the riskiest technique first, in miniature.** Everything in this film depends on objects matching across cuts. A small test before the real scenes costs one step; finding out at assembly would cost several.
- **Make the cheapest possible version before each approval.** Words on a timeline with no pictures are enough to judge pace, and cost one step instead of fifteen.
- **When a tool lacks a feature, the project can often provide it.** No tiling filter in the bundled ffmpeg: a composition that freezes thirty frames in a grid does the same job and uses the film's own code.
- **A `<Still>` is one frame long.** Anything timed inside it is cut off at frame 1. A review sheet that shows other frames must be a composition as long as the film.
- **Test the tests.** Seven deliberate errors were put into the plan to see the check fail on each.

### Lessons from the text animatic (2026-11-28)

What was built: `saas-video/src/timeline.ts` (seven beats, twelve script lines, each with four frames: entrance starts, last word landed, starts to leave, gone) and `saas-video/src/TextAnimatic.tsx`, which draws nothing but those lines, in the real type sizes and positions, on the ink or canvas background of each beat.

- **Decision: timing is data, the film reads it.** The animatic has no timing of its own. Every frame number sits in `timeline.ts`, copied from the plan's tables, and the component is one function of the frame number. The later animatic and the beats can read the same file, so the words cannot drift between versions. Trade-off: the plan and the file now say the same thing twice until item V3.1 makes `npm run check` compare them; this time a throw-away script did it.
- **Decision: one array for the checked lines, a second for the rest.** `LINES` is exactly the twelve rows of the reading-time table, in order, so a check can compare row by row. The wordmark and tagline of the end card are on screen but are not rows of that table; they live in `END_CARD_LINES`.
- **A hold can be proved from pixels.** With no picture, a held line gives identical frames. The frame check's list of frozen stretches therefore showed, for eleven of twelve lines, a run that starts on the "readable from" frame and ends on the "until" frame, to the frame. A report written to find faults turned out to be a measuring tool.
- **A slow-out exit and a fast-in entrance are both bright in the middle.** The leaving line uses an easing that starts slowly; the arriving one an easing that starts fast. Overlap them in the same place and for a few frames both are near full strength: at the beat 2 swap two headlines sit on top of each other. The table of frames could not show this; the first render did. A swap in one place needs a gap or a move apart, not only an overlap in time.
- **Stand-ins can add faults of their own.** The first version let the end card's wordmark arrive while the headline was leaving, which put the two on top of each other for eight frames. That mess belonged to the animatic, not to the plan, so it was fixed there (the lock-up now arrives as the headline is gone) and the plan's own overlap was written down for the owner instead of being quietly changed.
- **Node runs TypeScript files directly now.** `await import("src/timeline.ts")` works in Node 26 as long as the file has only types to strip (no enums). A check script can read the film's own numbers without a build step.
- **Git-ignored outputs do not travel.** This checkout had the code but no `node_modules`, no `.venv` and no rendered files, because all three are ignored. The first step of any fresh checkout is the setup in section 8; the review cut is made again with one command.
- **A review ends in verdicts, and each verdict names its work.** The first report of the animatic was prose: what was built, what was found. The second pass turned it into a table in the video's todo list: one row per line, measured (frames held against frames needed, where the text sits in pixels), a pass or a fail, and the item that deals with it. Three fails became one new item; six notes went onto items that already existed. Nothing found is left only in a journal.
- **Measure the frame, do not estimate the font.** Whether a headline fits was first guessed from character counts. A forty-line PNG reader gave the real edges: the widest row ends 43 px inside the margin. The same numbers showed that square and vertical versions cannot reuse the master's line breaks.
- **Zero spare is a finding too.** Five of twelve lines pass the reading rule with no frame left over. They pass, and they are where the next change will break something.
- **A guide for a viewer is not a README for a builder.** `HOW_TO_PLAY.md` starts from "I have a file" and only then explains how to make one. The rendered file is git-ignored, so the guide has to say so and give the one command.
- **A corner label and a corner badge collide.** On the contact sheet the frame number covers the beat name in the same corner. Harmless here (the number says which beat it is), worth remembering before putting anything that matters top left.

### Lessons from the second round of research (2026-11-28)

What was done: eighteen sources read (papers, the WCAG standard, two practitioner guides), seventeen findings written into section 3 of the video plan, each with what it means for this film and the todo item that acts on it.

- **Research answers a neighbouring question.** No paper studies 45-second product films. The useful ones study subtitles, charts that change, interfaces and television advertising. Every finding in the plan therefore has two parts: what the study found, and what is carried over. The second part is a judgement, and the plan says so.
- **Say how much of a source was read.** Five were read in full, six by abstract, five only as lines in search results, two through another paper. The source list says which. A finding known from one sentence should not carry a rebuilt beat.
- **Research found what the checks could not.** The storyboard passed 395 automatic checks and a frame-by-frame review. Reading about what pulls the eye showed that in two beats the caption swaps at the exact moment of the action it describes, so a viewer reads while the thing happens. The numbers were all right; the question "where is the viewer looking?" had never been asked.
- **A rule that fits the frame is not a rule for the reader.** The headline breaks were chosen so that the rows fit. An eye-tracking study says viewers want the break between phrases. Two of three breaks leave a verb hanging and the third cuts a compound in half.
- **Findings that change nothing are still worth a row.** The reading rule (15 characters a second) and the choice of no voice-over are both supported. Writing that down stops the same question from being opened again.
- **Advice can be read and declined.** "Feature people" and "brand from the first second" come from a company that sells advertising. The first was not adopted, with the reason; the second became an owner decision with two stills to compare, not a change.
- **Turn findings into work in three sizes.** A new item where there is real new work (five). A note on an existing item where the work already has a home (seventeen). A check line in the quality list so the finding is tested at the end (eight). Nothing was changed in the storyboard itself: that is what the new items are for, and the rule is plan first.
- **A page that would not load is a fact to record.** Two publisher pages timed out. The finding from one of them rests on a single sentence, and the source list says so.

### Lessons from handing over the design (2026-11-28)

What was done: the owner said design is not their thing and asked for fixes, a review by a subagent and tests, in small steps. The plan and the video list were changed (plan v1.4, decision O12, six new items); nothing was built.

- **"Not my thing" is an answer to a decision nobody had written down.** The plan had eleven decisions and all of them assumed the owner would answer. The twelfth, who answers, was missing. Writing it as O12 with the owner's own words makes the hand-over a recorded fact, not a habit that crept in.
- **Hand over the kind, not the list.** Design went to the agent. Rights (whose music), facts (the address), scope (extra versions) and acts in the owner's name (commits, publishing) did not, although nobody said so. A broad sentence should be read by what it is about.
- **Take away an approver, add a reviewer.** The owner's look at each cut was the only check by someone who had not made it. Removing it without a replacement would leave the maker marking its own work. The replacement is a subagent that gets the frames and the plan and nothing else.
- **A stand-in must be labelled as one.** A subagent reading ninety still frames is not a person watching a film. The gate text and the item both say it is weaker and that real viewers, when there are some, count for more.
- **A delegated decision owes a reason.** When the owner decided, "approved" was enough. When the agent decides, the log needs what was looked at and why, or the owner cannot overrule it sensibly later.
- **Pick the test tool that fits the code, inside the owner's rule.** The rule is offline tests with nothing to install. The timing file is TypeScript, so the tool is Node's built-in runner, not pytest. The rule was about what tests must not need, not about one tool.
- **A test proves itself by failing once.** The item for the tests is done only when the test has been seen to fail with the old swap timing. A test that has only ever passed has shown nothing.
- **A fresh checkout is empty in three ways.** No `node_modules`, no `.venv`, no renders. The first status answer could be given from the documents alone; checking the edits to them could not.

### Lessons from fixing the swaps (2026-11-28, V1.6)

What was done: where one line of text replaces another, the two used to lie on top of each other for a moment. Now the new line pushes the old one out through a shared window.

- **Fix the cause, not the frames.** The overlap could have been tuned away by moving a few frame numbers. It came from two things moving on different curves through the same place. Putting both on one move makes the overlap impossible, and no number needs tuning again.
- **Render the old version before changing anything.** All 1350 frames of the old cut were saved first. Afterwards, "what changed?" had an exact answer: 47 frames, in three runs, at the three swaps. Without the old frames the claim "nothing else moved" would be a belief.
- **The comparison found a fault that looked like nothing.** A headline placed by its top edge at 382.5 px and one hung from its middle at 540 px are the same place on paper. The browser draws the second row a fraction of a pixel apart. No eye would catch it on a contact sheet; a byte comparison did, in 250 frames.
- **Half pixels are where text changes.** The window's edges are whole pixels so that text is drawn the same inside it and outside. Otherwise a line would shift by a hair on the frame the window is taken away.
- **Work the geometry for the awkward case.** With two captions of equal height, almost any travel distance works. With one row leaving and two rows arriving, the shortest safe distance shows the new line inside the window before the swap starts. The rule was written for the awkward case: travel the whole window.
- **Logic out of the component, so it can be tested.** "Where is this line at frame f" used to be arithmetic inside the drawing code. It is now one function in a file with no JSX. The component got shorter and the next item can test the function without rendering anything.
- **Say what frames cannot tell.** The push is proven not to overlap. Whether it feels right at speed is not proven, and the item says so.

### Lessons from the review of V1.23, and from an interruption (2026-11-28)

What was done: the second agent checked the list of outside sites the product talks to. Its first try was cut off; it was started again.

- **For a list of facts, have the reviewer write its own list first.** It read the code, wrote down the hosts, and only then opened the builder's row. Two lists made apart that agree are worth more than one list read twice.
- **"The product talks to" has edges. Name them.** What the code contacts by itself, what a page loads when opened, what happens only on a click, and what a framework adds without being asked (FastAPI's `/docs` page loads from a CDN). The last kind is in nobody's code and easy to miss.
- **"Sends no headers" and "passes no headers" are different facts.** The code passes none. The library adds its own. Say what the code does, not what goes over the wire, unless you looked at the wire.
- **Work that is on disk survives an outage.** The finished item, the frozen copies and the report files were all in the repo. After the interruption it took one look at the tree and the list of agents to see what was done and what was not.
- **After an interruption, repeat the brief in full.** Do not count on the agent remembering a message from a turn that failed.
- **A small fix can be a note, not an item.** Four words in one row went onto the item that has to read that row anyway.

### Lessons from two corrections of fact (2026-11-28, V1.23)

What was done: the plan's note on "It runs on your own machine." now lists every outside address the product reaches, and the plan counts the tagline the same way everywhere.

- **A count needs to say what it counts.** "Shown twice" was right for the film's own text and wrong for the film. Both numbers are true once each says its unit: two as text, three on screen.
- **To list what a program talks to, search for the act, not the name.** Looking for "github" finds one host. Looking for every script, stylesheet, font and request finds four.
- **Say what was not read.** The row names the packages and the loaded script as not looked into. A list that claims to be complete is weaker than one that says where it stops.
- **Name the stray file before a reader finds it.** `temp.py` calls another service and is not part of the product. One clause in the row saves the next reader a false alarm.

### Lessons from the review of V1.22 (2026-11-28)

What was done: the second agent checked the last small fix to the test of banned words and found nothing.

- **A review that finds nothing is a result. Write it down like one.** What was run, what was compared, what was looked at and left. Otherwise "no findings" cannot be told from "did not look".
- **Narrow sentences survive a review.** The builder named the characters the clean-up handles, one by one. The reviewer could test that against every character there is. The wide sentence before it could only be wrong.
- **Tell the reviewer when to stop.** The brief said what counts as a *must* and that "one more example could be added" is not a finding. Three rounds on one test ended here.
- **Changing the sentence can be the right fix.** The plan promised more than the code did. Making the code do more would have added a new claim to keep true. Making the sentence say less cost nothing.

### Lessons from the loose ends of the test of banned words (2026-11-28, V1.22)

What was done: two sentences of the plan said more than the test behind them. One was cut down to what the test does; for the other a missing test was added.

- **When a sentence and a test disagree, ask which one is wrong.** "The characters of no width are taken out" was too wide and the test was fine: the sentence was narrowed. "A row break can hide a term in one way only" pointed at a rule nothing held: the test was added.
- **Name the cases, not the class.** "Five characters, here they are" stays true. "Every invisible character" needs a new proof with every Unicode table.
- **A rule in a plan is not held until a test fails without it.** The plan forbade breaking a word over two rows from the start. A broken word still passed every test until one assertion was written.

### Lessons from the review of V1.21 (2026-11-28)

What was done: the second agent checked the fix to the test of banned words against its own first review.

- **Review a fix against the review that asked for it.** The reviewer ran its old mutations again. All failed now. That is the proof that the rows are closed, not the builder's word.
- **Give the reviewer the before and the after.** Two frozen copies and the diff between them. It could see what changed without guessing.
- **Say in the brief what counts as a *must*.** Then the label does not depend on the reviewer's mood, and the main agent can apply the same rule when the reviewer is lenient.
- **A plan sentence should say no more than the test does.** "The characters of no width are taken out" was true of five. Name the five, or take out the whole class.
- **An example line is what holds a rule.** Six parts of the clean-up could be narrowed with every test passing. A rule without a line that needs it is only a comment.
- **Watch the rounds get smaller, and stop feeding them.** Round one found a hole. Round two found wording. The next item adds no new words to the list, so there is less to find.

### Lessons from fixing the test of banned words (2026-11-28, V1.21)

What was done: the seven findings of the review were closed. "Free" after a hyphen fails again, every banned word has an example line, and the text is cleaned before it is read.

- **Safe unless allowed beats allowed unless caught.** The first rule let every "-free" pass and hoped the first half would be caught. The new rule fails every "-free" and lets two named compounds through. A case nobody thought of now fails and gets looked at.
- **A reason that sounds right still has to be run.** "The claim is in the first half, which is read like any other word" was written down and believed. One line, "Forever-free.", shows it false. Try the reason on three examples before writing it into the plan.
- **A ticked item is a record.** Its false sentence stays, with a dated line under it that says what was wrong. The plan is the living text and was rewritten.
- **Let the examples be the second copy.** Each word now has a line that must fail, and the test checks that no word is without one. Deleting a word and forgetting a word both fail, with a message that names the word.
- **Clean the input once, not every pattern.** One small function turns the text into what the viewer sees. After that, three spellings of a term did not need three patterns.
- **A switched-off defence that still passes is telling you something.** Without the clean-up, the two-space line still failed. So that line did not prove the clean-up; the no-break space did. Check that each example fails for the reason it is there.
- **Add a word only with a reason that is not "it is similar".** The review listed some thirty words that pass. Eleven went in: the plan's own word for the claim, missing forms of listed words, and money in words. The plan names the rest as passing, so the limit is written and not hidden.

### Lessons from the review of V1.20 (2026-11-28)

What was done: the second agent checked the new test of banned words on a frozen copy and tried to get claims past it.

- **An exception is where a rule leaks.** "free" was let through after a hyphen for the sake of "Duplicate-free". The same door lets "Forever-free" and "Royalty-free" through. Allow the named cases, not the shape.
- **When a check is replaced, run the old one beside the new one.** The new test caught far more than the old. It also passed six lines the old one failed, and nobody had compared the two.
- **A test that loops over its own list proves nothing about the list.** Thirteen words could be deleted with every test passing, because the loop read the list it was meant to guard. Write the expected words a second time, or give each word a line.
- **Match what the viewer sees, not the raw string.** Two spaces, a no-break hyphen or a line broken at a hyphen look the same on screen and are different strings.
- **Tell the reviewer what is already known.** The brief listed the limits the plan admits. The seven findings were all new.

### Lessons from the cold read of the words (2026-11-28, V1.15)

What was done: a subagent that had read nothing of the project was shown twelve still frames of the film's words and asked what it understood.

- **A new conversation gives you a cold reader for free.** The item had given up on a cold read because both agents knew the plan. In a new conversation the agents are new. Give the reader its frames before it reads anything else, and the two-agent rule and the cold read no longer clash.
- **Prepare the material yourself.** If the reader has to render frames, it has to open the project. The main agent rendered them and handed over twelve pictures and nothing else.
- **Show the first frame alone, and have the answer written down before the second.** Asked after the whole film, "what is a lead?" got the right answer. Asked after the first frame, it got "a possible customer". Only the second is what a viewer feels in the first four seconds.
- **Do not put the right answers in the questions.** The brief asked "does the film promise paid work?" and "will it tell you when it finds something?" without a hint. A question that leans gets the answer it leans on.
- **A word list cannot catch an implied claim.** On the day the test of banned words was finished, the reader heard "paid work" in a line with no banned word in it: "Finding it is unpaid work." Only a reader finds that.
- **Paths and labels leak.** The folder was named after the product and the frames carried the editor's corner label. The reader noticed both. Next time: a neutral folder name and clean frames.
- **"Must" can mean "must be decided".** Both wrong answers went to the item that owns the wording, as *must*, with the choice left open: keep the line and say why, or change it. The cold read itself changes no word.

### Lessons from the test of banned words (2026-11-28, V1.20)

What was done: a test that keeps certain words out of the film had four words and no stated purpose. It now has a written purpose, a list of words in the plan, and two lists of example lines that prove it.

- **A check without a stated purpose cannot be wrong, and so cannot be fixed.** "Duplicate-free" failed and "bounty" passed, and nobody could say which of the two was the bug until the plan said what the test is for.
- **Write the purpose as claims, the pattern as words.** The purpose is two claims the film must not make. The pattern is only the words that most often make them. Keeping the two apart makes it plain what the pattern can never do: catch a claim made in other words.
- **Say what the check does not catch, next to the check.** A word list looks like protection. The plan now names words that pass and says who guards the claim instead: the list of claims and the reviews.
- **In a regular expression a hyphen is a word boundary.** `\bfree\b` matches inside "duplicate-free". That is right for "well-paid" and wrong for "-free", so the rule for the hyphen is written down per word and not left to the engine.
- **Prefer a list a person can read over a short pattern.** `pay\w*` is one token and fails "payload". Forty-one words written out are longer and can be held against the plan one by one.
- **Give a pattern two lists: must fail and must pass.** Each line of the first carries the exact words it trips on. Then a change to the pattern that catches too much or too little fails a named line, not a vague count.
- **Judge a word by the reader, not the writer.** "Job" can mean a scheduled job. A freelancer reading a seven-word line sees paid work. The word fails, and the harmless uses are on the fail list on purpose.
- **Make the failure message say both sides.** "Must fail on cost" hid that the line tripped on "cost" and "free". "Must fail on cost; it trips on cost, free" shows the fault at once.

### Lessons from the last headline and the end card (2026-11-28, V1.14)

What was done: the film's last headline was its tagline for the third time. It now says where the product runs. The end card got no verb, and the address a little more time.

- **A slot that repeats is a slot that can answer a question.** The viewer had read the tagline twice and still did not know where the tool runs. The cheapest place for a missing fact is a line that was only saying something again.
- **Write the missing fact in the voice the film already has.** Five captions have the product as their unspoken subject. A sixth sentence in the same voice reads as the last fact. An order or a slogan would have read as an advert.
- **A true fact can still be the wrong one.** "It only checks while you run it" is true and fits the frames. It names the limit instead of the place, and it would end the film on "only".
- **"True" means true as worded.** "While your machine is on" sounds the same as "while it runs" and is not: the program has to be running, not the laptop.
- **A verb can promise a right.** "Get it" looks like a harmless call to action. With no licence file in the repository it promises something the owner has not granted. Rights stay with the owner, so the film stays silent.
- **When one thing gets shorter, decide who gets the frames.** The new headline needs six frames fewer. Left alone they would have been slack. They went to the address, the one line a viewer acts on.
- **Changing a sentence can break a join.** The old headline grew out of a sentence on the dashboard. A different sentence cannot. The join between the two scenes had to be designed again, and it got weaker; that cost is written where the next person will look.
- **Let the film leave things out, and say where they go.** One line cannot hold "Python, a migration, two servers, left running". The text beside the film will, and the item that writes it now says so.
- **Render the old cut before touching the timing.** With every old frame on disk, "only the last scene changed" is a count: 134 frames, two runs, none before frame 1140.
- **Split by kind of work, not by size alone.** The test of banned words is small, but it needs its own decision about what it guards. It became its own item so that this one could close.

### Lessons from the review of V1.14 (2026-11-28)

What was done: the reviewer checked the new last headline, "It runs on your own machine.", against the code, the plan and the frames.

- **A true sentence still needs its row to say everything it leaves out.** The row named the one request the back end makes. The page makes three more, to a CDN and to Google. Ask of a claim about where something runs: what does each part load, and from where; not only what the server calls.
- **A number can pass a rule by a route the rule did not mean.** The hold was long enough because the code spread six words over the same eight frames it gives to four. Both the test and the plan check were green. When a new line has more words or characters than any before it, look at how the entrance is computed, not only at the result.
- **Count on the film, not on the cut in hand.** "Shown twice" was counted in the words-only cut, where the dashboard and its dark block do not exist yet.
- **A review of an item nobody is editing is simpler.** No frozen copy of the "after", the reviewer can run the full check itself, and three independent counts of the changed frames (builder, main agent, reviewer) came to the same 134.

### Lessons from the review of V1.19 (2026-11-28)

What was done: the reviewer checked the decision about the film's line in beat 6 on paper, before anything of that beat is built.

- **Hold the winner against the reasons that beat the losers.** One candidate lost because ink on ink cannot be seen. The winner is an ink line beside an ink sidebar. A table of candidates needs one more column: the same tests, applied to the one that won.
- **A sentence in a storyboard can describe something that cannot be drawn.** "Runs around the row and draws the window's outline, and does not move with the camera" reads well and is two rectangles. Before an item about a picture is ticked, say for one frame in the middle where each thing is.
- **Some objections can only be settled by a picture.** Reopening the decision on paper would have repeated the blind spot. The finding is written on the item that makes the first still, with what a "no" there means.
- **Two frozen copies make the review a diff.** The copy from before the item and the copy after it: the reviewer could show that nothing else moved.

### Lessons from the review of V1.18 (2026-11-28)

What was done: the reviewer checked the six decided pictures against the product's code and tried eighteen changes on copies of the plan to see which the check lets through.

- **A sentence that exists twice is corrected once.** V1.18 took the button press out of plan 3 and left it in plan 16, which says the same thing in other words. After removing a thing, search for it by what it is ("press", "button"), not only by its label.
- **A check that reads prose reads one spelling.** The check looked for "Waits for"; the register also writes "waits for". The item had tried its mutation in the spelling the check knew. Try a mutation the way a tired writer would type it.
- **A rule applied to a list is applied to the whole list.** "A thing shown is a thing promised" removed three fixed parts of the page and kept two of the same kind, because only three had come up in a finding. Go back to the source of the list (here product item Q13) and take every entry.
- **A fresh checkout costs a setup before anything can be verified.** No `.venv`, no `node_modules`: the status question could be answered from the documents, the agents' work could not be checked without both. About two minutes, done before the agents started so that the numbers "before" exist.
- **A review that ends after the item it could have fed is recorded, not squeezed in.** The findings went to the items that open the same lines next.

### Lessons from choosing what the line draws over the dashboard (2026-11-28, V1.19)

What was done: the film's line was to draw the dashboard's chart, and the chart is fixed decoration. The line now draws the outline of the dashboard window, the chart is out of the film, and the film waits for one product fix fewer.

- **Rank the tests before weighing the options.** Five things mattered, in a fixed order: honest first, meaningful second, cheap third. With the order written down, seven options sorted themselves, and the reason each one lost fits in a line.
- **The film may draw its own things, but not inside the product's.** An outline around the dashboard is plainly the film's. A bar inside a real card looks like part of the product, even if the film invented it. Where a drawing sits decides whether it is a claim.
- **A device has a vocabulary; check new uses against it.** A flat rule looked like a harmless stand-in for the chart. In this film a flat line already means "no signal". The option failed on the film's own grammar, not on the facts.
- **Look at the real thing for options nobody listed.** Reading the page turned up two more candidates, the logo in the sidebar and the rule under the table's head. Neither won, but the choice is firmer for having met them.
- **Prefer the option that fits a row that exists.** The storyboard already said "the window forms around it" at 0 to 24. The chosen option is how that happens, so no frame number moved and nothing downstream had to be re-timed.
- **"Wait for the fix" is only a plan if the fix must produce the thing.** The product item for the chart can be closed by deleting the chart. Waiting for it promised nothing.
- **Removing a picture can remove a dependency.** With the chart gone, no claim waits for that product item, so it left the "publish after" list. The list got shorter by deciding, not by fixing.
- **Say what the choice costs and who judges it.** The line now rests for most of the scene, and a card has an empty half. Both are written on the items that will look at the stills, so the cost is not forgotten when the picture is built.
- **Try the mutation in both directions.** The checks caught the chart coming back seven ways. They did not catch the opposite fault, a product item left on the list that nothing waits for. Knowing which direction is unguarded is part of the result.

### Lessons from deciding the six pictures (2026-11-28, V1.18)

What was done: six pictures in the planned film showed the product doing things it does not do. Each got a decision: two were dropped, one redrawn, two kept with the fix they wait for, and one was split into its own item.

- **Ask what the picture argues, not only whether it is true.** The cursor pressing "sync" was untrue today. It was also wrong for the film: the film says the tool checks by itself. A picture can fail both tests, and the second one stays true after the bug is fixed.
- **Before removing a thing, list what hangs on it.** The press carried a sound cue, ten frames, a stop's name and a hand-off. Each was checked. Only the cue went; no frame number moved.
- **"Show it as it is" is not always honest.** A badge that says "Live sync" is on the page, so copying it looks safe. But the page's own words were untrue, and the film would repeat them. Leaving a thing out is a third choice beside keeping and changing.
- **A title turns a diagram into a screen.** The same five skill levels are honest as the film's own drawing and dishonest as a panel with a heading, because a panel looks like part of the product.
- **Check each sample number against the rule that counts it.** "Average 3.1" is only fair if 24 whole scores can give it. They can: a sum of 74 or 75. Then write the test that recomputes it.
- **A decision's list follows its reasons, not its pictures.** A product fix stays on the "publish after" list while anything, a word or a picture, still needs it. Two fixes are needed by words alone.
- **Mentioning a name can blind a check.** Writing "B1 left this list" into the checked text made the check see "B1" and pass. The sentence had to move out of the text the check reads. Trying the mutation found it; reading did not.
- **Split when one of the parts is a design task.** Five decisions were small. The sixth needs a new object for the film's main device, so it got its own item with candidates, and nothing was chosen in a hurry.
- **Look for the siblings of a fault.** Reading the page for one badge turned up three more fixed texts with claims in them. One rule now covers them all.

### Lessons from correcting the claims register (2026-11-28, V1.17)

What was done: the video plan's list of claims was rewritten to say what the product's code does today. Ten rows became nineteen; two marks were made honest; the decision about when to publish now names every product fix the film waits for.

- **"Partly" is where an untrue claim hides.** "Scores every issue against your stack" was marked partly. Read in the code, nothing is compared at all: every lead gets the same stack and the same score. A soft mark needs the same proof as a hard one.
- **Write what happens, then the mark.** A cell that says "Yes" can only be believed. A cell that says "one request, ten results, one fixed word; yes, on these conditions" can be checked.
- **A fix can be necessary and still change nothing.** The plan said "publish after B5". B5 turns a sum into an average; the average of one number is that number. Three fixes are needed together. Ask what the viewer would see after the fix, not whether the fix is on the list.
- **Pictures make claims too.** A cursor pressing a button says "this works". A line drawing a chart says "this is data". The register only listed sentences, so six statements had no row.
- **Some sentences are not about the product.** "It's buried." is about the viewer's world. Giving it a row marked as that is more honest than leaving it out or marking it true.
- **A report is a map, not a source.** Each fact went into the plan only after the line was read. Three statements in a careful report were a little stronger than the code. None changed a verdict, but the register would have repeated them.
- **Small things can be run without running the product.** Building one object showed the error of the broken route; calling one function showed the score. No server, no network, a few seconds.
- **When a list must agree with a decision, let a check hold them together.** The register names what it waits for; the decision must name the same items. A machine now compares them, so the next row added cannot be forgotten in the decision.
- **Say what a new check cannot see.** It can tell that a row exists and names an item. It cannot tell that the row is true. Writing that down keeps a green check from being read as proof.
- **Correct first, decide after.** What to do about a picture the product cannot back is a design decision with its own item. The correction was kept apart from it, so the facts are settled before anyone argues about the film.

### Lessons from the popping exits and the empty frame (2026-11-28, V1.16)

What was done: a line that left the screen was still at half strength on its last frame; a line that arrived was invisible on its first. Both are fixed, and the plan now says what each frame number means.

- **Say whether a range includes its ends.** "In: 16 to 30" can mean 14 frames or 15, starting visible or not. The code had picked one meaning for the start and another for the end. Two small faults came from one missing sentence.
- **An animation only shows the frames that are drawn.** A curve from 0 to 1 over 8 frames has 9 points. If the last point is "removed" and not "drawn at zero", the viewer sees the 8th, wherever the curve has got to by then. Ask what the last drawn frame looks like, not what the curve ends at.
- **Travel and fade need not share a curve.** A slow start suits a thing that moves away. It is wrong for strength, because all the change lands in the final step. Splitting the two took one line.
- **To make the biggest step small, make all steps equal.** A softer curve looked like the obvious fix. It shrinks the last step and grows the middle ones. The even fade is the one with the smallest largest step.
- **Two fixes can cancel or compound.** Ending exits a frame early and leaving entrances a frame late would have doubled the empty frame. Fixing the definition fixed both ends at once and the trap never arose.
- **"Visible" needs a number.** The old tests asked whether a function returned something. A thing at zero strength is something. The new tests say a tenth of full strength and why.
- **Put a fault back exactly before trusting a test that catches it.** The copy with the old behaviour was first compared with the committed file at every frame. Only then did "the test fails on the old code" mean what it says.
- **Check your own change against the rule you just wrote.** The first version typed the address one frame early. Nothing failed. Reading the new definition against every kind of entrance found it.
- **Logic in the drawing code cannot be tested without drawing.** How words rise and characters are typed lived in the component. Moved beside the other timing, a test can ask what is on screen at a frame.

### Lessons from checking the claims against the code (2026-11-28)

What was done: someone who did not write the script checked every statement of the film against the product's code.

- **A README is a claim too.** The register cited the README for "duplicate prevention" and "scoring engine". The code showed what those words cover today: one fixed search word, one score for everything.
- **A picture is a statement.** Nobody had listed the button being pressed or the chart being drawn as claims, because they are not sentences. A viewer believes them more than sentences.
- **"Partly" needs a number.** "Partly true" hid that every lead gets the same score. Write what happens today, then the mark.
- **A condition named in one place is missing in another.** The publish decision named one product fix; the film depends on four. List what a decision waits for where the decision is.
- **Correct first, design second.** Making the register true and deciding what to show instead are two jobs. Keeping them apart keeps the first one checkable.

### Lessons from the bug hunt (2026-11-28)

What was done: a second pair of eyes looked for defects in the whole video project while every routine check was green. It found ten.

- **Green checks say what was asked, not what is true.** The tests asked "is there a line at this frame", never "can it be seen, and where". A line with opacity 0 passed. A test of timing needs a test of what is drawn beside it.
- **Break it on purpose.** The fastest way to learn what a check guards is to change the thing in a copy and watch whether the check turns red. Six changes, six green runs, was the finding.
- **A helper on screen can blind a check.** The corner label that helps a person review the cut made every frame "not empty" for the frame check.
- **The last frame of a fade is the one to look at.** A curve that keeps its change for the end, plus "remove the line on this frame", shows a pop. Look at the last drawn frame, not the curve.
- **Two things that share one frame number leave a hole or an overlap.** Decide whether a frame number is the first frame with something to see or the last frame without, and write it down once.
- **One number, one place.** The frame rate stood in four places, so changing one of them changed nothing a test could notice.

### Lessons from working with two agents (2026-11-28)

What was done: one agent built an item (V1.12) while a second checked a finished one (V1.10).

- **Give the checker a frozen copy.** Two agents in one folder at the same time means the checker can read a file the builder is halfway through. Copy what is to be judged first, and give every new render a new name.
- **One writer.** Only the builder edits tracked files. The checker's findings are written into the list afterwards, when the builder has stopped, so two edits never meet in one file.
- **A report is a claim.** Each finding was looked up again in the files before it went into the list, and the builder's numbers were run again.
- **A words-only cut cannot judge a text that depends on the picture.** The label "Comfort score 4 / 5" is readable in the cut before the number it names would have landed in the film.
- **Keep the copy from the round before.** The second review compared the new frozen copy with the first one, so it never had to read a file the builder was changing.
- **A rule about who works can collide with a step of the method.** The cold read needs someone who has not seen the plan; with two agents that both know it, there is nobody. Found when a review asked how the cold read would be done, and left to the owner.
- **A test that bans words shows what its author feared, not what the film must not claim.** It caught "gig" and missed "bounty".
- **Let the finder check the fix.** The reviewer that found the pop measured the repair with the scripts it had written to find it, so "fixed" meant the same numbers, measured the same way.
- **A fix can quietly retire a rule.** The even fade removed the pop and, with it, almost all of the visible upward travel the plan asks for. Nothing failed, because no test held the travel. After a fix, ask which other rule lived in the same lines.
- **Split the folder by what each agent writes.** When the builder changes only documents, the checker can read code live and documents from a copy. The copy is needed only for what is being written.
- **A review can land while the work it concerns is still open. Use it.** A finding about the lines being edited goes to the editor at once, checked first; everything else waits for the end of the round.
- **A brief can carry the fault.** "Drop the item when its picture goes" sounded tidy and was wrong, because a caption waited for the same item. A dependency list belongs to the thing that depends, not to one of its users.

### Lessons from the caption over the dashboard (2026-11-28, V1.13)

What was done: the caption "One focused pipeline." became "Every lead in one dashboard." Four sentences of the plan that an earlier change had left behind were brought up to date.

- **The product's own words can still be the wrong words.** "One focused pipeline" is printed on the dashboard. It was written for someone already using the product. A stranger in a feed reads "pipeline" as CI/CD. Where a phrase comes from is a reason to consider it, not a reason to keep it.
- **If the plan has to explain a line, the viewer needs the explanation more.** The brief said "one focused pipeline (the dashboard)". The bracket was the better caption all along.
- **Read the product before weighing the options.** The line looked weakly grounded until the dashboard was read: the exact three words are there. The case for keeping it became stronger, and the decision to replace it had to beat the stronger case.
- **One noun, carried through.** The hook says "lead". The pay-off says "every lead". A film this short has room for one name for the thing; each new name is a new thing to the viewer.
- **Do not let a number choose the words.** The plan said 50 words and the new line made it 52. The total was updated and explained. A line cut to fit a count would have been worse for no viewer's benefit.
- **A count in prose goes stale; a pointer does not.** "Six cases" was wrong two items later. "`npm test` prints how many" stays right.
- **When a rule's scope widens, search for every sentence that states the old scope.** One item widened the reading rule from "script lines" to "every text read". Three other sections still said the old thing, and only an outside reader noticed.
- **Reading for one line finds faults in its neighbours.** "Best matches first." is shown as a filter is set; a filter does not order. It was written onto the item that owns it, not fixed in passing.
- **Check what the brief says is tested.** The word total was said to be covered by a test. It was not. A quick search settled it before the report repeated it.

### Lessons from the hook's claim (2026-11-28, V1.12)

What was done: the film's first line said "Your next gig is already on GitHub." The product cannot know whether an issue is paid, so the line now says "lead". One word.

- **Write down what a sentence claims before you defend it.** The claims register held "opportunities are open issues", which is true. The hook said more: that paid work is there. Written as its own row, the claim had nothing for the "source" column. That empty cell was the answer.
- **A later line cannot make an earlier one true.** Explaining works for a vague line. For a line that says more than the product does, the only fix is the line.
- **Take words from the product.** "Lead" is in the name, the database table and the search field. A word the product already uses needs no defence and makes the name explain itself.
- **Change the smallest thing that removes the fault.** One word kept the length, the break, the timing and the next sentence's "it". 107 frames changed, all in one run.
- **Count the examples too.** Both lines suggested on the item were eight words, one over the plan's rule. Nobody had counted them, because they were only examples.
- **One character can use up the slack.** 35 characters needed 70 frames, 36 need 72, and the hold is 72. The reading-time table showed it at once; without the table it would have been a feeling.
- **A test can guard words, not only numbers.** The timing tests now also say which words the film may not use ("gig", "paid", "free", "open source"). A later rewrite cannot bring the claim back unnoticed.
- **The one who picks a word cannot judge its pull.** Whether "lead" stops a thumb is for a reader who has never seen "gig". It is written on the item that does that read.

### Lessons from making the rules and the script agree (2026-11-28, V1.10)

What was done: three places where the plan contradicted its own script were settled. A label that had fallen between two categories got a home; two rules were reworded to say what they meant.

- **A thing that fits two categories ends up in neither.** "Comfort score 4 / 5" was interface text, so it was left out of the script's timing. It was also listed in the script. Nobody timed it and nobody showed it. The fix was not to pick a category but to ask the question behind both: does a viewer have to read it?
- **Time everything that must be read, whatever it is called.** The reading-time table was "the script lines". It is now "every text a viewer has to read". That one change of definition added three rows and removed a second list from the code.
- **A rule written early is a guess about the work.** "Each line is a full sentence" was written before the captions. When the work and the rule disagree, ask which one is right. Here the captions were.
- **Shorthand rules break at the edges.** "One line at a time" was true in spirit and false twice. Spelling out what was meant took three clauses and ends the argument.
- **A check can find luck.** The label needed 45 frames and the storyboard happened to hold for 52. It passed, but only now is that a checked fact instead of an accident.
- **Two lists that differ by a comment should be one list.** The end card's lines lived apart because they "were not rows of the table". When the reason went away, so did the second list, and a test that had skipped them now covers them.
- **Recount when a number says "about".** "About 50 words" hid a gap of three. With the label counted, it is exactly 50.

### Lessons from the independent review (2026-11-28, V1.9)

What was done: two subagents that had not built the text animatic looked at it. One had the rules, one had only the frames. Their 22 verdicts became a table and four new items.

- **Two kinds of reader answer two kinds of question.** The reviewer with the rules found where the cut and the plan disagree. The reader without them said what a stranger takes away. Neither could have done the other's job: once you have read the script, you cannot un-know it.
- **The maker's checks all pointed the same way.** Tests, frame comparisons and the first review asked "is it built as planned?". The outside readers asked "is the plan right?". The hook promises a gig; the product finds issues. Nothing built so far could have noticed that.
- **Two readers saying the same thing without each other is strong.** The gig claim, the vague "pipeline" and the tagline shown too often each came from both. A single reader's taste is a note; an agreement is a finding.
- **A verdict is a claim until checked.** Two "must" verdicts came from frames the reviewer had not seen. Rendering those frames took a minute: one was not a fault at all, the other was real but belonged to a later item. Both the verdict and the check are in the table.
- **Tell a cold reader what to ignore and how to say "I don't know".** The frames carried a small label with the beat's name. The brief said to ignore it. It also said that "I can't tell" is a good answer, because a plausible guess would spoil the test.
- **Give a reviewer the maker's own review as a claim, not as truth.** It found four things wrong with it, including that it counted 47 words against "about 50" and never asked where the other three were.
- **Rules that the work breaks are faults of the rules, sometimes.** "Each line is a full sentence" and "one line at a time" were written before the captions and the end card existed. The fix is to say what is meant, not to bend the film.
- **A review can find things that are not about the film.** The cold reader asked if the tool is open source. The repository has no licence file. That is the owner's matter, and it limits what the film may say.
- **Do not fix in the item that finds.** Twenty-two verdicts invite a long evening. Each got an owner instead. Three of them are choices of wording, and a choice made as the fifteenth fix of a session is not a considered one.

### Lessons from the headline breaks (2026-11-28, V1.7)

What was done: the three headlines that run over two rows were broken where they fitted. Two now break after the subject; the third has no good break and is set on one row, smaller.

- **A rule needs a line for the case it cannot solve.** "Break between phrases" is easy to write. The last headline has no such break. The rule in the plan therefore also says what happens then: one row, at the largest size that fits with room to spare. Without that line the choice would have been made by taste on the day.
- **When every option breaks the rule, look for the option that is not on the list.** The item listed three candidates for the last headline; two of them split a phrase. The third (one row) was listed almost as an afterthought and is the only one that splits nothing.
- **Let the rest of the film vote.** The same sentence appears four times, three of them on one row. That settled a question the typography alone left open.
- **Measure, do not estimate.** Each candidate was rendered and its first and last inked pixel found. The size of the one-row headline came from one measurement and a division, not from trying sizes until it looked right.
- **Put the numbers on the picture.** The review image carries the measured margins under each candidate. A reviewer does not have to trust a table in another file.
- **Draw candidates with the film's own component.** The review still uses the same line component as the animatic. Its rows measured the same in the still and in the rendered cut, to the pixel.
- **Looking a thing up by its text is fragile when texts repeat.** The tagline and the last headline are the same sentence. A test found the wrong one first.
- **Name the cost of a choice next to the choice.** One row means a smaller last headline. That is in the decision log, and it is handed to the reviewer as an open question.

### Lessons from testing the timing file (2026-11-28, V1.8)

What was done: six small tests of the video's timing file, run by `npm test` and at the end of `npm run check`.

- **Many checks are not the same as the right check.** 388 checks passed over a film in which two lines lay on top of each other. They all compared tables. The fault was in what happens between two rows of a table.
- **Test the question, not the numbers.** A test that says "the caption enters at 110" would only repeat the file. The test says "no two lines are ever seen in the same place", for every frame. It stays true when the numbers change, and it fails when they change wrongly.
- **Watch a test fail before trusting it.** Both swap tests were run against a copy with the old timing and against a copy with a half-length push. Both failed, with a message that names the beat, the frame and the pixels. The second copy also confirmed a piece of geometry that had only been worked out on paper.
- **A test that can pass on nothing is no test.** The overlap case counts how often two lines share the screen and fails if that is never. Otherwise a mistake that made every line invisible would pass it.
- **Use what is already installed.** Node has a test runner. The rule "nothing to install, no network" was met by not adding anything.
- **Silence one warning, do not change a global setting for it.** The cheap fix for a Node warning was a line in `package.json` that changes how every script in the folder is loaded. A flag on the one command is narrower.
- **Say what the tests do not see.** They read the timing file. They do not look at a frame. The frame review stays.

## 7. How the tests work

**The video has its own tests** (`saas-video/tests/timeline.test.mjs`, since 2026-11-28): Node's built-in runner, no fixtures, no network, no render. `npm test` from `saas-video/`, or `npm run check`, which ends with it. They import `src/timeline.ts` directly, so that file must stay free of JSX. A new test is seen failing once against a scratch copy under `out/`. The rest of this section is about the Python suite.

```text
conftest.py (top)   set TMPDIR and pin every setting (Database_URL, CORS_ORIGINS, ...)   → then import app
no_network          every test: non-loopback connect or DNS lookup raises
session_factory     new in-memory SQLite (StaticPool) per test; also given to the scheduled job
client              get_db override + TestClient(app) without `with` (scheduler never starts)
fake_github(...)    replaces aiohttp.ClientSession; records session_kwargs and calls
issue(...)          builds one GitHub search item
```

- Tests are plain functions; coroutines are run with `asyncio.run`.
- A new test for an API route asks for `client`; one for the GitHub client asks for `fake_github`; one for the scheduled job asks for both.
- Every new defence gets a mutation check: switch it off, see the test fail, switch it back.
- A new setting gets a line at the top of `conftest.py` (so a real `.env` cannot change test results) and, if its default matters for safety, a test through the `defaults` fixture in `tests/test_security.py`.

## 8. How to run things

```bash
export TMPDIR="$PWD/.venv/tmp" PIP_CONFIG_FILE=/dev/null PIP_NO_CACHE_DIR=1
.venv/bin/python -m pip install -r requirements-dev.txt   # app + test dependencies
.venv/bin/python -m pytest                      # 55 tests, offline
.venv/bin/python -m http.server 5500 --bind 127.0.0.1 --directory frontend   # dashboard at http://127.0.0.1:5500
.venv/bin/alembic upgrade head                  # creates ./leadsense.db
.venv/bin/uvicorn app.main:app --reload         # starts the API and the scheduler (calls GitHub)
```

Note: the server calls GitHub every 60 minutes, first after one interval. `SCHEDULER_ENABLED=false` switches that off.

The video (from `saas-video/`, see its `README.md`):

```bash
export TMPDIR="$PWD/../.venv/tmp" npm_config_cache="$PWD/../.venv/tmp/npm-cache" npm_config_update_notifier=false HOME="$PWD/../.venv/tmp/home"
npm run check                                  # lint, TypeScript, Prettier, plan and todo consistency
npm run sheet                                  # 30 frames of the film on one image: out/qa/contact-sheet.png
npm run check:frames -- LeadSensePromo         # empty, frozen and jumping frames
npm run dev                                    # live preview in the browser
npx remotion render LeadSensePromo out/leadsense-promo.mp4 --is-production=false
npx remotion render TextAnimatic out/leadsense-text-animatic-v0.8.mp4 --is-production=false   # the script lines alone, 45 s
```

In a fresh checkout run `npm ci` in `saas-video/` first (same exports), and build `.venv` with the lines at the top of this section.
