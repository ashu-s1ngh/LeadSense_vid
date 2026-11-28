# LeadSense walkthrough and lessons

A guide to how the project works, why it is built this way, and what was learned while working on it. Updated with every task. Dated history is in `PROJECT_JOURNAL.md`; open work is in `TODO_CHECKLIST.md`.

Last updated: 2026-11-28, checkout `leadsense-video-main` (product video: design tokens as code and checked against the plan, item V2.1; before it headline line breaks follow the phrase, item V1.7, review cut v0.3; before that the rule for line swaps decided, item V1.6, and built, item V1.8, review cut v0.2). Before that, the same day: checkout `leadsense-video-alt` (product video: text animatic made, item V1.4; second round of research written into the plan and the todo list). Before that: 2026-11-27, checkout `leadsense-video` (product video: project set up, whole production planned in `saas-video/PRODUCTION_PLAN.md`). Before that: eighth pass (base commit `9819002`; test harness, S1, S14, S2, S3, S5 and S6 done; independent test run merged in).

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
| `saas-video/` | The product video as a Remotion (React) project, separate from the app. `PRODUCTION_PLAN.md` is the plan, `TODO.md` the work list and `HOW_TO_PLAY.md` the guide to watching it; `src/scenes/` has one file per scene; `src/timeline.ts` holds the beat lengths and the script lines with their frames; `src/TextAnimatic.tsx` shows those lines alone on the 45 s timeline; `src/design/tokens.ts` holds the plan's colours, type roles, timing and easings as code, checked against the plan by `npm run check`; `.agents/skills/` holds the agent skills used to write it. |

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

### Lessons from the swap rule (2026-11-28)

What was decided: when one line of text takes the place of another, both ride one push inside a clip box (video plan 8.4, item V1.6). It was built in the next turn (item V1.8); the lessons of the build follow the lessons of the decision.

- **Two good easings can make one bad moment.** The leaving line used the exit curve (slow start) and the arriving line the entrance curve (fast start). Each is right alone. Together, halfway through, both lines are nearly full strength in the same place. A rule written per element ("how a line leaves", "how a line arrives") cannot see this; the rule has to be written for the pair.
- **Make the fault impossible, not unlikely.** Tuning the two fades so they cross lower would still depend on numbers. In a push the two lines are always one box height apart, so they cannot overlap whatever the timing is. A check line ("no frame shows two lines sharing a place") then tests something the design already guarantees.
- **Choose the curve with numbers, not by its name.** The plan had a token described as "pushes with no bounce". Computed frame by frame, it moves a caption 33 px in the first two frames, while that line is still being read; the travel curve moves it 2 px. Five lines have no reading frame to spare, so that decided it. The token's description was then narrowed so the next reader does not pick it by its label.
- **A decision that fits the old windows is cheap.** The pushes fill exactly the frames the swaps already had, so the reading-time table, the sound cues and every beat length stay as they are. The other choice (no overlap in time) would have made beat 2 fifteen frames longer and moved everything after it.
- **Trade-off taken.** A headline that is swapped in arrives whole and no longer rises word by word. One rule for headlines and captions was judged worth more than the word rise in that one place (beat 2, second line).
- **Split where the kind of work changes.** The item was "decide, then build, then render". The decision is a document change that can be checked by reading; the build is code that is checked on rendered frames. They became two items, and the second one now lists the exact values to change.
- **A status line can go stale without any file changing.** The list said the last work was uncommitted; it had been committed in a sync commit later the same day. Found by comparing the list with `git log`, not by reading the list.

Lessons of the build (V1.8):

- **Render everything before you change anything.** All 1350 frames were written as PNG files from the old code, then again from the new code, and compared by hash. 47 differ and every one of them lies inside the three pushes. That one comparison answers three questions at once: did any hold change (no), is any letter cut by the new clip box when it rests (no, because the old cut had no box and the frames are identical), did anything else move by accident (no). Measuring pixel bounds would have answered only the second.
- **A small check can be kinder than the truth.** The frame check runs at quarter size. There the first and last pixels of an eased push are too small to show, so it reported the holds one to two frames longer than they are. The full-size comparison is the exact one; the quarter-size check stays useful for empty frames and jumps.
- **Carry the data, not a special case.** The push is a value of `entrance` and `exit` in the timeline file, next to `words`, `left`, `below`. The drawing code asks the line how it arrives; it has no list of "the three swaps". A fourth swap is one changed word in the data.
- **Two equal boxes are one box.** Each line of a pair draws its own clip box at the same place and size. On screen that equals one shared box, and each line stays a self-contained element, which is what the timeline's filter ("which lines are alive on this frame") expects.
- **What a words-only cut cannot show.** The clip box needs something visible to go behind. The animatic has a flat background, so for three frames in beat 2 a headline is sliced by an edge nobody can see. That is not fixed here: the film draws the ink band, and the note sits on the item that builds it.

### Lessons from the headline line breaks (2026-11-28)

What was done: a rule for where a two-line headline breaks (video plan 5), the breaks of the three such headlines written into their beats (plan 9), two of them changed in `saas-video/src/timeline.ts`, and one image of all candidates with measured margins for the owner (item V1.7, review cut v0.3).

- **"It fits" is not a reason.** The old breaks were the ones that filled two rows evenly. Read aloud they stumble: "Your next gig is / already on GitHub." stops after "is". The rule now asks first where the sentence pauses (after the subject, in both headlines that changed) and only then whether the rows fit. They did, with more than 120 px to spare.
- **Some lines have no good answer, and the honest output is the choices.** "Keep your opportunity radar on." can be broken in one place between phrases, and that row is 183 px too wide. Every other way gives something up: the compound, the possessive, or the type size. That is a judgement about the brand line, so the cut keeps what it had and the owner gets three pictures with numbers, not one answer dressed as a rule.
- **Measure the thing you will show, with the tool that draws it.** The image draws each candidate with the same component the cut uses, and each was rendered alone at full size and measured from its pixels. For the three candidates that are also in the cut, the frames of the cut gave the same columns. A separate mock-up would have measured the mock-up.
- **A wrong picture can look plausible; a number gave it away.** The first one-row candidate was the big headline scaled down. It showed two small rows, because the text had wrapped before it was scaled. On a small sheet that could pass for a design. The measurement printed two bands of text where one was expected, and that was the alarm.
- **Shrinking is not the same as setting smaller.** Layout happens at the real font size. To try a size, set the size; do not scale the result.
- **A change of data deserves the same proof as a change of code.** Only two `rows` entries changed, yet all 1350 frames were compared before and after: 182 differ, all while one of the two headlines is on screen, and the still stretches are the same. That is how "the reading times did not move" became a measurement and not an expectation.
- **Share a folder politely.** A reviewer was reading the old cut and its sheets at the same time. So the new cut has a new name, the new sheets have new names, and the one check that rewrites a shared folder was left out and said so.
- **Trade-off taken.** The margins on the image are typed into the review file after measuring; they are not measured again on every render. A stale number is possible if a candidate changes. The file says how and when they were measured, and the gate it serves is the next step.

### Lessons from working with two agents (2026-11-28)

- **One writer, one reader.** The builder changes files; the reviewer only reads and reports. Two writers on one todo list would fight over the same lines and the same counts.
- **Review the artefact, not the moving source.** While the builder was changing headline rows, the reviewer measured the rendered cut v0.2. A render is a frozen fact; source under edit is not. For the same reason a new cut gets a new number and the old file is left alone.
- **Keep the reviewer away from the maker's story.** It was told not to read the journal. It then measured the cut-off look at the swaps itself and found ten frames where the note said three: the note had looked at the leaving line only.
- **Tell the reviewer what is already known.** Three known points were listed in its brief, so its findings were new ones, not repeats.
- **A report is a claim.** Both reports were checked against the files (status, checks run again, image viewed, numbers recomputed) before anything was passed on or written down.
- **An estimate written before the build goes stale at the build.** The plan's "110 px box" was a guess from the decision step; the built box is 120 px. Numbers in a rule should be revisited when the thing they describe exists.

### Lessons from the design tokens (2026-11-28)

What was done: the plan's tables of colours, type, timing and easing became one file of code, `saas-video/src/design/tokens.ts`, and the plan check now compares the two on every run (video item V2.1).

- **"It matches" is a claim until something can say "it does not".** Copying dozens of values by hand and reading them back proves little. The check script now loads the tokens file and reads the plan's tables, and compares them in both directions: every row has a token and every token has a row. A typo in either file stops `npm run check`.
- **Test the test.** Twenty times one value was changed on a copy (a colour, a size, a frame count, a curve, a font weight, a row of the plan) and the check was run. Nineteen failed at once. One passed: a spring with damping 100 was accepted as damping 200.
- **Two things that behave the same are not the same value.** The cause was not a bug in the check. Remotion draws the identical curve for any damping from 20 up, so comparing how the two curves behave could never tell 100 from 200. The fix was to keep the numbers as data next to the functions and compare both: the numbers with the plan's text, the functions with the curve rebuilt from that text. Behaviour proves the function is wired to the right numbers; only the numbers prove the numbers.
- **Run mutation tests on a copy.** The changes were made in a throw-away folder with its own copies of the script, the tokens, the plan and the list. The real files were never wrong, not even for a second, which mattered because a second agent could render from them at any moment.
- **A token file is for shared code, not for everything.** The Remotion skills ask that parts a person edits in Studio keep literal values in their styles. So scenes repeat the values and the tokens serve components, stills, review tools and the check. The file says so at the top, so nobody "cleans up" the scenes later.
- **Keep the file loadable by the simplest tool.** It imports nothing from the project, so plain Node can load it for the check. The price: the check needs a Node new enough to read TypeScript directly (22.18), which is written where the command is described.
- **Adding is not always harmless, so compare.** Loading two more font weights changes what is fetched at render time. Four stills rendered before and after are identical byte for byte, so nothing that exists moved.
- **Do not tidy what the item does not name.** The animatic still has its own copies of colours, sizes and easings. Swapping them now would touch a cut that is waiting at the owner's gate. The copies are listed on the item that will replace them.
- **Trade-off taken.** The check finds the font weights by the shape of today's loader call. When the fonts become local files (the next item), that shape changes and the check must change with it. A note on that item says so.

## 7. How the tests work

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
npx remotion render TextAnimatic out/leadsense-text-animatic-v0.3.mp4 --is-production=false   # the script lines alone, 45 s
npx remotion still HeadlineBreaks out/qa/headline-breaks.png --is-production=false            # candidate line breaks of the headlines, with measured margins
```

In a fresh checkout run `npm ci` in `saas-video/` first (same exports), and build `.venv` with the lines at the top of this section.
