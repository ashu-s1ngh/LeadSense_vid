# LeadSense project journal

Newest entry first. Each entry says what was asked, what was done, what was found, what was decided and why.

---

## 2026-12-01, checkout `leadsense-vid-core`: the chat wrapped up

**Asked:** to wrap up the chat, to fulfil any promise left open, and to delete all the automations that were made. Just before it, one run of the tests on the owner's word: both passed.

**Promises: none open.** Each reply ended on what is next, which is information and starts nothing. Review part 3 of V1.60 and part 2b of V1.63 are open work in the list, not promises; neither was started.

**Automations:** the hourly test routine `bd608d133bb8f72bb274bceb9f1b13d7` is deleted; it had run once, both suites green, nothing said. It was the only one made here; the list of this chat's routines is empty.

**Background, this chat and this folder only:** no background task or monitor; `builder` and `reviewer` have finished their turns; no git stash; no untracked file. The one process from this folder is the app's own runner.

**Tests, final run:** `npm run check` exit 0 (plan check 1525 checks, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**Docs against the code:** 143 items, 64 ticked, plan v1.86, next item V1.63; the plan check holds the counts. No file changed under `app/`, `frontend/`, `alembic/`, `tests/` or the video's `src/`, `tests/` and `scripts/`.

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. `main` is at `456563a`.
- Done in this chat: V1.60 decided to the end and written down (both texts stay); V1.62 reviewed and recorded; V1.60 reviewed up to the reviewer's report; V1.63 sized, its reading done and the four uncovered findings judged (all stay). The rule on staying inside the folder was said again and stands in `PREFERENCES.md` section 2 as "at any cost".
- Open, first thing next: **review part 3 of V1.60** (the main agent checks the reviewer's eight findings, listed under the item, and records them) and **V1.63 part 2b** (the thirteen findings that are held already). For the builder, part 4 of V1.63 can start with the line of part 2a.
- Git-ignored, this checkout only: the builder's sheets (`.venv/tmp/v160/`, `.venv/tmp/v163/reading.md`) and the reviewer's answers, reports and frozen copies (`.venv/tmp/review/v160/`, `.venv/tmp/review/v162/`). What they found is written under the items in one clause each, so nothing has to be redone for it.
- Waits for the owner: O13, O5, O3, O6, O7, O8, O10.

---

## 2026-12-01, checkout `leadsense-vid-core`: the rule on staying inside the folder, said again

**Asked:** whether `PREFERENCES.md` has a rule like "Never, no matter what happens, never go out of the current project folder", and if not to add it, strict: "At any cost don't get out of the project folder."

**Found:** it is there, section 2, since 2026-11-30 ("Never out of this folder, and nothing looked up outside it"). **Done:** the owner's words of today added under it as one bullet: no exception for any reason; if the work cannot go on inside the folder, it stops and the owner is asked. Nothing else changed; no item, no agent.

---

## 2026-12-01, checkout `leadsense-vid-core`: fifth round, V1.63 part 2a and review part 2 of V1.60

**Asked:** "you can go ahead with judging the 4 and the reviewer checks the finished V1.60." Part 2 of V1.63 was cut in two: the four first, the thirteen after.

**The main agent, V1.63 part 2a:** the four things no row held all stand, and no text is sent back. The name twice on the end card is one word in one sense; how the two look together goes to the still of the end card (V2.11). One lead beside many, and "next" beside "first", are judged and handed nowhere. "Radar on" beside "every hour": the caption right after the tagline says how often, so the later text limits the earlier, as in V1.60; how often the product looks is a new question for the frames (V3.8). The two lines are written in part 5. The reviewer read frozen copies, so the list could be written while it worked.

**The reviewer, review part 2 of V1.60:** right; its blind answer was the same decision; no *must*, eight *like*. The three strong ones: the row drops the cost of a restart within the hour; the question for the frames prompts its own answer; its rule leaves two answers without a case. All eight are under the item in one clause each.

**Tests:** `npm run check` exit 0. **Next, on the owner's word:** V1.63 part 2b (the thirteen), review part 3 of V1.60 (the main agent checks the eight and records).

---

## 2026-12-01, checkout `leadsense-vid-core`: fourth round, V1.63 part 1 and review part 1 of V1.60

**Asked:** "Okay, V1.63 for builder and V1.60 for viewer." Read "viewer" as the reviewer. V1.63 was a little too big for one round, so it was sized first: not cut into a new item, done in parts under the item (the counts stay), and the builder got part 1 only.

**The builder, V1.63 part 1:** the fifteen texts read in order, as a sheet. Seventeen things; thirteen already held by a row or a line; four by none: the name twice on the end card, one lead beside many, "next" beside "first", "radar on" beside "every hour". Listed under the item in one clause each, because the sheet does not travel. Nothing judged.

**The reviewer, review part 1 of V1.60:** its own answer, blind, from a copy with the decision taken out. I asked it not to tell me the answer, and have not read it (the lesson of the last round).

**Tests:** `npm run check` exit 0. **Next, on the owner's word:** V1.63 part 2 (the main agent judges the seventeen), review part 2 of V1.60 (the reviewer).

---

## 2026-12-01, checkout `leadsense-vid-core`: third round, V1.60 done, the review of V1.62 recorded

**Asked:** "Okay builder will work on v1.60 and v1.62. You do it. Also run the tests once right now." Read as, and said so first: the builder writes V1.60 down (part 3c), the main agent records the review of V1.62 itself (review part 3), and one run of the tests before anything else. The tests: `npm run check` exit 0, pytest 55 passed.

**The builder, part 3c:** V1.60 is done, by adding. One new last row in the decision log, written from the two "Held" lines and less than half as long as the row of V1.62; a line "From V1.60" on V3.8 (the question "when does it check, and when does it not?") and one on V10.8 (the setting `SCHEDULER_ENABLED`); the counters; plan v1.86; the root checklist's entry. 29 quotations checked by its script. Checked by the main agent against the copies frozen before it wrote: nothing but the standing counters and ticks changed in place. One clause the builder added by itself, pointing to row C14 for what the page's button does today, is accepted.

**The main agent, review part 3 of V1.62:** all nine findings are as the reviewer has them. The section "Independent review of V1.62" stands under V1. Rows 3 and 4 are closed by one line on V3.8: an answer between the rule's two cases sends nothing back, and a reader who sees a second measure is asked where the word came from. Row 1 is the one that matters for the method: I decided V1.62 with the first reviewer's short report in sight, so the second reviewer's blind answer is the independent check. No new item.

**Lesson:** the reviewer's report on its own answer stays unread by the main agent until the decision is written.

**Tests after the round:** `npm run check` exit 0. **Now:** 143 items, 64 done, plan v1.86; V1.60 is not yet reviewed. **Next, on the owner's word:** V1.63 (sized first), review part 1 of V1.60.

---

## 2026-12-01, checkout `leadsense-vid-core`: second round, V1.60 part 3b and review part 2 of V1.62

**Asked:** "let's have builder work on v1.60 part 3b and reviewer work on 1.62 review part 2." One small task each, on frozen copies.

**The builder, part 3b:** the line of part 2b held: fourteen quotations word for word, three clauses of mine wider than their source. The tagline does a little against the unsaid limit (one reader heard "leave the program switched on"); the README does have the hourly fetch; and with `SCHEDULER_ENABLED` off the product checks nothing by itself, while the page's button still searches. Checked at the files, right, read in a second "Held" line on item V1.60. The decision stands.

**The reviewer, review part 2 of V1.62:** right, no *must*, nine *like*, listed under the item in one clause each. The strongest: the decision was made knowing the first reviewer's answer, so it is the second reviewer's blind answer, the same decision, that is the independent check; and the new rule on V3.8 has no case for an answer between its two. The copy it read had the working lines of V1.60 taken out, so that it can still answer V1.60 blind.

**The hourly routine** ran once in this round: both passed, nothing said.

**Tests:** `npm run check` exit 0. **Next, on the owner's word:** V1.60 part 3c (the builder writes), review part 3 of V1.62 (the main agent checks the nine and records).

---

## 2026-12-01, checkout `leadsense-vid-core`: first round, V1.60 part 2b, both agents started, hourly tests

**Asked:** "All right, V1.60, part 2B. Also start up two agents and assign them tasks accordingly. Also set up a kind of scheduled automation for the test suite. We are going to run them hourly I guess." Read as: part 2b is the main agent's; each agent gets one small task, the main agent picks; one hourly routine for the tests.

**The routine:** id `bd608d133bb8f72bb274bceb9f1b13d7`, at minute 7 of every hour: `npm run check` and pytest, changes nothing, silent when both pass. It is the one thing left running, and it is removed on the owner's word (`PREFERENCES.md` section 11).

**Part 2b (the main agent):** a second "Decided" line on item V1.60, points (5) to (9). The decision of part 2a is unchanged. New in it: the limit of "every hour" stands today in no text a viewer gets, because V10.8 is open; with `SCHEDULER_ENABLED` off the product runs and checks nothing, which no note on V10.8 had; one question for the frames. Both go out as lines "From V1.60" in part 3c.

**The builder, part 3a:** part 3 was cut in three so that each is small. The builder held the line of part 2a against frozen copies: eleven quotations word for word, three places not as written (C2 is "Partly"; the second and third reader do have both facts in one answer; a paragraph named in the wrong place). Checked at the files, right, read in a "Held" line on the item. Two of the three are in my line of part 2b as well, written before the report came in; read in the same line.

**The reviewer, V1.62 review part 1 again:** the first answer was git-ignored and did not travel. A new blind answer from copies of commit `1dc66a2`: both words stand. Recorded under item V1.62.

**Lesson:** a sentence carried over from an earlier line ("the paragraph under the register", "no table has") is checked again before it is leaned on a second time.

**Tests:** `npm run check` exit 0. **Next, on the owner's word:** V1.60 part 3b (the builder), review part 2 of V1.62 (the reviewer).

---

## 2026-12-01, checkout `leadsense-vid-core`: rules read, environment set up

**Asked:** to read the preferences file and follow it for this chat, to work on the video only, and to set up the whole environment for that.

**Read:** `PREFERENCES.md` and `saas-video/PREFERENCES.md`. Neither was edited: the rule that only the video is worked on stands in the video folder's file, section 1, as the owner gave it.

**Set up, all inside this folder** (walkthrough section 8): `.venv/` with Python 3.15.2 and the packages of `requirements-dev.txt`; `saas-video/node_modules/` by `npm ci` with Node 26.13.1; the browser for rendering; temporary files, the npm cache and `HOME` under `.venv/tmp/`.

**Checked:** `npm run check` exit 0 (plan check 1519 checks, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**State:** `main` at `456563a`, so the last chat's six files are committed. 143 items, 63 done, plan v1.85. No source file changed, no agent started, no item begun, nothing left running. This entry is the only change.

**Next, on the owner's word:** V1.60 part 2b (what the decision costs and what stays open); the review of V1.62 starts again from its part 1.

---

## 2026-12-01, checkout `leadsense-vid-base`: the chat wrapped up

**Asked:** to wrap up the chat and to fulfil quickly any promise left open. Before it, a report of the chat with the percentage (video list only, by count: 63 of 143 done, 44%; script phase 58 of 63, later phases 5 of 80).

**Promises: none open.** Each reply ended on what is next, which is information and starts nothing. Part 2b of V1.60 and the review of V1.62 are open work in the list, not promises; neither was started.

**Background, this chat and this folder only:** no routine was made; no background task or monitor; `builder` and `reviewer` have finished their turns; no git stash; no untracked file. The one process from this folder is the app's own runner.

**Tests, final run:** `npm run check` exit 0 (plan check 1519 checks, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**Docs against the code:** 143 items, 63 ticked, plan v1.85, next item V1.60; the plan check holds the counts. No file changed under `app/`, `frontend/`, `alembic/`, `tests/` or the video's `src/`, `tests/` and `scripts/`.

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. `main` is at `1dc66a2`.
- Done in this chat: the review of V1.59 recorded; V1.62 done (both words for the score stay); V1.60 cut (V1.63 new), its sources gathered, and the first half of its decision written (both texts stay). The owner's rule on short rounds, said again, is in `PREFERENCES.md` section 3: a round is one small part.
- Open, first thing next: **V1.60 part 2b** (what the decision costs, what stays open, what the frames are asked), then part 3 (the builder). **The review of V1.62** has part 1 done; parts 2 and 3 are open.
- Git-ignored, this checkout only: the builder's two sheets (`.venv/tmp/v162/sources.md`, `.venv/tmp/v160/sources.md`), the reviewer's own answer on V1.62 and the copies for its review (`.venv/tmp/review/v162/`). In a new checkout: part 2b is written from the sources themselves, with the six places on item V1.60 as a guide; the review of V1.62 starts again from its part 1.
- Waits for the owner: O13, O5, O3, O6, O7, O8, O10.

---

## 2026-12-01, checkout `leadsense-vid-base`: fifth round, V1.60 part 2a

**Asked:** "Start where we got interrupted and also it should not take this long bro. If it is a little too big of a task, then just break it into multiple small ones and add them to to-do. We are only going to work on one at a time." Read as: go on with the next part, V1.60 part 2, and make it smaller. The rule is written into `PREFERENCES.md` section 3.

**Done, one small part.** Part 2 cut in two under the item. Part 2a written as a "Decided" line: **"Checks GitHub every hour." and "It runs on your own machine." stand in one film; no text is sent back.** The second text limits the first: a product that runs on your own machine checks only while it runs there. Rests on rows C2 and C21 and on the first cold reader, who named that condition when asked and whose row is marked "pass". Seven quotations held by script. The agents did not work.

**Tests:** `npm run check` exit 0; pytest 55 passed. **State:** 143 items, 63 done. Nothing is left running. **Next (information):** V1.60 part 2b. **Not committed:** six files (`PREFERENCES.md` is one more).

---

## 2026-12-01, checkout `leadsense-vid-base`: fourth round, V1.60 cut, its part 1 done

**Asked:** "V1.60 for the builder." Read as: the builder only; the reviewer got nothing, and review part 2 of V1.62 was not started.

**Sized first, by the main agent.** V1.60 held a decision and a reading. Cut before it was started: V1.60 keeps the decision, whether "Checks GitHub every hour." and "It runs on your own machine." can stand in one film; the reading of the fifteen texts for what else only shows together is the new item V1.63, placed right after it, with the notes "From V1.47" and "From the review of V1.47" on V1.11. Recorded: a "Cut on" line and a "Size" line with six small parts on V1.60, the new item, one line on V1.11, the counts (143 items; the phase table; plan v1.85, its "Next gate" row and section 13; the root checklist's two counts), a log row. Copies frozen before any decision (`.venv/tmp/review/v160/blind/`).

**Part 1, `builder`.** The sources gathered into `.venv/tmp/v160/sources.md` (git-ignored; 57 places, 453 quotations by its count), from the live files, with the product's lines that rows C2 and C21 cite read at first hand. It changed no tracked file. Six places where the "Decide" line does not sit as the records have it are written on the item: among them that the first reader's "sits oddly" answered a question that itself joined the two texts, and that its row is marked "pass".

**Tests:** `npm run check` exit 0 (plan check 1517 checks); pytest 55 passed, run only to show that nothing of the product was touched. **State:** 143 items, 63 done, plan v1.85. V1.62 is not yet reviewed. Nothing is left running.

**Next (information):** V1.60 part 2, the main agent's decision; review part 2 of V1.62 (the reviewer).

**Not committed:** the same five files.

---

## 2026-12-01, checkout `leadsense-vid-base`: third round, V1.62 part 3, held and written; V1.62 done

**Asked:** "part three: the builder checks and writes it into the decision log. Just one agent this turn." Read as: the builder only; the reviewer got nothing, and review part 2 was not started.

**Held.** The builder held the "Decided" line against the sources and stopped before writing. All 27 quotations stood. Three sentences said more than their source: the reason's second half ("each took the caption's order for an order by the score of beat 5" is the third reader's alone); "Two wordings would give the film's lines one word" (the row of V1.25 weighs more for the caption); "No reader on record misread either text" (its source is of the word "comfort"; one reader had a second reading of the figure). Four were loose ("No reader on record did"; "one number" for the table's "one thing"; a quotation of the row of V1.34 that is of beat 6's captions; answer 6 cut before "Slightly unclear."). The main agent read all seven in one added line on the item, "Held against the sources by the builder ... and read again by the main agent"; the decision did not change.

**Written by the builder, by adding** (checked by the main agent against the copies made before it wrote: only ticks and counters changed in existing lines): the decision log, one new last row with the reason right after the decision; one line "From V1.62" on V3.8; item V1.62 ticked, with its record; the progress line, the phase table and a log row; the plan's version line (v1.84) and "Next gate" row; the root checklist's two counts and the entry "Done on 2026-12-01: V1.62". No clause in the plan's register: rows C5, C6, C10, C11, C18, C19 and C21 looked at, none names V1.11 or O2 for the two words. The builder put six things into the row from the sources that neither line had (the other caption wordings by name; how the row "two readings fixed" reads the reason against "Match score"; that question 6 of the third read names the score and the record does not say whether the questions were put one at a time; the label as "Comfort score / 4 / 5" in the third read; that the storyboard does not name the column head; that beat 5's caption is one of O13's three texts).

**By the main agent after it:** the root checklist's first paragraph, the walkthrough's header and one lesson, this entry. Copies for the review are frozen (`.venv/tmp/review/v162/before/` and `after/`, git-ignored).

**Tests:** `npm run check` exit 0 (plan check 1515 checks); pytest 55 passed, run only to show that nothing of the product was touched. **State:** 142 items, 63 done, plan v1.84. V1.62 is not yet reviewed (review part 1 done, parts 2 and 3 open). Nothing is left running.

**Next (information):** review part 2 of V1.62 (the reviewer); V1.60 (the builder; size first).

**Not committed:** `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`.

---

## 2026-12-01, checkout `leadsense-vid-base`: second round, V1.62 part 2, the decision

**Asked:** "V1.62, part 2." Read as: the main agent's part and nothing more; the agents did not work, since part 3 and review part 2 wait for this line.

**Done.** The main agent read the builder's sheet (the named places, its sections on what does not sit as the "Decide" line has it and on what is not known, and six of the places the line does not name) and decided: **"Comfort score" and "matches" stand side by side; no text is sent back.** The reason in one sentence: the label is the only place where the film says what the 4 is and the caption says what the viewer gets from it, and the two readers who spoke of the two words together each took the caption's order for an order by the score of beat 5, from the words alone. Written on item V1.62 as a "Decided" line of nine points; its 33 quotations were held against the list and `src/timeline.ts` by script first.

**What is new in it.** The decision holds in both readings of "match" (a lead with a high score; the number itself, as the page's column head has it) and does not rest on "They name two things." alone. And a rule V3.8 lacked: a reader of the frames who takes "match" for a second measure beside the comfort score sends the pair back, and then the caption changes first, to "Highest scores first."; the label stays. Part 3 writes that as a line on V3.8.

**Said openly.** The main agent had read the reviewer's short report of review part 1 (its answer in one sentence and what made the question hard) before deciding; the missing rule was among it. Point (9) of the line says so, and review part 2 is told.

**Tests:** `npm run check` exit 0; pytest 55 passed, run only to show that nothing of the product was touched. **State:** 142 items, 62 done. Nothing is left running.

**Next (information):** V1.62 part 3 (the builder holds the line against the sources and writes the row), then review part 2.

**Not committed:** the same four files.

---

## 2026-12-01, checkout `leadsense-vid-base`: first round, review of V1.59 recorded, V1.62 started in small parts

**Asked:** "review part 3 of V1.59. Also we are going to fire up two agents so according to that we assign the roles or tasks." Read as: part 3 of the review is the main agent's and is done now; the two agents are started, `builder` and `reviewer`, with one small task each, chosen by the main agent.

**Review of V1.59, part 3 (the main agent).** The reviewer's report of part 2 was git-ignored and did not travel from checkout `leadsense-vid-lab`. The handover had the review done again from part 2; that was not done. The eight findings were in the main agent's notes, a clause each, and the *must* in the journal; each was checked at the files and all eight stand. Recorded in `saas-video/TODO.md`: the section "Independent review of V1.59", a "Reviewed on" line and the tick of part 3 on the item, a log row, a sentence in the progress line. The one small *must* (no line on V3.8 asked what a viewer makes of "opportunities" beside "lead" in the picture of beat 6) is closed by a line on V3.8, with no item; it also asks whether the 24 and the 9 on the page tell a viewer that not every lead is a match. One line on V1.11 (the rule for reading the nouns again after O13; "issue" is the noun bound to GitHub) and one on V1.62 (two right answers to what a match is). Four findings closed as readings in the table. The table has the findings in the main agent's words, and says so.

**V1.62, sized and started.** One question, some ten places to weigh. No new item; done in small parts written under the item (three parts, three review parts), one part of each kind in a round. Copies frozen for both agents before any decision (`.venv/tmp/review/v162/blind/`).
- Part 1, `builder`: the sources gathered into `.venv/tmp/v162/sources.md` (git-ignored; 63 places and 258 quotations by its count). It changed no tracked file. Five places where the "Decide" line does not sit as the records have it are written on the item, since the sheet does not travel.
- Review part 1, `reviewer`: its own answer, blind, in `.venv/tmp/review/v162/own-answer.md` (git-ignored). Not retold in any tracked file. Its report to the main agent gave the answer in one sentence, so the main agent's decision in part 2 is made knowing it; the record on the item says so.

**Tests:** `npm run check` exit 0; pytest 55 passed, run only to show that nothing of the product was touched. **State:** 142 items, 62 done; every finished item is reviewed. Nothing is left running; both agents have finished their turns.

**Next (information):** V1.62 part 2, the main agent's decision from the sheet; then part 3 (the builder writes) and review part 2.

**Not committed:** `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/TODO.md`.

---

## 2026-12-01, checkout `leadsense-vid-base`: rules read, environment set up

**Asked:** the owner asked to find the preferences file in the video folder, to follow its rules as habits for this chat, to work only on the video and never on the project, and to set up the whole environment.

**Rules read:** `saas-video/PREFERENCES.md` (section 1: only the video is worked on in this repository) and the root `PREFERENCES.md` it points to (11 sections). What the owner said is already in section 1 of the video's file, so neither file was changed.

**Start state:** `main` at `1dc66a2` ("Sync LeadSense-Video updates from leadsense-vid-lab"), so the work of the last chat is committed. Video list: 142 items, 62 done, plan v1.83.

**Set up, all inside the repository** (walkthrough section 8): `.venv/` with Python 3.15.2 and `requirements-dev.txt`; `npm ci` in `saas-video/` with Node 26.13.1; the renderer's browser fetched with `npx remotion browser ensure` into `saas-video/node_modules/.remotion/`. Temporary files, the npm cache and `HOME` under `.venv/tmp/`.

**Checks:** `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1504 checks, 13 node tests); pytest 55 passed, run only to show that nothing of the product was touched.

**Changed:** this entry only. No source file, no list item, no agent started, nothing left running.

**Next (information, starts on the owner's word):** review part 3 of V1.59 (the reviewer's report did not travel with the commit, so the review is done again from part 2), then V1.62.

---

## 2026-11-30, checkout `leadsense-vid-lab`: the chat wrapped up

**Asked:** the owner asked to wrap up the chat and to fulfil quickly any promise left open.

**Promises: none open.** Every reply of this chat was read again for something the agent said it would do. "I'll report when both are in" (first round) was done in the same round. Each other reply ends on what is next, which is information and starts nothing (`PREFERENCES.md` section 1). Part 3 of the review of V1.59 is open work in the list, not a promise; it was not started.

**In between, on the owner's word:** the numbers were given (video list only, by count: 62 of 142 done, 80 left; script phase 57 of 62, the later phases 5 of 80), and the tests were run once.

**Background, checked for this chat and this folder only:** no routine was made in this chat; no background task or monitor; `builder` and `reviewer` have finished their turns and hold no process; no test run, render, browser or server from this folder; no git stash; no untracked file in the tree.

**Tests, final run:** `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1504 checks, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**Docs against the code:** the counts in the list, the plan and the root checklist agree (the plan check holds them): 142 items, 62 done, plan v1.83, next item V1.62. No source file changed in this chat (`git diff` shows nothing under `app/`, `frontend/`, `alembic/`, `tests/` or the video's `src/`, `tests/` and `scripts/`). No file was added.

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. `main` is at `dbdaf4d`.
- Done in this chat: environment set up; four rounds. V1.59 cut (its second half is V1.62) and done: the film's four nouns stay as they are. V1.57 and V1.58 reviewed: both right, nothing in the film or the decision log must change; small things in the main agent's own notes put right by adding. The review of V1.59 cut into three parts under the item; parts 1 and 2 done.
- Open, first thing next: **review part 3 of V1.59.** The reviewer's report is `.venv/tmp/review/v159/report.md` (git-ignored, this checkout only): right, one small *must* (the word "opportunities" beside "lead" in the picture of beat 6 is asked by no line on V3.8) and seven *like*. They are not checked at the files and not recorded. In a new checkout that report is gone: only its *must* is written down in a tracked file (the entry of the fourth round below), so there the review is done again from part 2.
- Then, in the list's order: V1.62 (the builder; size first), V1.60, V1.61, then V1.11 and V1.5, which wait for O13.
- The owner's rules of this chat, both in the root `PREFERENCES.md`: replies of one line, more only where something is important (section 1); a round that runs long is cut into parts in the list, one part in a round (section 3).
- Waits for the owner: O13, O5 (the note on the end card's address), and unchanged: O3, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-lab`: fourth round, review of V1.59, part 2 done

**Asked:** "go ahead", kept short, replies of one line. Read as: the part that was named as next, part 2, and nothing more.

**Done.** The reviewer held V1.59 against its own answer on the frozen copies and wrote `.venv/tmp/review/v159/report.md`. Its verdict: the decision is right and is the one it came to blind; the writing is right; 69 of 69 quotations stand; one small *must* (the word "opportunities" beside "lead" in the picture of beat 6 is asked by no line on V3.8) and seven *like*. The main agent has not checked the findings at the files yet and nothing of them is recorded: that is part 3. Part 2 is ticked under item V1.59 in `saas-video/TODO.md`.

**Tests:** `npm run check` exit 0. **State:** 142 items, 62 done; V1.59 not yet reviewed (parts 1 and 2 of 3 done). Next: review part 3. Nothing is left running. Not committed: the same six files.

---

## 2026-11-30, checkout `leadsense-vid-lab`: third round, the review of V1.59 cut in three, part 1 done

**Asked:** the owner said the tasks are taking a little too long, to break a long one into small ones and add them to the to-do, and to move on to V1.59, the review only.

**Read as:** a round that runs long is too big, reviews and the main agent's own recording included. Written into the root `PREFERENCES.md`, section 3. The reviewer only this round; the builder gets nothing.

**Done.** The review of V1.59 is cut into three parts, written as three lines under item V1.59 in `saas-video/TODO.md` (no new numbered items, so no count changed): part 1, the reviewer's own blind answer; part 2, the item held against it; part 3, the main agent checks the findings and records them. Only part 1 was done: the reviewer wrote `.venv/tmp/review/v159/own-answer.md` from copies of commit `dbdaf4d`, where V1.59 is undecided, and had seen nothing of the decision. Its answer is not held against the item yet and is not retold here.

**Tests:** `npm run check` exit 0 (plan check 1504 checks, 13 node tests). pytest was not run: no file but the list, this journal and `PREFERENCES.md` changed.

**State:** 142 video items, 62 done; V1.59 not yet reviewed (part 1 of 3 done). Next: review part 2 of V1.59, then part 3; V1.62 for the builder. Nothing is left running. Not committed: the same six files.

---

## 2026-11-30, checkout `leadsense-vid-lab`: second round, V1.58 reviewed

**Asked:** the owner said to review V1.58 only this time.

**Read as:** one agent this round, the reviewer, on the review of V1.58; the builder gets nothing, and V1.62 is not started. Told to the owner before the reviewer was sent.

**The reviewer, V1.58.** Step 1, its own answer, from copies of the list, the plan and the root checklist as in commit `6d7a3b1` (before V1.58 existed) and the item's question lines. It was asked first to say what it had already seen of V1.58, because in the review of V1.57 it had the whole list of commit `dbdaf4d` open: it knew the outcome (all three texts confirmed, the one change accepted, a clause on row C21) and none of the reasons. So its agreeing on the outcome proves little, and the review's record says so; a third agent is not allowed (root `PREFERENCES.md` section 4). Step 2 on frozen copies. Verdict: right, the main agent's decision and the builder's writing; no *must*; seven *like*, two of some weight. 43 quotations checked by its script, none missed; every count holds; written by adding.

**The findings, in short.** Six come from the main agent's own lines. The row hands "in the film" to V3.8, which reads still frames; at the film's pace the last headline has no reader and had no owner. The line "From V1.58" on V3.8 said "confirmed on readings of text" where the row has a judgement with one remark behind it. An answer "the dashboard" may hide a reader who thinks the checking runs somewhere else. On screen the nearest sentence before the headline is the tagline in the dark block, so "the radar" is a possible answer too. The line sent the headline "back to V1.58", a ticked item. One wording that fits the hold, "Runs on your own machine.", was weighed in no row.

**Recorded by the main agent, by adding.** The section "Independent review of V1.58" before `## V2` in `saas-video/TODO.md`, each finding held against the files first; a "Reviewed on" line on V1.58; one line on V3.8 (how its line "From V1.58" is read; one further question, where the checking runs; "the radar" counts as the product); one line on V3.7 (the viewer test is to show what the viewer took to run on their own machine); the progress line, a log row and the root checklist's first paragraph; two lessons in the walkthrough, section 6. One *like* is closed by a judgement of the main agent (O12): "Runs on your own machine." is not taken, on the plan's rule that a headline is a full sentence. No new item. The plan did not change.

**Tests:** `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1504 checks, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**State:** 142 video items, 62 done; plan v1.83. Not yet reviewed: V1.59. Next in the list's order: V1.62 (the builder; its size is looked at first), then V1.60, V1.61, V1.11 and V1.5 (the last two wait for O13). No word and no frame of the film changed; no product file changed. Nothing is left running.

**Not committed (commits are the owner's):** the same six files as after the first round. `main` is at `dbdaf4d`.

---

## 2026-11-30, checkout `leadsense-vid-lab`: first round, V1.59 done and V1.57 reviewed

**Asked:** the owner said to start both agents and to start working.

**Read as:** the round starts at once, one task for each agent (root `PREFERENCES.md` section 4), the tasks the main agent's to pick: the next item of the video list, V1.59, to the builder, and the oldest open review, V1.57, to the reviewer. Told to the owner before the agents were sent.

**Before the round, by the main agent.**
- V1.59 was a little too big and was cut in the list first (the owner's rule, section 3). It held two questions. It keeps the nouns for what the film is about: "lead", "issue", "match" and "opportunity" side by side. The two words for the score, the label "Comfort score" beside "matches", are the new item V1.62, placed right after it. The list went from 141 to 142 items; plan v1.82.
- The decision of V1.59 was made by the main agent (O12, design is the agent's) and written on the item before it went out, each quotation checked by a script against its source: the four nouns stand as they do, no text is sent back.
- Copies frozen under `.venv/tmp/review/`: `v159/before/` and `after/`; for the review of V1.57 a blind folder (the three files as in commit `6d7a3b1`, before V1.57 existed, with the item's question lines) and `before/` and `after/` (`6d7a3b1`, `dbdaf4d`).

**The builder, V1.59.** It held every sentence of the decision against its source and stopped before writing, as in every item so far: nine places and five things left out. The main agent checked each at the files; all were right. The weightiest: a count of how often the film changes noun leaned on an older note that counted three nouns, not four; "opportunity" beside "lead" had been weighed before, in the row of the opening, with a job for each word that the new judgement had given to the other; "each wording" was too wide; two quotations were cut short. The decision did not change. It was read again in one added line on the item ("Held against the sources by the builder"), and the builder then wrote, by adding: one new last row in the decision log of `saas-video/TODO.md`, the item's tick and record, the standing lines, the plan's version clause (v1.83) and "Next gate" row, and the root checklist's paragraph and entry. It took five narrower readings of the added line, each named in the item's record. No clause in the claims register, no line on another item, O2 not ticked.

**What V1.59 says, in short.** The film uses four words for what it is about, and they stay: "issue" says what the thing is, "lead" is the film's and the product's name for it, "opportunity" is the plainer word in the product's own sentence, "matches" are the leads with a high score. One line of the film ties two of them (the hook); none says what a match is. That costs something, and each cost has its place: whether every stored issue is a lead or only the high scorers is for the description (V10.8); what a viewer makes of the words with the pictures is asked with the frames (V3.8). If the owner's answer to O13 changes a text with one of the four words, the nouns are read again for it.

**The reviewer, V1.57.** Step 1 alone and blind: its own answer, from copies without the decision. Step 2 on frozen copies, while the builder wrote. Verdict: right, the main agent's decision and the builder's writing; its own answer is the same decision (the end card keeps no line above the address that says what to do there). 76 quotations checked by its script, none missed. Two *must*, both small, both wording, both in the main agent's own notes: the root checklist's entry for V1.57 said "Every part of O2 is decided now", which was not so; a note on V10.2 said "the card has no verb", which the decision itself says is not true by the letter (the tagline is an order). Eight *like*.

**Recorded by the main agent, by adding.** The section "Independent review of V1.57" before `## V2` in `saas-video/TODO.md`, each finding held against the files first; a "Reviewed on" line on V1.57; one line under the root checklist's entry for V1.57; one line each on V10.2, V3.7 (the viewer test is where the card is seen in motion: if viewers do not name the address, V1.57 is asked again) and V2.11 (how to read plan 9's "No verb stands above the address"); one sentence at the end of an owner cell in the review of cut v0.3; the progress line, a log row and the root checklist's first paragraph. One *like* is closed by a judgement of the main agent (O12): the reasons the decision leans on speak against a line with any verb, so no wording for one is weighed. No new item. No line on V3.8.

**Tests:** `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1498 checks, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**State:** 142 video items, 62 done; plan v1.83. Not yet reviewed: V1.58 and V1.59. Next in the list's order: V1.62 (the builder; its size is looked at first), then V1.60, V1.61, V1.11 and V1.5 (the last two wait for O13). No word and no frame of the film changed; no file under `app/`, `frontend/`, `alembic/`, `tests/` or the video's `src/`, `tests/` and `scripts/` changed. Nothing is left running: both agents have finished their turns.

**Not committed (commits are the owner's):** `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. `main` is at `dbdaf4d`.

**Waits for the owner:** O13 (what the film is about once the product reads more sources than GitHub), O5 (the note on the end card's address), and unchanged: O3, O6, O7, O8, O10. A licence for the repository is the owner's as well: a licence file is the first thing that opens the question of a verb on the end card again.

---

## 2026-11-30, checkout `leadsense-vid-lab`: rules read, environment set up

**Asked:** the owner said that only the video part of the project is worked on, asked to read the preferences file (in the video folder), to treat it as a habit for this chat, to set up the whole environment by it, and to keep replies to one line, with more lines where something is important.

**Rules:** `saas-video/PREFERENCES.md` read, 18 lines, one section: only the video is worked on in this repository; `npm run check` after every change to the video; pytest only to show that nothing of the product was touched; progress is the video list's alone. It points to the root `PREFERENCES.md` for the other rules, so that file was read too, 80 lines, 11 sections. Both are followed from this turn. The video file did not change. One rule was new to the root file and was written into it in this turn, as the file asks: replies of one line, more lines only where something is important (section 1, the owner's words and the reading).

**Start state:** `main` at `dbdaf4d` ("Sync LeadSense-Video updates from leadsense-vid-next"), tree clean: the three rounds of the last chat are committed by the owner. 141 video items, 61 done, plan v1.81, next item V1.59; V1.57 and V1.58 are not yet reviewed.

**Set up, all inside the repo (walkthrough section 8):** `.venv` with Python 3.15.2 and `requirements-dev.txt`; `TMPDIR`, pip's and npm's caches and `HOME` under `.venv/tmp`; `npm ci` in `saas-video/` (Node 26.13.1); the renderer's browser with `npx remotion browser ensure`. Both installs ran side by side in one command and ended with it. Nothing rendered: `saas-video/out/` does not exist.

**Tests:** `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1463 checks, 13 node tests), run again after this entry and the line in `PREFERENCES.md` were written; pytest 55 passed, run once to show that the product's copy is as it was.

**Not done, on purpose:** no source code changed, no file of the product touched, no agent started, no list item begun, nothing left running. This entry and the one rule in `PREFERENCES.md` are the only tracked changes.

**Next in the video list's order:** V1.59 (the builder; its size is looked at first), the reviews of V1.57 and V1.58 (the reviewer, one in a round; the copies of the last chat did not travel, so the blind copy is made by cutting the item's own lines, its decision-log row and its plan clause), then V1.60, V1.61, and V1.11 and V1.5 (both wait for O13). The agents `builder` and `reviewer` are started once, on the owner's word. Waits for the owner: O13, O5 (the note on the end card's address), and unchanged: O3, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-next`: the chat wrapped up

**Asked:** the owner asked for any promise left open to be fulfilled, and then to wrap up the chat.

**Promises: none open.** Every reply of this chat was read again for something the agent said it would do. Each was done in the turn it was said in: the preferences read and the environment set up; each round's tasks given, checked and recorded; the note at O5 explained; the percentage given; the video's tests run. "Next" at the end of a reply is information and was not started (`PREFERENCES.md` section 1). The reviews of V1.57 and V1.58 and item V1.59 are open work, not promises; none was started.

**Not understood, and said so:** in the message that started the third round the owner's words "We need to start the 21" were not understood. Nothing was done on them; the owner was asked and has not said.

**Background, checked for this chat and this folder only:** no routine was made in this chat; no background task or monitor; `builder` and `reviewer` have finished their turns and hold no process; no test run, render, browser or server from this folder; no open port; no git stash.

**Tests, final run:** `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1463 checks, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**Docs against the code:** the counts in the list, the plan and the root checklist agree (the plan check holds them): 141 items, 61 done, plan v1.81, next item V1.59. No source file changed in this chat (`git diff` shows nothing under `app/`, `frontend/`, `alembic/`, `tests/` or the video's `src/`, `tests/` and `scripts/`). No file was added. The walkthrough's section 8 (how to run things) is as the code is.

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. `main` is at `6d7a3b1`.
- Done in this chat: environment set up; three rounds. V1.53 reviewed (right, nothing that must change). V1.56 cut, done and reviewed: an address stays on the end card, and which address it is stays the owner's (O5). V1.57 done: the end card keeps no line above the address that says what to do there. V1.11 cut into four small readings of the fifteen texts, V1.58 to V1.61, and V1.58 done: "it" stays as it is. In each of the three items the builder first stopped on sentences of the main agent's decision and wrote after they were read again on the item. The list went from 136 to 141 items, from 58 to 61 done. No word and no frame of the film changed.
- The owner's rule of this chat: one task for each agent, said again (root `PREFERENCES.md`, section 4); in the third round only one agent worked, on the owner's word.
- Not yet reviewed: V1.57 and V1.58. The frozen copies under `.venv/tmp/review/` do not travel: in a new checkout the before-copy is the committed file (`git show`), and a blind copy is made by cutting the item's "Size", "Decided" and "Held against" lines, its row in the decision log and its clause in the plan.
- Next in the video list: V1.59 (the nouns side by side; its size is looked at first), V1.60, V1.61, then V1.11 and V1.5, which wait for O13.
- A new chat: read both preferences files, set up the environment (walkthrough section 8), start `builder` and `reviewer` once, wait for the owner's word. The builder's brief names the root checklist's "- Done on" entry among what is written.
- Waits for the owner: O13 (what the film is about, now that the product is to read more sources); O5, with a note at the end of its line: is the address on the end card, `github.com/ashu-s1ngh/LeadSense`, still where the product is kept; unchanged: O3 (sound), O6 (extras), O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-next`: third round, the builder only: V1.11 cut, V1.58 done

**Asked:** the owner asked how much of the project is done (answered for the video list alone: 60 of 137 items, about 44%, by count and not by effort), then for the video's tests to be run once (`npm run check` exit 0, 1446 plan checks, 13 of 13 tests; pytest was not run, as asked), then: "let's work on v1.1, 1.11, and only start one of the agents this run. We need to start the 21. We are going to take it a little slow." Read as: V1.11, with the builder only; the review of V1.57 waits. The words "start the 21" were not understood and nothing was done on them. The reading was said to the owner before the work began.

**Before the round, by the main agent.** V1.11 held one reading of fifteen texts with five questions gathered on it by its notes, the concept's sentence and the tick of O2. Cut a third time: four items stand before it, V1.58 (what "it" refers to from line to line), V1.59 (the nouns side by side), V1.60 (the caption of beat 4 beside the headline of beat 7, and what else only shows together), V1.61 (the tagline, shown twice). V1.11 keeps the concept's sentence and the tick; both wait for O13. 141 items; plan v1.80. The owner was told of the cut. The decision of V1.58 was made and written on the item: the pronoun stands as it does in all three texts that have it.

**The builder (V1.58).** It stopped before writing, on five places: the one remark on the pronoun was an answer to "What read oddly?", so it was not made unasked and was more than noticing; the first cold reader, the only one who saw the headline on a frame, was left out; two readers' summaries do put "your own machine" on the dashboard, where the decision said no table has that; the readers of beat 2 answered with the later lines in sight; and row C21 of the plan hands the pronoun to V1.11 by name, so the plan needs a clause after all. The main agent checked each, added one line on the item, and the builder wrote: one new last row of the decision log, one clause at the end of row C21, the item's record, the standing lines and the root checklist's entry (plan v1.81). One line "From V1.58" on V3.8 is the main agent's: what runs on your own machine? No word, no mark and no frame of the film changed.

**The reviewer:** not started in this round, on the owner's word. V1.57 and V1.58 are not yet reviewed.

**Tests:** `npm run check` exit 0 after the cut, after the narrowing line, after the builder and after recording (plan check 1463 checks at the end, 13 node tests); pytest 55 passed after the builder, run to show that nothing of the product was touched.

**Docs:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (version line, "Next gate" row, section 13, row C21), `TODO_CHECKLIST.md` (the video's standing lines and one entry), the walkthrough (header line, two lessons), this journal. Nothing under `app/`, `frontend/`, `alembic/`, `tests/` or the video's `src/`, `tests/` and `scripts/` changed. Nothing is left running.

**State:** 141 video items, 61 done. Not yet reviewed: V1.57 (copies `.venv/tmp/review/v157/`), V1.58 (copies `.venv/tmp/review/v158/`: `before/`, `after/`). Next in the list's order: V1.59 (the nouns; its size is looked at first), V1.60, V1.61, then V1.11 and V1.5 (both wait for O13). Waits for the owner: O13; O5, with its note; unchanged: O3, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-next`: second round: V1.57 done, V1.56 reviewed, no new item

**Asked:** the owner said "All right, V1.57" and asked what the note at O5 was. Answered in plain words: the film's last card shows `github.com/ashu-s1ngh/LeadSense`; the owner has said that the product is kept somewhere else now, so from this folder it cannot be told whether that address is still right; if it has moved, the new one is the owner's to give. Read as a round of one task for each agent: V1.57 to the builder, and the check of V1.56, finished in the round before, to the reviewer (`PREFERENCES.md` section 4: a finished item gets its independent review when the reviewer is free). Said to the owner before the agents got their tasks.

**Before the round, by the main agent.** V1.57 sized: it decides for the film's card only; the poster and the social card are V10.2's (one line there). Not cut. Decided and written on the item: the end card stays without a verb, the decision of V1.14 is confirmed and not reopened.

**The builder (V1.57).** It stopped before writing, on five places. The card has a verb after all: the tagline is an order, so what is confirmed is "no line above the address that says what to do there". Two of the three readers the decision called on had read the texts and never seen the card, and each had been asked for the next step. Of V1.14's five reasons the decision can lean on two (no licence file as far as this folder shows; a fourth thing on the card) and not on the headline, the typing or the link beside the film. The bumper shows the address without the film around it as well. The main agent checked each, added one line on the item and one line each on V10.4 (the bumper) and V1.11 (the tagline as an order), and the builder wrote: one new last row of the decision log, one clause at the end of row R11 in plan 3, the item's record and the standing lines (plan v1.79). No word, no mark and no frame of the film changed. Every part of O2 is decided now; the tick is V1.11's and waits for O13.

**The reviewer (V1.56).** Own answer first, from the copies committed before the cut: an address stands, C8 stays "To confirm". Then the check: the decision, its row and the clause on C8 are right; two small *must* in the record. One: the record said the root checklist had its entry for V1.56, and it had none; the main agent's brief had not asked for it. Added, with the one for V1.57. Two: "the address cut short fails today" said too much; shortened together with its typing it passes. Read in one line on V1.56, and V3.10 has what holds today. Eight smaller findings: one sentence more on O5 (the third reader of "s1ngh"), one line on V9.3 (row C8 must have left "To confirm" on the day of the claims check), one on V11.2 (the post's text carries the address); two were closed already by the lines of V1.57 on V3.8, V10.2 and V10.4; three readings. No new item and no row in the decision log; the reviewer asked for none.

**Tests:** `npm run check` exit 0 after the decision lines, after the narrowing line, after the builder and after recording (plan check 1446 checks at the end, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**Docs:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (version line, "Next gate" row, row R11), `TODO_CHECKLIST.md` (the video's standing lines and two entries), the walkthrough (header line, four lessons), this journal. Nothing under `app/`, `frontend/`, `alembic/`, `tests/` or the video's `src/`, `tests/` and `scripts/` changed. Nothing is left running.

**State:** 137 video items, 60 done. Not yet reviewed: V1.57 (copies under `.venv/tmp/review/v157/`: `before/`, `after/`). Next in the list's order: V1.11 (reads the fifteen texts side by side; its size is looked at first; the tick of O2 waits for O13), then V1.5 (waits for O13). Waits for the owner: O13; O5, with its note; unchanged: O3, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-next`: agents started, first round: V1.56 cut and done, V1.53 reviewed, new item V1.57

**Asked:** the owner said: "let's review the v1.53 part and also we are going to fire up two agents and assign them tasks. Remember, only one at a time. It should also be in the preferences file so you should remember that for the chat." Read as: one task for each agent in this round and in the chat; the review of V1.53 to the reviewer, the next item of the video list, V1.56, to the builder. Said to the owner before the agents were started.

**The rule.** One task for each agent was in the root `PREFERENCES.md` already (sections 3 and 4), and `saas-video/PREFERENCES.md` points there for it. The owner's words of today are added to section 4 as said again; nothing else in either file changed.

**Before the round, by the main agent.** V1.56 held two decisions and was cut: it keeps the address of the end card, and the card without a verb is the new item V1.57, written so that it can be done cold (137 items; plan v1.77). The decision of V1.56 was made and written on the item ("Size", "Decided"): an address stands on the card as it does; which address it is stays the owner's (O5), and row C8 keeps its mark, "To confirm". O13's default was read as letting the item go on: the address names GitHub as the place of a repository, not as a source of leads; written as a reading. Seen on the way and written at the end of the line of O5 for the owner: the owner has said that the product is split off somewhere else; the address on the card is the clone address of the README, and this checkout's own remote is another repository. Whether the address on the card is where the product is kept today is not known here and was not looked up.

**The builder (V1.56).** Started new, `builder`. It held each sentence of the decision against its source and stopped before writing, on six places: two readers were given one answer where the records differ (one table row names no next step; one reader "would search for the name instead"); "no test holds the address" was true two days ago and is half true today (a test holds its length; tried on a scratch copy); a note was quoted for something it does not hold; "in any of its ways" said more than the test does; and a count of sentences. The main agent checked each at its source, added one line on the item that reads the decision again, and one line on V10.8 for what nothing held (what the viewer finds at the address). The builder then wrote: one new last row of the decision log, one clause at the end of row C8, the item's record and the standing lines (plan v1.78). No word, no mark and no frame of the film changed.

**The reviewer (V1.53).** Started new, `reviewer`. Its first step was sent alone: its own answer on the wordmark and the tagline, from the copies committed before the decision. Both confirmed, as decided. The second step, on the copies committed after the item: right, no *must*, eleven *like* and one point handed on. Closed with no new item and no row in the decision log: one line on V3.8 (the end card is read there as still frames, not in motion; what on the frame made the reader expect an alert, since the film draws rings and plays a ping beside "radar"; the answer meant), one on V1.11 (the tagline is read with three rows in hand; a card without the tagline is weighed there), one on V1.57 (the poster and the social card show the card without the headline and the typing that the missing verb rests on). Five readings are in the review's table.

**Tests:** `npm run check` exit 0 after the cut, after the narrowing line, after the builder and after recording (plan check 1403 checks at the end, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**Docs:** `saas-video/TODO.md` (items V1.53, V1.56, V1.57, lines on O5, V10.8, V3.8 and V1.11, the review's section, the decision log, the log), `saas-video/PRODUCTION_PLAN.md` (version line, "Next gate" row, section 13, row C8), `TODO_CHECKLIST.md` (the video's standing lines), the walkthrough (header line, three lessons), `PREFERENCES.md` (section 4), this journal. Nothing under `app/`, `frontend/`, `alembic/`, `tests/` or the video's `src/`, `tests/` and `scripts/` changed. Nothing is left running: both agents have finished their turns.

**State:** 137 video items, 59 done. Not yet reviewed: V1.56 (copies under `.venv/tmp/review/v156/`: `before/` right before the builder wrote, `before-record/` right after). Next in the list's order: V1.57 (the card without a verb; its size is looked at first), then V1.11, V1.5 (both wait for O13). Waits for the owner: O13; O5, with the new note; unchanged: O3, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-next`: rules read, environment set up

**Asked:** the owner said that only the video is worked on, asked to read the preferences file of the video folder, to follow it as a habit in this chat, and to set up the whole environment by it.

**Rules:** `saas-video/PREFERENCES.md` read, 18 lines, one section: only the video is worked on in this repository; `npm run check` after every change to the video; pytest only to show that nothing of the product was touched; progress is the video list's alone. It points to the root `PREFERENCES.md` for the other rules, so that file was read too, 80 lines, 11 sections. Both are followed from this turn. Nothing in either changed, so neither was edited.

**Start state:** `main` at `6d7a3b1` ("Sync LeadSense-Video updates from leadsense-vid-work"), tree clean: the three rounds of the last chat and `saas-video/PREFERENCES.md` are committed by the owner. 136 video items, 58 done, next item V1.56; V1.53 is not yet reviewed.

**Set up, all inside the repo (walkthrough section 8):** `.venv` with Python 3.15.2 and `requirements-dev.txt`; `TMPDIR`, pip's and npm's caches and `HOME` under `.venv/tmp`; `npm ci` in `saas-video/` (Node 26.13.1, npm 11.20.0); the renderer's browser with `npx remotion browser ensure`. Both installs ran side by side in one command and ended with it. Nothing rendered: `saas-video/out/` does not exist.

**Tests:** `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1365 checks, 13 node tests); pytest 55 passed, run once to show that the product's copy is as it was.

**Not done, on purpose:** no source code changed, no file of the product touched, no agent started, no list item begun, nothing left running. This entry is the only tracked change.

**Next in the video list's order:** the review of V1.53 (the reviewer; the before-copy is `git show bc74a1b:saas-video/TODO.md`), then V1.56 (its size is looked at first, and whether O13's default lets it go on), V1.11, V1.5 (both wait for O13). The agents `builder` and `reviewer` are started once, on the owner's word. Waits for the owner: O13, and unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-work`: the chat wrapped up

**Asked:** the owner asked whether the preferences of the file that was changed last were carried to the new one, and to wrap up the chat and fulfil any promise left open.

**The two preferences files, as told to the owner.** No file was deleted. One rule, that only the video is worked on here, was taken out of the root `PREFERENCES.md` and stands whole in `saas-video/PREFERENCES.md`, in the owner's words and with its reading. The root file's eleven sections are as they were and are not copied into the new file; the new file says that they hold for the video as well and where they are.

**Promises: none open.** Every reply of this chat was read again for something the agent said it would do. Each was done in the turn it was said in: the rules read and the environment set up; each round's task given, checked and recorded; the report and the percentage given; the rule written, then moved. "Next" at the end of a reply is information and was not started (`PREFERENCES.md` section 1). The review of V1.53 is the owner's plan for a later turn ("Review, we will do in the next turn") and was not asked for since; it is open work, not a promise, and was not started.

**Background, checked for this chat and this folder only:** no routine was made in this chat; no background task or monitor; `builder` and `reviewer` have finished their turns and hold no process; no test run, render, browser or server from this folder; no git stash.

**Tests, final run:** `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1365 checks, 13 node tests); pytest 55 passed, run to show that nothing of the product was touched.

**Docs against the code:** the counts in the list, the plan and the root checklist agree (the plan check holds them): 136 items, 58 done, plan v1.76, next item V1.56. No source file changed in this chat (`git diff` shows nothing under `app/`, `frontend/`, `alembic/`, `tests/` or the video's `src/`, `tests/` and `scripts/`). One file was added, `saas-video/PREFERENCES.md`; the walkthrough's file map names it now. The walkthrough's section 8 (how to run things) is as the code is.

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`, and the new, untracked `saas-video/PREFERENCES.md`. `main` is at `bc74a1b`.
- Done in this chat: environment set up; three rounds. V1.54 (two sentences in the record of the last headline) done and reviewed; its review found one sentence of the main agent's that said too much, which became V1.55, done and reviewed with nothing that must change; that chain of corrections is ended. V1.53 cut: the wordmark and the tagline of the end card are confirmed as they stand; the address and the card without a verb are the new item V1.56. In each of the three items the builder first stopped on a sentence of the main agent's decision and wrote after it was narrowed on the item. The list went from 134 to 136 items, from 55 to 58 done. No word and no frame of the film changed.
- The owner's rules of this chat: one task for each agent, one at a time (root `PREFERENCES.md`, sections 3 and 4); only the video is worked on in this repository (`saas-video/PREFERENCES.md`).
- Next in the video list: the review of V1.53 (the reviewer; copies under `.venv/tmp/review/v153/`, which do not travel: in a new checkout the before-copy is `git show bc74a1b:saas-video/TODO.md`), then V1.56 (its size is looked at first, and whether O13's default lets it go on), V1.11 (the reading can be done, the tick waits for O13), V1.5 (waits for O13).
- A new chat: read both preferences files, set up the environment (walkthrough section 8), start `builder` and `reviewer` once, wait for the owner's word.
- Waits for the owner: O13 (what the film is about, now that the product is to read more sources); unchanged: O3 (sound), O5 (address), O6 (extras), O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-work`: the video-only rule moved to the video folder's preferences file

**Asked:** the owner asked which preferences file the rule had been added to, and said: "There should be a preferences file in the video folder too so only add it to that one."

**Found:** the repository had one preferences file, `PREFERENCES.md` at the root (searched by name, outside `.venv/`, `node_modules/` and `.git/`); the rule had gone there, as section 12. `saas-video/` had none.

**Done:** `saas-video/PREFERENCES.md` made, with the rule as its first section, in the owner's words and with the same reading as before, and a line that the owner's other rules are in the root file and hold there too. Section 12 taken out of the root `PREFERENCES.md`; its first lines say where the rule went. So the rule stands in the video folder's file and only there. The root checklist has a new first paragraph and the walkthrough's header line says it; the entry below, which names section 12, stays as written and is read with this one.

**Why a new file was made without asking again:** the owner named the file and where it belongs; making it is small and easy to undo; the reply says that it did not exist before.

**Not changed:** any item, any count, the plan, the list, any source file. No agent had a task.

**Tests:** `npm run check` exit 0 (plan check 1365 checks, 13 node tests).

**State:** the video list has 136 items, 58 done. V1.53 is not yet reviewed. Nothing is running. Not committed: the six files as before and the new `saas-video/PREFERENCES.md`.

**Next in the video list:** the review of V1.53, then V1.56, V1.11, V1.5.

---

## 2026-11-30, checkout `leadsense-vid-work`: the owner's rule: only the video is worked on in this repository

**Asked:** after a report of the chat that gave a percentage for the video, for the product's list and for both together, the owner said: "add this into the preferences file. We are only going to work in this repo on the video. I think you have been working on the project itself. The project is split off somewhere else so we are not going to work on that. We are going to just work on the video."

**What this chat did touch:** the video's records only (`saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md`) and the root documents; no file under `app/`, `frontend/`, `alembic/` or `tests/`, and no item of the product's list. What gave the impression: the report counted the product's list into the percentage, and pytest, the product's suite, was run and named each round. Told to the owner in one line.

**Written:** `PREFERENCES.md`, new section 12, with how it is read: the work here is the film; no product item is started, cut or decided and no product file is changed; the product's files in this copy are read where the film needs a fact, never changed; tasks, "Next" and progress are the video's, and a percentage is the video list's; the scope items 3.7 to 3.13 and D6 stay written and are not worked here, O13 stays the film's open question; `npm run check` after every change to the video, pytest only to show that nothing of the product was touched; the place the product is kept is not looked for. The root checklist has a new first paragraph that says so; the walkthrough's header line too.

**Not changed:** any item, any count, the plan, the list, any source file. No agent had a task.

**Tests:** `npm run check` exit 0 (plan check 1365 checks, 13 node tests).

**State:** the video list has 136 items, 58 done (43 percent). V1.53 is not yet reviewed. Nothing is running. Not committed: the same six files.

**Next in the video list:** the review of V1.53, then V1.56, V1.11, V1.5. Waits for the owner: O13, and unchanged O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-work`: third round, the builder only: V1.53 cut and done, new item V1.56

**Asked:** the owner said "V1.43, let's just work on it. Review, we will do in the next turn."

**Read as:** V1.53, the next open item, which the last reply had named; V1.43 has been done since 2026-11-29. The reading was told to the owner in the first reply of the turn. One task, to `builder`; the `reviewer` had none in this round, on the owner's word.

**Cut before it went out (the main agent, the owner's rule on task size).** V1.53 held the three texts of the end card and the decision on the verb. It keeps the wordmark, "LeadSense", and the tagline, "Keep your opportunity radar on.": one unit, one register row (C7). The address, with the decision of V1.14 to leave the card without a verb, is the new item **V1.56**, right after it, written to be done cold; what the builder of V1.50 had seen and left for the end card (the third reader's "get it running", `package.json` with "UNLICENSED") is named on it. Title of V1.53 changed, a line "Cut on 2026-11-30"; plan v1.75, 136 items.

**Decided before it went out (the main agent, O12):** both texts are confirmed as they stand on the end card. The name is the product's and states nothing. The tagline is the product's own sentence and the brand's line under the name (C7); its showing in beat 3 was confirmed in V1.32. Weighed, each from its table: the first reader took it on the end card as a slogan with "a faint literal meaning as well: leave the program switched on", which is what V1.14 was after; "radar" made the same reader half expect a ping or alert, a cost that stays with the description; "opportunity radar" hints at paid work and promises none; the third reader found it "slogan-like but clear". Every quotation was checked against the files by script before the line went on the item.

**The builder stopped once, rightly, on two sentences.** Every quotation was word for word; two sentences left something out. (1) The tables have a fourth reader: the cold reader of cut v0.3, whose row 17 has "The tagline reads as marketing filler" and row 8 "names no fact". (2) "One reader already found three crowded" is the row of V1.14's retelling; the source, row 19, says that the address is the smallest white line and "the grey tagline is smaller and lower in contrast", which is open at V2.11. Both checked against the files and found true. One added line on the item: the two rows are costs of the confirmation; why the tagline still stays (what was the film's choice was answered by V1.14 and by the hook's change of word; what is left is said of the sentence, which is the product's; that a brand's line under the name is where it can stand is given as the main agent's judgement, not as a finding); row 19 quoted as it stands. Smaller points added with it: what the opportunity pays off in; the name carries the word "lead"; O11 is open. And one line on V3.8, "From V1.53", by the main agent: the cold read of the animatic asks about the end card and "radar".

**V1.53 done (the builder).** By adding: a new last row in the decision log with the costs (a) to (g); one clause at the very end of row C7, its mark unchanged; the record; the tick and the counters; the plan's version 1.76 and "Next gate" row; the root checklist's paragraph and entry; a log row. The short places say what was confirmed and point to the row. One reading the builder took and said: as far as the records list the questions, no reader after V1.14 was asked what the line is worth. Checked by the main agent against the frozen copy: only the standing counters changed in place. The builder saw that the main agent's new line on V3.8 said "an earlier cut" where the frames were of two cuts; one clause added at its end.

**Not done, on the owner's word:** the review of V1.53. Frozen for it under `.venv/tmp/review/v153/`: `before/` (before the cut), `blind/` (after the cut, without the decision lines), `before-builder/`, `after/`.

**Tests:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1365 checks, 13 node tests).

**Security:** no effect on the product: records only; no code, no setting, no secret; nothing looked up outside the folder; no Git command that writes.

**State:** 136 items, 58 done, plan v1.76. Not yet reviewed: V1.53. The builder has finished its turn; nothing is running. Not committed (commits are the owner's): the same six files.

**Lessons** (walkthrough section 6): search every table for the subject, not only those the item names; a word quoted from a decision is still a retelling; short retellings that point work.

**Next in the list's order:** the review of V1.53 (reviewer), then V1.56 (the address and the verb; its size is looked at first, and whether O13's default lets it go on), V1.11, V1.5. Waits for the owner: D6 and O13, and unchanged O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-work`: second round: V1.55 done and reviewed, no new item

**Asked:** the owner said to go with V1.55, and its review too.

**Read as:** one task each, as in the first round: V1.55 to `builder`, then its independent check to `reviewer`. Told to the owner before anything was sent. Both agents are the two started in the first round.

**Sent.** The builder got V1.55 with the instruction to hold every sentence of the "Decided" line against its source, at the source, and against every note on the items that own the question. The reviewer got the first of its two steps alone, in the same turn: its own answer on what one correcting row may say, from its own report, the copies from before V1.54 and the code, with nothing that holds the decision (the lesson of the first round). Copies frozen under `.venv/tmp/review/v155/before/`.

**The builder stopped once, rightly, on three sentences.** (1) "The frames can come from the address, from the six frames of rest before it, or from another beat": a test stands beside each (`tests/timeline.test.mjs` line 438, the address is typed after the lock-up is readable; lines 275 and 278, 1350 frames and beats in steps of 15). (2) "No record has worked out": one record has a figure, for one case, row 3 of the review of V1.14. (3) The stagger token was quoted in half: "12 in total at most" speaks against the plan's own 3 frames apart for six words (15), and the hook takes 18; the sums are the builder's own. All three checked against the files and found true. One added line on the item narrows them: no list of where frames can come from, the three records and the tests beside them; "which way is taken no record has decided"; the token quoted whole and judging neither way. The builder was sent on (`before-builder/` frozen first).

**V1.55 done (the builder).** By adding: a new last row in the decision log; a line "Corrected on" under V1.54; rows 1 to 3 of the review of V1.54 closed; the counters, the plan's version 1.74 and "Next gate" row, the root checklist's paragraph and entry, a log row. No clause in the register; no word, no frame and no mark changed. One reading the builder took and said: "no record has a figure" is written "no record has a figure as a finding", since the review of V1.54 holds the reviewer's own steps. Checked by the main agent against `before-builder/`: only the standing counters and the three cells added to changed in place.

**V1.55 reviewed (the reviewer), in the same round.** It stayed blind for its own answer. Verdict: right, both decision lines and the writing; no *must*; five *like*, four small; 34 quotations right; the recording of its review of V1.54 found right, apart from three phrases of the main agent's. Its answer to the question put to it, whether anything left is worth a further item before the script is locked: no.

**Decided (the main agent, O12):** no new item; the chain V1.50, V1.54, V1.55 is ended. Why: nothing left is false at its source, and each of the three faults came in where the long row was retold in short; a fourth row would be retold in six places again. Row 1, the one thing worth doing: one added line each on V3.3 and V4.2, "From V1.55", so that whoever settles the headline's time finds the two correcting rows, the tests, frame 75 and the builder's two sums where they look; the lines settle nothing. Rows 2 to 5 are readings, written in the review's table: three records are named and are not all (two more notes on V3.3 speak of moving frames); which of the four assertions a change meets depends on where the frames come from; "seven" is the review of V1.14's figure as well; and in the recording of the review of V1.54, row 1 was found in the check and not blind, and "nobody has worked out" is read as the narrowing line has it.

**Recorded:** `saas-video/TODO.md` (the section "Independent review of V1.55", a "Reviewed on" line on V1.55, the lines on V3.3 and V4.2, the progress line, a log row); the root checklist (a new first paragraph); the walkthrough (its header line, four lessons); this entry. The plan is as the builder left it, v1.74. The script is `.venv/tmp/record_v155.py` and does not travel.

**Tests:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1346 checks, 13 node tests).

**Security:** no effect on the product: records only; no code, no setting, no secret; nothing looked up outside the folder; no Git command that writes.

**State:** 135 items, 57 done, plan v1.74. Nothing is unreviewed. Both agents have finished their turns; nothing is running. Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`.

**Lessons** (walkthrough section 6): a list of possibilities is a claim too; a rule quoted in half judges one side; the fault comes in with the retelling; sending the reviewer's first step alone works.

**Next in the list's order:** V1.53 (the end card; its size is looked at first: the wordmark with the tagline, and the address with the verb, may be two pieces), then V1.11 (the reading can be done, the tick waits for O13), V1.5 (waits for O13). Waits for the owner: D6 and O13, and unchanged O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-work`: agents started, first round: V1.54 done and reviewed, new item V1.55

**Asked:** the owner named V1.54 and asked to start the two agents and give the task to both, only one at a time; a task that gets a little too big is split into small ones and added to the list; and that this stands in `PREFERENCES.md`.

**Read as:** one task each, the second after the first: V1.54 to `builder`, then its independent check to `reviewer` in the same round (`PREFERENCES.md` section 4: a finished item gets its review if the reviewer is free). Told to the owner before anything was sent. `PREFERENCES.md` already had one task each; the owner's words of today are added in sections 3 and 4 and in its first lines.

**Before the round (the main agent).** Size of V1.54 looked at: one clause and one row, not cut; a "Size" line on the item. The "Decided" line, written in the last chat, held against its sources: six quotations found as written. Copies frozen under `.venv/tmp/review/v154/` (`before/`, and `blind/`, the list without the item's decision lines).

**The builder stopped once, rightly.** It held every sentence of the "Decided" line against its source and wrote nothing: "what is settled there reaches the address" is unconditional, and the notes on V3.3 and V4.2 name two ways, one of which moves no frame. It asked for two more to be read: the guess at a GitHub account stands in the same row 9 as the privacy reading; and the row of V1.50 gives (e), price and licence, to the owner, not to the description. All three checked against the files and found true. One added line on the item, "Held against the sources by the builder", narrows the three; the builder was sent on (`before-builder/` frozen first).

**V1.54 done (the builder).** By adding: one clause more at the end of row C21 in the plan; a new last row in the decision log; a line "Corrected on" under V1.50; rows 1 and 2 of the review of V1.50 closed; the counters, the plan's version 1.72, the root checklist's paragraph and entry. No word, no frame and no mark changed. Checked by the main agent against `before-builder/`: only the standing counters changed in place; the quotations found at their sources.

**V1.54 reviewed (the reviewer), in the same round.** Its own answer first, from `blind/`; then the decision and the writing. Verdict: right in substance, both; one *must* by the letter, small, wording only; six *like*; 52 quotations right. The *must* is again a sentence of the main agent's: the narrowing line gave "seven, which the beat has only if the address stands 73 instead of 80" in its own voice. It is the figure of a note of 28 November; `src/timeline.ts` and the note "From V1.37" on V3.3 have six frames of rest before the address, a test holds the address at 80, and the change moves frame 75, on which the track resolves. Checked against the files: true; and one thing more was found in checking: V3.3's own "Spec" line allows a beat's length to change, so not even "only one way reaches the address" is borne out.

**Decided (the main agent, O12):** the three findings on that one sentence (the figure; the rule that "moves no frame" is under the plan's stagger token; "one of two ways" counts what two notes name) are one new item, **V1.55**, right after V1.54, for the builder, not done in this round. What its row is to say stands on the item, each sentence with its source: no figure for the address and no count of ways, only what the notes, the plan, the test and the timing file hold. Why an item and not a line: a *must* is the builder's to fix. Why it says less: three corrections in a row each brought a new sentence that said a little too much. Rows 4 to 6 are readings, closed in the table. Row 7 closed by one added line on V1.53, which points whoever decides the end card to the open question about how long the address stands.

**Recorded:** `saas-video/TODO.md` (the section "Independent review of V1.54", a "Reviewed on" line on V1.54, item V1.55, the line on V1.53, the progress line, the phase table, a log row); the plan (version 1.73, the "Next gate" row, 135 items in section 13); the root checklist (a new first paragraph, two counts); the walkthrough (its header line, three lessons); `PREFERENCES.md`; this entry. The script is `.venv/tmp/record_v154.py` and does not travel.

**Tests:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1304 checks, 13 node tests).

**Security:** no effect on the product: records only; no code, no setting, no secret; nothing looked up outside the folder; no Git command that writes.

**State:** 135 items, 56 done, plan v1.73. Nothing is unreviewed. Both agents have finished their turns; nothing is running. Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`.

**Lessons** (walkthrough section 6): a sentence about frames is held against the timing file and every note on the item that owns the question, and a note's figure is written as the note's; when the files leave something open the record says less; the reviewer's list of checks goes out after its own answer.

**Next in the list's order:** V1.55 (builder; small, decided on the item), then V1.53 (the end card; size first), V1.11, V1.5. Waits for the owner: D6 and O13, and unchanged O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-work`: rules read, environment set up

**Asked:** the owner asked to read `PREFERENCES.md`, to follow its rules in this chat, and to set up the whole environment by them.

**Rules:** `PREFERENCES.md` read, 80 lines, 11 sections; followed from this turn. Nothing in it changed, so the file was not edited. Section 2: never out of this folder, nothing looked up outside it. Section 4 as it stands: one task for each agent in a round, the number is the owner's to set. Section 10: the scope is many sources, not GitHub alone; a direction, nothing built until the owner names an item. Section 11: nothing is left running, no exception standing.

**Start state:** `main` at `bc74a1b` ("Sync LeadSense-Video updates from leadsense-vid-main"), tree clean: the three rounds and the scope turn of the last chat are committed by the owner. 134 video items, 55 done, plan v1.71, next item V1.54; nothing unreviewed.

**Set up, all inside the repo (walkthrough section 8):** `.venv` with Python 3.15.2 and `requirements-dev.txt`; `TMPDIR`, pip's and npm's caches and `HOME` under `.venv/tmp`; `npm ci` in `saas-video/` (Node 26.13.1, npm 11.20.0); the renderer's browser with `npx remotion browser ensure`. Both installs ran side by side in one command and ended with it. Nothing rendered: `saas-video/out/` does not exist, a cut and frames are rendered when a review needs them.

**Tests:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1267 checks, 13 node tests).

**Not done, on purpose:** no source code changed, no agent started, no list item begun, nothing left running. This entry is the only tracked change.

**Next in the list's order:** V1.54 (two sentences in the record of V1.50; small, decided on the item), V1.53 (the end card; its size is looked at first), then V1.11 (the reading can be done, the tick waits for O13), V1.5 (waits for O13). The agents `builder` and `reviewer` are started once, on the owner's word. Waits for the owner: D6 and O13 (the scope's open points), and unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-main`: the chat wrapped up

**Asked:** the owner asked to delete the automations and background tasks that were scheduled, to fulfil any promise that was made and not kept, and to wrap up the chat.

**Background, removed and checked.** The hourly test routine `249f3b2d4eead45f2d79a7281ff39d64` is deleted; no run of it had reached this chat. After that: no routine in this chat; no background task or monitor; `builder` and `reviewer` have finished their turns and hold no process; no test run, render, browser or server from this folder and no open port; no git stash. Only this chat and this folder were looked at (`PREFERENCES.md` section 2).

**Promises: none open.** Every reply of this chat was read again for something the agent said it would do. Each was done in the turn it was said in or the next: the rules read, the environment set up and the percentage given; the round's results recorded once both agents had reported (twice); the test results and the routine's id given; the new scope written down. "Next" at the end of a reply is information and was not started (`PREFERENCES.md` section 1): V1.54 and V1.53 wait for the owner's word.

**Tests, final run:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1267 checks, 13 node tests).

**Docs against the code:** the counts in the list, the plan and the root checklist agree (the plan check holds them): 134 items, 55 done, plan v1.71, next item V1.54, thirteen owner decisions. The walkthrough's section 8 (how to run things, 55 tests) is as the code is; no file was added or moved and no source code changed, so its file map stands; its section 1 describes the product as the code is, one source. `PREFERENCES.md` has what was said in this chat: the scope (section 10) and the routine asked for and removed (section 11).

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. No source code changed. `main` is at `86c54f0`.
- Done in this chat: environment set up; three rounds. The builder did V1.52 (the unused line "Your best leads, in one place." stays out for both of its reasons) and V1.50 (the last headline, "It runs on your own machine.", confirmed); each time it first stopped on a sentence of the main agent's decision that the files did not bear out, and wrote after the sentence was narrowed on the item. The reviewer checked V1.51, V1.52 and V1.50: every decision found right; one *must* by the letter, in the clause V1.50 added to row C21, which is the new item V1.54 with one more sentence of the same record. One cut: V1.50 kept the headline and the end card became V1.53. The list went from 132 to 134 items, from 53 to 55 done. No word of the film changed.
- The owner's scope, set in this chat: leads from many sources, not GitHub alone. Written down, nothing built: items 3.7 to 3.13 and decision D6 (four open points, one table) in `TODO_CHECKLIST.md`; video decision O13. Until O13 is answered the film's words are not changed, O2 is not ticked and gate G1 is not closed.
- Next in the list's order: V1.54 (two sentences in the record of V1.50; decided on the item, small), V1.53 (the end card; its size is looked at first: the wordmark with the tagline, and the address with the verb, may be two pieces; the builder's left-alone points go with it: row 12 of the first cold read, the third reader's "get it running", `package.json` with "UNLICENSED"), then V1.11 (the reading can be done, the tick waits for O13), V1.5 (waits for O13). Every finished item is reviewed.
- The frozen copies and the recording scripts of this chat are under `.venv/tmp/` and do not travel.
- A new chat: read `PREFERENCES.md`, set up the environment (walkthrough section 8), start `builder` and `reviewer` once, wait for the owner's word.
- Waits for the owner: D6 and O13 (new); unchanged: O3 (sound), O5 (address), O6 (extras), O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-main`: the owner set the scope: many sources, not GitHub alone

**Asked:** the owner asked what theme the film goes for, and was told: "Signal in the noise", GitHub as the noise and the next lead as the signal. The owner answered: "what we are going for is not just GitHub. We can find the signal-based leads from multiple sources. Reddit is one of them ... VC pages or something like that ... some product launch websites ... If we even have some kind of scraper, then what we can do is just integrate it into the app and scrape websites like LinkedIn and all ... not just GitHub. Also we can even insert our own list."

**Read as:** a direction for the product, and scope is the owner's (`PREFERENCES.md` section 10). Not an order to build: nothing was built, no agent was started, no source code changed. Under the rule on task size the direction was written down and cut into small items, and that is all this turn did.

**What the product does today (read, not run):** one source. `app/services/github.py` reads GitHub and gives every lead the source "GitHub"; every lead has a `source` field; `POST /leads/` adds one lead by hand and does not score it (B6). The README's roadmap has "Expand scraping modules to include Upwork and Reddit pipelines", which is item 3.1.

**Written down.**
- `PREFERENCES.md`, section 10: the scope in the owner's words, and how it is read.
- `TODO_CHECKLIST.md`, Phase 4: seven new items, 3.7 to 3.13, none started: the sources planned first; a provider interface; the owner's own list; Reddit; product-launch sites; VC pages; a scraper, on hold. Each is written out to be done cold before it is given out. Counts: 11 done, 72 open.
- `TODO_CHECKLIST.md`, "Owner decisions": D6, four open points in one table, each with the agent's pick: what a lead is outside GitHub (a task or a possible customer; pick: both, marked by kind); which source first (pick: the owner's own list, then Reddit); sites that do not allow reading by a program, LinkedIn among them to the agent's knowledge, not looked up (pick: only through an interface or export the owner may use); the film (pick: hold the script lock and choose once the first point is answered).
- The video: new owner decision O13 in `saas-video/TODO.md` and plan section 17 (plan v1.71): what the film is about now. The film names GitHub in two texts, besides the address on the end card, and shows issues in three beats, and may only show what the product does on the day it is published. Default until answered: no word changes; V1.54 and V1.53 go on; O2 is not ticked and gate G1 is not closed (one line each on V1.11 and V1.5).

**Decided by the agent, and why:** only the default of O13, that the script is not locked meanwhile. Locking it on GitHub alone would be working against the scope the owner has just set; changing its words now would say more than the product does. The film's idea holds either way.

**Security (first, as always):** every new source is outside input. The items name S27 (rules for a new provider) as needed before any of them, and the scraper is on hold behind its own security rules and the owner's answer.

**Tests:** pytest 55 passed; `npm run check` exit 0 (plan check 1267 checks, 13 node tests).

**Running:** the hourly test routine `249f3b2d4eead45f2d79a7281ff39d64`, on the owner's word. Nothing else.

**State:** 134 video items, 55 done, plan v1.71, thirteen owner decisions. Not committed: `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`.

**Next in the list's order:** V1.54 (builder; small, decided on the item), then V1.53. Waits for the owner: D6 (four points, one table in `TODO_CHECKLIST.md`) and O13; unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-main`: third round, the reviewer only: V1.50 reviewed, new item V1.54

**Asked:** the owner asked for the review of V1.50, "nothing more". Read as: the reviewer gets its one task; the builder gets none.

**How it was run.** Three frozen sets for the reviewer under `.venv/tmp/review/v150/`: `precut/` (before anything was decided or written for the item), `before/` (right before the builder wrote), `after-builder/` (right after). It wrote its own answer from `precut/` only, so that it stayed blind on the reasons; the brief had told it that the headline was confirmed.

**Verdict:** right, the main agent's decision and the builder's writing; it would have confirmed the headline too. One *must* by the letter, wording only; four *like*, one strong. 29 quotations, the counts and the frames found right; written by adding only; "Done when" met.

**The *must*, and the strong *like*: new item V1.54, right after V1.50.** (1) The clause on row C21 says that none of the three readers "read the sentence another way". One read it as a privacy point as well, which the same row does not bear out. The sentence came from the main agent's decision line and was shortened into the register by the builder. (2) The row has "57 frames, and needs 56" and "Nothing in the film" under what it costs, and leaves out row 3 of the review of V1.14: the one frame to spare rests on the six words rising 1.6 frames apart where plan 8.4 says 3; by that rule the headline is six frames short, and room would come from the address (V3.3 and V4.2, both open). A *must* is the builder's to fix: what each sentence is to say is decided on the item (O12); nothing was corrected in passing. The list went from 133 to 134 items (plan v1.70, the count in section 13, the "Next gate" row, the root checklist's counts and paragraph).

**Closed in the review's table.** Row 3: one line on V10.8 (the page draws a "Sign out" button although there is no account). Row 4: one line on V1.11 (the first reader found that the headline "sits oddly with" the caption "Checks GitHub every hour."; two texts side by side are that item's). Row 5: a reading.

**Recorded by the main agent:** the section "Independent review of V1.50" under V1, a "Reviewed on" line on V1.50, the new item, the two lines, a log row, the progress line, the root checklist's first paragraph, the walkthrough's header line and two lessons.

**Tests:** pytest 55 passed; `npm run check` exit 0 (plan check 1266 checks, 13 node tests).

**Security:** no effect. Markdown only; nothing of the product was run.

**Running:** the hourly test routine `249f3b2d4eead45f2d79a7281ff39d64`, on the owner's word (the entry below). Nothing else; the reviewer has finished.

**State:** 134 items, 55 done, plan v1.70. Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`.

**Next in the list's order:** V1.54 (small, decided on the item), V1.53 (the end card; its size is looked at first), V1.11, V1.5 (gate G1). Every finished item is reviewed. Nothing starts until the owner says so. Waits for the owner, unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-main`: tests run once, hourly test routine set up on the owner's word

**Asked:** the owner asked to run the tests one time, to schedule the automated tests at an interval of one hour, and to be told the results.

**Tests, run once by hand:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1256 checks, 13 node tests, none failed). No file changed by the run.

**Routine:** one hourly routine in this chat, id `249f3b2d4eead45f2d79a7281ff39d64`, at minute 7 of every hour (first run 10:07, America/Los_Angeles). It runs pytest and `npm run check` inside this folder, changes no tracked file, runs no Git command that writes, starts no agent, says nothing when both pass and sends one line when one fails. The app ends a recurring routine after 7 days. It is the one thing left running (`PREFERENCES.md` section 11, the new last point); it is deleted as soon as the owner says so.

**Not changed:** no source code, no list item, no count. `PREFERENCES.md` has the request in section 11 and its date line.

**Next in the list's order, unchanged:** V1.53, V1.11, V1.5. Not yet reviewed: V1.50. Nothing starts until the owner says so.

---

## 2026-11-30, checkout `leadsense-vid-main`: second round: V1.50 cut and done, V1.52 reviewed, new item V1.53

**Asked:** the owner assigned V1.50 to the builder and the review of V1.52 to the reviewer. One task each.

**Before the round: V1.50 cut.** It held the four texts of the closing scene: the last headline and the three texts of the end card. Under the owner's rule on task size it keeps the headline, "It runs / on your own machine."; the wordmark, the tagline and the address, with the decision of V1.14 to leave the card without a verb, are the new item V1.53, placed right after it and written so that it can be done cold. The list went from 132 to 133 items (plan v1.68, the count in section 13, the "Next gate" row, the root checklist's counts and a paragraph).

**Decided before it went out (O12), written on the item:** the headline is confirmed as it stands, with row C21 behind it. True today; 57 frames where it needs 56; three readers each put the product on the viewer's own machine. Six costs named from the tables, each with where it is looked after.

**V1.50, the builder stopped once.** Sentence (5) of the decision, "each has its owner outside the film's fifteen texts", was not borne out for two of the six: what "it" refers to is V1.11's, inside the texts; and "why local matters is not said" had no owner anywhere. The main agent checked both against the files: right. One added line on the item reads the sentence; the second gets an owner, the description beside the film, with a new line "From V1.50" on V10.8 written by the main agent (the film names the place and no reason; a reason can stand in the description, from row C21 only, and it promises no privacy). Three things the builder found missing were added to the line; none changed the decision.

**V1.50, written.** One new last row of the decision log ("O2, beat 7, decided by the agent (O12) in V1.50: the last headline"); one clause at the end of row C21; the item ticked with its record; the standing lines (55 of 133, V1 50 of 53, next V1.53, plan v1.69, the root checklist). Checked by the main agent against the frozen copy: additions only, apart from the counts, the tick, the version number and the standing "Next gate" row. No word of the film changed. O2 is not ticked: its last part is V1.53.

**V1.52, reviewed.** Right, the decision and the writing; no *must*; four *like*, three small. The reviewer said itself that it was not blind on the first decision line: a search of its own had printed its beginning before its own answer was written. 21 quotations and every frame number found right; written by adding only. Recorded by the main agent: a section "Independent review of V1.52" under V1, a "Reviewed on" line on the item, a log row, a sentence in the progress line, a new first paragraph in the root checklist.

**Decided in recording (O12), one new row in the decision log:** "each alone enough", of the two reasons that keep "Your best leads, in one place." out, is the judgement of V1.52 and not a finding of V1.13, which joins the two with "and"; "carries it alone" in the clause of V1.34 was wrong as "is the only reason left". Rows 2 to 4 are readings and add no line. No further clause on the drawer line.

**Seen by the builder and left alone, for V1.53 and V10.8:** the page draws a user chip and a "Sign out" button, so the description has to say that beside "no account"; row 12 of the first cold read (the tagline's literal meaning after the headline) and the third reader's "get it running" belong to V1.53; `saas-video/package.json` has `"license": "UNLICENSED"`, and the decision speaks of a licence file only.

**Tests:** pytest 55 passed; `npm run check` exit 0 (plan check 1256 checks, 13 node tests).

**Security:** no effect. Markdown only; no code, no setting, no secret; nothing of the product was run.

**Lessons** (walkthrough section 6): "each has an owner" is checked entry by entry; "each alone enough" needs a case for each, or is written as a judgement; quote to the full stop.

**State:** 133 items, 55 done, plan v1.69. Not committed (commits are the owner's): `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. `PREFERENCES.md` unchanged: no new rule was given. Both agents have finished; nothing is running.

**Next in the list's order:** V1.53 (the end card; its size is looked at first: the wordmark with the tagline, and the address with the verb, may be two pieces), V1.11, V1.5 (gate G1). Not yet reviewed: V1.50 (before-copy `.venv/tmp/review/v150/before/`, this checkout only). Nothing starts until the owner says so. Waits for the owner, unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-main`: agents started, first round: V1.52 done, V1.51 reviewed

**Asked:** the owner assigned V1.52 to the builder and the review of V1.51 to the other agent. Read as: start the two agents, one task each (`PREFERENCES.md` section 4, as it stands).

**Agents:** `builder` and `reviewer` started once, in the foreground, each with every rule of `PREFERENCES.md` in its brief (inside this folder only, nothing looked up outside it, no Git writes, no further agent, one task, by adding only). The builder was sent on a second time with a message, for the same item (below). Both have finished; nothing is running.

**Before the round, the main agent's own line.** The decision for V1.52 was written on the item in the last checkout. Held against the plan before it went out: one phrase was too wide (""Your best leads" is never true of the picture": after the click the six rows in the frame read 5, 5, 4, 4, 4, 4; what holds every row is the table, the list of 24). One added line on the item narrowed it. Frozen copies for both agents under `.venv/tmp/review/` (`v151/after/`, `v151/a30fbc4/`, `v152/before/`).

**V1.52, the builder stopped once.** It held every sentence of the decision against its source, as the item asks, and stopped before writing: two more sentences were not borne out by the letter. (1) "Stop A is the same picture with the filter or with the sort: six rows whose scores read 4, 2, 5, 3, 4, 1": the plan as it stood with the filter (commit `77576de`) names no scores; the six were set for the sort. (2) "For as long as it would stand, the frame holds rows of every score": the first caption rests until frame 222 and is gone at 236, the click is at 216, and the scores in the frame are 1 to 5 of a range from 0 to 5. The main agent checked both against the files: right. A third line on the item reads the two sentences narrowly (rows under 4 beside rows of 4 and more, until the click, with the filter as with the sort). The first of the two had come from the review's own row and had been taken over unchecked.

**V1.52, written.** One clause at the end of the drawer line "Your best leads, in one place." in plan 5; a new last row in the decision log; a "Corrected on" line under V1.34; row 1 of the review of V1.34 closed by adding; the item ticked with its record; the standing lines (54 of 132, V1 49 of 52, next V1.50, plan v1.67, the root checklist's counts, paragraph and entry). What it says: the line stays out for both of its reasons, each alone enough. Until the click the table shows low scores beside high ones, with the filter as with the sort; after it a filter would have left only the high ones, a sort keeps all 24, so the line never comes true of the table. Checked by the main agent against the frozen copy: additions only, apart from the counts, the tick, the version number and the standing "Next gate" row. No word of the film changed.

**V1.51, reviewed.** Right in substance on all three sentences, the main agent's decision and the builder's writing; no *must*; five *like*, one strong. The reviewer wrote its own answer first and agreed on all three; 23 quotations and every count found right; written by adding as far as the copies can show (no copy of the state right before V1.51 exists here). Recorded by the main agent: a section "Independent review of V1.51" under V1 in `saas-video/TODO.md`, a "Reviewed on" line on the item, a log row, a sentence in the progress line, a new first paragraph in the root checklist.

**Decided in recording (O12), one new row in the decision log for both.**
- The label's link to "matches" in beat 6 was a fourth thing the record of V1.40 had put under "what its picture is there to show", and V1.51 had left it unsorted. The reviewer would have it be beat 6's picture's or a word's and not beat 5's. Held against plan 9: no word "match" stands in the picture of beat 5, but the storyboard's own word for what the line draws there is "Three matches". So it is a heap of its own: the pictures' or a word's, which is not known, asked with the frames by the line "From V1.25" on V3.8. No line was added on V3.8.
- The first reader's "four of five things match" is a reading of the figure and is counted for or against no word; the sentence of V1.25 that "comfort" keeps the label from being read as a count is read "kept the count second, for the one reader who counted".
- One line on V1.11 hands both on; one line on V2.6 from what the reviewer noticed outside the item (five rows beside "4 / 5"). Rows 3 to 5 are readings and add nothing.

**Tests:** pytest 55 passed; `npm run check` exit 0 (plan check 1244 checks, 13 node tests).

**Security:** no effect. Markdown only; no code, no setting, no secret; nothing of the product was run.

**Lessons** (walkthrough section 6): a sentence taken over from a review is still a sentence to check; frame numbers come from the timing file; "stop and report" in an item costs less than the correction item it saves.

**State:** 132 items, 54 done, plan v1.67. Not committed (commits are the owner's): `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. `PREFERENCES.md` unchanged: no new rule was given.

**Next in the list's order:** V1.50 (the four texts of the closing scene; its size is looked at first, the headline and the end card may be two pieces), V1.11, V1.5 (gate G1). Not yet reviewed: V1.52 (before-copy `.venv/tmp/review/v152/before/`, this checkout only). Nothing starts until the owner says so. Waits for the owner, unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-main`: rules read, environment set up

**Asked:** the owner asked to read `PREFERENCES.md` first, to say how much of the project is done as a percentage, and to set up the environment.

**Rules:** `PREFERENCES.md` read, 77 lines, 11 sections; followed from this turn. Nothing in it changed, so the file was not edited. Section 2: never out of this folder, nothing looked up outside it. Section 4 as it stands: one task for each agent in a round, the number is the owner's to set. Section 11: nothing is left running, no exception standing.

**Start state:** `main` at `86c54f0` ("Sync LeadSense-Video updates from leadsense-vid-dev"), tree clean: the four rounds of the last chat are committed by the owner. 132 video items, 53 done, plan v1.66, next item V1.52.

**Set up, all inside the repo (walkthrough section 8):** `.venv` with Python 3.15.2 and `requirements-dev.txt`; `TMPDIR`, pip's and npm's caches and `HOME` under `.venv/tmp`; `npm ci` in `saas-video/` (Node 26.13.1, npm 11.20.0, 0 vulnerabilities reported); the renderer's browser with `npx remotion browser ensure`. Nothing rendered: `saas-video/out/` does not exist, a cut and frames are rendered when a review needs them.

**Tests:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1217 checks, 13 node tests).

**How far the project is, as told to the owner:** by count of list items, the video is 53 of 132 done (40 percent, 79 open) and the app's own list in `TODO_CHECKLIST.md` is 11 of 76 done (14 percent, 65 open, 29 of them security); both together 64 of 208 (31 percent). The video by phase: V0 discovery 4 of 4; V1 script 48 of 52, four items before gate G1 (script lock): V1.52, V1.50, V1.11, V1.5; V5 animation 1 of 13; nothing yet in V2 (look), V3 (storyboard and animatic), V4 (build kit), V6 to V12 (assembly, sound, review, quality checks, delivery, publishing, archive). What can be watched today is the text animatic (`saas-video/HOW_TO_PLAY.md`; rendered on request): the words and their timing, not the finished pictures. The percentages count list items, not effort or screen time; the open phases hold the larger part of the building, so by effort the film is less far than 40 percent.

**Not done, on purpose:** no source code changed, no agent started, no list item begun, nothing left running. This entry is the only tracked change.

**Next in the list's order:** V1.52 (one clause in the plan's list of unused lines; small, decided on the item), V1.50 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.51. The agents `builder` and `reviewer` are started once, on the owner's word. Waits for the owner, unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-dev`: the chat wrapped up

**Asked:** the owner asked to wrap up the chat.

**Tests, final run:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1217 checks, 13 node tests).

**Background, checked and nothing found:** no background task or monitor in this chat; no routine anywhere in the account; no test run, render, browser or server from this folder and no open port; no git stash. The only process that names the folder is the Ink app's own runner for this chat. `builder` and `reviewer` have finished their turns and hold no process.

**Promises:** none open (the entry below).

**Docs against the code:** the counts in the list, the plan and the root checklist agree (the plan check holds them): 132 items, 53 done, plan v1.66, next item V1.52. The walkthrough's header line says the same; its section 8 (how to run things, 55 tests) is as the code is; no file was added or moved and no source code changed, so its file map stands. `PREFERENCES.md` has the one rule given in this chat (section 2: never out of the project's folder, nothing looked up outside it; section 4 and the date line); one task for each agent in a round stands.

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. No source code changed. `main` is at `a30fbc4`.
- Done in this chat: environment set up; the owner's new rule written down; four rounds of one task each. The builder did V1.45 (whose skill levels the scoring scene shows: the caption says it, the drawing does not), V1.40 (the label "Comfort score 4 / 5" confirmed), V1.34 (both captions of the dashboard scene confirmed) and V1.51 (three sentences in the label's record corrected). The reviewer checked V1.49, V1.45, V1.40 and V1.34: every decision found right; two sentences of the main agent's reasons found wrong by the letter, each made a small item for the builder (V1.51, done; V1.52, open); the smaller findings are closed in the reviews' own tables. One cut: V1.34 kept the dashboard scene and the closing scene's four texts became V1.50. The list went from 129 to 132 items, from 49 to 53 done. No word of the film changed.
- Next in the list's order: V1.52 (one clause in the plan's list of unused lines; decided on the item, small), V1.50 (the four texts of the closing scene; its size is looked at first, the headline and the end card may be two pieces; each sentence of the decision is held against its source before it is written on the item), V1.11, V1.5 (gate G1, script lock). Not yet reviewed: V1.51; give the reviewer the list as it stands and the places V1.51 wrote (the last-but-one row of the decision log, the line "Corrected on" under V1.40, rows 1 to 3 of the review of V1.40, its log row), and the builder's own left-alone point: V1.25 said that "comfort" keeps the label from being read as a count, yet a reader did count. The frozen copies of this chat are under `.venv/tmp/review/` and do not travel.
- For the reading test of the pictures (V3.8): the notes for the scoring scene and the dashboard scene are to become one table in the test sheet when that item is prepared; no further single lines are added there.
- A new chat: read `PREFERENCES.md`, set up the environment (walkthrough section 8), start `builder` and `reviewer` once, wait for the owner's word.
- Waits for the owner, unchanged: O3 (sound), O5 (address), O6 (extras), O7, O8 (publish only after the product items), O10.

---

## 2026-11-30, checkout `leadsense-vid-dev`: promises checked, none open

**Asked:** the owner asked to fulfil any promise that might have been left hanging, so that nothing is unfulfilled.

**Checked: no promise is open.** Every reply of this chat was read again for something the agent said it would do. Each one was done in the turn it was said in: the rules read and the environment set up, with the report on how far the video is; the owner's new rule written into `PREFERENCES.md` (section 2) and given to both agents; four rounds, each started on the owner's word and recorded in the same turn (V1.45, V1.40, V1.34 and V1.51 done; V1.49, V1.45, V1.40 and V1.34 reviewed); the background check. No reply had a "Promises" section, because none promised anything.

**What is not a promise, and was not started** (`PREFERENCES.md` section 1: "Next" is information only, and nothing in it starts until the owner says so): the next tasks named at the end of the last replies, V1.52 for the builder and the review of V1.51 for the reviewer. They wait for the owner's word, as do V1.50, V1.11 and V1.5 after them. One sentence of the fourth round's entry describes how the decisions for V1.50 will be prepared when that item goes out; it is a working rule for that turn, not something owed now.

**Not changed:** no file but this journal. 132 items, 53 done, next V1.52; nothing committed, nothing running.

---

## 2026-11-30, checkout `leadsense-vid-dev`: background checked, nothing found

**Asked:** the owner asked to check whether any automation or scheduled task is running in the background, and to close or delete any that is.

**Checked, and nothing found, so nothing was closed or deleted:** no routine anywhere in the account (the list of routines, all chats: empty; none was made in this chat); no background task and no monitor in this chat; the two agents, `builder` and `reviewer`, have both finished their turns and hold no process; no test run, render, browser or server from this folder and no open port; no git stash. The only process that names the folder is the Ink app's own runner for this chat.

**Not changed:** no file but this journal. The list stands as the entry below has it: 132 items, 53 done, next V1.52; V1.51 not yet reviewed.

---

## 2026-11-30, checkout `leadsense-vid-dev`: fourth round: V1.51 done, V1.34 reviewed, new item V1.52

**Asked:** the owner said "V1.51 for the builder and review of 1.34 for the reviewer": the two tasks named in the last reply, one each.

**Before the round.** V1.51 was small and already decided on the item, so nothing was cut. The frozen copies of the third round served the reviewer (`.venv/tmp/review/v134/before/` and `after/`). Its brief named the kinds of fault the last two reviews had found in the main agent's own lines, so that it would look for them.

**Builder, V1.51: done.** It held each of the three statements against the tables, the register, the row of V1.45 and the storyboard; all three hold. Written by adding: one new row in the decision log that corrects three sentences of the row of V1.40, one line "Corrected on" under V1.40, rows 1 to 3 of the review of V1.40 closed, and with them all five. Two things it said more exactly than the item, both kept: the sources say whose the levels are, and "whose comfort" is one step further, named as a step; and the first reader's "four of five things match" is a second reading of the figure, not a misreading of the word. Seen and left for its review: V1.25 said that "comfort" keeps the label from being read as a count, yet a reader did count with the word there. Standing lines: 53 of 131, plan v1.65, next V1.50. No word of the film, no register row, no code.

**Reviewer, V1.34: right in substance; one *must* by the letter, wording only; one *like*, three small.** It wrote its own answer first and came to the same two decisions: both captions of the dashboard scene stay. It said plainly that it was not blind on the direction. Recorded by the main agent (section "Independent review of V1.34", a "Reviewed on" line, a log row, a sentence in the progress line):
- The *must*, again a sentence of the main agent's: the clause V1.34 added to the plan's list of unused lines says that one of the two reasons against "Your best leads, in one place." has fallen, because the cursor now sorts the table instead of filtering it. It is the other way round: a sorted table still shows every lead, so the reason holds at every moment of the scene. The wrong reading came from a note of an earlier review that says only that the reason "was written for the filter". The decision does not turn on it; the plan would have been wrong on the day the fallback caption is taken. It is the **new item V1.52**, placed right after V1.34, with what the clause is to say decided on the item. 132 items now (plan v1.66).
- The *like*, closed with two lines: all three test readers took "Best matches first." for something the product does by itself; the page opens newest first and is sorted by a click. Decided by the main agent (O12), with a row in the decision log: the reading test of the frames asks what put the best on top (one line on V3.8), and the note for the film's description says how the page opens (one line on V10.8). Nothing goes back.
- Three small, closed in the table as readings: the clause on C10 is read with its decision row; "by the score" is the first reader's own words, the third's in the table's words, and of the second the table has only "lists them best first"; an answer to the question on V3.8 that is neither right nor a misreading is written down as said (in the same new line).

**What the four rounds show, said plainly.** Each of the three items whose decision the main agent made before it went out (V1.45, V1.40, V1.34) came back from review with the decision right and with a sentence of the main agent's reasons wrong or stretched; twice it was a *must* by the letter. The reviews are doing what they are for. The decisions for V1.50 are held against their sources sentence by sentence before they are written on the item.

**Tests, after the last edit:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1217 checks, 13 node tests).

**Docs:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (versions 1.65 and 1.66), `TODO_CHECKLIST.md` (two new first paragraphs, counts), `PROJECT_WALKTHROUGH_AND_LESSONS.md` (header line, three lessons in section 6), this journal. `PREFERENCES.md`: no rule was given in this turn, not changed. Nothing committed. Nothing left running: both agents have finished, no background task, no routine.

**Next in the list's order:** V1.52 (the drawer's clause; decided on the item, small), V1.50 (the closing scene's four texts; its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.51; copies: before `.venv/tmp/review/v134/after/`, after `.venv/tmp/review/v151/after/`. No new work for the agents until the owner says so. Waits for the owner, unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-dev`: third round: V1.34 cut and done, V1.40 reviewed, new item V1.51

**Asked:** the owner said "get them to work": the two tasks named in the last reply, V1.34 for the builder (to be cut smaller first) and the review of V1.40 for the reviewer.

**Before the round (the main agent).** V1.34 held six texts of the film, so it was cut before it went out, under the owner's rule on task size, along what each part needs: it keeps the two captions of the dashboard scene (one picture, one set of sources: the page and the API), and the four texts of the closing scene are the new item V1.50, placed right after it. The item's old lines stay as written, with a line "Cut on 2026-11-30"; its title changed. The list went from 129 to 130 items (plan v1.62). The two decisions of V1.34 were then made and written on the item ("Size", "Decided"), so that the builder only checks and writes. Decided (O12): "Every lead in one dashboard." is confirmed with register row C10 behind it, true today in the meaning the row gives it (every lead the product has stored); "Best matches first." is confirmed with row C11 behind it and its wait for Q6, B10, B5 and B3, so the decision of V1.25 is confirmed and not overruled. Neither has been read with its picture; the first gets one question for the reading test of the frames, the second already has its questions there.

**The agents.** The same two, one message each with the task and every rule again. The builder's diff was read against a frozen copy when its report landed; the round was recorded when both were in.

**Builder, V1.34: done.** The check found nothing against either decision. From `src/timeline.ts`: "Every lead in one dashboard." is held 188 frames and needs 56; "Best matches first." is held 74 and needs 45; neither has changed since it came in. The two statements it was asked to hold against the sources: all three readers read "Best matches first." as an order with the best on top (for the second reader the table has only "lists them best first"; the row gives each reader's own words); and on the page "Match" heads the column of the score pills while the card "High matches" counts leads from 4 up. Written by adding: a row in the decision log, one clause at the end of rows C10 and C11 and of the drawer line "Your best leads, in one place.", additions to rows 4 to 6 of the third cold read, one line on V3.8. Standing lines: 52 of 130, plan v1.63, next V1.50. No word of the film, no mark of the register, no code, nothing of the closing scene.

**Reviewer, V1.40: right in substance; one *must* by the letter, wording only; two strong *like*, two small.** It wrote its own answer first and came to the same decision: the label "Comfort score 4 / 5" stays. It said plainly that it was not blind on the direction. Recorded by the main agent (section "Independent review of V1.40", a "Reviewed on" line, a log row, a sentence in the progress line):
- The *must*, the main agent's own sentence: "what the readers missed is what its picture is there to show" was said of "whose comfort" as well. One task earlier the record had settled that the picture does not say whose levels they are and that the caption does. With it two sentences of the same row: "an unexpected word for one reader" (all three readers remarked on the word; none misread it), and "nothing read since speaks for" another wording (the third reading test does, a little). These three are the **new item V1.51**, placed right after V1.40, with what each sentence is to say decided on the item, so that the builder checks and writes one correcting row. A *must* is fixed before the gate and by the builder, not in passing. 131 items now (plan v1.64).
- Strong, closed with one line: the questions about the label on V3.8 did not say in which of the two showings of the scene they are asked, and gave one right answer two opposite consequences; and nothing asked what earned the 4. Decided by the main agent (O12), one added line on V3.8 and one row in the decision log: the showing with the caption covered ends before the label comes in (local frame 136), the label is first seen with the caption as in the film, one question is added (which issue the 4 belongs to, how the product got to it), and each kind of answer has its consequence. Also decided there: these lines for the scoring scene become one table when the test is prepared, and new findings go into that table. This was the third review in a row to find a gap in a line written to close the one before.
- Small, closed with one line: an older note on V2.6 has a paraphrase of the first reader in quotation marks; the reader's words as the list has them stand beside it now.

**Also recorded.** One line on V3.5 for what nobody owned: the numbers fly "to the gauge" from frame 64, and the gauge arrives at 136. The builder's two points from V1.34 are left for its review: whether "Your best leads" is wrong in a new way now that the table always holds every row, and that C11 cites line 170 for a filter that is lines 168 to 171.

**Tests, after the last edit:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1200 checks, 13 node tests).

**Docs:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (versions 1.62 to 1.64: the two counts, the builder's clauses, the "Next gate" row), `TODO_CHECKLIST.md` (three new first paragraphs, counts), `PROJECT_WALKTHROUGH_AND_LESSONS.md` (header line, three lessons in section 6), this journal. `PREFERENCES.md`: no rule was given in this turn, not changed. Nothing committed. Nothing left running: both agents have finished, no background task, no routine.

**Next in the list's order:** V1.51 (the three sentences; decided on the item, small), V1.50 (the closing scene's four texts; its size is looked at first, the headline and the end card may be two pieces), V1.11, V1.5 (gate G1). Not yet reviewed: V1.34, with the main agent's two decisions in it; copies: before `.venv/tmp/review/v134/before/`, after `.venv/tmp/review/v134/after/`. No new work for the agents until the owner says so. Waits for the owner, unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-dev`: second round: V1.40 done, V1.45 reviewed

**Asked:** the owner said "V1.40 for the builder and review of V1.45 for the reviewer": the two tasks named in the last reply, one each.

**Before the round (the main agent).** V1.40 held a decision, so its size was looked at first, as with V1.45: the decision was taken out, made, and written on the item as "Size" and "Decided" lines, and the builder got the check and the writing. Decided (O12): the label on the gauge of the scoring scene, "Comfort score" and "4 / 5", is confirmed as it stands, with register row C5 behind it and its wait for product items B5 and Q6; not sent back, no word changed. Reason in short: it is the product's own name for the number (README, the field `comfort_score`) and the only place where the film says what the 4 is; one reader gave the right meaning from the words alone; what the three readers missed is what the picture is there to show, and none of them has seen the label with its picture. Because of that the label is read again with the frames (V3.8). The lists were then frozen for the reviewer (`.venv/tmp/review/v145/after/`; the copy from before the item is the one of the first round).

**The agents.** The same two, `builder` and `reviewer`, each sent one message with its task and every rule again (inside the folder only, nothing looked up outside it, no git writes, no further agents). Their reports came back one after the other; the builder's diff was read against the frozen copy when it landed, and the round was recorded when both were in.

**Builder, V1.40: done.** The check found nothing against the decision. Counted from `src/timeline.ts` (30 frames a second): when the label starts to arrive the caption "Scores every issue against your stack." has been readable for 114 frames, 3.8 s; when the label can be read, for 148 frames, 4.9 s; both leave on the same frames. The label's words have not changed since they came into the file (`git log -S`, read only). The product's page shows the word "comfort" nowhere a visitor can read; it says "Match", "High matches", "Avg. score". Written by adding: a row in the decision log, one clause at the end of row C5 (after its mark), an addition to row 5 of the first cold read, one line on V3.8 (the three questions for the frames, the answers meant, when the label goes back) and one line on V2.6 (the three level numbers that fly to the gauge must not read as adding up). Standing lines: 51 of 129, V1 46 of 49, plan v1.61, next V1.34. No word of the film, no mark of the register, no code.

**Reviewer, V1.45: right, the decision and the writing; no *must*, four *like*.** It wrote its own answer first and came to the same: C16 holds. It said plainly that it was not blind on the direction of the decision, of which it had seen the opening in the first round. Recorded by the main agent in `saas-video/TODO.md` (section "Independent review of V1.45", a "Reviewed on" line, a log row, a sentence in the progress line). All four closed in the review's table with no new item:
- Strong: the line "From V1.45" on V3.8 used "from the picture alone" in two senses and gave the likeliest answer no place. Decided by the main agent (O12), one added line "From the review of V1.45" on V3.8: the caption is covered from the first frame of the scene; "mine" with something drawn on the frame as its source opens C16 again; "mine" from the film's earlier lines, or with no source after being asked once more, bears C16 out and is written down with a clause on row C4; any other answer bears C16 out. Tried on each of the reviewer's four answers before it was written.
- Small: the summaries say the likelihood is "no longer a reason"; the decision row keeps it in its weaker form and is right. A reading; the new first paragraph of the root checklist says it exactly.
- Small: "because the film speaks to you in three texts before the beat and in two after it": only the three before can act. A reading; the new line on V3.8 names the three.
- Small, quoting: the main agent's "Decided" line had a review's paraphrase in quotation marks as V1.39's own words; and the new row cut V1.39's quotation before that row's own caveat. Both said in the table; nothing rewritten.

**Also recorded, from what the two agents noticed.** The reviewer: the rule for "every issue" that the main agent widened in the first round had no row in the decision log. It has one now, one row for both rules on V3.8 made exact in the two rounds. The builder: row 5 of the third cold read named V1.40 and was not in its files; the main agent added the confirmation to its last cell. And the flight of the numbers is built in V5.7, which had no note; one line there now points to the line on V2.6. Left for the review of V1.40: a note on V2.6 gives the first reader in quotation marks as "four out of five, a good fit", where the table has "four out of a possible five"; the sense is the same, and whether it wants a line is the reviewer's to say.

**Tests, after the last edit:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1176 checks, 13 node tests).

**Docs:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (builder: row C5's clause, version line, "Next gate" row), `TODO_CHECKLIST.md` (two new first paragraphs, counts), `PROJECT_WALKTHROUGH_AND_LESSONS.md` (header line, four lessons in section 6), this journal. `PREFERENCES.md`: no rule was given in this turn, not changed. Nothing committed. Nothing left running: both agents have finished, no background task, no routine.

**Next in the list's order:** V1.34 (the six texts of the dashboard scene and the closing scene; it holds six decisions, so its size is looked at first and it is likely cut), V1.11, V1.5 (gate G1). Not yet reviewed: V1.40, with the main agent's decision in it; copies: before `.venv/tmp/review/v145/after/`, after `.venv/tmp/review/v140/after/`. No new work for the agents until the owner says so. Waits for the owner, unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-dev`: a new rule, agents started, first round: V1.45 done, V1.49 reviewed

**Asked:** the owner said to start with the two tasks named in the last reply (V1.45 for the builder, the review of V1.49 for the reviewer), and gave a new rule for `PREFERENCES.md`: "never ever goes out of this folder (like this current project one folder) and never ever tries to look up anything else outside of this."

**The rule, written first.** `PREFERENCES.md` section 2 has a new first point, with the owner's words and how they are read: the project's folder is the whole of the work; nothing outside it is read, listed, searched or written, and nothing is looked up outside it on any subject (no web search, web page, docs site or MCP lookup; wider than section 6, which named AI models and benchmarks). Three things the reading leaves as they are, written there so that they are not done unseen: the installed tools are used and not explored; packages are installed from the network once, when the owner asks for a checkout to be set up; the agent's own memory, which the app keeps, is used as before. Section 4 (what the agents are told) and the date line say it too. Both agents had the rule in their briefs. Nothing outside the folder was read or looked up in this round.

**Before the round (the main agent).** V1.45 held a decision, so its size was looked at first: a decision, a check of it, and the writing. The decision was taken out and made before the item went out, and written on the item as "Size" and "Decided" lines, as with V1.43. Decided (O12): row C16 of the claims register holds as written; the judgement of V1.39, that without "your" "the beat would say it all the same", is narrowed; Q7, O8 and the register stay as they are. Reason in short: the picture of the scoring scene is a diagram with no title and no name, so nothing in it says whose the levels are; words say it. The lists were then frozen for the reviewer under `.venv/tmp/review/v149/after/`, because the builder writes the live ones at the same time.

**The agents.** `builder` and `reviewer` were started once, in one step, in the foreground, one task each (section 4 of `PREFERENCES.md` as it stands); both reports came back in this turn and nothing was left running.

**Builder, V1.45: done.** It checked the decision before writing and found nothing against it. By the storyboard the picture of beat 5 holds an issue card, three chips, a list of five skill names with their levels, and the gauge with its label; no title, no name, no "you" or "your". Counted in `src/timeline.ts`: six of the film's fifteen texts say "you" or "your" (lines 82, 135, 159, 171, 227, 255): three before the scene, the caption, two after it. Written by adding: a new last row of the decision log, one clause at the end of row C16 in the plan (after its mark, which did not change), one line "From V1.45" on V3.8 (ask the reader of the frames whose levels the list shows, first with the caption covered), row 2 of the review of V1.39 closed, and with it all four rows of that review. Standing lines: 50 of 129 done, V1 45 of 49, plan v1.60, next V1.40. No word of the film, no mark of the register, no code. The main agent read the diff against the frozen copy line by line and held the quotations against the plan and the list: they stand as quoted. Two things the builder did beyond the brief, both kept: the line on V3.8 also asks "what on the frame says so", and it notes that by the storyboard no frame has the list without the caption.

**Reviewer, V1.49: right, no *must*, three *like*.** Its own facts from the code and the two reading tests, written before it opened the item, agree with the item's in all four points; every READ line is right; the old notes stand character for character as in `43bb382`. Recorded by the main agent in `saas-video/TODO.md` (section "Independent review of V1.49", a "Reviewed on" line on the item, a log row, a sentence in the progress line). All three findings are closed in the review's table with no new item:
- Strong: after V1.49 the rule on V3.8, "if "every" is doubted again", left out by the letter a reader who takes "every issue" for all of GitHub. Decided by the main agent (O12): the caption goes back in both cases; it stands if the reader ties "every" to what a check brings or says nothing of the word. One added line "From the review of V1.49" on V3.8. The line was tried on each of the four kinds of answer before it was written.
- Small: "three standing places" on V9.3 are the three that say "ten" loosely; row C2 says it of the request. A reading, no line.
- Small: "stores every issue of the answer that is not yet in the list" has one exception, an answer with the same address twice (product item B2, already on the owner's list). A reading, no line.

**Tests, after the last edit:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1158 checks, 13 node tests).

**Docs:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (builder: row C16's clause, version line, "Next gate" row), `TODO_CHECKLIST.md` (two new first paragraphs, counts), `PROJECT_WALKTHROUGH_AND_LESSONS.md` (header line, three lessons in section 6), `PREFERENCES.md` (the new rule), this journal. Nothing committed: commits are the owner's.

**Next in the list's order:** V1.40 (the label on the gauge; it holds a decision, its size is looked at first), V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.45, with the main agent's decision in it; the copy from before it is `.venv/tmp/review/v149/after/`. No new work for the agents until the owner says so. Waits for the owner, unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-30, checkout `leadsense-vid-dev`: rules read, environment set up

**Asked:** the owner asked to read `PREFERENCES.md` first and to follow it as the rules, to set up the environment, and to say how much of the video is done and how much is left.

**Rules:** `PREFERENCES.md` read, 76 lines, 11 sections; followed from this turn. Nothing in it changed, so the file was not edited. Section 4 as it stands: one task for each agent in a round, the number is the owner's to set. Section 11: nothing is left running, no exception standing.

**Start state:** `main` at `a30fbc4` ("Sync LeadSense-Video updates from leadsense-vid"), tree clean: the three rounds of the last chat are committed by the owner. 129 video items, 49 done, plan v1.59.

**Set up, all inside the repo (walkthrough section 8):** `.venv` with Python 3.15.2 and `requirements-dev.txt`; `TMPDIR`, pip's and npm's caches and `HOME` under `.venv/tmp`; `npm ci` in `saas-video/` (Node 26.13.1, npm 11.20.0); the renderer's browser with `npx remotion browser ensure`. Nothing rendered: `saas-video/out/` does not exist, a cut and frames are rendered when a review needs them.

**Tests:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1142 checks, 13 node tests).

**How far the video is, as told to the owner:** 49 of 129 list items done, 80 open (38 percent by count). By phase: V0 discovery 4 of 4; V1 script 44 of 49, five items before gate G1 (script lock); V5 animation 1 of 13; nothing yet in V2 (look), V3 (storyboard and animatic), V4 (build kit), V6 to V12 (assembly, sound, review, quality checks, delivery, publishing, archive). What can be watched today is the text animatic v0.9 (`saas-video/HOW_TO_PLAY.md`; it is rendered on request, no file is in `out/`): the words and their timing, not the finished pictures. The count is of list items, not of screen time; the open phases hold the larger part of the building.

**Not done, on purpose:** no source code changed, no agent started, no list item begun, nothing left running. This entry is the only tracked change.

**Next in the list's order:** V1.45 (it holds a decision; its size is looked at first), V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.49. The agents `builder` and `reviewer` are started once, on the owner's word. Waits for the owner, unchanged: O3, O5, O6, O7, O8, O10.

---

## 2026-11-29, checkout `leadsense-vid`: the chat wrapped up

**Asked:** the owner asked to wrap up the chat.

**Tests, final run:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1142 checks, 13 node tests).

**Background, checked and nothing found:** no background task or monitor in this chat; no routine anywhere in the account; no test run, render, browser or server from this folder and no open port; no git stash. The only processes that name the folder are the Ink app's own runner for this chat. `builder` and `reviewer` have finished their turns and hold no process.

**Promises:** none open (the entry below).

**Docs against the code:** the counts in the list, the plan and the root checklist agree (the plan check holds them): 129 items, 49 done, plan v1.59, next item V1.45. The walkthrough's header line says the same; its section 8 (how to run things, 55 tests, the exports) is as the code is; no file was added or moved, so its file map stands. `PREFERENCES.md` has every rule given in this chat: sections 3 and 4 and the date line; one task for each agent in a round.

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. No source code changed. `main` is at `43bb382`.
- Done in this chat: environment set up; three rounds of one task each. The builder did V1.43 (row C2 marked "Partly", the decision made by the main agent before the task went out), V1.44 and V1.49; the reviewer checked V1.48, V1.43 and V1.44, each found right with no *must*. Its five small findings are all closed in the reviews' own tables with no new item; lines were added on V3.8 (two), V1.11 and V9.3. One cut: V1.44 kept two of its three findings, the third became V1.49, so the list went from 128 to 129 items.
- Next in the list's order: V1.45 (whose levels the scoring scene shows: a judgement of V1.39 against row C16; it holds a decision, so its size is looked at first, and the decision can be made by the main agent before the task goes out, as with V1.43), V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.49; give the reviewer the list as it stands and the places V1.49 wrote (the lines "From V1.49" on V10.8 and V3.8, the item, row 4 of the review of V1.39, its log row). A copy from right before V1.49 exists only in this checkout's `.venv/tmp/review/v144/after/` and does not travel.
- A new chat: read `PREFERENCES.md`, set up the environment (walkthrough section 8), start `builder` and `reviewer` once, wait for the owner's word. Scratch files of this chat (`.venv/tmp/`) do not travel with the repository; what they showed stands in the items.
- Waits for the owner, unchanged: O3 (sound), O5 (address), O6 (extra cuts), O7 (where files live), O8 (publish only after the product items), O10 (commits).

## 2026-11-29, checkout `leadsense-vid`: promises checked, none open

**Asked:** the owner asked whether anything the agent said it would do was left undone, and to fulfil it.

**Checked, every reply of this chat read again:** six things were said ahead, and each was done in the turn it was said. (1) Read `PREFERENCES.md` and set up the environment: done. (2) Size the next items and tell the assignment before anything goes out: done before each of the three rounds. (3) If V1.43 grows, the rest becomes V1.49: it did not grow; nothing to do. (4) Size V1.44 first: done; it was cut, and the part cut off, V1.49, was done in the third round. (5) V1.49's stop rule (only the first note if either needs more than one line): neither did; both notes were done. (6) Check the background, remove what is this project's and name what belongs to other work: done; nothing to remove.

**Not promises:** the "Next" lists at the end of the replies are information. Nothing on them was started: V1.45 and the review of V1.49 wait for the owner's word, and so does the look at V1.45's size, which is done when that item is about to go out.

**Result:** no promise is open. Nothing had to be done for this; no file but this entry changed, and the tests were not run again.

## 2026-11-29, checkout `leadsense-vid`: background checked, nothing found

**Asked:** the owner asked to check for any background activity, automation, scheduled task or cron job, running or idle, and to close or delete whatever is there.

**Checked and nothing found:** no routine in this chat or anywhere in the account (listed: none; none was set up in this chat); no background task and no monitor in this chat; no test run, render, browser or server started from this folder and no port held open by one; no entry in the system's crontab; no git stash. `builder` and `reviewer` have finished their turns and hold no process; they stay listed so that the same two can be reused. Nothing had to be stopped or deleted.

**Processes that name this folder:** only the Ink app's own runner for this chat (started from the owner's terminal). Left as it is: it is the chat.

**Seen and left alone, because it is not this project's:** at the moment of the check a short pytest run was going in another project's folder (`alfred-v2-main`), started seconds before by another chat. Nothing of it was read or touched.

**Rules:** `PREFERENCES.md` section 11 already says this; not changed.

**Not changed:** no file but this entry; the tests were not run again (nothing they read was edited).

**State:** 129 items, 49 done, plan v1.59; next V1.45; not yet reviewed: V1.49.

## 2026-11-29, checkout `leadsense-vid`: tests run on the owner's word

**Asked:** "let's go with the tests for now". Read as: run both test suites now; no task for the agents in this turn.

**Tests (14:11):** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1142 checks, 13 node tests, 0 failed). The same as after the third round.

**Not done:** no agent was given work, no file changed but this entry, nothing was set up to run later, nothing is left running.

**State:** 129 items, 49 done, plan v1.59; next V1.45; not yet reviewed: V1.49.

## 2026-11-29, checkout `leadsense-vid`: third round: V1.49 done, V1.44 reviewed

**Asked:** the owner named the tasks: "V1.49 to builder and the check of V1.44 to reviewer". One task each, as before.

**Size, looked at before anything went out.** V1.49 was written in the round before, as the part cut off V1.44: one added line on each of two items, with its own stop rule (if either note needs more than one line, do the note on V10.8 only and report; the other becomes a new item). It went out as it stood. The review of V1.44 is one item: small.

**Assignment, told to the owner before it went out:** `builder`: V1.49. `reviewer`: the independent check of V1.44. The same two agents, reused by name; the reviewer read copies frozen right before and after V1.44 under `.venv/tmp/review/v144/`.

**Builder, V1.49: done, stayed small; each note took one line.** The code was read again, not run. (1) On V10.8, the note the film's description will be written from: "so every lead scores 4" is true of the leads the hourly check stores (it searches `fastapi`, gives each issue that word as its stack, and the word's level is 4); a lead put in through the add route keeps the stack it is given and has the score 0, because that route does not score. "Ten at most in a check" is what GitHub is asked for (`per_page` 10), not a limit the product keeps: it stores every issue of the answer that is new. The new line says what the description may and may not say. (2) On V3.8, the note the cold read of the pictures is run from: the two readers did not do the same with "every issue"; the first doubted that it could be literal, the third took it for all of GitHub; both missed which part of GitHub is checked. Row 4 of the review of V1.39 is closed, so three of its four rows are; the fourth is V1.45. Plan v1.59.

**Checked by the main agent against the files and the code:** `automation.py` line 13 (`fastapi`), `github.py` (`per_page` 10; a lead of every item of the answer; `tech_stack=[keyword]`), `leads.py` lines 16 to 24 (the add route stores what it is given, no scorer), `scorer.py` (`fastapi`: 4) are as the new lines say. Compared with the copies frozen before the round, the plan differs in two lines (version line, "Next gate" row); in the list and the root checklist every changed line is a standing line updated in place or a cell added to, everything else is new, and both new lines stand right after their notes.

**Reviewer, V1.44: right; no *must*, one *like*, small.** It counted the nouns and the rows that wait itself before it read the builder's row; both counts agree. The builder's two points that are more exact than the review (the change of noun lies between beats 5 and 6; the register names words of the caption for Q7 only) are both right and are said where the review's rows are closed. The one finding: "three nouns" does not count "opportunity", the tagline's word for the same thing, and does not say so. Closed by the main agent in the review's table with no new item; a line "From the review of V1.44" on V1.11 names the fourth word and one thing noticed outside the item (over all fifteen texts both wordings change noun equally often, because the hook ends on "issue"). The quotations were held against the list and `src/timeline.ts` first; all stand.

**One more line, from what the builder noticed:** three standing places in the plan speak of ten issues in a check in the same loose way as the note did. They are not changed; a line on V9.3, the item that reads the register against the code on the day of the final checks, takes it along.

**Recorded by the main agent, both agents stopped:** the section "Independent review of V1.44", the lines on V1.11 and V9.3, a "Reviewed on" line on V1.44, a log row and one sentence in the progress line (`saas-video/TODO.md`); the root checklist's first paragraph; the walkthrough's header line and two lessons in section 6; this entry. `PREFERENCES.md` is unchanged: no rule was given or changed in this round.

**Tests, after the last edit:** pytest 55 passed; `npm run check` exit 0 (plan check 1142 checks, 13 node tests).

**Security:** no effect. Documents only; no code, setting or secret changed.

**State:** 129 items, 49 done, plan v1.59. Not yet reviewed: V1.49. Nothing is left running: both agents have finished their turns; no background task, monitor or routine. Scratch files are under `.venv/tmp/` (`v149/`, `review/v144/`, `round3/`), git-ignored.

**Next in the list's order:** V1.45 (whose levels they are: a judgement of V1.39 against row C16; it holds a decision, so its size is looked at first and the decision is likely made before it goes out), V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). For the reviewer: V1.49. Nothing starts until the owner says so.

## 2026-11-29, checkout `leadsense-vid`: second round: V1.44 cut and done, V1.43 reviewed

**Asked:** the owner named the tasks: "V1.44 to builder and V1.43 to reviewer". One task each, as before.

**Size, looked at before anything went out.** V1.44 held three findings of the review of V1.39 (rows 1, 3 and 4) and four places to write. Rows 1 and 3 are one sentence each in the record of the decision and need only the film's texts and the register. Row 4 is two notes for later work, on V10.8 and V3.8, and needs the product's code read again. The main agent cut it there: V1.44 keeps rows 1 and 3; row 4 is the new item **V1.49**, placed right after it, written so that it can be done cold and with its own line on what to do if it grows. The list went to 129 items, plan v1.57 (the count in section 13 and the "Next gate" row); the root checklist's counts and first paragraph, the review's row 4 and a log row say the same. `npm run check` passed on that state before the round went out. The review of V1.43 is one item: small as it stood.

**Assignment, told to the owner before it went out:** `builder`: V1.44 as cut. `reviewer`: the independent check of V1.43, the builder's work and the main agent's own decision alike. The same two agents, reused by name; the reviewer read frozen copies under `.venv/tmp/review/v143/` (commit `43bb382` and the files as they stood).

**Builder, V1.44: done, stayed small.** By adding only. A new last row in the decision log corrects one sentence of the row "O2, beat 5": "Scores every lead against your stack." would not "save the film a noun". Counted in `src/timeline.ts`: of fifteen texts four have "lead", "issue" or "matches" (the hook both "lead" and "issue", beat 5 "issue", beat 6 "lead" and "matches"); with that wording all three remain, and one change of noun between the captions of beats 5 and 6 is saved. The reason against that wording carries the choice alone. A new line under item V1.39 corrects "only Q7 hangs on its words": row C4 waits for all four items (Q6, B10, B5, Q7), and Q7 is the only one no other row waits for. Rows 1 and 3 of the review of V1.39 closed. Plan v1.58. Two things the builder wrote more exactly than the review had them: the change of noun saved lies between beats 5 and 6, since the captions of beat 4 have none of the three; and the register names words of the caption for Q7 only, so the pairings of the other three items with words are given as the review's reading.

**Checked by the main agent against the files:** the four texts in `src/timeline.ts` (lines 82, 171, 199, 211) are as counted; compared with the copies frozen before the round, the plan differs in two lines (version line, "Next gate" row), and in the list and the root checklist every changed line is a standing line updated in place or a cell added to, and everything else is new; the main agent's paragraph on the cut stands as "Earlier:". No file under `src/`, `tests/`, `scripts/`, `app/` or `frontend/` changed.

**Reviewer, V1.43: right, the work and the decision; no *must*, two *like*.** It wrote its own answer first and came to "Partly" by itself, for the same two reasons. It ran the trial again, all seven runs: as written. The cell differs from the one before by the mark and four sentences only. (1) The record says the plan's three sentences "stay true as written" and quotes the O8 row from its middle; that row opens "The film shows the product as designed and decided, not as the code is today", which is not what the new cell says of C2. On which rows wait all three hold, so the decision stands. (2) "Nothing shown or said in beat 4 is false today" also vouches for the fifth card, which belongs to C3; it holds if the card is the first issue again, as the build notes have it. Both are closed by the main agent in the review's table with no new item; one added line "From the review of V1.43" on V3.8 takes along the fifth card and one thing noticed outside the item (the beat draws two checks into one). The quotations were held against the plan and the list first; all stand.

**Recorded by the main agent, both agents stopped:** the section "Independent review of V1.43", the line on V3.8, a "Reviewed on" line on V1.43, a log row and one sentence in the progress line (`saas-video/TODO.md`); the root checklist's first paragraph; the walkthrough's header line and three lessons in section 6; this entry. `PREFERENCES.md` is unchanged: no rule was given or changed in this round.

**Tests, after the last edit:** pytest 55 passed; `npm run check` exit 0 (plan check 1141 checks, 13 node tests).

**Security:** no effect. Documents only; no code, setting or secret changed.

**State:** 129 items, 48 done, plan v1.58. Not yet reviewed: V1.44. Nothing is left running: both agents have finished their turns; no background task, monitor or routine. Scratch files are under `.venv/tmp/` (`v144/`, `review/v143/`, `round2/`), git-ignored.

**Next in the list's order:** V1.49 (two notes "From V1.39", on V10.8 and V3.8), V1.45, V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). For the reviewer: V1.44. Nothing starts until the owner says so.

## 2026-11-29, checkout `leadsense-vid`: agents started, first round: V1.43 done, V1.48 reviewed

**Asked:** the owner asked to start the two agents now and to give them the tasks the main agent thinks best for them; tasks that get a little too long are split into bite-sized pieces and added to the to-do; one task at a time.

**Rules:** one task for each agent, as `PREFERENCES.md` section 4 already had it; the owner's words of this round are added to sections 3 and 4 and the date line.

**Size, looked at before anything went out.** V1.43 (the mark of claim row C2, "Checks GitHub every hour.") held three things: a decision, a trial on a copy, and the writing. The main agent took the decision out and made it, since design is the agent's (O12), and wrote it with its reason into the item first: **C2 is marked "Partly"**. What went to the builder was the trial and one register cell with its record. No new item: with this choice the plan's three sentences and the check script stay untouched; had the writing grown, the rest would have been V1.49. The review of V1.48 is one item and one line: small as it stood.

**Why "Partly".** In the register the mark is what a reader of the O8 row and the plan check go by to find the rows the film waits for. C2 was the only row marked "Yes" that waits (for B10), so a reader who follows the mark did not find it, and its clause "Waits for B10." could be deleted without the check noticing. Against it: in the other "Partly" rows something shown is false today, and here nothing is. That is met by saying it in the cell. The other way, keeping "Yes", needed three plan sentences changed and a change to the script to hold one row.

**Assignment, told to the owner before it went out:** `builder`: V1.43. `reviewer`: the independent check of V1.48, the one finished item not yet reviewed. Both were started once, by name, and ran at the same time; the reviewer read frozen copies under `.venv/tmp/review/v148/` (the files as V1.48 left them, and the same three at commit `48a902a`).

**Builder, V1.43: done, stayed small.** Row C2 carries the one mark "Partly." and four sentences: what is true today (where the product looks and how often, on the row's conditions), what waits for B10 (how much of GitHub the check covers, one fixed word today), that nothing shown or said in beat 4 is false today, and what the mark was before. Plan v1.56. A new last row in the decision log; row 3 of the review of V1.33 closed, so all six rows of that review are closed. The trial on a copy, seven runs: with "Yes" the clause can be deleted and the check passes (the gap); with "Partly" it fails and names C2; the check reads "Waits for B10." only, not "More than one word waits for B10."; a second mark left in bold fails too. Register marks now: 7 "Yes", 3 "Partly"; no "Yes" row waits.

**Checked by the main agent against the files:** the diff of the plan is three lines (version line, "Next gate" row, row C2), and in C2 only the mark and the four sentences changed; in the list and the root checklist every removed line is a standing line updated in place (counts, the progress line, the tick, the "Last updated" label) and everything else is added; no file under `src/`, `tests/`, `scripts/`, `app/` or `frontend/` changed.

**Reviewer, V1.48: right, no *must*, two *like*, both small.** It made its own table of every kind of answer a test reader can give before it read the builder's line; each lands in one place, the place expected. (1) One answer that is only written down already has a consequence: a reader who cannot tell "seen in the dashboard" from "seen by me on GitHub" sends the caption back, by the line "From V1.33"; the record of V1.48 had left that out, and it is the one place where the rule could err towards keeping the caption. (2) Three readings that settle the wording stood only in the item's result lines. Both are closed by the main agent in the review's table with no new item, and one added line "From the review of V1.48" on V3.8 puts them where the person who runs the test reads. The quotations were held against the list first; all stand.

**Recorded by the main agent, both agents stopped:** the section "Independent review of V1.48", the line on V3.8, a "Reviewed on" line on V1.48, a log row and one sentence in the progress line (`saas-video/TODO.md`); the root checklist's first paragraph; the walkthrough's header line, a dated line under the lesson that said C2 is marked "Yes", and three lessons in section 6; `PREFERENCES.md`; this entry.

**Tests, after the last edit:** pytest 55 passed; `npm run check` exit 0 (plan check 1137 checks, 13 node tests).

**Security:** no effect. Documents only; no code, setting or secret changed.

**State:** 128 items, 47 done, plan v1.56. Not yet reviewed: V1.43. Nothing is left running: both agents have finished their turns; no background task, monitor or routine. Scratch files are under `.venv/tmp/` (`v143/`, `review/v148/`, `round1/`), git-ignored.

**Next in the list's order:** V1.44 (three small wordings in the record of beat 5's caption: three places, so its size is looked at first), V1.45, V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). For the reviewer: V1.43. Nothing starts until the owner says so.

## 2026-11-29, checkout `leadsense-vid`: rules read, environment set up

**Asked:** the owner said the repo is updated, and asked to read `PREFERENCES.md`, to follow it in this chat and to set up the environment as it says.

**Rules:** `PREFERENCES.md` read, 76 lines, 11 sections; followed from this turn. Nothing in it changed, so the file was not edited. Section 4 as it stands: one task for each agent in a round, the number is the owner's to set. Section 11: nothing is left running, no exception standing.

**Start state:** `main` at `43bb382` ("Sync LeadSense-Video updates from leadsense-video-edit"), tree clean: the last chat's uncommitted docs are now committed by the owner. 128 video items, 46 done, plan v1.55.

**Set up, all inside the repo (walkthrough section 8):** `.venv` with Python 3.15.2 and `requirements-dev.txt`; `TMPDIR`, pip's and npm's caches and `HOME` under `.venv/tmp`; `npm ci` in `saas-video/` (338 packages, Node 26.13.1, npm 11.20.0); the renderer's browser with `npx remotion browser ensure`. Nothing rendered: `saas-video/out/` does not exist, a cut and frames are rendered when a review needs them.

**Tests:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1135 checks, 13 node tests). Run again after this entry was written: the same.

**Not done, on purpose:** no source code changed, no agent started, no list item begun, nothing left running. This entry is the only tracked change.

**Next in the list's order:** V1.43 (its size is looked at first; likely cut in two), V1.44, V1.45, V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.48. The agents `builder` and `reviewer` are started once, on the owner's word.

## 2026-11-29, checkout `leadsense-video-edit`: the chat wrapped up

**Asked:** the owner asked to wrap up the chat: "For now we are done here."

**Tests, final run:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1135 checks, 13 node tests).

**Background, checked and nothing found:** no background task or monitor in this chat; no routine anywhere in the account (the hourly test routine was deleted earlier, before it ever ran); no test run, render, browser or server from this folder and no open port; no git stash. The one process that names the folder is the Ink app's own runner for this chat. `builder` and `reviewer` have finished their turns and hold no process.

**Promises:** none open (the entry below).

**Docs against the code:** the counts in the list, the plan and the root checklist agree (the plan check holds them): 128 items, 46 done, plan v1.55, next item V1.43. The walkthrough's header line says the same; its section 8 (how to run things, 55 tests, the exports) is as the code is. `PREFERENCES.md` has every rule given in this chat: section 11 records the routine and its removal; section 4 is unchanged, one task for each agent in a round.

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. No source code changed. `main` is at `48a902a`.
- Done in this chat: environment set up; three rounds of one task each. The builder did V1.46, V1.47 and V1.48; the reviewer checked V1.42, V1.46 and V1.47, each found right with no *must*. Of their six findings three became two items (V1.47 from two of them, V1.48 from one; both done) and three were closed in the review's own table with no item, so that a correction of a correction does not bring another; two notes went on V1.11.
- Next in the list's order: V1.43 (the mark of row C2: a decision, a trial on a copy and a rewrite, so its size is looked at first and it is likely cut in two), V1.44, V1.45, V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.48; the builder named three readings its sorting leans on and one open question (what a written-down answer means for the caption) in the item's result lines.
- A new chat: read `PREFERENCES.md`, set up the environment (walkthrough section 8), start `builder` and `reviewer` once, wait for the owner's word. Scratch files of this chat (`.venv/tmp/`) do not travel with the repository; what they showed stands in the items. For the review of V1.48 there will be no copy from before the item: give the reviewer the list as it stands and the places V1.48 wrote (the line "From V1.48" on V3.8, the item, row 1 of the review of V1.46, its log row).
- Waits for the owner, unchanged: O3 (sound), O5 (address), O6 (extra cuts), O7 (where files live), O8 (publish only after the product items), O10 (commits).

## 2026-11-29, checkout `leadsense-video-edit`: promises checked, none open

**Asked:** the owner asked whether anything the agent said it would do was left undone, and to fulfil it.

**Checked, every reply of this chat read again:** five things were said ahead, and each was done in the turn it was said. (1) Read `PREFERENCES.md` and set up the environment: done. (2) Look at the size of each task before it goes out and split what is a little too big: done before each of the three rounds; no task needed a cut. (3) Tell the assignment before each round: done three times. (4) Run the tests, set up the hourly routine and run it once right away: done. (5) Check the background and remove what is there: done; the routine is deleted.

**Not promises:** the "Next" lists at the end of the replies are information. Nothing on them was started: V1.43 and the review of V1.48 wait for the owner's word, and so does the cut of V1.43, which was named as likely and not as a thing that will be done unasked.

**Result:** no promise is open. Nothing had to be done for this; no file but this entry changed.

## 2026-11-29, checkout `leadsense-video-edit`: background checked, hourly test routine deleted

**Asked:** the owner asked to check for any background task, automation or cron job, running or waiting, and to close or delete whatever is there: "I don't want anything in the background."

**Found and removed:** one routine, the hourly test run set up a few minutes earlier (id `558f5dd55ccfb1ce7fac55ee7afc0a4a`). Deleted at 11:57, before its first scheduled run at 12:07; it never fired. It was the only routine in the whole account.

**Checked and nothing found:** no background task and no monitor in this chat; no routine left anywhere in the account (listed again after the deletion: none); no test run, render, browser or server started from this folder, and no port held open by one; no entry in the system's crontab; no git stash. The one process that names this folder is the Ink app's own runner for this chat. `builder` and `reviewer` have finished their turns and hold no process; they stay listed so that the same two can be reused.

**Seen and left alone, because it is not this project's:** at the moment of the check a pytest run was going in another project's folder (`alfred-v2-dev`), started seconds before, and one short-lived `node` job outside this repo. A second look a minute later showed that run gone and another short test run in a third folder (`leadsense-v2-try`). None was started from here; nothing of them was read or touched.

**Rules:** `PREFERENCES.md` section 11 now records the removal and the owner's words; the rule "nothing is left running" holds with no exception standing.

**Not changed:** no source code, no list item, no count; the tests were not run again (nothing they read was edited). Changed: `PREFERENCES.md` (section 11 and its date line) and this entry.

**State:** 128 items, 46 done, plan v1.55; next in order V1.43; not yet reviewed: V1.48.

## 2026-11-29, checkout `leadsense-video-edit`: tests run, hourly test routine set up

**Asked:** the owner asked to run the tests now, to set up automated tests at an interval of one hour, and to run one of those once right away.

**Tests, run now (11:55):** pytest 55 passed; `npm run check` exit 0 (plan check 1135 checks, 13 node tests).

**Routine:** id `558f5dd55ccfb1ce7fac55ee7afc0a4a`, at minute 7 of every hour, Pacific time; first scheduled run 12:07. Each run does both suites inside the repo with the temp folder, caches and `HOME` under `.venv/tmp`. It changes no tracked file, writes no journal entry, runs no git command that writes and starts no agent. Both pass: no message. One fails: a short message with the suite and the first failing lines, and no attempt to fix. Ink ends a recurring routine after 7 days unless it is renewed. To remove it: delete it by that id.

**One run of the routine's own commands, right away:** the same result: pytest 55 passed; `npm run check` exit 0, 1135 plan checks, 13 node tests, 0 failed.

**Rules:** `PREFERENCES.md` section 11 said that nothing is left running after a turn, routines included. The owner's own words win over the file, so the routine is written there as the one exception, asked for by name. Nothing else is running: no background task, no monitor; both agents have finished their turns.

**Not changed:** no source code, no list item, no count. Changed: `PREFERENCES.md` (section 11 and its date line) and this entry.

**State:** as the entry below has it: 128 items, 46 done, plan v1.55; next in order V1.43; not yet reviewed: V1.48.

## 2026-11-29, checkout `leadsense-video-edit`: third round, one task each; V1.47 reviewed, right; no new item

**Asked:** the owner named the round: "V1.48 to builder and V1.47 to reviewer". One task each. The assignment was told before anything was sent; the same two agents were resumed.

**Size, looked at first:** V1.48 is one new line on V3.8 and one closed row; V1.47 is one finished item. Neither was split.

**The builder's item, V1.48:** its own entry is the one below. The brief asked for two things beyond the item, after the last two reviews had each found their one issue in a sentence the builder had added: add nothing beyond the item, and sort every kind of answer a test reader can give before writing the line. The builder made that table first (`.venv/tmp/v148/answers.md`; the outcome is in the item's result lines): with the new line each kind lands in one place, where before two kinds were sorted two ways and "I don't know" nowhere. It kept three readings the sorting leans on, and the question what a written-down answer means for the caption, out of the line and named them as limits in the item. Held against the files by the main agent: every changed line compared with copies frozen before the round (only insertions, and additions inside the standing lines), the new line and the result lines read in full, both suites run again.

**The reviewer's check of V1.47:** in two steps on copies frozen right before and right after the item. Verdict: **right, no *must*, two *like*, both small and both wording**. The sources are quoted exactly, nothing in the new row states anything about the product after B10 as a fact, and all seven places of the first wording and all three of the second are corrected in the words they have. The findings: (1) a half-sentence of the reviewer's own earlier check, "after B10 it no longer says what the product checks", still stands as borne out in two places and is not known today; (2) "not whatever" and "not in any case" can be read as if the wait for B10 hung on this caption, where three other rows of the register wait for B10 as well.

**Decided when recording, by the main agent (O12), and why:** no new item. Both findings are closed in the review's table, each row saying the thing rightly, and the first is also a line on V1.11. The reason: both are wording and nothing rests on them, and on this part of the record each correction has so far brought a review and another correction (V1.33, V1.42, V1.47), each smaller than the last. The chain ends here; V1.11 reads the whole record of O2 once more before O2 is ticked. The plan did not change, so its version stays 1.55.

**Held against the files before it was written down:** the half-sentence stands in exactly two places of the list and nowhere in the plan or the three root documents; both glosses stand as quoted; four rows of the register say "Waits for" with B10 today (C2, C4, C11, C19). The recording script asserts each of these.

**Written by the main agent, both agents stopped** (`.venv/tmp/review/record_v147.py`, every edit with a count of one for its anchor): in `saas-video/TODO.md` the section "Independent review of V1.47" with its table, a note on V1.47, a line on V1.11, the progress line and a log row; in the root checklist a new first paragraph; in the walkthrough the header line and one lesson in section 6. No count changed. Older rows and entries are as they were.

**Security:** no effect. Documents only; no code, setting, dependency or test changed. The agents worked offline and ran no git command that writes.

**Checked, after the last edit to the list and the checklist:** pytest 55 passed; `npm run check` exit 0 (plan check 1135 checks, 13 node tests). Both agents have finished and nothing is left running.

**State:** 128 items, 46 done, plan v1.55. Not committed (commits are the owner's): the five root and video documents; `main` is at `48a902a`. Open in order: V1.43, V1.44, V1.45, V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.48. The next round, on the owner's word and with the owner's number of tasks: `builder` V1.43, `reviewer` V1.48 (copies from before and after it: `.venv/tmp/review/snapshot-v1.48/before/` and `.venv/tmp/review/before-record-v147/`).

## 2026-11-29, checkout `leadsense-video-edit`: video item V1.48, what a yes carries in the cold read

**Asked:** a round of one task for `builder`: V1.48, the one small item from the review of V1.46 (its row 1). Nothing to be decided again; the item writes one line, by adding only, and nothing beyond what the item says. `reviewer` checked V1.47 at the same time, on frozen copies.

**Looked up first (read; nothing was run):**
- The three lines on V3.8 as they stand. "From V1.33": the question, "what has been "seen", and by whom?". "From V1.41": the answer meant in three clauses; two misreadings, each with its place; "seen in the dashboard" alone is asked "seen by whom?". "From V1.46": an answer in which the viewer is the one who has seen is asked "would it be skipped if you had never looked at it?"; a no is a misreading; a yes "has the answer meant".
- `app/services/automation.py` lines 21 to 25: the job looks for a stored lead with the issue's address and stores the issue (lines 26 to 33) only if there is none. Skipped means already stored; nothing there is about looking.

The review's row 1 holds, both smaller things too.

**Sorted before the line was written** (`.venv/tmp/v148/answers.md`, git-ignored): the kinds of answer a reader can give, and where the lines put each, without the new line and with it. Without it, two kinds were sorted two ways (a misreading with a place, then yes; "seen in the dashboard", then "by me", then yes), a yes after the caption's words was the answer meant with no more asked, and "I don't know" was sorted nowhere. With it, each kind lands in one of three places: the answer meant, a misreading, or written down as said and not counted.

**Written:** in `saas-video/TODO.md`, one new line "From V1.48" on V3.8, right after the line "From V1.46", which stays as written. After a yes the reader is asked what "seen" then means; the answer meant is counted only if the reader then says that the issue is already in the list or was taken in before; a misreading that names a place stays a misreading whatever is said to the follow-up question; any other answer, "I don't know" and "it depends" among them, is written down as said and is not counted as the answer meant. Also there: row 1 of "Independent review of V1.46" closed by adding to "After checking"; the log row; the item ticked, with its result lines. In `TODO_CHECKLIST.md`, the standing lines and the entry for V1.48.

**The same sentence in this journal.** The entry of V1.46 below says that the line on V3.8 "also says what a yes counts as, the answer meant". It stays as written and is read with this entry: a yes carries the third clause only.

**Nothing added beyond the item.** The line has the rule in the words of the item's "Write" and one clause, from the item's "Why", that says which sentence is corrected. What the sorting leans on and the lines do not spell out is in the item's result lines and was reported to the main agent as proposals, not written into the line: "asked once more" read as once; "the follow-up question" read of any question after the first answer; "any other answer" read of every question; and what an answer that is written down means for the caption.

**Decided:** nothing. "Skips what you've already seen." stays confirmed.

**Changed:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (v1.55: the version line and the "Next gate" row only; no register row), `TODO_CHECKLIST.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md` (the header line and one lesson) and this journal. No word of the film, no file under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`. No item was added and the item was not split: 128 items, 46 done.

**Security:** no effect. Documents only; no code, no setting, no dependency and no test changed, and nothing was sent over the network.

**Checked:** `npm run check` in `saas-video/` ends with exit code 0 (plan check 1134 checks, one more than before: the date of the newly ticked item; 13 node tests); `pytest` 55 passed. Nothing is left running.

**Next in the list's order:** V1.43, then V1.44 and V1.45; then V1.40 and V1.34. V1.48 is not yet reviewed.

## 2026-11-29, checkout `leadsense-video-edit`: second round, one task each; V1.46 reviewed, right

**Asked:** the owner named the round: "V1.47 to builder and 1.46 to reviewer". One task each, as `PREFERENCES.md` section 4 has it. The assignment was told before anything was sent. The same two agents were resumed; no new agent was started.

**Size, looked at first:** V1.47 is one new decision row, one line in the root checklist and two closed rows; V1.46 is one finished item. Neither was split.

**The builder's item, V1.47:** its own entry is the one below. Held against the files by the main agent: every changed line compared with copies frozen before the round (only insertions, and additions inside the standing lines), the new decision row, log row and root line read in full, both suites run again. The builder opened every place before writing and found the item's list of places wrong in four points (below, under "A slip of the main agent"); it corrected each place in the words it has. Its new row says nothing about what will be true after B10, only that it is not known today.

**The reviewer's check of V1.46:** in two steps on copies frozen right before and right after the item, which differ by V1.46 alone. First its own facts from the page's script and the app, then the item. Verdict: **right, no *must*, one *like***. The correction of the pages is true in all seven places, each old place is corrected in its own words, added only, "Done when" met. The finding: the new line on V3.8 ends "If the answer is yes, the reader has the answer meant". A yes to a yes-or-no question asked after a doubtful answer carries less: the reader has not said what "seen" then means; a reader who gave a named misreading and then says yes is sorted two ways; "I don't know" is sorted nowhere. The rule errs towards keeping the caption in the very test its confirmation waits for.

**Decided when recording, by the main agent (O12), and why:** the finding is one new small item, V1.48, placed right after V1.46 and written to be done cold: a rule that a person will apply in a test is worth an item. The two sentences about the product after B10 that the builder saw and left alone ("stays true after B10" in the row of V1.42; "after B10 it is every issue found for the viewer's words" in the row of beat 5) get no item: nothing rests on either, and they are a note on V1.11, which reads the record of O2 once more.

**A slip of the main agent, said plainly:** when recording the review of V1.42 last round, the reviewer's list of further places ("the same in" five more places) was copied into the table's "Where" cell and into the brief of V1.47 after only the first place had been checked. The builder found: three of the places have a short form and not the sentence; a result line of item V1.42 has it and was named by nobody; the decision row has four such sentences, not two; the root checklist has its own words. Nothing wrong was written into the record by the builder because it opened each place first; the brief of V1.47 and the table cell stay as written, and the closing of the review's row 1 says how the places really stand. The lesson is in walkthrough section 6. This round each quotation was asserted against the file by the recording script before anything was written, and the table names only places that were opened.

**Written by the main agent, both agents stopped** (`.venv/tmp/review/record_v146.py`, every edit with a count of one for its anchor): in `saas-video/TODO.md` the section "Independent review of V1.46" with its table, a note on V1.46, the new item V1.48, a note on V1.11, the progress line, the phase table (V1: 40 of 48) and a log row; in the plan the version line (1.54), the "Next gate" row and the count in section 13; in the root checklist a new first paragraph and the two counts; in the walkthrough the header line and two lessons in section 6. Older rows and entries are as they were.

**Security:** no effect. Documents only; no code, setting, dependency or test changed. The agents worked offline and ran no git command that writes.

**Checked, after the last edit to the list, the plan and the checklist:** pytest 55 passed; `npm run check` exit 0 (plan check 1133 checks, 13 node tests). Both agents have finished and nothing is left running.

**State:** 128 items, 45 done, plan v1.54. Not committed (commits are the owner's): the five root and video documents; `main` is at `48a902a`. Open in order: V1.48, V1.43, V1.44, V1.45, V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.47. The next round, on the owner's word and with the owner's number of tasks: `builder` V1.48, `reviewer` V1.47 (copies from before and after it: `.venv/tmp/review/snapshot-v1.47/before/` and `.venv/tmp/review/before-record-v146/`).

## 2026-11-29, checkout `leadsense-video-edit`: video item V1.47, two wordings in the row of V1.42

**Asked:** a round of one task for `builder`: V1.47, the one small item from the review of V1.42 (its rows 1 and 2). Nothing to be decided again; the item writes, by adding only. `reviewer` checked V1.46 at the same time, on frozen copies.

**Looked up first, each source opened (read; nothing was run):**
- O8 at the top of the video list: unticked, "(default: yes)", "The decision is the owner's and is open." It words B10 "more than one fixed search word".
- The row of V1.33 in the decision log: "O8, the owner's and on its default: the film is published only after B10", and "If the film is to go out before B10, this caption is opened again."
- Product item B10 in `TODO_CHECKLIST.md`: unticked; steps, "`SYNC_KEYWORDS` setting (list, each checked with `KEYWORD_PATTERN` at start-up)"; no default named. `app/services/automation.py` line 13: `provider.fetch_leads("fastapi")`. `app/core/config.py`: six settings, none a search word; line 14 is the interval, default 60. `SYNC_KEYWORDS` is in no file of the product's code.
- Row 17 of "Independent review of the text animatic v0.3": "Cold" under "Who", "Tone" under "Where"; the verdict ends with "Liked:" and the two lines. Nothing says who put the liking under tone.
- Every place that has either wording, searched in the plan, the list and the three root documents (`.venv/tmp/v147/search.log`).

Both rows of the review hold.

**What did not come out as the item has it, all about the places:**
- The item says "the same flat sentence" stands in the log row of V1.42, the progress line and the closing of row 4 of the review of V1.33. Those three have a short form, "true only until B10" with "which the film waits for in any case", not the two sentences.
- A result line of item V1.42 has "untrue on the day the film is published"; neither the review nor the item names it.
- The root checklist has its own words in two places, and two wordings of the liking: "was a remark about tone" in the paragraph, "is a remark about tone" in the "Done on" entry.

Each place is corrected in the words it has.

**Written:** in `saas-video/TODO.md`, one new last row in the decision log. (1) The reason against a caption that names today's word, in the four places that row has it, stands on two things it does not say: O8's default, and B10 as the plan words it. Without them this much is borne out: such a caption names the one word written into the code, which B10 is there to replace by a list that is set. Whether it would be untrue on the day the film is published is not known today. "Checks GitHub every hour." rests on what the row of V1.33 gives, not on this reason. (2) The liking stands in a row about tone, as the table has it; no more is said of the reader; the other two grounds of the passage carry the point. Also there: the log row of this item, which says first how the short form in the log row of V1.42 is read; rows 1 and 2 of "Independent review of V1.42" closed by adding to "After checking"; the item ticked, with its result lines. In `TODO_CHECKLIST.md`, one new line right after the "Done on" entry of V1.42, and the entry for V1.47.

**The same wordings in this journal and in the walkthrough.** The entry of V1.42 below has "true only until B10, which the film waits for anyway" and "what a liking of tone can carry". It stays as written and is read with this entry: on O8's default and with B10 as the plan words it; and the liking stands in a row about tone. Two lessons of the walkthrough under "Lessons from four small wordings" have the same; one new lesson after them says so.

**Decided:** nothing. Both captions of beat 4 stay confirmed. The new row says nothing of its own about what will be true after B10 or on the day of publishing; it says that this is not known today, and on what.

**Seen and left alone, outside the item:** the row of V1.42 also says that "Checks GitHub every hour." "stays true after B10", and the decision row of beat 5 (V1.39) has "after B10 it is every issue found for the viewer's words". Both are sentences about the product after B10 that the review of V1.42 did not name. Written into the item's result lines for the main agent.

**Changed:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (v1.53: the version line and the "Next gate" row only; no register row), `TODO_CHECKLIST.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md` (the header line and one lesson) and this journal. No word of the film, no file under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`. No item was added and the item was not split: 127 items, 45 done.

**Security:** no effect. Documents only; no code, no setting, no dependency and no test changed, and nothing was sent over the network.

**Checked:** `npm run check` in `saas-video/` ends with exit code 0 (plan check 1132 checks, one more than before: the date of the newly ticked item; 13 node tests); `pytest` 55 passed. Nothing is left running.

**Next in the list's order:** V1.43, then V1.44 and V1.45; then V1.40 and V1.34. V1.47 is not yet reviewed.

## 2026-11-29, checkout `leadsense-video-edit`: first round, one task each; V1.42 reviewed, right

**Asked:** the owner asked to start the agents and to assign them tasks, and named no number. `PREFERENCES.md` section 4 says one task for each agent in a round, so that was the round. The assignment was told before anything was sent: `builder` V1.46, `reviewer` V1.42. Both were started once, in one message; they are the two agents of this chat and are reused from here.

**Size, looked at first:** V1.46 is three added lines and two closed rows; V1.42 is one finished item. Neither was split.

**The builder's item, V1.46:** its own entry is the one below. Held against the files by the main agent before it was believed: every changed line compared with a copy frozen before the round (the old text is still there in each, only added to; the counts moved from 43 to 44), `frontend/index.html` lines 217, 220, 297, 355 and 356 read, both suites run again. The builder found one thing the item had wrong and did not copy it: the clause quoted for two places is the root checklist's wording only, the log row says it in other words.

**The reviewer's check of V1.42:** in two steps on frozen copies. No copy from just before V1.42 exists (that checkout came over as one commit), so it got the three documents as they stood before that whole chat (`git show 1401e36:...`, read only) and as they stood now, and was told where V1.42 wrote. First its own facts from the product's code and the older copies, then the item. Verdict: **right, no *must*, three *like*, all wording**; both captions of beat 4 stay confirmed. The findings: (1) the row's own reason against a caption naming today's search word, "would be untrue on the day the film is published", takes O8 (open, the owner's, on its default) and B10 (not built) as settled; (2) "one reader liked the tone of the line" says more than the table, which has a liking in a row about tone; (3) two small letters ("end" where a count follows; "with its file and line" where one line of six has files only).

**Decided when recording, by the main agent (O12), and why:** rows 1 and 2 are one new small item, V1.47, placed right after V1.42 and written to be done cold: a later reader could be misled by either sentence. Row 3 gets no item and is closed in the review's table, which says both things rightly: nothing rests on either, and a correcting row would add more words than it puts right. Every round so far turned each loose sentence into an item that was then reviewed in turn (119 items became 126 in the last chat); this keeps items for sentences that matter. Each quotation in the three rows was held against the files before it was written down; the recording script asserts the ones a machine can check.

**Written by the main agent, both agents stopped** (`.venv/tmp/review/record_v142.py`, every edit with a count of one for its anchor): in `saas-video/TODO.md` the section "Independent review of V1.42" with its table, a note on V1.42, the new item V1.47, the progress line, the phase table (V1: 39 of 47) and a log row; in the plan the version line (1.52), the "Next gate" row and the count in section 13; in the root checklist a new first paragraph and the two counts; in the walkthrough the header line and two lessons in section 6. Older rows and entries are as they were.

**Security:** no effect. Documents only; no code, setting, dependency or test changed. The agents worked offline and ran no git command that writes.

**Checked, after the last edit to the list, the plan and the checklist:** pytest 55 passed; `npm run check` exit 0 (plan check 1131 checks, 13 node tests). Both agents have finished and nothing is left running.

**State:** 127 items, 44 done, plan v1.52. Not committed (commits are the owner's): the five root and video documents; `main` is at `48a902a`. Open in order: V1.47, V1.43, V1.44, V1.45, V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.46. The next round, on the owner's word and with the owner's number of tasks: `builder` V1.47, `reviewer` V1.46 (the copy from before it is `.venv/tmp/review/snapshot-v1.42/after/`).

## 2026-11-29, checkout `leadsense-video-edit`: video item V1.46, two lines after the review of V1.41

**Asked:** a round of one task for `builder`: V1.46, the one small item from the review of V1.41 (its rows 1 and 2). Nothing to be decided again; the item writes, by adding only. `reviewer` checked V1.42 at the same time, on frozen copies.

**Looked up first, both rows of the review against the page's code and the places themselves:**
- Row 1, the page (`frontend/index.html`, read, not run). Line 217: `const ROWS_PER_PAGE = 8;`. Line 220: `let currentPage = 1;`. `applyFilters` (lines 282 to 299) ends by setting the page back to 1 (line 297) and runs after every load (line 329) and on every change of the search box, the score filter or the sort (lines 352 to 354). The table shows the eight rows of the current page (lines 303 and 304); the two page buttons turn the pages (lines 355 and 356). So the size of a page and the page it starts on are the product's; with twenty leads stored and nothing touched, eight are on screen and twelve are not, counted from the lines read.
- Row 1, the two places. The log row of V1.41 has "leaves nothing out but by the viewer's own filter, search and pages". The "Done on" entry of V1.41 in the root checklist has "leaves a stored lead out of view only by the viewer's own search, filter and pages". Both make the pages the viewer's own.
- Row 1, searched: every sentence of the plan, the video list and the three root documents that holds "pages" and "viewer", sixteen hits. Two say it wrongly, the two above. The decision row and this journal's entry of V1.41 say it rightly. Two more name the pages beside the viewer's own filter without calling them the viewer's (the result lines of V1.41 and the paragraph "One thing said more exactly" in this journal's entry of V1.41). The other ten report the finding.
- Row 2. The line "From V1.41" on V3.8 has two misreadings, each with its place, and one follow-up question, "seen by whom?", for a reader who names the place without the person. The person without a place is not in it.

Both rows hold.

**One thing that did not come out as written:** the review and the item quote one clause for both places, "only by the viewer's own search, filter and pages", and the review's "After checking" says that both sentences stand as quoted. The words are the root checklist's. The log row says the same thing in other words. Each place was corrected in the words it has, and the closing of row 1 says so.

**Written:** in `saas-video/TODO.md`, the log row of this item, which says first which clause of the row of V1.41 is wrong and how it reads rightly (the search box and the score filter are the viewer's, the pages of eight the product's); one new line "From V1.46" on V3.8 (an answer in which the viewer is the one who has seen is asked once more, would it be skipped if you had never looked at it?, and counts as a misreading if the answer is no); rows 1 and 2 of "Independent review of V1.41" closed by adding to "After checking"; the item ticked, with its result lines. In `TODO_CHECKLIST.md`, one new line right after the "Done on" entry of V1.41, and the entry for V1.46. The old rows, entries and lines are as they were.

**Decided:** nothing. "Skips what you've already seen." stays confirmed. One half-sentence is the builder's own and is marked so in the item: the line on V3.8 also says what a yes counts as, the answer meant, which follows from the line "From V1.41" ("whether I have looked at it plays no part").

**Changed:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (v1.51: the version line and the "Next gate" row only; no register row), `TODO_CHECKLIST.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md` (the header line and one lesson) and this journal. No word of the film, no file under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`. No item was added and the item was not split: 126 items, 44 done.

**Security:** no effect. Documents only; no code, no setting, no dependency and no test changed, and nothing was sent over the network.

**Checked:** `npm run check` in `saas-video/` ends with exit code 0 (plan check 1130 checks, one more than before: the date of the newly ticked item; 13 node tests); `pytest` 55 passed. Nothing is left running.

**Next in the list's order:** V1.43, then V1.44 and V1.45; then V1.40 and V1.34. V1.46 is not yet reviewed.

## 2026-11-29, checkout `leadsense-video-edit`: rules read, environment set up

**Asked:** the owner asked to read `PREFERENCES.md` first, to use it as the rules for this chat, and to set up the environment.

**Rules:** `PREFERENCES.md` read, 74 lines, 11 sections; followed from this turn. Nothing in it changed, so the file was not edited. Section 4 as it stands: one task for each agent in a round, the number is the owner's to set.

**Start state:** `main` at `48a902a` ("Sync LeadSense-Video updates from leadsense-video-try"), tree clean. 126 video items, 43 done, plan v1.50.

**Set up, all inside the repo (walkthrough section 8):** `.venv` with Python 3.15.2 and `requirements-dev.txt`; `TMPDIR`, pip's and npm's caches and `HOME` under `.venv/tmp`; `npm ci` in `saas-video/` (338 packages, Node 26.13.1, npm 11.20.0); the renderer's browser with `npx remotion browser ensure`. Nothing rendered: `saas-video/out/` does not exist, a cut and frames are rendered when a review needs them.

**Tests:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1129 checks, 13 node tests). Run again after this entry was written: the same.

**Not done, on purpose:** no source code changed, no agent started, no list item begun, nothing left running. This entry is the only tracked change.

**Next in the list's order:** V1.46, V1.43, V1.44, V1.45, V1.40, V1.34 (its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.42. The agents `builder` and `reviewer` are started once, on the owner's word.

## 2026-11-29, checkout `leadsense-video-try`: the chat wrapped up

**Asked:** the owner asked for the tests one final time, then to close or remove anything in the background, running or idle, then to wrap up the chat and to fulfil any promise that was made and not kept.

**Tests, final run:** pytest 55 passed; `npm run check` exit 0 (lint, TypeScript, Prettier, plan check 1129 checks, 13 node tests). Run again after this entry and the lines below were written: the same.

**Background, checked and nothing found:** no background task or monitor in this chat; no routine in this chat or anywhere in the account; no test run, render, browser or server from this folder and no open port; no git stash. The one process that names the folder is the Ink app's own runner for this chat. `builder` and `reviewer` have finished their turns and hold no process. Nothing had to be stopped or deleted.

**Promises:** none open. Two things were said ahead in this chat and both were done in the turn they were said: the owner's "one task each" written into `PREFERENCES.md`, and the assignment told before each round went out. The "Next" lists at the end of the replies are information, not promises, and nothing on them was started.

**Docs against the code:** the counts in the list, the plan and the root checklist agree (the plan check holds them): 126 items, 43 done, plan v1.50. The walkthrough's header line said 125 and now has a new first clause; its section 8 (how to run things, 55 tests) is as the code is. Three lessons of the rounds are added to walkthrough section 6. `PREFERENCES.md` has every rule given in this chat.

**Handover.**
- Not committed (commits are the owner's): `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. No source code changed. `main` is at `1401e36`.
- Done in this chat: environment set up; V1.39 cut in two (V1.40 new); the builder did V1.39, V1.41 and V1.42; the reviewer checked V1.33, V1.39 and V1.41, each right or right in substance; their findings are the small items V1.41 to V1.46.
- Next in the list's order: V1.46 (two lines from the review of V1.41), V1.43 (the mark of row C2), V1.44, V1.45, V1.40 (the label on the gauge), V1.34 (six texts: its size is looked at first), V1.11, V1.5 (gate G1). Not yet reviewed: V1.42.
- The rule on the number of tasks: one for each agent in a round, since the owner's word in this chat; the owner sets the number.
- A new chat: read `PREFERENCES.md`, set up the environment (walkthrough section 8), start `builder` and `reviewer` once, wait for the owner's word. Scratch files of this chat (`.venv/tmp/`) do not travel with the repository; what they showed stands in the items' notes.
- Waiting for the owner, unchanged: O3 sound, O5 the address, O6 extra cuts, O7 where the files live, O8 publishing only after the product items, O10 commits. Product observations from the reviews are written in the review sections of the list and are not on the product list: that is the owner's to decide.

## 2026-11-29, checkout `leadsense-video-try`: third round, one task each; V1.41 reviewed, right in substance

**Asked:** the owner named the two tasks: V1.42 to the builder, the check of V1.41 to the reviewer.

**Sized first.** V1.42 is four wordings in two new rows; the check is one item. Neither was cut. The owner was told the assignment before it went out.

**The round.** `builder` did V1.42 (its entry is the one below). `reviewer` checked V1.41 on frozen copies from before and after the item (`.venv/tmp/review/snapshot-v1.41/`), its own facts first: the app in process, and the dashboard's own script run in Node with twenty leads.

**Checked by the main agent:** V1.42 against the frozen copy, line by line: the four review rows have only been added to, in the "After checking" cell; the new rows and notes are new lines; no register row changed (in the plan only the version line and the "Next gate" row); nothing under `src/`, `tests/`, `app/` or `frontend/` changed. Both of the reviewer's findings were read against the files.

**The review of V1.41: right in substance, added only.** One *must* by the letter, wording only: the log row of V1.41 and its entry in the root checklist say the page leaves a stored lead out of view "only by the viewer's own search, filter and pages". The pages are the product's: eight rows, first page, by itself. The decision row and the item say it rightly. One *like*: the line on V3.8 does not say what to do with the likeliest answer, the caption's own words given back.

**Recorded, with both agents stopped** (`.venv/tmp/review/record_v141.py`): a section with the table under V1; one small item, V1.46, after V1.41; notes on V1.41 and V10.8; the counts in their four places (126 items, 43 done); plan v1.50. Noticed about the product and written in that section, not added to the product list: the list route sends every stored lead on every load and the table only grows.

**Where the list stands.** Three rounds in this checkout: three items done by the builder (V1.39, V1.41, V1.42) and three checked by the reviewer (V1.33, V1.39, V1.41); the list was 119 items at the start and is 126. Every review so far found the work right and one or more sentences loose, and each correction is its own small item, which is then reviewed in turn. The corrections get smaller each time: the last one is two lines.

**Tests after the last edit:** `npm run check` exit 0, plan check 1129 checks, 13 node tests; pytest 55 passed.

**State:** nothing is running; both agents are finished and wait. V1.42 is not yet reviewed. Next in the list: V1.46.

## 2026-11-29, checkout `leadsense-video-try`: video item V1.42, four small wordings in the record of beat 4

**Asked:** a new round, one task for `builder`: V1.42, the second of the three small items from the review of V1.33 (its rows 2, 4, 5 and 6). Nothing to be decided again; the item writes, by adding only. `reviewer` checked V1.41 at the same time, on frozen copies.

**Looked up first, each row of the review against the tables and the code:**
- Row 2. The cold reader of cut v0.3 got eleven hold frames of the text animatic and nothing else (result lines of V1.9). The liking stands in row 17 of that review, a row headed "Tone", beside "Finding it is unpaid work.", the line the next reader found a *must* in. The decision row of V1.33 names three readings and leans on this fourth without saying what it was.
- Row 4. The search is one fixed word, `fastapi` (`app/services/automation.py` line 13; `app/services/github.py` lines 23 to 29). The register, read by the small script of V1.39: B10 is waited for by rows C2, C4, C11 and C19.
- Row 5. "A line on V1.11; O2 is ticked there." stands in three log rows (V1.32, V1.33, V1.39). O2 and V1.11 are both open.
- Row 6. In the table of the third cold read the clause stands outside quotation marks. `.venv/tmp/v133/` and `.venv/tmp/review/cold-read-3.md` are not in this checkout.

All four hold as the review has them.

**Written:** one new last row in the decision log of `saas-video/TODO.md`, which takes three places of the row of beat 4 one by one, each with a clause on why the confirmation stands without it. (1) What the fourth reading was, and what a liking of tone can carry: not a doubt about meaning. (2) A caption that names today's part would be true today; the reason against it is that it is true only until B10, which the film waits for anyway, and that it would make the film about one word until then. (3) The clause as the table has it; scratch files do not travel, and the same facts stand in the result lines of V1.33 and came out the same in the reviewer's run. Row 5 is answered in the log itself: the row of this item says first what "O2 is ticked there" means in the three rows. The four rows of the review are closed by adding to "After checking".

**Decided:** nothing. Both captions of beat 4 stay confirmed. One piece of reasoning is the builder's own and is marked so in the item: "true only until B10" as the reason against a caption that names the one word.

**Changed:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (v1.49: the version line and the "Next gate" row only; no register row), `TODO_CHECKLIST.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md` (one lesson) and this journal. No word of the film, no file under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`. No item was added: 125 items, 43 done.

**Checked:** `npm run check` in `saas-video/` ends with exit code 0, 13 node tests; `pytest` 55 passed. Nothing is left running.

**Next in the list's order:** V1.43, then V1.44 and V1.45; then V1.40 and V1.34. V1.42 is not yet reviewed.

## 2026-11-29, checkout `leadsense-video-try`: second round, one task each; V1.39 reviewed, right in substance

**Asked:** the owner said to assign the two tasks named as next, and said again: a task that gets too long is split into bite-sized pieces that go into the todo, and each agent works on one task at a time. Both sentences are in `PREFERENCES.md` (sections 3 and 4).

**Sized first.** V1.41 is one correction with four places to write; the check of V1.39 is one finished item with one caption. Neither was cut. The owner was told the assignment before it went out.

**The round.** `builder` did V1.41 (its entry is the one below). `reviewer` checked V1.39 on frozen copies from before and after the item (`.venv/tmp/review/snapshot-v1.39/`, with the differences as two files), its own facts from the code first. Both were sent at the same time and the main agent waited for both reports.

**Checked by the main agent:** V1.41 against the frozen copy: every older row and note is as it was or has only been added to; row C3 has one clause at its end; rows C2 and C4, the item V1.39 and its decision row are untouched; nothing under `src/`, `tests/`, `app/` or `frontend/` changed. Each of the reviewer's four findings was read against the files before it was recorded.

**The review of V1.39: right in substance.** The decision stands: "Scores every issue against your stack." is confirmed for the day the film may go out, and every place that says "confirmed" also says that it is not true today. One *must* by the letter, wording only: the row says a wording that was not taken, with "lead" for "issue", "would save the film a noun"; "issue" stands in the hook as well, so it would not. Three *like*: the row judges that the beat says whose levels they are without the word "your", while row C16 is marked "Yes" on the opposite sentence; "only Q7 hangs on its words" is looser than the count (all four items hang on the words, Q7 alone on this row only); and two notes are looser than the row they come from.

**Recorded, with both agents stopped** (`.venv/tmp/review/record_v139.py`): a section with the table under V1; two small items after V1.39, V1.44 (three wordings) and V1.45 (whose levels they are: the judgement held against C16, the agent's to decide under O12); notes on V1.39, V1.40 and V1.34; the counts in their four places (125 items, 42 done); plan v1.48. Noticed about the product and written in that section, not added to the product list: the scorer does not trim names and counts a name twice if it stands twice; the manual sync route fails only when the answer holds a new issue.

**Tests after the last edit:** `npm run check` exit 0, plan check 1126 checks, 13 node tests; pytest 55 passed. No run ended with an abort this round.

**State:** nothing is running; both agents are finished and wait. V1.41 is not yet reviewed. Next in the list: V1.42.

## 2026-11-29, checkout `leadsense-video-try`: video item V1.41, what "seen" means said in the product's terms

**Asked:** a new round, one task for `builder`: V1.41, the first of the three small items the review of V1.33 left (its row 1). Nothing to be decided again; the item writes. `reviewer` checked V1.39 at the same time, on frozen copies.

**The fault:** the decision row of beat 4 says the picture is to show that "seen" means taken in by the product, "the first of the reader's two readings and the true one". The reader (first cold read, row 6: still frames of cut v0.8, the words alone) had said "'seen' is unclear (seen in the dashboard, or seen by me on GitHub?)". Those words name two places and say who sees only of the second. So the row took a reader's phrase for the product's meaning, and named one untrue reading where there are two.

**Made sure of first, read in the code and then run** (`.venv/tmp/v141/facts.py`, in process, every socket connect and name lookup refused and logged, none tried; GitHub's answer a stand-in; the database a file beside the script; no server started):
- An issue whose address is already in the table is not stored again. The same three issues, brought by a second check before the list had been asked for once, were all skipped. An issue is skipped because it is stored, not because anyone has looked at it.
- A stored lead has eight fields and none records a look. The API has three routes (add, list, sync); none changes or removes a lead. Asking for the list twice left the table as it was.
- Read only, the page was not opened: the dashboard stores nothing in the browser and has no handler on a row; it loads every stored lead and leaves one out of view only by the viewer's own search and score filter, and by pages of eight.

**Written, by adding and never by rewriting:** one new last row in the decision log of `saas-video/TODO.md`: the meaning in the product's terms (already in your list, whether or not you have looked at it); the reader's first reading is the nearer one and not the same one; two untrue readings, looked at on GitHub and looked at in the dashboard; and why the confirmation stands (it rests on row C3 and on the picture, not on the reader's phrase). One clause at the end of row C3 of the plan. One new line each on V3.8 and V10.8, after the notes they correct. A sentence added to the closing of row 6 under the first cold read, which said "'Seen in the dashboard' is the true reading"; the item's "Done when" needs it. Row 1 of the review of V1.33 closed.

**One thing said more exactly than the review had it:** "hides nothing that is stored" is true of the product by itself. The viewer's own filter, the search box and the pages do keep rows out of view, and the new row says so.

**Changed:** `saas-video/TODO.md`, `saas-video/PRODUCTION_PLAN.md` (v1.47: the version line, the "Next gate" row, row C3), `TODO_CHECKLIST.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md` (one lesson) and this journal. No word of the film, no mark of the register, no file under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`. No item was added: 123 items, 42 done.

**Checked:** `npm run check` in `saas-video/` ends with exit code 0, 13 node tests; `pytest` 55 passed. Nothing is left running.

**Next in the list's order:** V1.42, then V1.43; then V1.40 and V1.34. V1.41 is not yet reviewed.

## 2026-11-29, checkout `leadsense-video-try`: first round, one task each; V1.39 cut in two; V1.33 reviewed, right

**Asked:** the owner said to start the two agents, to assign one task each, and to keep the tasks small: a task that is a little too big is broken into small ones, which go into the todo.

**The number of tasks.** `PREFERENCES.md` said two for each agent in a round; the owner's word for this round was one. It is written into section 4 as the owner's to set, round by round, and read as one each until the owner names another number. A leftover in the same section ("one task each" in the bullet on task assignment) now says "the number of tasks the owner set". Section 3 has the owner's new words on small tasks.

**Sized before anything was sent.** V1.39 held two texts of beat 5, each with its own row of the register and its own product items behind it. By the owner's rule that is two tasks, so the main agent cut it in the list first (plan v1.44): V1.39 keeps the caption, "Scores every issue against your stack."; the label on the gauge, "Comfort score" and "4 / 5", is the new item V1.40, placed right after. The review of V1.33 is one finished item and stayed whole. The owner was told the assignment before it went out.

**The round.** Both agents were started once, at the same time: `builder` with V1.39 (its entry is the one below), `reviewer` with the independent check of V1.33, the two captions of beat 4 from the last chat. The reviewer worked on frozen copies under `.venv/tmp/review/snapshot-v1.33/`, because the builder was writing the live files. Git holds no copy from just before V1.33 (the one commit from the last checkout holds all its rounds), so the reviewer got the copy as it stands, a list of the places V1.33 wrote, and rows C2 and C3 before and after; it compared the item's text with the commit by hash.

**Checked by the main agent:** the builder's report against the files (the places it names are changed, nothing under `src/`, `tests/`, `app/` or `frontend/` is, V1.40 and the rows under review are untouched); each of the reviewer's six findings against the list, the plan and the script before it was recorded.

**The review of V1.33: right, no *must*, six *like*.** Every statement about the product came out the same in the reviewer's own run (one job, every 60 minutes by default, first run an hour after the start, one request for the ten newest open issues with the fixed word `fastapi`, an issue told apart by its address). The six are about how the reasons are written: "seen in the dashboard" is not the same as "taken in by the product"; a liking from the reader of cut v0.3 carries less than the row lets it; a caption naming today's one word would be true today; "O2 is ticked there" reads as ticked; two scratch files the row points to stayed in the last checkout; and the plan check does not hold C2's "Waits for B10." while the row is marked "Yes". On the question the builder had left open, the reviewer would mark C2 "Partly".

**Recorded, with both agents stopped** (`.venv/tmp/review/record_v133.py`, every edit on an anchor that stands exactly once): a section with the table under V1; three small items after V1.33, V1.41 (what "seen" means), V1.42 (four small wordings), V1.43 (the mark of C2, the agent's to decide under O12); notes on V1.33, V1.34, V3.8 and V10.8; the counts in their four places (123 items, 41 done); plan v1.46. Three things about the product were noticed and are written in that section, not added to the product list, which is the owner's: addresses are compared as text, so letter case in the path stores a second lead; a moved issue is stored again; and after Q7 stored leads would keep their old scores.

**Tests after the last edit:** `npm run check` exit 0, plan check 1120 checks, 13 node tests; pytest 55 passed. One run of `npm run check`, right after the two agents had finished, ended with an abort signal and an empty log; the next run and every later one passed. The cause was not found.

**State:** nothing is running; both agents are finished and wait. V1.39 is not yet reviewed. Next in the list: V1.41.

## 2026-11-29, checkout `leadsense-video-try`: video item V1.39, the caption of the scoring scene confirmed

**Asked:** the owner said to start the two agents with one task each and to keep the tasks small. The main agent cut V1.39 in two first (the caption stays V1.39, the label on the gauge is V1.40) and gave `builder` V1.39 alone: decide, under O12, whether the caption of beat 5, "Scores every issue against your stack.", is confirmed as it stands or sent back, and write the decision with its reason. `reviewer` checked V1.33 at the same time, on frozen copies.

**Done, in this order:** the product's code was read and then run before anything was weighed; row C4 of the claims register was held against what came out; the three cold reads were read again in their tables, each with what it was; then the decision was written. No word of the film changed, and no file under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`.

**How it was run:** one script, `.venv/tmp/v139/facts.py` (output in `facts.log` beside it; git-ignored), in process. Every socket connect and every name lookup was refused and logged; none was tried. GitHub's answer was a stand-in put in place of the HTTP session, so the product's own code built the request and read the answer. The database was a file beside the script. No server was started, so the scheduler never ran; the job's function was called directly.

**Found, each read in the code and then run:**
- A score is the sum of the levels of the names in an issue's stack. The table has eleven levels (`app/services/scorer.py`).
- Of an issue the product takes the title, the address and the author's name. The stack is set to the search word, and the word is `fastapi`, written into the job. Ten stand-in issues about ten different things (a Django fault, a Rust build, a typo in a README) were all stored with the stack `fastapi` and the score 4.
- An issue is scored once, as it is stored. With the level of `fastapi` changed in memory from 4 to 2, the twelve leads already stored kept 4 and only the next new one got 2.
- The product has six settings; none is for the levels or the search word.
- A lead added by hand through the add route is stored with the score 0, unscored (product item B6). The manual sync route fails with a `TypeError` before it stores anything (product item B1). So today only the hourly check puts a scored lead into the table.
- Counted from the register (`.venv/tmp/v139/waits.py`): Q6, B10 and B5 are waited for by other rows too; Q7 by row C4 alone.

**Row C4:** right in its mark ("Not yet") and in its four items. One sentence was wider than the facts: "every stored lead has the stack `fastapi` and the score 4" is true of the leads the hourly check stores, not of a hand-added one. One clause was added that says so, and that an issue is scored once, and what the cold reads found.

**Decided, and why:** the caption is confirmed as it stands, as the film's text for the day decision O8 lets the film out; it is not true today and the decision says so. Why it stays: it is the sentence of its beat and the product's own ("scores every new issue", "matched to your skill matrix" on the page); each of the three cold readers gave it back as meant when asked what the product does; and other words could take one item at most off O8's list, Q7, by giving up "your", while the scene would go on showing an issue held against the viewer's own skills. "Every issue" was doubted by the first reader ("cannot be literal unless the search is narrowed") and read as all of GitHub by the third, both because the film does not say which part of GitHub is checked. That gap was left open for beat 4 in V1.33; here it is accepted with its cost, because the word is true of what a check brings and taking it out would not answer the readers' question. Weighed and not taken, none of them seen by any reader: the caption without "every", "each new issue", "every lead", "your skills".

**Kept strict, after the review of V1.32:** a reader's words are in quotation marks only where the table quotes the reader; everything else is given as what the table has. The first read was of still frames of cut v0.8, the second and the third of text with the later lines in sight. The third reader's full answer is a file of another checkout and was not read.

**What stays open, and who has it:** which issues are scored and against what, for the description (note on V10.8); the caption with its picture, and the doubt about "every", for the cold read of the animatic (note on V3.8; a second doubt sends the caption back as a new item); "issue", "lead" and "match" side by side, for V1.11; the four product items and O8, the owner's. Seen and not fixed: when Q7 lets a viewer change the levels, the leads already in the list keep their old scores, and no product item names that (Q8 re-scores after B5).

**Changed:** `saas-video/TODO.md` (V1.39 ticked with its result lines; one new last row in the decision log; row 8 of the first cold read, row 4 under the third and a sentence under the second, all added to; notes on V1.11, V3.8 and V10.8; the progress line, the phase table, the log), `saas-video/PRODUCTION_PLAN.md` (v1.45: the version line, the "Next gate" row, one clause in row C4), `TODO_CHECKLIST.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md` (two lessons) and this journal. No item was added: the list has 120 items, 41 done.

**Checked:** `npm run check` in `saas-video/` ends with exit code 0, 13 node tests; `pytest` 55 passed. Nothing is left running.

**Next in the list's order:** V1.40, the label on the gauge; then V1.34. V1.39 is not yet reviewed.

## 2026-11-29, checkout `leadsense-video-try`: rulebook read, environment set up

**Asked:** the owner pointed to `PREFERENCES.md` as the rulebook, then said to set up the environment. Nothing else was asked, so the two agents are not started and no list item was touched.

**Start:** `main` at `1401e36` ("Sync LeadSense-Video updates from leadsense-video-core"), tree clean. The checkout had no `.venv`, no `saas-video/node_modules` and no `saas-video/out/`.

**Done, with the commands of walkthrough section 8, everything inside the repository:** `.venv` built with Python 3.15.2 and `requirements-dev.txt` installed (`pip` with `--no-cache-dir`, `PIP_CONFIG_FILE=/dev/null`, `TMPDIR` and `HOME` under `.venv/tmp`); in `saas-video/`, `npm ci` (338 packages, Node 26.13.1, npm 11.20.0) and `npx remotion browser ensure` (the renderer's browser, in `node_modules/.remotion/`).

**Checked:** `pytest` 55 passed; `npm run check` exit 0, plan check 1107 checks, 13 node tests. Nothing is running in the background. No tracked file changed but this journal.

**Not done, on purpose:** no cut and no frames are rendered (`saas-video/out/` is still missing; a render fetches the two fonts from Google and is its own step). One leftover in `PREFERENCES.md` section 4 is told to the owner and not edited: the bullet on task assignment still says "one task each" in brackets; it is read as two, as the rest of the section says.

**Next in the list's order, waiting for the owner's word:** start `builder` and `reviewer` once; `builder` V1.39, then V1.34 (its size is checked first); `reviewer` V1.33, then V1.39.

## 2026-11-29, checkout `leadsense-video-core`: the chat wrapped up

**Asked:** the owner said to start wrapping up, to stop or delete whatever might be running or scheduled in the background, and to fulfil any promises made. Just before, the owner had asked for all the tests one last time: both suites passed.

**Checked, nothing found running:** no background task or monitor in this chat; no routine in this chat or anywhere in the account; both agents (`builder`, `reviewer`) finished and idle; no render, browser, server or node process from this folder; no git stash, no extra branch. The one process that names this folder is the Ink app's own runner for this chat, which is not the project's and was left alone. Nothing had to be stopped or deleted.

**Promises:** none were open. The "Next" lists at the end of the replies are information, not promises, and nothing on them was started.

**Run once more, after the last edit:** `pytest` 55 passed (one warning, older than this chat: `app/schemas/lead.py` line 12 uses Pydantic's class-based `config`); `npm run check` passed with 1107 plan checks and 13 tests.

**Docs against the files:** the file map, "How the tests work" and "How to run things" of the walkthrough agree with the tree; no code changed in this chat. One sentence was added to "How to run things": `HOME` for `pip`, and `npx remotion browser ensure`.

**What this chat did, in one place:** the environment set up; the rule of two items for each agent in a round written into `PREFERENCES.md`; four rounds. Done by the builder: V1.35, V1.30, V1.31 (O1 decided: 45 s and seven beats), V1.32, V1.36, V1.37, V1.38, V1.33. Checked by the reviewer: a third cold read, then V1.35, V1.30, V1.31, V1.32, V1.36, V1.37, V1.38. Four small items were added on the way (V1.36, V1.37, V1.38 from reviews; V1.39 by cutting V1.33). The video went from 32 of 115 to 40 of 119.

**Handover.**
- Uncommitted at `2fbbd17`, six tracked documents: `PREFERENCES.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`, `TODO_CHECKLIST.md`, `saas-video/PRODUCTION_PLAN.md`, `saas-video/TODO.md`. Nothing under `src/`, `tests/`, `app/` or `frontend/`. Commits are the owner's.
- Git-ignored and only in this folder: `.venv/` (with the reports, frozen copies and record scripts under `.venv/tmp/review/`), `saas-video/node_modules/`, `saas-video/out/` (cut v0.9 and its 1350 frames).
- Not yet reviewed: V1.33. One question waits for that review: row C2 keeps the mark "Yes" while it waits for B10.
- Next in order: V1.39 (beat 5), V1.34 (beats 6 and 7: six texts, look at its size first), V1.11 (closes O2), V1.5 (gate G1).
- A new chat: read `PREFERENCES.md`, start `builder` and `reviewer` once, and wait for the owner's word. A new reviewer has read nothing, so its first turn can be a cold read from frames, one frame to a message (note on V3.8).
- Waits for the owner, none of it stops the work: O3 (sound), O5 (the address), O6 (extra cuts), O7 (where final files live), O8 (publish only after the product items the film waits for), O10 (commits).

## 2026-11-29, checkout `leadsense-video-core`: fourth round of two; V1.33 cut in two; V1.37 and V1.38 reviewed, both right

**Asked:** the owner named the round: "V1.38 and V1.33 to builder, and V1.37 and V1.38, the checking part, to reviewer."

**V1.33 cut before it was sent.** It held four texts in two beats, and behind each stands a claim about what the product does today (the fixed search word, the stack, the score out of 5). The opening, five texts and lighter ones, had come back from review with four loose sentences in one row. That was sign enough that this one was a little too big. The main agent cut it between the builder's two tasks, when no agent was writing: V1.33 keeps the two captions of beat 4, and the caption and the label of beat 5 are V1.39, right after it. Both items now carry the lesson of V1.38: name each cold read with what it was, quote readers in their own words. The owner was told in a short note before the task went out. The list has 119 items.

**How the round ran:** `builder` V1.38, then V1.33 (their entries are below). `reviewer` V1.37, then V1.38, each on frozen copies (`.venv/tmp/review/snapshot-v136/` to `snapshot-v138/`), its own count or reading written down first. The snapshot of V1.38 was frozen before the cut, so the reviewer saw the builder's work only. The main agent ran `npm run check` and pytest after each builder item and after the cut.

**Review of V1.37: right, no findings.** The reviewer defined each figure before it read the row and got the builder's numbers. It also said where the loose words had come from: "the only shorter cut that needs no word cut" stood in the item and in its own review row, and the builder had been right to leave it out.

**Review of V1.38: right, no findings.** Every sentence about a reader is in a table, to the letter. The builder had found that one sentence the review quoted was not in the decision row at all but in the item's result lines; the reviewer confirmed that its own row had misplaced it.

**Left open, on purpose:** the builder asks whether row C2 ("Checks GitHub every hour.") should keep the mark "Yes" now that it says "Waits for B10". "Partly" may be the more honest mark and would change the register's counts. It is a question for the review of V1.33, not one to settle while recording.

**State:** 40 of 119 video items done, plan v1.43. `npm run check` passes with 1107 plan checks and 13 tests, pytest with 55 (run after the last edit of this round). Six tracked documents changed and uncommitted at `2fbbd17`; nothing under `src/`, `tests/` or `app/`. Both agents stopped, nothing running. V1.33 is not yet reviewed.

**Next:** V1.39, then V1.34, V1.11, V1.5. The reviewer has V1.33 to check.

## 2026-11-29, checkout `leadsense-video-core`: V1.33, O2 for beat 4: both captions confirmed

**Asked:** the `builder` got item V1.33 and only that, as its second item of the round, after the main agent had cut it to beat 4: decide for "Checks GitHub every hour." and "Skips what you've already seen." whether each is confirmed as it stands or sent back. First establish from the product's code what the two sentences amount to today. Beat 5 is V1.39 and was not touched. It stayed small and was not split.

**Established first, from the code** (`.venv/tmp/v133/facts.py`, output in `facts.log`; in process, every socket connect and name lookup refused and logged, none tried; GitHub's answer was a stand-in):
- Read and run: one scheduled job on an interval of `SYNC_INTERVAL_MINUTES` (`app/main.py` lines 11 to 22). With no `.env` and no variable set it is one hour, and the first run is 60 minutes after the start. The default is 60, the floor 5 (`app/core/config.py` line 14). The job lives and dies with the API process.
- Read and run: one check is one request to `https://api.github.com/search/issues` with `q` = `"fastapi" state:open type:issue`, newest first, 10 results, no header and no token (`app/services/github.py` lines 17 to 32). The word is written into the job (`app/services/automation.py` line 13).
- Read and run: an issue whose address is already stored is not stored again (`automation.py` lines 21 to 33; `app/db/models.py` line 11). The same ten again: nothing added. A stored address under a new title: skipped. A stored title on a new address: stored.
- Read: no route changes or removes a lead (`app/api/leads.py`); the page has no mark for a lead that was looked at. Run: the first ten were still there after two more checks.
- Read: the page itself says "LeadSense checks GitHub in the background" (`frontend/index.html` line 203).
- Rows C2 and C3 of plan 6 say the same, with the right files and lines. Nothing in them had to be corrected.

**Looked at then:** the storyboard of beat 4; O8 and product item B10; the three cold reads, each as what it was (the first: still frames of cut v0.8, the words alone, with both captions in today's words; the second and the third: text, with the later lines in sight); row 17 of the review of cut v0.3.

**Decided, and why:**
- **"Checks GitHub every hour." is confirmed, with B10 behind it.** The sentence says where the product looks and how often, and both are true today. It does not say how much of GitHub, and today that is one fixed word. Two readers missed which part is checked; the word that read as all of GitHub was "every", which this caption has only before "hour". The caption stands on three things: the register row (true today), O8 (the film is published only after B10; the owner's, on its default) and the description (it says which part; note on V10.8). If the film is to go out before B10, the caption is opened again. "Slightly flat" after "slow work" is accepted: the hour is the fact.
- **"Skips what you've already seen." is confirmed.** An issue already in the viewer's list is not added again. The first cold reader could not tell "seen in the dashboard" from "seen by me on GitHub"; that was a still frame of the words alone. In the film a fifth card, the same as the first, is turned away under the caption. That the picture settles it is not tested, and V3.8 asks (note there). If the doubt comes again with the picture, the line goes back.
- Not sent back: a first caption that names the part needs B10 as much; a second without "seen" would be plainer, but one doubt on a frame without its picture does not outweigh a line another reader liked.

**Found in the plan check, and closed:** the check collects what a row waits for after "Waits for", with a capital. C2 said "More than one word waits for B10", which it does not read. B10 was on O8's list anyway, through C4, C11 and C19, so nothing was wrong today. C2 now ends "Waits for B10." Tried on a copy, removed after: with B10 out of those three rows and out of the plan's O8 row the check fails and names B10; with C2 in lower case again it passes.

**Written:**
- The list: one row for beat 4 in the decision log; V1.33 ticked with its result lines; row 6 of the first cold read closed; under the third cold read row 3 closed and row 4 added to for this item's part; notes on V3.8 and V10.8; a line on V1.11; the progress line, the phase table, a log row.
- The plan: a clause each in rows C2 and C3 of plan 6; the version line (v1.43) and the "Next gate" row. No mark changed.
- The root checklist: a new "Last updated" paragraph, the two counts, a bullet for V1.33.

**Standing parts of the walkthrough, checked:** sections 2, 7 and 8 say nothing that this changes. One short block of lessons added to section 6.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`; `PREFERENCES.md`; no word of the film. Nothing rendered, no network, no git command that writes. The run made one scratch database under `.venv/tmp/v133/`, removed after, and none in the repository root.

**State:** 40 of 119 items done, next V1.39 (beat 5). Plan v1.43. `npm run check` and pytest pass; the numbers are in the builder's report, `.venv/tmp/review/v133-builder-report.md`. Not yet reviewed. Commits are the owner's. Nothing running.

## 2026-11-29, checkout `leadsense-video-core`: V1.38, the decision row of the opening says what the cold reads say

**Asked:** the `builder` got item V1.38 and only that, as its first item of a new round: four sentences of the decision-log row "O2, the opening" say more than the cold reads do (rows 1 to 4 of the review of V1.32). Nothing to decide again: no text sent back, no word changed, O2 not ticked. Check each of the four first, then write one short row. It stayed small and was not split.

**Looked at first:**
- The three cold-read tables under V1 with their introductions, and `.venv/tmp/review/cold-read-3.md`.
- The row of V1.32 in the decision log, sentence by sentence, and the row of V1.27 on the third line.
- Rows C7, C9, C12 and C13 of plan 6.

**Found, row by row of the review:**
1. Holds. The first cold read was of "twelve hold frames of the words of cut v0.8, the first one alone, then the rest in film order". The second and the third were "Text, not frames". In both the reader was on its first turn and got all fifteen texts with the questions, so the later lines were in its hands when it gave the first answers.
2. Holds. The third cold read has "'Slow work' briefly read as 'work comes in slowly'" and nothing on how or why it passed. The line is about the search being slow (C13); the side reading is about work being slow to come.
3. Holds. Only the second reader said what "it" is in "It's buried." ("in both lines"). The third was asked about the third line only.
4. Holds, with one thing to add. Answer 6 of the second cold read is left out of the row, as the review says. But the sentence the review quotes, "no reader was thrown by the pair", is not in the decision row. It is in the result lines and the log row of V1.32. The decision row says "They do not pull apart".

**Decided, and why** (wording only):
- The new row begins with what each reading was, once, and then takes the four sentences. The form of a reading is said one time and not four.
- On the side reading the row says that it came on the word "work", for which V1.27 named a cost. It does not say that the reader heard "the billable kind". The reader did not say that.
- Why the hook stands under the limit of point 1: V1.27 had accepted the worse case, a customer pictured until the caption of beat 5, and with the whole text in sight neither reader found a promise of pay.

**Written:**
- The list: one new last row in the decision log, shorter than the row it corrects, which stays as it was. V1.38 ticked with its result lines; a line on V1.11 (O2 is closed with both rows in hand); rows 1 to 4 of the review of V1.32 closed by adding to "After checking"; the progress line, the phase table, a log row.
- The plan: the version line (v1.41) and the "Next gate" row, nothing else. Rows C7, C9 and C13 repeat none of the four sentences: C7 says only that the tagline is confirmed; C9 gives the third reader's answer and no form of reading; C13 says "as text" and "One side reading lasted a moment".
- The root checklist: a new "Last updated" paragraph, the two counts, a bullet for V1.38.

**Where the old sentences still stand:** in dated text only, not rewritten: the row of V1.32, its result lines, its log row, and the closing of row 1 under the third cold read. The new row names these places.

**Standing parts of the walkthrough, checked:** sections 2, 7 and 8 say nothing that this changes. One short block of lessons added to section 6.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`; `PREFERENCES.md`; plan 6; no word of the film. Nothing rendered, no network, no git command that writes.

**State:** 39 of 118 items done, next V1.33. Plan v1.41. `npm run check` and pytest pass; the numbers are in the builder's report, `.venv/tmp/review/v138-builder-report.md`. Not yet reviewed. Commits are the owner's. Nothing running.

## 2026-11-29, checkout `leadsense-video-core`: third round of two; V1.32 and V1.36 reviewed; one small item added

**Asked:** the owner named the round: "V1.36 and V1.37 to builder, and the reviewer gets to check V1.32 and V1.36."

**How the round ran:** `builder` V1.36, then V1.37 (their entries are below). `reviewer` V1.32, then V1.36, each on frozen copies (`.venv/tmp/review/snapshot-v131/`, `snapshot-v132/`, `snapshot-v136/`) and each with its own evidence written down before it opened the builder's text. The main agent ran `npm run check` and pytest after each builder item and read the changed lines of the plan.

**Review of V1.36: right, no findings.** The brief said that the item is itself a correction and that only something worth stopping the script lock for is a finding. The reviewer redid the 58 from the table and the paragraph, counted nine bold texts with 43 words, and found that the builder had named two counters in beat 4 that nobody had listed.

**Review of V1.32: right in substance; one *must* by the letter, three *like*.** All five confirmations of the opening stand. Four sentences of the decision row say more than the cold reads do. The one that is untrue: "each reading was one reader, of text and not of frames"; the first cold read was of twelve still frames. And the reviewer, who was itself the reader of the third cold read, reported a limit nobody else could: the whole text of the film stood in the message it answered, so its "first" answers were given with the later lines in sight. That is the main agent's doing (the reading was set up in one message) and is now a note on V3.8: one frame at a time, each answered before the next. New item V1.38, placed after V1.32; notes on V3.8 and V1.34.

**The builder's care in V1.37, kept:** it did not write three things the brief had asked for in those words, because its own count did not bear them out: "the only shorter cut that needs no word cut" (any length above about 31 s cuts no word; 1123 frames is the shortest cut that takes nothing but frames a text is held past its need), "37 to 40 s" (counted: 37.4 s, and 38.5 s on the grid of 15), and "most of it under the first captions of beats 5 and 6" without its limit (the caption of beat 5 can give up only 7 frames while the label stands with it). The item and the review rows had those words from the main agent; the plan has the builder's. What the builder noticed for other items is noted on V3.3 and V3.10.

**Decided, and why:** one new item for the four sentences, not notes on V1.11, for the reason given in the round before: V1.11 is where notes pile up. The old decision row stays as written; V1.38 corrects it by a new row.

**State:** 38 of 118 video items done, plan v1.40. `npm run check` passes with 1092 plan checks and 13 tests, pytest with 55. Six tracked documents changed and uncommitted at `2fbbd17`; nothing under `src/`, `tests/` or `app/`. Both agents stopped, nothing running. V1.37 is not yet reviewed.

**Next:** V1.38, then V1.33, V1.34, V1.11, V1.5. The reviewer has V1.37 to check.

## 2026-11-29, checkout `leadsense-video-core`: V1.37, the reason of O1 says what the holds say

**Asked:** the `builder` got item V1.37 and only that, as its second item of the round: one sentence of the reason of O1 is wrong and one candidate is not named (rows 1 and 2 of the review of V1.31). The decision of V1.31, 45 s and seven beats, stands and was not taken again. Count first, then write. It stayed small and was not split.

**Looked at first:**
- The item, the two review rows, the O1 row of plan 17 and the decision-log row of V1.31.
- `saas-video/src/timeline.ts`: the four frames of each of the fifteen texts.
- The storyboard and research row R7 of the plan, for beat 5: the label arrives with the gauge, from frame 136.

**Counted, before the reviewer's scripts were read** (`.venv/tmp/v137/holds.mjs`, output in `holds.log`; hold is `until` minus `readable`, need is 2 frames a character and 45 at least):
- Frames over, text by text: 6; 0 and 4; 24 and 0; 30 and 0; 124 and 7; 132 and 29; 1, 72, 55 and 18. None is short. Seven have 7 or fewer over, three of them none.
- Grouped: texts of one beat whose holds share a frame are one group. That makes eleven: the wordmark and the tagline of beat 3, the caption and the label of beat 5, the three texts of the end card, and the other eight alone. The texts of a group leave on the same frame and keep their starts against each other, so a group gives up the least that any of its texts has over.
- That is 227 frames (6, 4, 0, 30, 7, 161 and 19 by beat), 198 of them in beats 4 to 6. The film with every hold at its need and nothing else touched is 1123 frames, 37.4 s; with each beat rounded up to the grid of 15 it is 1155 frames, 38.5 s.

**Compared after:** the reviewer's `timing.mjs` names the same eleven groups by hand and takes the same least. All four numbers of the review come out: 227, 198, 1123 and 37.4 s. Nothing differs.

**Found, by a second count:** counted frame by frame (a frame can go if a text is at rest on it, nothing moves on it, and every text at rest on it still has frames over) the sum is 347, not 227. The 120 more are two stretches: 114 frames of beat 5 in which the caption stands alone before the label starts to arrive, and 6 frames of the end card before the address starts to type. The 114 are where the chips, the skill list and the matches are shown. They are the picture's frames, so 227 is the right figure for "nothing else touched". It also means that the caption of beat 5, with 124 frames over, can give up only 7 while the label stands with it; of the 227, 161 come out of beat 6.

**Decided, and why** (wording only):
- The plan's row keeps the sentence the item asks for, "most of it under the first captions of beats 5 and 6", and gives the figures beside it, with the limit on beat 5 said in the row. A reason without its figures is how the old sentence went wrong.
- The shorter cut is called "the shortest cut that takes no word and nothing but frames a text is held past its need", not "the only shorter cut that needs no word cut". By the sums of V1.31 the words alone fit into about 31 s, so any length above that cuts no word. What sets 37.4 s apart is that it touches nothing but holds.

**Written:**
- Plan 17, the O1 row: no text is short; seven of the fifteen have 7 frames or fewer to spare, three of them none; what is over lies almost all in beats 4 to 6; the figures; the sum, not only the split, is on trust until the animatic; O1 is opened again for a shorter master if the pictures of beats 5 and 6 need clearly less than their 240 and 330 frames. The plan is v1.39 (the version line, the "Next gate" row).
- The list: a new last row in the decision log, dated today, which corrects the row of V1.31, gives the frames text by text and by group, names the cut of about 37 to 40 s and says why it is not taken now (the frames it takes are the pictures', 161 of them out of beat 6, and the pictures do not exist yet). The row of V1.31 is as it was. V1.37 ticked with its result lines; rows 1 and 2 of the review of V1.31 closed by adding to "After checking"; the progress line, the phase table, a log row.
- The root checklist: a new "Last updated" paragraph, the two counts, a bullet for V1.37.

**Where the old sentences still stand** (searched after the last edit): in the plan nowhere. In the list and the root checklist only in dated text, which is not rewritten: the decision-log row, the result lines and the log row of V1.31, the sentence for V1.31 in the progress line, the paragraph and the bullet of V1.31 in the root checklist. Each has its correction after it. In this journal the entry of V1.31 below has them too; this entry is its correction.

**Standing parts of the walkthrough, checked:** sections 2, 7 and 8 say nothing that this changes. One short block of lessons added to section 6.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`; `PREFERENCES.md`; no length, no frame, no word of the film. Nothing rendered, no network, no git command that writes.

**State:** 38 of 117 items done, next V1.33 as the list stands. Plan v1.39. `npm run check` and pytest pass; the numbers are in the builder's report, `.venv/tmp/review/v137-builder-report.md`. Not yet reviewed. Commits are the owner's. Nothing running.

## 2026-11-29, checkout `leadsense-video-core`: V1.36, three wordings of the counting paragraph corrected

**Asked:** the `builder` got item V1.36 and only that, as its first item of a new round: three small corrections to the paragraph "How the words are counted" in plan 5, from rows 1 to 3 of the review of V1.30. Nothing about the film to decide, no number to change. It stayed small and was not split.

**Looked at first:**
- The paragraph and the script table with its legend.
- The storyboard of plan 9, beat by beat, for which pictures hold text: beats 1 and 2 rows of issue titles; beat 4 issue cards and two counters; beat 5 an issue card with chips, the film's own list of skill levels, the gauge; beat 6 the dashboard. Beats 3 and 7 hold only the film's own lines.
- `saas-video/scripts/check-plan.mjs` lines 151 to 160: each bold text of the script table must stand in the reading-time table, in the same beat.
- The plan's history (`git show`, read only): the wordmark of beat 3 was bold in the first plan, before the table had a legend.

**Tried on a copy before the real file** (`.venv/tmp/v136/`, the copy removed after): with the wordmark of beat 3 plain the plan check passed with one check fewer, 1076 for 1077, and broke nothing. As a control, a bold text that is not in the reading-time table failed it by name. A small script counted the bold texts: ten with 44 words before, nine with 43 after.

**Written into plan 5:**
1. "The address counts no word. That is the table's choice, and has been since the total was first given: an address is recognised or copied, not read as words, so it is measured in characters only, in the reading-time table below." The old reason, "one string without a space", made the address one word by the paragraph's own definition.
2. "Text inside a picture is not counted, in the dashboard of beat 6 (the tagline in its dark block included) and in the pictures of beats 1, 2, 4 and 5 alike (rows of issue titles, issue cards with their chips, two counters, the film's own list of skill levels); the label on the gauge is the one text in a picture that counts." The first sentence of the paragraph no longer says "every text the film itself sets".
3. The wordmark of beat 3 is plain in the script table. The paragraph says "the nine headlines and captions, the bold texts of the table".

**Decided, and why** (the bold): plain, and the legend unchanged. No reason was found to keep it bold. It was bold before there was a legend, and the legend, written later, names the wordmark among the plain texts; beat 7 has it plain. Changing the legend would have made the wordmark a third kind beside "headlines and captions" for one cell.

**In the list:** V1.36 ticked with the three sentences and what the check did; rows 1 to 3 of the review of V1.30 closed by adding to "After checking"; the progress line, the phase table, a log row. The plan is v1.38 (the version line, the "Next gate" row). The root checklist: a new "Last updated" paragraph, the two counts, a bullet for V1.36.

**Checked after:** the count from the timing file still gives 58 and agrees with every cell of the table (`.venv/tmp/v130/count.mjs`).

**Standing parts of the walkthrough, checked:** sections 2, 7 and 8 say nothing that this changes. One short block of lessons added to section 6.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`; `PREFERENCES.md`. Nothing rendered, no network, no git command that writes.

**State:** 37 of 117 items done, next V1.37 (the reason of O1). Plan v1.38. `npm run check` and pytest pass; the numbers are in the builder's report, `.venv/tmp/review/v136-builder-report.md`. Not yet reviewed. Commits are the owner's. Nothing running.

## 2026-11-29, checkout `leadsense-video-core`: second round of two; V1.30 and V1.31 reviewed; two small items added

**Asked:** the owner named the round: "give the builder V1.31 and V1.32 and the reviewer should check V1.30 and V1.31."

**Before it started:** the cut did not exist in this checkout, and V1.31 judges the length on it. The main agent rendered `saas-video/out/leadsense-text-animatic-v0.9.mp4` and all 1350 frames into `out/qa/v09-frames/` (git-ignored; rendering fetches the fonts, which the agents may not do). V1.32 was looked at for size and left whole: five texts, two of them the name and the product's own sentence, one row to write; the builder was told to cut off the last two as a new item if it grew. It did not.

**How the round ran:** `builder` V1.31, then V1.32 (their entries are below). `reviewer` V1.30, then V1.31, each time on frozen copies from before and after the item (`.venv/tmp/review/snapshot-v130/`, `snapshot-v131/`), because the builder was editing the same files for its next item, and each time with its own count written down before it read the builder's text.

**Review of V1.30: right, no *must*.** The 58 can be redone from the table and the paragraph alone. Three wordings are loose: the reason why the address counts nothing does not tell it from the wordmark; "every text the film itself sets" is wider than what is counted; and the script table sets the wordmark of beat 3 bold against its own legend, so a count by the legend gives 44 where 43 is right. Checked by the main agent in the plan's text; the plan check reads that bold (`scripts/check-plan.mjs` line 154), so the item says to try the change on a copy first. New item V1.36.

**Review of V1.31: right in substance, one *must*, wording only.** The reviewer's own table of holds gives the same decision. But the reason says "none has time to give" and "time is left over in two places only", and the builder's own table shows four more texts with 18 to 30 frames over. By groups, 227 frames could be given up, 198 of them in beats 4 to 6. And one candidate was not named: a cut of 37 to 40 s, the only shorter one that needs no word cut. It cannot be judged before the pictures exist, so 45 s stands for now; the row should say that the sum, too, is on trust until the animatic. New item V1.37; notes on V3.3 and V3.6 (there also: R1's "4.2 times" is 3.4 since V1.13).

**Decided, and why:** two items and not one, and not notes on V1.11. V1.11 has been cut twice because notes piled up on it. The two corrections are in different sections of the plan and come from different reviews, and each is a few sentences: small enough to be done cold, one at a time. Each stands right after the item it corrects, so both come before V1.33. Nothing dated was rewritten: the decision-log row and the paragraphs that repeat the sentence stay, and V1.37 corrects them by adding.

**State:** 36 of 117 video items done, plan v1.37. `npm run check` passes with 1077 plan checks and 13 tests, pytest with 55. Six tracked documents changed and uncommitted at `2fbbd17`; nothing under `src/`, `tests/` or `app/`. Both agents stopped, nothing running. V1.32 is not yet reviewed.

**Next:** V1.36, then V1.37, then V1.33. The reviewer has V1.32 to check.

## 2026-11-29, checkout `leadsense-video-core`: V1.32, the opening confirmed word for word

**Asked:** the `builder` got item V1.32 and only that, as its second item of the round: the first of the three parts of O2. For each of the five texts of beats 1 to 3, confirm it as it stands with a reason, or send it back as a new item. The item decides and writes; it changes no word. The size was checked first: five decisions, three with their reasons on record already, one row. It was not split.

**Looked at:** the five texts in `saas-video/src/timeline.ts`; rows C7, C9, C12 and C13 of plan 6; the three cold reads; the decisions of V1.24 and V1.27; rows 8 and 17 of the review of cut v0.3; the notes on V1.11 that the item names.

**Decided: all five confirmed, none sent back.**
- "Your next lead / is a GitHub issue." It says in the first line what a lead is, which is true of every lead the product finds (C9), and no reader heard a promise in it.
- "It's buried." Two words about the viewer's world, which claim nothing of the product (C12).
- "Finding it / is slow work." Read cold, "it" is the issue, the line says that finding it by hand takes long, and it holds no promise of pay and no unit (C13).
- "LeadSense". The product's name as the product writes it. It states nothing and has no row of its own.
- "Keep your opportunity radar on." The product's own sentence, copied from its page; in the film the brand's line under the name (C7).

**What was weighed, and how it came out:**
- "Lead" was a possible customer first for all three readers. The third was put right inside the same line, the second at the caption of beat 5. V1.27 accepted this with its reason; a third reading bears it out and adds nothing.
- The side reading of the third line, "work comes in slowly", lasted a moment. The reader put it right alone, and it is no claim about the product. The line stays.
- The item asked how to confirm the third line unread. The third cold read is that reading, so the question no longer stands. It is one reader, and text; the frames are read at V3.8.
- "It" in the second and third lines is the lead, the issue, for both readers who were asked.
- "Opportunity" beside "lead": both are the product's words for the same rows of its page, and "opportunity" is the plainer one. The clash a reader once felt was with "gig", which is gone.

**Found on the way:** row C13 of the plan still said "In the words it has now it has not been read cold". The reading had been recorded in the list, not in the plan. So the plan did need a clause: C13 says what the reader found, and C9 and C7 got a sentence each as well. No mark changed.

**Written:** one row in the decision log; row 3 of the first cold read closed for its first half (why an issue counts as an opportunity stays with V10.8); rows 1 and 2 of the third cold read closed; a line on V1.11; V1.32 ticked; the progress line, the phase table, a log row. Plan v1.36: the three clauses, the version line, the "Next gate" row. The root checklist: a new "Last updated" paragraph, the two counts, a bullet for V1.32.

**Not done here, on purpose:** O2 is not ticked; V1.11 does that after V1.33 and V1.34. The tagline's second showing, on the end card, is confirmed with beat 7 in V1.34.

**Standing parts of the walkthrough, checked:** sections 2, 7 and 8 say nothing that this changes. Two lessons added to section 6.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`; `PREFERENCES.md`. Nothing rendered, no network, no git command that writes.

**State:** 36 of 115 items done, next V1.33 (O2 for the texts of beats 4 and 5). Plan v1.36. `npm run check` and pytest pass; the numbers are in the builder's report, `.venv/tmp/review/v132-builder-report.md`. Not yet reviewed. Commits are the owner's. Nothing running.

## 2026-11-29, checkout `leadsense-video-core`: V1.31, O1 decided: 45 seconds and seven beats stay

**Asked:** the `builder` got item V1.31 and only that, as its first item of a new round: decide owner decision O1, the film's length and shape. Design is the agent's since O12. The item decides and writes; it changes no length and no frame. It stayed small and was not split.

**Looked at:**
- The cut, text animatic v0.9, which the main agent had rendered: its 1350 frames compared file by file (`.venv/tmp/v131/runs.py`). Every stretch of five or more identical frames is a line at rest or a frame without words, and each agrees with the timing file to the frame or within two. Frames 705, 815 and 1349 by eye: a caption alone on an empty canvas, a frame with no words, the end card.
- `saas-video/src/timeline.ts`: the seven beat lengths and the four frames of each of the fifteen texts; the sums from it by a script (`.venv/tmp/v131/sums.mjs`).
- The reading-time table of plan 5, the storyboard of plan 9.
- The review of cut v0.3 (rows 9, 14 and 18), the review of v0.1, and the three cold reads.

**Found, beat by beat** (hold against what the reading rule needs, in frames):
- Beat 1, 120 frames: the hook 72 of 66.
- Beat 2, 150: 45 of 45, and 52 of 48.
- Beat 3, 105: the tagline 62 of 62. Read as one text with the wordmark it would need 80; the rule as written does not ask for that (V3.3).
- Beat 4, 195: 80 of 50, and 62 of 62.
- Beat 5, 240: the caption 200 of 76, the label 52 of 45.
- Beat 6, 330: 188 of 56, and 74 of 45.
- Beat 7, 210: the headline 57 of 56, the address 80 of 62.

Nothing is short. Three texts have no frame to spare and one has one. Time is left over in two places only: under the first captions of beats 5 and 6, 124 and 132 frames past the rule. In the cut those captions stand alone on an empty frame for 114 and 190 frames. In the film that is where the chips, the skill list, the three matches and the gauge are shown, and the table, the cards that count and the sort.

**Decided, and why:** O1 is kept, a 45 s master in seven beats. No text is short of time and none has time to give, and each of the three cold readers could say from these texts what the product does, who it is for and what to do next. Whether the pictures of beats 5 and 6 need 240 and 330 frames cannot be judged on a cut of words; the animatic judges it (V3.3, V3.5, V3.6) and gate G3 locks the lengths of the single beats. So O1 fixes the sum, 1350 frames, and the number of beats, and leaves the parts to their gate.

**Not taken:**
- 30 s. The holds the rule asks for are 675 frames and the entrances, exits and swaps 242: 917 frames, 30.6 s, for the words alone, before a picture acts or a beat hands over. It would cost a beat, and the only beats with time to give are the film's proof.
- 60 s. Nothing is short, so the seconds would go to new lines. What the readers asked for the product cannot back today, or it is the owner's to say; each new line is one more claim that waits for a product fix.
- Six beats, four ways. Without the reveal the name comes at 0:41, not 0:09. The hook and the problem as one beat is a new name for the same 270 frames. Beats 4 and 5 as one puts three captions and the label into one beat. Beat 7 without its headline takes back V1.14.

**What it costs:** eleven seconds stay with the dashboard on trust until the animatic. A track with another tempo (O3, the owner's) re-times the beats at G3; if that cannot be done inside 45 s, O1 is opened again as a revision.

**Written:** one row in the decision log of `saas-video/TODO.md`; O1 ticked there; V1.31 ticked with the evidence; the progress line, the phase table, a log row. `saas-video/PRODUCTION_PLAN.md` v1.35: the O1 row of section 17, the version line, the "Next gate" row. The root checklist: a new "Last updated" paragraph, the two counts, which decisions are answered, a bullet for V1.31. The plan check asks nothing more of a ticked decision.

**Standing parts of the walkthrough, checked:** sections 2, 7 and 8 say nothing that this changes. Three lessons added to section 6.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`; `PREFERENCES.md`. Nothing rendered, no network, no git command that writes.

**State:** 35 of 115 items done, next V1.32 (O2 for the texts of beats 1 to 3). Plan v1.35. `npm run check` and pytest pass; the numbers are in the builder's report, `.venv/tmp/review/v131-builder-report.md`. Not yet reviewed. Commits are the owner's. Nothing running.

## 2026-11-29, checkout `leadsense-video-core`: two items for each agent; the third cold read; V1.35 reviewed, right

**Asked:** the owner said to assign tasks to the two agents, and gave a new rule: "Instead of one task each, we are going to assign two tasks each. Whenever a task gets a little too big, just split it into multiple ones and add them to to-do."

**The rule, and how it is read:** it is in `PREFERENCES.md`, section 4, in place of "one task at a time". Each agent gets two list items in a round, one after the other and never both in one brief; the second is sent when the main agent has checked the first against the files. The size of each is looked at before it is sent. Two is the most, not a number to fill.

**The round, announced to the owner before anything was sent:** `builder` V1.35, then V1.30 (both small, documents only, so neither was split; their entries are below). `reviewer` a cold read of the film's fifteen texts, then the check of V1.35. V1.30 waits for its review: the reviewer's two were taken.

**The cold read.** A new conversation's agents have read nothing, so the reviewer's first turn was the reading: no tools, no brief, the fifteen texts by scene and eleven questions. Text and not frames, because the animatic shows only these words and its frames name the project in a corner. Found: "Finding it is slow work." carries no promise of pay and no unit; "Best matches first." was read as an order by the score, and the picture expected was a list that sorts itself, which is the picture planned. Stumbles: "lead" as a possible customer first (known, accepted in V1.27); "Comfort score" not tied to "matches"; "every" read as all of GitHub (known since the claims check, the product searches one fixed word); "4 / 5" as two numbers, partly my doing: the text I gave wrote the row break and the figure's slash with the same sign. No *must*. Recorded as a table under V1 in `saas-video/TODO.md`, with notes on V1.32, V1.33, V1.34, V1.11, V3.8 and V2.6.

**The review of V1.35.** The builder went on to V1.30 in the same files, so the reviewer read frozen copies (`.venv/tmp/review/snapshot-v135-before/`, `snapshot-v135/`). Facts first, from the code and the installed packages, then the row. Right, no *must*, one *like*: the note on V10.8 said that `uvicorn --env-file .env` would put a telemetry address from the product's `.env` into the environment. It would, and the API would then not start, because the product's settings refuse a key they do not know. Checked: `app/core/config.py` line 24 sets no `extra`. Recorded as a table under V1 and a note on V10.8; the log row of V1.35 is left as written. The reviewer's look at the packages also met `fastapi-cloud-cli` with two outside addresses of its own, never imported by the product: a note on product item S21.

**Checked by the main agent:** after V1.35 and after V1.30, `npm run check` and pytest run again, the plan's changed lines read character by character, the count of words redone by hand (43 + 12 + 3 = 58).

**State:** 34 of 115 video items done. Six tracked documents changed and uncommitted at `2fbbd17`; nothing under `src/`, `tests/` or `app/`. Both agents stopped, nothing running.

**Next:** V1.31 (O1: 45 seconds and seven beats), then V1.32. The reviewer has V1.30 to check.

## 2026-11-29, checkout `leadsense-video-core`: V1.30, how the film's 58 words are counted

**Asked:** the `builder` got item V1.30 and only that, as its second item of the round: write into plan 5 how the film's words are counted, as it is done today, and check the count. Nothing about the film to decide. The plan and the list only. It stayed small and was not split.

**Looked at first:**
- The script table of plan 5: seven rows, a last column "Words" with the parts ("2 + 5", "6, then 1 + 5 + address"), and under it "Total: 58 words ... 7, 7, 6, 9, 9, 8 and 12 (the address is not counted)".
- `LINES` in `saas-video/src/timeline.ts`: fifteen texts, the wordmark and the tagline each twice (beats 3 and 7), the label "Comfort score 4 / 5", the address.
- The notes on V1.11 that speak of the total, and row 5 of the review of V1.10, which had asked for the rule.
- The plan's history (`git log` and `git show`, read only): the cell of beat 7 was "5 + 1 + address", then "5, then 1 + the same 5 + address", and is "6, then 1 + 5 + address" since V1.14.

**Then run** (`.venv/tmp/v130/count.mjs`, output in `count.log` beside it): a script imports `LINES`, counts each text, and reads the last column of the plan's table. Per text: 7; 2, 5; 1, 5; 4, 5; 6, 3; 5, 3; 6, 1, 5, 0. Per beat: 7, 7, 6, 9, 9, 8, 12. Total 58. Every cell of the table holds the same numbers in the same order. By spaces alone the fifteen texts hold 61: the label is five that way and the address one.

**Found:** two rules were in the documents, and they give the same sum. The plan's table counts the end card's wordmark again (1) and the address not at all. The count in the review of V1.10, repeated in a note on V1.11 and in this item's own text, took the address as one word and the end card's wordmark as none. One for one: 50 then, 58 now, either way. The table's rule is the one the plan states in words, and it treats the wordmark and the tagline alike; since V1.14 the tagline is counted a second time, so the other rule would count one half of the end card's lock-up and not the other.

**Decided, and why:** the rule written down is the table's. It is how the count is done in the plan today, which is what the item asks for; it needs no number to move; and it is one rule, not two. The other count is named where it stands (the review row, the note on V1.11), not rewritten. The table itself is unchanged: its column shows the parts and the "Total" sentence the seven sums, so a second set of sums would only be a second place to drift.

**Written into plan 5:** one paragraph, "How the words are counted", under the "Total" paragraph. Every text the film itself sets counts, each time it is shown. A word is what stands between two spaces. The wordmark is one and the tagline five, both counted twice. The label counts three, "4 / 5" as one. The address counts nothing. Text inside the picture of the dashboard is not counted. The nine headlines and captions hold 43, the wordmark and the tagline 12, the label 3. The 58 run over all fifteen texts of the reading-time table, the three it does not call script lines among them.

**The plan check:** nothing holds the column or the total. Read: the check holds each wording of the reading-time table to the script table and never reads the timing file. Run on a copy: "Total: 99 words" and a cell changed to "4 + 9" pass with every check. No check was written; V3.10, which already names the word total in its files, has a note with what the check needs.

**In the list:** V1.30 ticked with the rule, the counts and what was run; row 5 of the review of V1.10 closed by adding to its last cell; one line on V1.11 and one on V3.10; the progress line, the phase table, a log row. The plan is v1.34 (the version line, the "Next gate" row). The root checklist has a new "Last updated" paragraph, the two counts and a bullet for V1.30.

**Standing parts of the walkthrough, checked:** nothing in sections 2, 7 and 8 speaks of the count. Two lessons added to section 6.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`; `PREFERENCES.md`. Nothing rendered, no network, no git command that writes.

**State:** 34 of 115 items done, next V1.31 (O1: 45 seconds and seven beats). Plan v1.34. `npm run check` and pytest pass; the numbers are in the builder's report, `.venv/tmp/review/v130-builder-report.md`. Not yet reviewed. Commits are the owner's. Nothing running.

## 2026-11-29, checkout `leadsense-video-core`: V1.35, the framework's telemetry named in row C21, and one host counted once

**Asked:** the `builder` got item V1.35 and only that: two small additions to row C21 of the video plan, the row behind the film's last line, "It runs on your own machine." Both came from the review of V1.29. Nothing to decide; the plan and the list only. It stayed small and was not split.

**Looked at first, in this checkout** (read):
- The installed FastAPI 0.142.2. `fastapi/applications.py` lines 1033 to 1044: tracing, metrics, logs and `auto_configure` are on unless the app passes a `telemetry` argument. `fastapi/telemetry/_runtime.py` lines 42 to 50: the address comes from `OTEL_EXPORTER_OTLP_ENDPOINT` or the one for traces, metrics or logs. Lines 94 to 111: with no address, or with `OTEL_SDK_DISABLED=true`, it returns before an exporter is imported. Lines 141 to 148: with an address it makes one exporter each for spans, metrics and log records. Lines 213 to 222: all this happens when the app starts up, not when it is imported.
- `app/main.py` lines 31 to 36: no `telemetry` argument. Nothing under `app/`, `frontend/`, `tests/` or `alembic/` names it.
- `app/core/config.py` line 24 reads `.env` through pydantic-settings, which takes the file's values for the settings and writes nothing into the environment (`pydantic_settings/sources/providers/dotenv.py` lines 12 and 85).
- `requirements.txt` (a UTF-16 file): `fastapi==0.142.2` at line 18, eight `opentelemetry` packages at lines 36 to 43, the OTLP exporter among them. All installed.

**Then run, with nothing sent and no address set** (`.venv/tmp/v135/facts.py`, output in `facts.log` beside it): the socket calls and the name lookups were replaced by functions that log and raise. The app was imported, then its start-up, `GET /health`, `GET /` and its shutdown were driven in process, with no server and no port. Both requests answered 200. No exporter and no provider was made, no exporter or SDK module was imported, no thread was left, and no connection or lookup was attempted. With an address set it was not run; the item forbids setting one.

**Found:** nothing is sent with no address set, so the item went on as written. One thing its text did not have: "the product's `.env` cannot set it" is true of the way the README starts the API (`uvicorn app.main:app --reload`). The server has an option, `--env-file`, that loads a file into the environment (`uvicorn/config.py` lines 352 to 356). The row says "as the README starts the API"; the option's name is on V10.8.

**Written into row C21:** two sentences before "Not read". The telemetry is on by default and not turned off; it sends nothing unless an OTLP address stands in the environment the API is started in; with one set, traces, metrics and logs of the API's own requests go to that address; the product's `.env` cannot set one as the README starts the API; run with none set, read with one set; so the four hosts stand. And where the help pages' hosts are listed: `fonts.googleapis.com` "is the same host as (3) above, so the help pages add two hosts, not three". The row's mark stays "Yes"; the four hosts and the headline are unchanged.

**Decided, and why** (wording only): "Not read: what else the installed packages do by themselves" stays beside the new sentences, word for word. The item allowed "in place of or beside". It is still true of everything but the telemetry, and taking it out would say more was read than was.

**In the list:** V1.35 ticked, with what was read and what was run; rows 1 and 2 of the review of V1.29 closed by adding to "After checking"; one line on V10.8 (what the description may say, the variable's name, what switches it off); the progress line, the phase table, a log row. The plan is v1.33 (the version line, the "Next gate" row). The root checklist has a new "Last updated" paragraph, the two counts and a bullet for V1.35.

**Standing parts of the walkthrough, checked:** section 2 says `app/core/config.py` "reads `.env`", which is true; section 8 starts the API without `--env-file`, as the README does; section 7 is about the tests, which did not change. Nothing there became untrue. Three lessons added to section 6.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/`, `app/`, `frontend/` or `tests/`; `PREFERENCES.md`; product items S21 and S4, which have their notes. Nothing rendered, no network, no git command that writes.

**State:** 33 of 115 items done, next V1.30 (how the 58 words are counted). Plan v1.33. `npm run check` and pytest pass; the numbers are in the builder's report, `.venv/tmp/review/v135-builder-report.md`. Not yet reviewed. Changed and uncommitted at `2fbbd17`: the plan, the list, the three root documents, and `PREFERENCES.md` from before this item; commits are the owner's. Nothing running.

## 2026-11-29, checkout `leadsense-video-core`: the environment set up

**Asked:** the owner said to read `PREFERENCES.md` and work by it, asked for the progress, and then said to set up the environment ("we are going to speed things up").

**Done, all inside the repository, nothing tracked changed but this entry:** `PREFERENCES.md` read (74 lines, 11 sections, nothing new, not edited). `.venv` built with Python 3.15.2 and `requirements-dev.txt`; `npm ci` in `saas-video/` (338 packages, Node 26.13.1, npm 11.20.0); the renderer's browser fetched with `npx remotion browser ensure` into `saas-video/node_modules/.remotion/` (459 MB), so the first render does not wait for it. The exports are those of the walkthrough, section 8, with `HOME` under `.venv/tmp` for `pip` as well.

**Baseline, at commit `2fbbd17` with a clean tree:** `pytest` 55 passed; `npm run check` passed with 1044 plan checks and 13 tests. Both are the numbers the `-base` checkout ended on.

**Not done:** nothing was rendered (`saas-video/out/` does not exist here), no agent was started, no item was begun. Progress as told to the owner: video 32 of 115, product 11 of 76, together 43 of 191 items.

**Next:** V1.35, on the owner's word.

## 2026-11-29, checkout `leadsense-video-base`: the chat wrapped up

**Asked:** the owner said to close or delete whatever might be running in the background, to start wrapping up the chat, and to fulfil any promises left.

**Checked, nothing found running:** no background task or monitor in this chat; no routine in this chat or anywhere in the account; both agents (`builder`, `reviewer`) finished and idle; no render, browser, server or node process from this folder; no git stash. The one process that names this folder is the Ink app's own runner for this chat, which is not the project's and was left alone.

**Promises:** none were open. No reply in this chat held a promise; the "Next tasks" lists were information only, as the owner's rules say, and nothing in them was started.

**Where the work stands:**
- Video list: 32 of 115 items done. Done in this chat, each with an independent review: V1.24, V1.27, V1.26, V1.25, V1.28, V1.29. Next in order: V1.35, then V1.30, V1.31, V1.32, V1.33, V1.34, V1.11 and V1.5 (gate G1, the script lock).
- The film's words-only cut is v0.9, `saas-video/out/leadsense-text-animatic-v0.9.mp4` (git-ignored; how to play it: `saas-video/HOW_TO_PLAY.md`). Its opening reads "Your next lead is a GitHub issue." and "Finding it is slow work."
- `npm run check` passes with 1044 plan checks and 13 tests; pytest 55 passed.
- Eleven tracked files are changed and uncommitted at `77576de`: `PREFERENCES.md`, the three root documents, the video's plan, list, `README.md` and `HOW_TO_PLAY.md`, and `src/timeline.ts`, `src/qa/HeadlineBreaks.tsx`, `tests/timeline.test.mjs`. Commits are the owner's.
- Still open, with owners in the list: nobody new to the project has read "Finding it is slow work.", or "Best matches first." with its picture (V1.11, V3.8). A new chat's reviewer has read nothing, so its first turn can be that reading.

**Kept, git-ignored, inside the repository:** the reviewer's reports, the facts it took from the code and the frozen copies of each round under `.venv/tmp/review/`; the builder's scratch files under `.venv/tmp/v124/` to `.venv/tmp/v129/`; the main agent's recording scripts under `.venv/tmp/record/`; the two cuts, two frame sets and the stills under `saas-video/out/`; the renderer's browser under `saas-video/node_modules/.remotion/` (459 MB).

**For the next chat:** read `PREFERENCES.md` first (section 3 has the rule on task size as the owner said it today), start `builder` and `reviewer` once, name each agent's task before sending it, one small item per round, and wait for the owner's word.

---

## 2026-11-29, checkout `leadsense-video-base`: V1.29 reviewed, right; the reviewer found the framework's telemetry

**Asked:** the owner's "Okay continue and move along" (the entry on the rule and the cut of V1.11 is two below this one). Announced first: `builder` gets V1.29, the first of the six small items; `reviewer` gets the independent check of V1.29, in two steps. The builder's part is the entry below this one.

**Step one, while the builder worked:** the reviewer read only the product's code and the installed packages, and ran the product's own functions with every connection and every name lookup refused and logged. Nothing was sent and no server was started. Its facts and the builder's agree on everything the item asked for: the product passes no headers and the library adds four, none of them a login or a cookie; the two help pages load from two hosts the product does not otherwise reach, and one it does.

**What the reviewer found beyond the item:** the installed FastAPI has telemetry of its own, switched on by default; the app does not turn it off. With no address for it in the environment it sets up no exporter and sends nothing, which the reviewer ran. With one set, the API would send traces, metrics and logs of its own requests there, which it read and did not run. The row had said "Not read: what else the installed packages do by themselves", so it was not untrue; but it lists what "It runs on your own machine." leaves unsaid, and this belongs on that list.

**Checked by the main agent:** `npm run check` and pytest; the ten changed lines of the documents against the copy frozen before the round; the telemetry defaults and the place the address is read from, in the installed package; that `app/main.py` passes no `telemetry`; the two product items the review named.

**The review, step two** (live files, the builder stopped): right, no *must*, three *like*:
1. The telemetry, as above. Strong.
2. `fonts.googleapis.com` is one of the product's four hosts and is named again among the help pages' hosts without a word that it is the same; the help pages add two hosts, not three. The builder's lesson in the walkthrough says "Three more".
3. Product item S4 says "no headers" and "GitHub asks for a `User-Agent`", as if none were sent. The library sends one.

**Decided by the main agent, and why:** findings 1 and 2 are work on row C21, so they are a new small item, V1.35, added to the list and placed right after V1.29, which puts it before V1.34 confirms the headline. Not folded into V1.29 (it is ticked) and not done in this round (one item at a time; the owner's rule, said again today). Finding 3 is a dated note on S4; S21, which calls the telemetry packages "never used", got one too. Both items' own words are left as written. The walkthrough's "Three more" is corrected in the lessons of this review.

**Changed** (by the main agent, by script): `saas-video/TODO.md` (section "Independent review of V1.29", a line under V1.29, item V1.35, a note on V1.34, the progress line, the phase table, the log), `saas-video/PRODUCTION_PLAN.md` (v1.32: the version line, the "Next gate" row, 115 in section 13), `TODO_CHECKLIST.md` ("Last updated", the counts, notes on S4 and S21), this journal, the walkthrough.

**State:** 32 of 115 items done, next V1.35, then V1.30 to V1.34, V1.11, V1.5 (gate G1). `npm run check` passes with 1044 plan checks and 13 tests; pytest 55. No word, no picture, no code and no test changed in this round. Eleven tracked files are changed and uncommitted at `77576de`; commits are the owner's. Both agents stopped, nothing running.

---

## 2026-11-29, checkout `leadsense-video-base`: V1.29, what the search sends and the API's two help pages

**Asked:** the `builder` got item V1.29 and only that: two corrections of fact in row C21 of the video plan, the row behind the film's last line, "It runs on your own machine." Both came from the review of V1.23. Nothing to decide; the plan and the list only. It stayed small and was not split.

**Looked at first, in this checkout** (the line numbers in the old note were from another one):
- `app/services/github.py` lines 31 and 32: the session is made with no argument, and the request gets the address and four parameters. The product passes no headers.
- The installed aiohttp 3.14.3: the library sets the host and adds `Accept`, `Accept-Encoding` and a user agent by itself (`client_reqrep.py` lines 825 to 828, 1086, 1113 to 1118); the user agent is built from the Python and aiohttp versions (`http.py` lines 72 to 74). It reads no `.netrc` and no proxy setting unless asked (`client.py` line 334).
- `app/main.py` lines 31 to 36: nothing turns off `/docs`, `/redoc` or `/openapi.json`.
- The installed FastAPI 0.142.2: where its two help pages load from (`openapi/docs.py` lines 79, 92, 100, 236, 244, 275).

**Then run, with nothing sent** (`.venv/tmp/v129/facts.py`): the product's own search function was called with the library's `connect` replaced by a function that records the request and raises; the socket calls were blocked as well. The request had four headers: `Host: api.github.com`, `Accept: */*`, `Accept-Encoding: gzip, deflate, zstd`, `User-Agent: Python/3.15 aiohttp/3.14.3`. No authorization, no cookie. The app was then imported, not started, and its two help pages were built by calling their route functions: `/docs` names `cdn.jsdelivr.net` and `fastapi.tiangolo.com`; `/redoc` names those two and `fonts.googleapis.com`.

**Written into row C21:** "passes none of its own" where it said the request sends none, with the four headers the library adds, and that there is still no token and no login. And one sentence on the two help pages, set apart from the four hosts the product reaches by itself: the product does not open them, neither the dashboard nor the README links to them, and the hosts are what a person's browser loads if they open one. The row's mark stays "Yes" and the count of four stays true. The line "Not read" at that place now says only what was in fact not read.

**In the list:** rows 1 and 2 of the review of V1.23 closed by adding to their last cell; one more line on V10.8 (the earlier one left out `fonts.googleapis.com`); a line on V1.11; V1.29 ticked with what was read and what was run.

**The same wrong sentence elsewhere:** not in the plan. In the list only in the record of V1.23 and in the review row that quotes it; both left as written.

**Standing parts of the walkthrough, checked:** section 4 says `/docs` and `/openapi.json` are open; the threat model names the Tailwind CDN (S13, S23) and an API reachable from the network (S17). It does not name the CDN the help pages load from; the product checklist does, under S17. Nothing there is untrue; nothing changed.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/` or `saas-video/out/`; the product's code; `PREFERENCES.md`. Nothing rendered, no network.

**State:** 32 of 114 items done, next V1.30 (how the 58 words are counted). Plan v1.31. `npm run check` and pytest pass; the numbers are in the builder's report, `.venv/tmp/review/v129-builder-report.md`. The same eleven tracked files are changed and uncommitted at `77576de`; commits are the owner's. Nothing running.

---

## 2026-11-29, checkout `leadsense-video-base`: the rule on task size said again, and V1.11 cut a second time

**Asked:** the owner said "Okay continue and move along", and asked for an addition to `PREFERENCES.md`, also to be kept in the agent's memory: "whenever a task gets a little too big, split it into multiple small ones and do only one at a time. Add those small ones to to-do so that we can do it later."

**The rule:** written into `PREFERENCES.md`, section 3, as its own line with the owner's words and the date, and saved in the agent's memory as a standing preference for every project. It was in the file already in a stricter form ("never a large or multi-part task in one turn"). What is new is the bar: "a little too big" is enough, and when in doubt the task is split. It holds before a task is started as well as while it is being done.

**Applied at once:** the next item was V1.11, the design decisions O1 and O2 before the script lock. It had been cut once, on 2026-11-28, and had since gathered the notes of nine items (over twenty notes in all, among them one small *must*). Too big by the old rule, never mind the new one. Cut by the main agent before anything was started, into six items placed before it, each written so that it can be done cold:
- V1.29: two corrections to register row C21 (what the search really sends; the API's two help pages).
- V1.30: how the film's 58 words are counted, written into plan 5.
- V1.31: O1, the length and the number of beats.
- V1.32, V1.33, V1.34: O2 for the texts of beats 1 to 3, 4 and 5, 6 and 7.
- V1.11 keeps: the concept in a sentence, one reading of the whole script in order, and the tick of O2.

**Why by beats and not by kind of question:** each part then has a handful of texts and the notes that belong to them, and what only shows when all fifteen stand together is kept for the last, small item. The notes stay on V1.11 as they were written; each new item names the ones that belong to it, as the first cut did.

**Changed** (by the main agent, by script): `PREFERENCES.md` (section 3, "Last updated"), `saas-video/TODO.md` (six items, a note on V1.11, the O1 and O2 lines say where each is decided, the progress line, the phase table, the log), `saas-video/PRODUCTION_PLAN.md` (v1.30: the version line, the "Next gate" row, 114 in section 13), `TODO_CHECKLIST.md`, this journal, the walkthrough.

**State:** 31 of 114 items done, next V1.29. `npm run check` passes with 1037 plan checks and 13 tests. Eleven tracked files are changed and uncommitted at `77576de` (`PREFERENCES.md` is the eleventh).

---

## 2026-11-29, checkout `leadsense-video-base`: V1.28 reviewed, right; checked against the reviewer's own list

**Asked:** the owner said "Continue with V1.28 and also the review one." Announced first: `builder` gets V1.28; `reviewer` gets the independent check of V1.28, in two steps as for V1.25. The builder's part is the entry below this one.

**Step one, while the builder worked:** the reviewer read only a copy of the plan and the list frozen before the round and wrote its own list of what had to change: every place outside history that says what the cursor does at stop C, every reason given for product item B3, every number that hangs on the picture, which step of V1.28 covers which place, and which places no step covers. It found six uncovered places and did not rate them yet. It also wrote down what the plan check can and cannot see here: it holds frames, marks and the list O8 to the register, not the storyboard's sentences.

**Checked by the main agent before step two:** `npm run check` (1017 plan checks, 13 tests) and pytest (55); the timing file and the test byte for byte against the frozen copy; all thirty changed lines of the five documents looked at against that copy.

**Step two** (live files, the builder stopped): right, no *must*. Every place of the reviewer's list that had to change is changed and true; the plan says one thing about what the cursor sets. Four *like*, small, each checked before it was written down:
1. V2.9 still speaks of six sample rows, where nine leads cross the frame at the sort.
2. The silent loop (deliverable D4) ends on a sorted table and starts on an unsorted one, and the plan does not say how it gets back. Older than this item.
3. A bullet in the root checklist said "with the product as it is today" of a place that needs the film's scores. Today every lead scores 4 and the click moves nothing.
4. The question left to V5.10, whether the rows that stay move as one group, has only one answer: they change places. That wording was the main agent's own, from the last round.

**Decided by the main agent, and why:** no new item; each finding is one line on the item that will meet it (V2.9, V10.3, V5.10), the drawer line the builder noticed is one line on V1.11, and finding 3 is corrected in the checklist's newest entry with the old bullet left as written. The plan is not touched: row R5 follows when V5.10 decides how the rows travel.

**A slip of the main agent's, caught before it stood:** the review table first named the loop's row as "Plan 14"; it is in section 12. The plan check passed all the same, because a section 14 exists. Corrected in the same turn.

**Changed** (by the main agent, by script): `saas-video/TODO.md` (section "Independent review of V1.28", a line under V1.28, notes on V2.9, V10.3, V5.10 and V1.11, the progress line, the log), `TODO_CHECKLIST.md`, this journal, the walkthrough. The plan is unchanged (v1.29).

**State:** 31 of 108 items done, next V1.11 (the last design decisions before the gate: length and shape, and every line word for word), then V1.5 (gate G1, the script lock). `npm run check` passes with 1022 plan checks and 13 tests; pytest 55. No word, no picture, no code and no test changed in this round. Ten tracked files are changed and uncommitted at `77576de`; commits are the owner's. Both agents stopped, nothing running.

**Still open, with owners:** nobody new to the project has read "Finding it is slow work.", or "Best matches first." together with its picture (V1.11, V3.8). Both agents know the plan, and a third is not allowed.

---

## 2026-11-29, checkout `leadsense-video-base`: V1.28, the sort is in the storyboard

**Asked:** the `builder` got item V1.28 and only that: write what V1.25 decided into the plan and the list. The steps had been written in V1.25; two notes from the review of V1.25 were to be applied on the way. Documents only. Done in full, not split.

**What the plan says now.** In beat 6, at stop C, the cursor clicks the sort: "Newest first" becomes "Highest score", and no list of options opens. The six rows in the frame go from 4, 2, 5, 3, 4, 1 to 5, 5, 4, 4, 4, 4: three stay and change places, three leave, three come in from further down. The caption "Best matches first." swaps in as before. The filter is drawn and never touched. No word of the film, no frame number, no beat length and no sound cue changed.

**In the order of the steps:**
- Storyboard (section 9, beat 6): three rows of the table, the sound line and the build notes. The paragraph "decided, not yet in the table" from V1.25 is out, so the plan says one thing.
- Claims register (section 6): row C11 written new in all three cells; rows C6 and C19 and the two paragraphs under the table follow.
- Research table (section 3): rows R4, R5 and R13 named the filter. R4 and R13 name the sort; R5 keeps its rule and leaves to V5.10 whether the rows that stay move as one group. This came from the review; my own step list had missed the section.
- Kit and checks (sections 7.5 and 16), the owner decision O8 (section 17), one line in the drawer of unused captions (section 5), the header and the version line (v1.29).
- The list: the title of V5.10 with its old title kept in a line; lines on V1.11, V4.3 and V7.2; the known conflict of V3.5; five review rows closed by appending.

**The correction from the review, applied.** In V1.25 I had written that the product fix B3 (the time of a lead) stays for the order before the click. That was too narrow. The page keeps equal scores in the order the API gave, which is the stored time, and that time is taken once, when the server starts. So B3 is needed for the order before the click and for the order among equal scores after it. The plan says so in five places. Run again here with the page's own script, on the film's 24 scores with one time for all, handed over in the order stored: the row from beat 5 stands at place 24 as the page opens and at place 9 after the click, not first and third. That the API hands rows of one time over in that order is the reviewer's finding; I did not run the app.

**The search (step 8).** After the last edit every remaining "filter", "Score 4+" and "close up" in the plan and the list was looked at. None gives the filter as what the cursor sets. What is left is history, the filter as a part of the page, what it does today, and the other meaning of the word (ffmpeg, a colour filter). The list is in the item's result lines and in the report.

**The proof (step 9).** On a copy of the three files the plan check reads: untouched it passes; with B3 taken out of the O8 row of the plan it fails with "the claims register waits for B3; decision O8 in the plan does not name it"; with B3 out of the O8 line of the list, the same for "the todo". The copy was removed.

**Not changed:** anything under `saas-video/src/`, `saas-video/tests/` or `saas-video/out/`; `PREFERENCES.md`. Nothing rendered, no network.

**State:** 31 of 108 items done, next V1.11 (the last wordings, O1 and O2), then V1.5 (gate G1). Plan v1.29. `npm run check` and pytest pass; the exact numbers are in the builder's report, `.venv/tmp/review/v128-builder-report.md`. The same ten tracked files are changed and uncommitted at `77576de`; commits are the owner's. Nothing running.

**Still open, with its owner:** nobody new to the project has read "Best matches first." with its picture, or "Finding it is slow work." at all (V1.11, V3.8).

---

## 2026-11-29, checkout `leadsense-video-base`: V1.25 reviewed, right; the reviewer took its facts first

**Asked:** the owner said "Continue and assign V1.25 to builder and assign the job that is relevant to the reviewer." Announced first: `builder` gets V1.25; `reviewer` gets the independent check of V1.25, in two steps. The builder's part is the entry below this one.

**Why two steps:** a review that starts after the decision reads the decision first and then looks for what supports it. So while the builder was deciding, the reviewer was told to read only the product's code and write down what the dashboard does, without opening the list or the plan: the filter, the sort, the order the API gives, the table, the cards, the scores that exist today, the page's words for the score, and whether "best first" is true after the filter, after the sort, or by default. It ran the app's own functions on a scratch database and the page's own script in Node; no server, no browser, no network. Both agents worked at once, on different files. The facts were on file thirteen minutes before the builder finished.

**What the facts said:** after the filter "best first" is never true as the page is built; after the sort it is true once scores differ; by default never. New to the project's record: the stored time is taken once when the server starts, so every row of one run carries the same time, and "Newest first" means "stored in the latest run first".

**The builder's decision, taken without seeing those facts, agrees with them:** the caption stays and the cursor picks the sort "Highest score".

**Checked by the main agent before step two:** `npm run check` and pytest; the timing file and the test byte for byte against the copy frozen before the round; every changed line of the lists against that copy (appended cells, counts, the new item V1.28).

**The review, step two** (live files, the builder stopped): right, no *must*. Three *like*, each checked before it was written down:
1. The reason for keeping product item B3 in the list the film waits for is too narrow. It is needed for the order before the click and also for the order among equal scores after it. Run by the reviewer: as the product orders rows today, the row the film follows would stand at place 24 and then 9, not 1 and then 3.
2. Three rows of the plan's research table still give the filter as the picture, and V1.28 had no sentence for them.
3. "A match is a lead with a high number" is the film's reading. The page heads the number itself "Match", and that head is in the frame, so a reader who says "the match is the score" is right too.

**Decided by the main agent, and why:** no new item. Findings 1 and 2 are about V1.28, which is next and not started, so they stand on V1.28 as two notes the doer applies while doing it; for finding 2 the wording is settled there (two rows name the sort; the third keeps its rule and says what V5.10 still decides). Finding 3 is a note on the cold read of the frames (V3.8) and on V1.11.

**Changed** (by the main agent, by script): `saas-video/TODO.md` (section "Independent review of V1.25" with what the page does and the table; a line under V1.25; notes on V1.28, V1.11 and V3.8; the progress line; the log), `TODO_CHECKLIST.md`, this journal, the walkthrough. The plan is unchanged (v1.28).

**State:** 30 of 108 items done, next V1.28 (the sort written into the storyboard and the register; documents only), then V1.11, then V1.5 (gate G1). `npm run check` passes with 1000 plan checks and 13 tests; pytest 55. No word, no picture, no code and no test changed in this round. Ten tracked files are changed and uncommitted at `77576de`; commits are the owner's. Both agents stopped, nothing running.

**Still open, with owners:** nobody new to the project has read "Finding it is slow work.", or "Best matches first." together with its picture (V1.11, V3.8).

---

## 2026-11-29, checkout `leadsense-video-base`: V1.25, "Best matches first." decided

**Asked:** the `builder` got item V1.25 and only that: decide what the second caption over the dashboard says and what the cursor does under it. A decide-and-write item: documents only, no word and no picture of the film changed, nothing rendered. The `reviewer` was reading the product's code at the same time, on its own.

**The problem.** In the storyboard the caption "Best matches first." arrives as a cursor sets the filter "Score 4+". A filter leaves the best leads; it puts nothing first. The page shows nine leads then, eight to a page, and the storyboard only let six rows close up, so the card "High matches 9" and the table could not both be right.

**What was looked at first: the evidence.** Two readers who knew nothing of the project had read the line, as words without a picture. The first: "sorted by the score, highest on top", and "The film now says 'match' for what it called 'comfort' a moment ago." The second: "lists them best first". Both took it for an order.

**What the product does, read in the code and then run.** The page has two controls. The filter keeps leads at or above a score and orders nothing (`frontend/index.html` lines 168 to 172, 284 and 289). The sort has "Newest first", which the page opens on, "Highest score" and "Oldest first" (lines 174 to 178, 291 to 296); "Highest score" compares the stored scores and reads no time. The table shows eight rows to a page, and the line under it reads "Showing 1–8 of 24" for 24 leads (lines 217 and 317). The card "High matches" counts all leads with 4 or more, whatever the filter says (line 268). Then the page's own script was cut out of the file and run in Node against a stand-in for the page, with a written list of 24 leads: no server, no network. With "Highest score" the two fives came first, then the fours in the order they had; the count under the table and the card did not move. With "Score 4+" there were nine leads under "Showing 1–8 of 9". With every score at 4, as today, neither control moved a row.

**Decided, three things** (the agent's, under O12; the reasons and the wordings not taken are in the decision log of `saas-video/TODO.md`):
1. The caption stays. The cursor sets the sort to "Highest score" and no longer the filter. The picture then shows what both readers read, the page really has that order, and no word, timing or test changes. A filter never does what the caption says, whatever is fixed in the product. Not taken: the filter with a caption about filtering ("Only the best matches." and six like it), which is the weaker pay-off and a line nobody has read; both controls one after the other.
2. Two words stay for the score. "Comfort score" on the gauge names the number; a match is a lead with a high number. The page itself uses both ("High matches", the column "Match", "Highest score"), and the film copies the page's texts, so one word in the film's own lines would still leave two on screen. Not taken: "Highest scores first.", which repeats the control it stands under; it is written down as the fallback. Also not taken: "Best leads first.", and the label changed to "Match score".
3. After the click the table holds all 24 leads by score. The six rows on screen go from 4, 2, 5, 3, 4, 1 to 5, 5, 4, 4, 4, 4: three stay and change places, three leave, three come in from further down. "High matches" stays 9 and the count under the table stays "Showing 1–8 of 24". The sample list gets two fives and seven fours.

**Held against the rules:** nineteen wordings through the reading rule (2 frames a character, 45 at least, against a hold of 74 frames) and through the pattern of the banned-words test, cut from the live test when the script ran. None has a banned word and all fit; they lost on other grounds. The caption in use shares no word with any other line of the film.

**What the film waits for:** the same five product items (B5, Q6, B10, Q7, B3). Today the click would change nothing a viewer can see, since every lead scores 4. B3, the time of a lead, is no longer needed for the caption's words: a sort by score reads no time. It stays because the control reads "Newest first" until the click, and that order is wrong today.

**Not known, and said so wherever the caption is named:** nobody new to the project has read the caption with its picture. Both agents know the plan and a third is not allowed. The questions stand on V1.11 and V3.8.

**Changed:** `saas-video/TODO.md` (three rows in the decision log; V1.25 ticked with its result lines; the new item V1.28 right after it; three review rows appended to; notes on V1.11, V2.8, V2.9, V3.5, V3.8 and V5.10; progress line, phase table, log), `saas-video/PRODUCTION_PLAN.md` (v1.28: row C11, one paragraph under beat 6, the "Next gate" row, the count in section 13), `TODO_CHECKLIST.md`, this journal, the walkthrough. Not changed: anything under `saas-video/src/`, `saas-video/tests/` or `saas-video/out/`; `PREFERENCES.md`. Scratch, git-ignored: `.venv/tmp/v125/` (two scripts and their output).

**One item added:** V1.28, the storyboard of stop C, the register rows C11 and C6, the kit and three open review rows, with every sentence it has to write. The plan's table of beat 6 still shows the filter until then.

**Checks:** `npm run check` passes (13 tests); pytest passes; the plan check was seen to fail on a scratch copy with B3 taken out of the O8 row, and to pass on the copy untouched. The exact numbers are in the builder's report, `.venv/tmp/review/v125-builder-report.md`.

**State:** 30 of 108 items done, next V1.28, then V1.11, then V1.5 (gate G1). Ten tracked files changed and uncommitted at `77576de`, the same ten as before; commits are the owner's. Nothing running.

**Noticed for other items, not fixed:** between the caption being readable (frame 236 of the beat) and the camera leaving the table (280) lie 44 frames, one under the 45 the reading rule asks for, if the caption is ever made to leave with the table (noted on V3.5). The page puts a date under each title; if the film draws it, that picture waits for B3 too (noted on V2.9). The product calls the number "Comfort Score" in its README and "Match" on its page.

---

## 2026-11-29, checkout `leadsense-video-base`: V1.26 reviewed, right

**Asked:** the owner said "okay lets work on v1.26" (late on 2026-11-28; the review ended just after midnight). Announced first: `builder` gets V1.26, `reviewer` checks it afterwards. The builder's part is the entry below this one.

**Checked by the main agent before the review:** `npm run check` (971 plan checks, 13 tests) and pytest (55); the change to the timing file and the test read line by line; the byte comparison of the two frame sets done again with `cmp` (169 frames differ, film 15 to 113 and 200 to 269, as reported); frames 60, 200 and 240 of the new cut looked at at full size (the hook at rest, the push, the third line at rest); ten tracked files changed, none untracked, no render process left.

**The review** (live files, the builder stopped, nothing rendered): right, no *must*. One *like*, small, reproduced by the reviewer and again by the main agent: the hook and the third line now have 6 and 4 frames to spare, so the test of reading time no longer pins their frames by chance. With the hook leaving at frame 100 every test passes; at 99 one fails. That gap already has an item, V3.10; it got a note and no new item was made.

**What else the reviewer did:** ten wrong versions of the two lines, each caught by a test; the row widths measured with its own reader, the same numbers; the frames read one by one around both lines; the plan held against the files; the closing sentences in the cold-read rows compared word for word.

**Found on the way, the main agent's own:** setting up this checkout had left a pip cache (25 MB) and a Rust build cache (67 MB) under `.venv/tmp/home`, inside the repository but against the rule "pip without a cache". The install was run with `--no-cache-dir` but without `PIP_NO_CACHE_DIR=1`, which the walkthrough's section 8 has in its exports. The likely cause, not verified: a package was built from source, and the pip that does that does not get the flag. Both folders were deleted (git-ignored, nothing uses them).

**Changed** (by the main agent, by script): `saas-video/TODO.md` (table "Independent review of V1.26", a line under V1.26, the note on V3.10, the progress line, the log), `TODO_CHECKLIST.md`, this journal, the walkthrough ("Last updated" and a lessons section).

**State:** 29 of 107 items done, next V1.25 (the caption "Best matches first.", a decision), then V1.11, then V1.5 (gate G1). The film's words-only cut is v0.9, `saas-video/out/leadsense-text-animatic-v0.9.mp4` (git-ignored; how to play it: `saas-video/HOW_TO_PLAY.md`). Ten tracked files are changed and uncommitted at `77576de`; commits are the owner's. Both agents stopped, nothing running.

**Still open, with its owner:** nobody new to the project has read "Finding it is slow work." (V1.11, V3.8).

---

## 2026-11-28, checkout `leadsense-video-base`: V1.26, the new opening is in the film

**Asked:** the `builder` got item V1.26 and only that: put the two decided lines into the film. The first item in a while that changes code, tests and the cut. Its ten steps had been written in V1.27 and were followed in order. It was not split.

**The words.** First line: "Your next lead is a GitHub issue." (was "Your next lead is already on GitHub."). Third line: "Finding it is slow work." (was "Finding it is unpaid work."). "It's buried." between them stays. No frame number, no beat length and no count of words changed.

**Step 1, before anything else: the old cut.** `git status` showed nothing under `src` or `tests`. Then the old film v0.8 and its 1350 frames as PNG were rendered from the tree as it stood. This checkout had never rendered. The renderer downloaded its own browser, Chrome Headless Shell 158.0.8127.2, 140 MB, and fetched the fonts from Google. That is the only network use in this item.

**Where the browser went:** `saas-video/node_modules/.remotion/chrome-headless-shell/`, 459 MB unpacked, inside the repository. Looked at afterwards: nothing new under `.venv/tmp/home` (the stand-in home folder), no leftover folder under `.venv/tmp`, no process left running. Folders outside the repository were not read, by the rule; the log names no other place.

**Then, in the item's order:**
- The plan: the two claim rows (C9, C13) and the paragraph under the table; the script table, two rows of the reading table and four entries in the list of unused lines; the storyboard of beats 1 and 2; the style frame SF-2; two places in the section on tests; the header and the version line (v1.27).
- `src/timeline.ts`: the two lines and their comments.
- `src/qa/HeadlineBreaks.tsx`: the four candidates of beats 1 and 2 in the new words.
- `tests/timeline.test.mjs`: the first line's text and rows, the same for the third line (new), the pair in the swap test, and the comment on the old third line, which stays on the list of lines that pass.

**Measured, and how.** Each headline alone on a full-size still. A small script (`.venv/tmp/v126/measure.mjs`) reads the PNG with the reader that the frame check already has, and reports for each row of text the first and last column with a text pixel. A text pixel is any pixel that is not exactly the background colour.

| Row | First column | Last column | Width | Inside the safe margin, left and right |
|---|---|---|---|---|
| "Your next lead" | 472 | 1442 | 971 px | 332 and 337 px |
| "is a GitHub issue." | 391 | 1532 | 1142 px | 251 and 247 px |
| "Finding it" | 650 | 1276 | 627 px | 510 and 503 px |
| "is slow work." | 536 | 1387 | 852 px | 396 and 392 px |

Wanted: 50 px or more inside, the upper row the shorter. Both hold with room. The method was checked against a row that did not change: the last headline measures 75 and 72 px inside, the numbers on record. The same four rows were measured again on two frames of the finished cut: the same numbers.

**The tests seen failing,** on copies with the new test and a wrong timing file, five ways: the old timing file ("actual: 'Your next lead is already on GitHub.'", and the swap test); the old third line; the first line broken after its verb; the third line broken after its verb; the third line as V1.24 had it ("Finding it takes hours."). On the real files all 13 pass.

**The new cut and the comparison.** `saas-video/out/leadsense-text-animatic-v0.9.mp4`: 1350 frames, 45.0 s, 1920x1080, 30 fps, 11 s to render. Its frames against the frames of v0.8, byte for byte (`.venv/tmp/v126/compare.mjs`):

- 1181 of 1350 are the same. 169 differ.
- They are film frames 15 to 113 (99 frames) and 200 to 269 (70 frames).
- The item allowed 6 to 113 and 188 to 269. The runs start later because the part that did not change comes first: the words "Your next lead" rise before the fourth word does, and in the push the upper row "Finding it" comes into view before the lower one.

**Looked at:** three sheets (frames 4 to 120 every fourth, 186 to 215 every one, 216 to 274 every second) and frames 60 and 240 at full size. The first line rises word by word on two rows, stands, fades and is gone. "It's buried." goes out through the top while the new third line comes up from below; at no frame do they share a place. Each hold is one unchanging picture. The frame check reports no empty frame; its frozen stretches are the holds, and its biggest changes are the two cuts between dark and light and the push.

**Closed in the list.** The two *must* findings of the first cold read: the first as "narrowed" (a possible customer is still pictured first; accepted in V1.27), the second with the note that the line as it stands has not been read cold. The older finding that "lead" could be a person is closed.

**Found by grep afterwards.** Two places spoke of the old words in the present tense: an open item's spec (the style frame of beat 2) and a clause in the progress line ("the hook now reads"). Both were brought up to date. Dated records keep the old words; three older notes that say "in the film now" got a line saying they mean the film up to cut v0.8.

**Not judged.** "Finding it is slow work." has not been read by anyone new to the project. The question stands on V1.11.

**Files:** `saas-video/PRODUCTION_PLAN.md` (v1.27), `saas-video/src/timeline.ts`, `saas-video/src/qa/HeadlineBreaks.tsx`, `saas-video/tests/timeline.test.mjs`, `saas-video/HOW_TO_PLAY.md`, `saas-video/README.md`, `saas-video/TODO.md`, `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Git-ignored, under `saas-video/out/`: the two films, the two sets of frames, eight stills of the headlines, three sheets (181 MB together).

**Checked:** `npm run check` passes: 971 plan checks, 13 tests. pytest 55.

**State:** 29 of 107 video items done. Next in the list: V1.25, then V1.11, V1.5 (gate G1). Open *must* verdicts: one, small, on V1.11. HEAD is `77576de`; nothing committed, no history touched. Not yet reviewed by the second agent.

---

## 2026-11-28, checkout `leadsense-video-base`: V1.27 reviewed, no findings

**Asked:** the owner said "okay lets go with v1.27". Announced first: `builder` gets V1.27, `reviewer` checks it afterwards. The builder's part is the entry below this one.

**Checked by the main agent before the review:** `npm run check` (962 plan checks, 13 tests), pytest (55), nothing under `saas-video/src` or `saas-video/tests` changed, the journal added to and nothing removed, and every changed line of the lists read against the copy frozen before the builder started: appended cells, the rewritten open item V1.26, counts. The builder's scratch check of the six lines was run again.

**The review** (live files, the builder stopped): right, no findings. The reviewer redid the arithmetic, reran the banned words, checked the reasons against the code (the first check of GitHub comes one hour after the start), read the ten steps of V1.26 as someone new would and held its commands against the code without running them, and confirmed that its own five rows from the review of V1.24 are closed by appending. It confirmed the builder's side note: a lead added by hand through the API can have any address, so "every lead is a GitHub issue" is true of what the product finds, and V1.26 words the claim that way.

**Left open, on purpose:** "Finding it is slow work." has not been read by anyone new to the project. Both agents know the plan now and a third agent is against the owner's rule, so the question stands on V1.11 (O2) and V3.8. The reviewer's own impression is recorded, marked as read knowing the plan.

**Changed** (by the main agent, by script): `saas-video/TODO.md` (section "Independent review of V1.27", a line under V1.27, the progress line, the log), `TODO_CHECKLIST.md`, this journal, the walkthrough's "Last updated" line and one lesson. The plan is unchanged (v1.26).

**State:** 28 of 107 items done, next V1.26 (the new words go into the timing file, the plan, the tests and a new cut v0.9; it renders, which fetches fonts from the network), then V1.25, V1.11, V1.5 (gate G1). `npm run check` and pytest pass. No word of the film, no code and no test changed in this round. Nothing committed; both agents stopped, nothing running.

---

## 2026-11-28, checkout `leadsense-video-base`: V1.27, the opening decided again with the second cold read in hand

**Asked:** the `builder` got item V1.27 and only that. A decide-and-write item, like V1.24: documents only. No word of the film, no code, no timing, no test, nothing rendered.

**What was new.** After V1.24 the reviewer had read the film's words cold, with the two lines V1.24 chose in place (entry below). Two things came out that the decision could not know:
- "Finding it takes hours." made the reader expect the product to find the issue "in minutes or less". Seven seconds later "Checks GitHub every hour." sounded slow: "the echo makes hourly sound slow".
- "Your next lead is a GitHub issue." tied "lead" to the issue at once and pushed "a person" away. But the first picture was still a possible customer, and the turn to "a task I can handle" still came at the caption of beat 5, 19.3 s.

**Decision 1: the third line is changed again, to "Finding it is slow work."** The builder had chosen "takes hours" in V1.24 and called "is slow work" the weaker line. With the read in hand it changed its mind. The reason is not the old one:
- "Hours" hands the viewer a unit. The viewer then measures the product with it. The line that gets measured is "Checks GitHub every hour.", which is true (claim C2) and is the first thing the film says about the product. A sentence about the viewer that nobody measured made a true sentence about the product sound weak.
- The expectation it set, "in minutes or less", is one the product does not meet: its first check comes an hour after the start.
- That is the same kind of fault as "unpaid": a claim nobody wrote, heard in the contrast. V1.24 took "unpaid" out by the rule that the reading counts. The rule has to hold for the builder's own line too.
- "Slow work" has no unit and shares no word with "every hour". What answers it is who does the work, and the product does check by itself.

| Line | Words | Characters | Needs | Has | Spare | Banned word |
|---|---|---|---|---|---|---|
| "Finding it is unpaid work." (in the film) | 5 | 26 | 52 | 52 | 0 | none |
| "Finding it takes hours." (V1.24, never in the film) | 4 | 23 | 46 | 52 | 6 | none |
| "Finding it is slow work." (decided now) | 5 | 24 | 48 | 52 | 4 | none |

No frame moves. One word differs from the line in the film. The script keeps 58 words; the 57 announced in V1.24 does not come. The pattern of the banned words was copied out of the test again into a scratch file under `.venv/tmp/v127/`; the test is not touched.

**What "is slow work" costs.** It is felt less than "hours". "Slow" is still a word about speed, so a viewer may still hold "every hour" against it. "Work" is back in the line; with "unpaid" gone nothing sets pay against it, but a freelancer may hear the billable kind. None of this is tested: the second cold read had "takes hours", and nobody new has read "is slow work". That is written where the wording gets its final yes (V1.11: confirm with a cold reading in hand, or say why without one) and on V3.8.

**Decision 2: row 1 of the cold read is closed as narrowed, and the rest is accepted.** Settled by the new hook: a lead is the issue, not a person. Left: a possible customer pictured first, until 19.3 s. Accepted, for three reasons:
- It comes from the word, not from the sentence. Both hooks gave it. "Lead" is in the product's name and in a later caption; no hook can take it out of the film.
- It is a picture, not a claim. Asked outright, the reader found no promise of money or a job.
- The film corrects it by itself. The reader ended with the right sentence.

Not taken: leaving it to the last wording item (the same agent, the same evidence, a larger item, and a *must* row open with nothing more to learn); a hook without "lead" (the one in the plan's drawer is 6 frames short, rests on a claim that is not yet true, and the word would still arrive with the name). Cost: for the first 19 seconds a viewer may take the product for one that finds customers.

**Written with it, nothing to decide.**
- The drawer's hook, "Somewhere on GitHub, an issue fits you." (39 characters, needs 78 of 72), is now among the candidates not taken. It went into the new decision-log row; the rows of V1.24 were left as written.
- Row 1 of the review of V1.12 ("lead" read as a tech lead) says that the decided hook answers it.
- V1.26 was rewritten, ten steps in the order they are done: the old cut and its frames first, before any file changes; then plan 6, plan 5, plan 9 and the rest of the plan; the timing file; the picture of the line breaks, with the command written out; the tests; the new cut and the frame comparison; the file's name in three documents; the list.

**Found while writing V1.26's step for the claim.** "Every lead is a GitHub issue" is true of what the product finds, not of what it can store: `POST /leads/` takes a lead by hand, with any source and any address (`app/api/leads.py` lines 16 to 24). The page has no form for that. The step tells V1.26 to say so in the claim's row.

**The command for the line-break picture** was read, not run: the still's id, its default props and the height it takes when one candidate is shown alone are in `saas-video/src/Root.tsx`; the props are in `saas-video/src/qa/HeadlineBreaks.tsx`. The flags for rendering frames as PNG were read in the installed Remotion CLI under `node_modules`. Nothing was rendered.

**Files:** `saas-video/TODO.md` (two rows in the decision log; V1.27 ticked with its result; one line added under V1.24; V1.26 rewritten, with a note; notes on V1.11 and V3.8; rows 1 and 2 of the cold read; row 1 of the review of V1.12; the column "After checking" in the five rows of the review of V1.24; progress line, phase table, log), `saas-video/PRODUCTION_PLAN.md` (v1.26: rows C9 and C13, the "Next gate" row, the version line), `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Nothing under `saas-video/src/` or `saas-video/tests/`.

**Checked:** `npm run check` passes: 962 plan checks, 13 tests. pytest 55.

**State:** 28 of 107 video items done. Next in the list: V1.26, then V1.25, V1.11, V1.5 (gate G1). Open *must* verdicts: three, as before (rows 1 and 2 of the cold read until V1.26 is done; one small on V1.11). HEAD is `77576de`; nothing committed, no history touched. Not yet reviewed by the second agent.

---

## 2026-11-28, checkout `leadsense-video-base`: V1.24 reviewed, and the new opening read cold

**Asked:** the owner said "okay go on" after the rules in `PREFERENCES.md` were registered for this chat. Read as "continue": one round, the next item in file order. Announced first: `builder` gets V1.24, `reviewer` checks it afterwards. The builder's part is the entry below this one.

**Setup, because this checkout had none:** `.venv` with the dev requirements and `npm ci` in `saas-video/`, everything inside the repository (the commands of the walkthrough, section 8). Before any work: `npm run check` 921 plan checks and 13 tests, pytest 55. An earlier try in this chat failed because the machine's disk was full; the owner freed space.

**The cold read.** A subagent started in a new conversation has read nothing. So the `reviewer` got, as its very first turn and without tools, only the film's fifteen texts in order with the two new lines in place, and seven questions. Then, as a second task, the review. What it took from the words:
- No promise of pay any more: "Nothing promises money, a job, a price or anything free."
- "Lead" was the issue from the first line ("it" is the lead, the issue), and the reading "a person" was pushed away at once.
- But the first picture was still a sales lead, "a potential customer or client, with someone posting an issue who might hire me", and the turn to "task I can handle" still came at the caption of beat 5, 19.3 s.
- "Takes hours" made it expect the product to find the issue "in minutes or less"; then "Checks GitHub every hour." sounded slow.

**The review** (live files, the builder stopped; frozen copies before and after under `.venv/tmp/review/`): right in substance. The arithmetic, the banned words, the counts and the housekeeping were redone and are right. Five findings, each checked by the main agent before it was written down:
1. *Must*, on the record and not on the words: V1.26 would close row 1 of the first cold read once the words are in, while the misreading was just reproduced in a narrower form.
2. *Like, strong:* "hours" against "every hour" would be judged only after the script is locked. The fallback is costed: "Finding it is slow work."
3. *Like:* V1.26 cannot be done cold in three places (no command for the still, a job for "before step 4" hidden in step 7, two things left open in an item that "decides nothing new").
4. *Like:* the one hook tried without "lead" is not among the candidates not taken.
5. *Like:* the old row about "lead" read as a tech lead got no answer.

**Decided by the main agent, and why:** all five go to one new item, V1.27, placed before V1.26. The reviewer wanted finding 2 on V1.11 (O2). That would settle the third line after V1.26 had already put it into plan, code, tests and a cut, and a change of mind would cost all of that twice. V1.27 decides and writes, as V1.24 did; the decision itself is not taken in this round, because one item is done per round.

**Changed** (documents only, by the main agent, by script with one assertion per edit): `saas-video/TODO.md` (two tables under V1, "Second cold read: the opening as decided in V1.24" and "Independent review of V1.24"; item V1.27; a line on V1.24, V1.26, V1.11 and V3.8; row 1 of the first cold read names V1.27; progress line, phase table, log), `saas-video/PRODUCTION_PLAN.md` (v1.25: the version line, the "Next gate" row, 107 in section 13), `TODO_CHECKLIST.md`, this journal, the walkthrough.

**State:** 27 of 107 items done, next V1.27, then V1.26, V1.25, V1.11, V1.5 (gate G1). `npm run check` passes with 950 plan checks and 13 tests; pytest 55. No word of the film, no code and no test changed; `out/` does not exist in this checkout. Nothing committed (commits are the owner's); both agents stopped, nothing running.

**Not done, and why:** nothing was rendered, so the new rows' widths and the cold read of frames wait for V1.26 and V3.8. The reviewer's reports and the reader's answers are in `.venv/tmp/review/` (git-ignored): `v124-builder-report.md`, `v124-cold-read.md`, `v124-review.md`; the answers are also in the table in `saas-video/TODO.md`.

---

## 2026-11-28, checkout `leadsense-video-base`: V1.24, the film's opening decided

**Asked:** the `builder` got item V1.24 and only that: decide the film's first line and its third line after the cold read. A decision item: it writes, and changes no word of the film, no code, no timing and no test.

**What the cold reader had found** (V1.15, both *must*):
- "Your next lead is already on GitHub." The reader took "lead" for a possible customer and could not tell whether a seller, a job seeker or a recruiter was meant. It understood that a lead is a GitHub issue only at the caption of beat 5, 19 seconds in. No line of the film says it.
- "Finding it is unpaid work." The reader heard a promise: the searching is unpaid, so what is found must be paid. The product cannot know whether anyone pays for an issue.

**Decided, both by the agent (owner's decision O12):**
1. The hook is reworded: **"Your next lead is a GitHub issue."** It says in the first sentence what a lead is.
2. The third line is reworded: **"Finding it takes hours."** The cost is time. The film then has no word about pay.

**Why not keep them.** For the hook, the best case was the picture: in the finished film issue titles stream under the headline and one lights up. But that picture is not built, no reader has seen it, and the titles are dimmed while the headline stands. One phrase says the same at once. For the third line, the line is true as worded, but the project's rule is that the reading counts and not what the writer meant. The word "gig" was taken out of the hook for this same claim; "unpaid" brought it back by contrast.

**How each candidate was held to the rules.** Twenty-one wordings in all: nine for the hook's question (seven new hooks, and two that keep the hook and say "issue" in beat 2 or beat 4) and twelve for the third line. Each one against: the claims register, the test of banned words, seven words at most, the reading rule (2 frames a character, 45 at least), the break rule, and the frames the line has now.

| Line | Characters | Needs | Has | Spare |
|---|---|---|---|---|
| "Your next lead is already on GitHub." (now) | 36 | 72 | 72 | 0 |
| "Your next lead is a GitHub issue." (chosen) | 33 | 66 | 72 | 6 |
| "Finding it is unpaid work." (now) | 26 | 52 | 52 | 0 |
| "Finding it takes hours." (chosen) | 23 | 46 | 52 | 6 |

So no frame has to move. Lost on the frames: "Your next issue is already on GitHub." (needs 74), the two hooks of eight words (74 and 78), "You'd need hours to find it." and "Finding it is hours of work." (56 each), "Finding it takes your evenings." (62). Lost on a banned word: "Finding it costs you hours.", "Nobody pays you to look.", "It can't tell you who pays." The others lost on meaning; each reason is in the decision log.

**The banned-word check, without touching the test.** The pattern was copied out of `saas-video/tests/timeline.test.mjs` into a scratch file under `.venv/tmp/` and every candidate was run through it there.

**What it costs, said plainly.**
- The hook loses "already": the sense that the lead is there now and being missed.
- "Hours" is a quantity nobody measured. The old line was true of any search. The new one is the brief's premise, and the register will say "not measured".
- "Hours" in beat 2 comes before "every hour" in beat 4. Meant as an echo; it has to be judged in the cut.
- No reader new to the project has seen the new words. The one who read the old ones is no longer new.

**Not done here, by the item's scope.** The change itself. It is the new item V1.26, placed right after V1.24 and written to be done cold: plan first, then the timing file, the tests, the picture of the breaks, a new cut v0.9. Rows 1 and 2 of the cold read name V1.26 and stay open until then.

**Not measured.** The width of the two new lower rows. Nothing was rendered. Each has fewer characters than the row it replaces; V1.26 measures them.

**Files:** `saas-video/TODO.md` (two rows in the decision log, the result under V1.24, the new item V1.26, notes on V1.11 and V3.8, rows 1 and 2 of the cold read, progress line, phase table, log), `saas-video/PRODUCTION_PLAN.md` (v1.24: one sentence each in rows C9 and C13, the "Next gate" row, the item count in section 13, the version line), `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Nothing under `saas-video/src/` or `saas-video/tests/`.

**Checked:** `npm run check` passes: 946 plan checks, 13 tests. pytest 55.

**State:** 27 of 106 video items done. Next in the list: V1.26, then V1.25, V1.11, V1.5. Open *must* verdicts: three, as before (the two of the cold read until V1.26 is done; one small on V1.11). HEAD is `77576de`; nothing committed, no history touched. Not yet reviewed by the second agent.

---

## 2026-11-28, checkout `leadsense-video-lab`: the independent review of V1.23, after an interruption

**Asked:** "continue where we got interrupted". The round had been: `builder` V1.23 (entry below), then the `reviewer` checks it. The builder finished. The reviewer's turn, and two turns of the main agent after it, did not run: the account that pays for the model was out of credit. The owner's "wrap up" in between was not received by a working turn.

**State found:** nothing lost. The tree held the builder's finished V1.23, the checks passed, both frozen copies were in place, no report from the reviewer existed, no scratch folder was left, nothing was running. The reviewer was marked failed and could be resumed.

**Done:** the same task sent to the same reviewer again, with the brief repeated in full so that nothing depended on what it remembered. Still two agents.

**How the review was set up:** the reviewer was told to read the code first and write its own list of outside hosts before opening the builder's row. Then compare. That way the row could not lead it.

**Verdict:** right. Its list is the same four hosts with the same files and lines: `api.github.com` from the API, and `cdn.tailwindcss.com`, `fonts.googleapis.com`, `fonts.gstatic.com` from the page. Every line the row cites shows what the row says. The tagline's count is three wherever the plan gives one.

**Found:**
- The API still serves FastAPI's two built-in help pages, `/docs` and `/redoc`. If someone opens them, they load from `cdn.jsdelivr.net` and `fastapi.tiangolo.com`. The product does not open them itself. But `/docs` is the first thing many developers try.
- The row says the search request "sends none" of headers. The product passes none; the library adds its own, with a user agent that names Python and aiohttp. No token, so the conclusion holds.
- A slip in the item about the version line.

**Decided:**
- The second is recorded as *must*, small, by the same rule as before: a sentence in the plan that is not true as written. Four words fix it.
- No new item this time. Both plan fixes are notes on V1.11, which is the item that confirms the last headline and must not do so before they are done. Reason: the review of V1.14 put its two small corrections there in the same way, and a new item for four words would be the list feeding itself.
- The help pages are also noted on V10.8 (the description). Turning them off is a product matter and the owner's.

**Checked by the main agent:** the cited lines in the installed `fastapi` and `aiohttp` packages; `app/main.py` sets no `docs_url`. `npm run check` and pytest pass. Before the review, the main agent had made its own search of the page and `app/` for outside addresses: the same four.

**Files:** `saas-video/TODO.md` (a line under V1.23, the table "Independent review of V1.23", notes on V1.11 and V10.8, progress line, log), `TODO_CHECKLIST.md` (the "Last updated" line), this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. The plan is not touched (v1.23).

**State:** 26 of 105 video items done. Next in the list: V1.24, V1.25, V1.11, V1.5. Open *must* verdicts: three (V1.24: the two from the cold read; V1.11: one, small). HEAD is `02fce23`; nothing committed, no history touched.

---

## 2026-11-28, checkout `leadsense-video-lab`: V1.23, two corrections of fact in the video plan

**Asked:** "continue". The `builder` got item V1.23 and only that: two small *must* from the review of V1.14, both facts and not decisions. Plan only: no code, no test, no new cut, no word of the film.

**1. What "your own machine" leaves unsaid.** The film's last headline is "It runs on your own machine." The plan's note on that claim (row C21) named one outside address, GitHub. Read from the code, not the README, there are four:
- `api.github.com`, while the API runs: one search request for each hourly check, and one for each call of the manual sync route (`app/services/github.py` line 17, sent at line 32).
- `cdn.tailwindcss.com`, each time the dashboard page is opened: the styling script (`frontend/index.html` line 8; product item S13).
- `fonts.googleapis.com`, each time the page is opened: the stylesheet for the two fonts (lines 9 and 11; S23).
- `fonts.gstatic.com`, each time the page is opened: a connection for the font files (line 10; S23).

**Token and account.** The search sends neither. The request is made without headers, and the settings have no place for a token. So the product asks for no GitHub account. Whether GitHub keeps answering such requests is GitHub's and was not checked.

**How it was looked for.** Every file under `app/` was searched for addresses and for anything that makes a request; the page was searched for every script, stylesheet, font, image, link and request. The page's own two requests go to the local API. Its icons are drawn inside the page; it loads no image. A lead's title is a link to the issue on GitHub and is followed only when clicked.

**Found on the way.** `temp.py` at the repository's root calls the Hacker News API when it is run. Nothing imports it, and product item S8 already removes it. The row says so, so that a reader who greps for addresses does not take it for a fifth host.

**Not read, and said in the row:** what the installed Python packages and the loaded styling script do by themselves, and which font files Google's stylesheet asks for.

**The claim stays "Yes".** The sentence is true: you start it yourself, and the leads are kept in a file on that machine. The row now says what a developer who reads "own machine" as "talks to nobody" would want to know. The text beside the film carries it (V10.8).

**2. How often the tagline is shown.** The plan said "twice in the film". That counted the film's own text. The film also shows the dashboard's dark block, which holds the same sentence. Now the plan says in each place: three times, twice as the film's own text under the name (the reveal and the end card) and once inside a picture of the product's page. Three places were changed: the end card in the storyboard, the claim's row (C7), and the list of unused lines. Older records that say "twice" were left as they are; they are history.

**Files:** `saas-video/PRODUCTION_PLAN.md` (v1.23: rows C21 and C7, the drawer in section 5, "The end card" in section 9, the version line, the "Next gate" row), `saas-video/TODO.md`, `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. No file under `app/`, `frontend/`, `saas-video/src/` or `saas-video/tests/` was changed in this item.

**Checked:** `npm run check` passes: 918 plan checks, 13 tests. pytest 55. Each file and line in the row was held against the code after writing.

**State:** 26 of 105 video items done. Next in the list: V1.24 (the opening lines after the cold read). HEAD is `02fce23`; nothing committed, no history touched. Not yet reviewed by the second agent.

## 2026-11-28, checkout `leadsense-video-lab`: V1.11 cut into small items

**Asked:** "continue". Next in the list was V1.11.

**Looked at:** the item as it stood. It had collected notes from nine other items and reviews: four *must* verdicts (two small corrections of fact, two readings from the cold read), a caption that is not true today, the count of the words, and the two owner decisions O1 and O2. One agent in one sitting would have to decide three wordings and correct two facts, and the reviewer would get all of it at once.

**Decided** (the owner's rule: a task that is too large is cut into small items, one at a time; task assignment is the main agent's):
- V1.23: the two corrections from the review of V1.14. Facts, not decisions. First, because it is the smallest and blocks nothing.
- V1.24: the hook and the third line, together. Reason for one item and not two: the cold reader's sense of "lead" was made by the first three lines as a group, so changing one changes how the other reads.
- V1.25: "Best matches first."
- V1.11 keeps O1, O2 for the remaining lines, and the count of words.
- V1.24 and V1.25 decide and write the reason. They change no word. If a line is reworded, the change (timing file, tests, tables, a new cut) is a new item. Reason: a decision can be reviewed before frames are rendered for it.

**Not done:** the old notes on V1.11 were not moved or rewritten. They stay where they were written, and the new items name them.

**Files:** `saas-video/TODO.md` (three new items before V1.11, a line under V1.11, counts, progress line, log), `saas-video/PRODUCTION_PLAN.md` (v1.22: version line, "Next gate" row, 105 in section 13), `TODO_CHECKLIST.md`, this journal.

**Checked:** `npm run check` passes; pytest 55.

**State:** 25 of 105 video items done. Next in the list: V1.23, V1.24, V1.25, V1.11, V1.5. HEAD is `02fce23`; nothing committed, no history touched.

---

## 2026-11-28, checkout `leadsense-video-lab`: the independent review of V1.22

**Asked:** "okay assign v1.22 to builder and start the reviewer with its relevant role and job". The `builder` did V1.22 (entry below). The reviewer's role is the independent check of a finished item, so it was started on V1.22 the moment the builder had stopped. Told to the owner before the round.

**How:** as for V1.21: a frozen copy of the state before and after, the diffs, the builder's report, the reviewer's own last report. Three questions in order: are your seven rows closed; is every changed sentence exactly true of the test; did the change break or open anything. The brief said this is meant to be the last round, gave the rule for a *must*, and asked for no rows that only say "one more line could be added".

**Verdict:** right. No new findings.

**What the reviewer did to get there:** ran every mutation of its last review again (all fail now); put every code point of Unicode through the clean-up and compared the result with the plan's sentence, character by character (it matches); compared pattern, exceptions and clean-up with the state it reviewed last (identical); counted the lists (107 and 21; 52, 5, 2, 4).

**Looked at and left:** a row ending on a dash used as punctuation fails the new assertion. The plan says so, no line does it, and a dash can open the next row. A word split over two rows with no hyphen passes. Nobody sets a headline that way and the plan does not claim it.

**Decided:** nothing to add to the list. The test of banned words is closed after three rounds: V1.20 (what it guards), V1.21 (a real hole), V1.22 (wording). No item, no count, no plan sentence changed by this review.

**Checked by the main agent:** `npm run check` on the live files: 892 plan checks, 13 tests. pytest 55. The test's diff against the state before V1.22 holds only comments, thirteen list lines, one count and the new assertion. The journal was only added to. Both agents have stopped; nothing is running.

**Files:** `saas-video/TODO.md` (a line under V1.22, a short section "Independent review of V1.22", the progress line, the log), `TODO_CHECKLIST.md` (the "Last updated" line), this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. The plan is not touched (v1.21).

**State:** 25 of 102 video items done. Next in the list: V1.11, then V1.5 (gate G1). Open *must* verdicts: four, all on V1.11 (two from the cold read, two from the review of V1.14). HEAD is `02fce23`; nothing committed, no history touched.

---

## 2026-11-28, checkout `leadsense-video-lab`: V1.22, the loose ends of the test of banned words

**Asked:** item V1.22, given to the `builder` by name, and only that: the seven rows of the review of V1.21. Two small *must*, both a sentence of the plan that said more than the test does, and five *like*. The brief: keep it small, add no banned word, write fewer and narrower sentences.

**Looked at:** the reviewer's report (`.venv/tmp/review/v121-review.md`, read only); the two sentences; the rows of the fifteen lines in use, none of which ends on a hyphen.

**Decided** (the agent's, O12; plan first, then the test).
1. **A word split over two rows.** The plan said a row break could hide a term in one way only. A single word split with a hyphen ("Fully li-" / "censed work.") stood in the text as "li- censed" and passed. The film's own rule forbids such a break, but no test held it. Now one does: in the test of the rows, no row but the last may end on a hyphen. The plan's sentence says what the pattern covers (the two terms) and what that test covers (the rest).
2. **"The characters of no width."** The clean-up removes five of them. The smaller true fix was taken: the plan names every character the clean-up handles and says any other stays and can hide a word. The clean-up was not widened.

**Why the two were fixed in opposite ways.** In the first case a rule existed and had no test, so the test was added. In the second the test was fine for its purpose and the sentence was too wide, so the sentence was cut down. Widening the clean-up to "every invisible character" would have meant one more claim to keep exactly true, for characters nobody types.

**The five smaller rows.** Thirteen example lines: one for each part of the clean-up and of the word boundary that could be narrowed unnoticed, a currency sign that is not one of the four named, two harmless lines the new rule makes fail ("Offers one dashboard for leads.", "Token-free, on your machine."), two for examples the plan named without a line. The test now knows there are four signs. One sentence in the plan says what an allowed compound lets through ("Hands-free of charge.").

**Trade-off.** A pasted invisible character inside a banned word still hides it. The plan says so plainly; that was judged better than a wider rule.

**Files:** `saas-video/PRODUCTION_PLAN.md` (v1.21: section 22, the version line, the "Next gate" row), `saas-video/tests/timeline.test.mjs`, `saas-video/TODO.md`, `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Not touched: `saas-video/src/`, the pattern, the list of banned words, the plan check, anything under `.venv/tmp/review/`.

**Checked:**
- `npm run check` passes: 892 plan checks, 13 tests (two extended). pytest 55.
- Seen failing on a copy under `.venv/tmp/builder/` (removed afterwards), twelve ways. Four with a headline set on rows that end on a hyphen: `row "Fully li-" ends on a hyphen`. Eight with the test narrowed, the reviewer's own eight: each now fails, seven on the line added for it and one on the number of signs.
- The fifteen lines in use pass. Nothing was rendered: no frame can differ.

**State:** 25 of 102 video items done. Next in the list: V1.11 (the last wordings, O1 and O2). HEAD is `02fce23`; nothing committed, no history touched. Not yet reviewed by the second agent.

## 2026-11-28, checkout `leadsense-video-lab`: the independent review of V1.21

**Asked:** "okay u decide which to assign to which agent and continue". Decided and told before the round: the `builder` takes V1.21 (entry below), and the `reviewer` checks it as soon as it is finished. One list item this round.

**How:** the reviewer got two frozen copies, the state before V1.21 and the state after, with the diffs between them, the builder's report and its own first report. The brief asked two things: is each of your seven rows really closed, and what did the fix break or open. It listed what the plan already admits. It also said when a finding counts as a *must*.

**Verdict:** right. All seven rows closed, every mutation of the first review now fails, no line on the wrong list. Seven new findings; the reviewer rated all of them *like*.

**Found:**
- A single word broken with a hyphen over two rows is hidden from the test: "Fully li-" / "censed work." passes. The plan says a row break can hide a term in one way only. Plan 5 forbids such a break, but no test holds that rule.
- The plan says "the characters of no width are taken out". Five are. Others stay and split a word.
- Six ways to narrow the clean-up leave every test passing, because no example line asks for more.
- "Every other currency sign" has no line, and the number of signs is not held.
- An allowed compound is cut out whatever follows it: "Hands-free of charge." passes.
- The harmless lines the new rule makes fail have no example: "Offers one dashboard for leads.", "Token-free, on your machine."
- Two slips in the texts.

**Decided:**
- Two of the seven are recorded as *must*, small: the two sentences of the plan that say more than the test does. Reason: the brief's own rule (a statement in the plan that is false is a *must*), and the same rule was used for the review of V1.14. The reviewer said itself that a strict reading gives this. Each is one sentence or one assertion.
- One new item, V1.22, small, right after V1.21, so it is next. No new banned word in it: where the list stops was decided in V1.21.
- Nothing fixed in this turn.

**Checked by the main agent:** rows 1, 3, 4, 5 and 6 with the pattern taken from the live test ("Fully li- censed work." trips on nothing; "Hands-free of charge." passes; "Pa" + U+200E + "id issues." passes; "¥500 an issue." is caught as the pattern stands). And that the six lines of the first *must* now fail while "Duplicate-free." and "Finding it is unpaid work." pass.

**Trade-off, said plainly.** This is the third round on one test for a film of fifteen lines, and the list is at 102. The findings are getting smaller each round: first a real hole, now wording. V1.22 is kept to two sentences, one assertion and a handful of lines, and it adds no words to the list, so that the next review has little left to find.

**Files:** `saas-video/TODO.md` (a line under V1.21, the new item V1.22, the table "Independent review of V1.21", counts, log), `saas-video/PRODUCTION_PLAN.md` (v1.20: version line, "Next gate" row, 102 in section 13), `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`.

**Checked:** `npm run check` passes with 884 plan checks and 13 tests; pytest 55. Both agents have stopped; nothing is running.

**State:** 24 of 102 video items done. Next in the list: V1.22, then V1.11, then V1.5 (gate G1). Open *must* verdicts: six (V1.22: two, small; V1.11: two from the cold read and two from the review of V1.14). HEAD is `02fce23`; nothing committed, no history touched.

---

## 2026-11-28, checkout `leadsense-video-lab`: V1.21, the test of banned words after its review

**Asked:** "continue". The `builder` got item V1.21 and only that: the seven rows of the review of V1.20. One *must* ("free" after a hyphen) and six *like*. The item allows splitting rows 3 to 7 off if it grows; it did not, so all seven were done here.

**Looked at:** the reviewer's report with its mutations (`.venv/tmp/review/v120-review.md`, read only); every line it quoted, run against the test as it stood; which of them the old four-word pattern had caught.

**Decided** (the agent's, O12; written into plan section 22 before the test was touched).
1. **"Free" fails after a hyphen too.** Two compounds are let through and written out, in the plan and in the test: "duplicate-free" and "hands-free". In them "-free" means "without", and each says a thing the plan's list of claims backs: an issue is not stored twice, and the product checks by itself. Anything else fails until someone adds it with a reason. Safe unless allowed.
2. **The text is cleaned before it is read,** to what the viewer sees. Soft hyphens and characters without width are removed, every kind of dash becomes a plain hyphen, any white space becomes one space. "Open source" and "public domain" count in every spelling, also broken over two rows at the hyphen.
3. **A word ends where the next character is not a letter.** Before, a digit or an underscore hid a word ("job1", "paid_work").
4. **Every word has a line.** The list of lines that must fail is now the second copy of the words: 52 words, 5 terms, 4 currency signs, each with a line, and the test checks that and knows the numbers. A word taken out of the pattern fails its line. A word added without a line fails the test.
5. **Where the list stops.** Eleven words added, each for a reason other than "it is a synonym": "offer" (the plan's own word for the claim), "costing" and "incomes" (forms of listed words), and money written in words (cash, dollar, euro, USD, EUR). The rest of what the reviewer found passing (payout, paycheck, charge, sponsored, funded) stays out, and the plan now names it as passing.

**Why not the reviewer's closer fix for "-free".** It proposed passing "-free" after a first half that is plainly harmless, or failing it after an adverb or a number. Both need the test to know kinds of word. A list of harmless first halves would be longer than a list of allowed compounds, and less easy to read against the plan.

**What was wrong in the first version, said plainly.** The plan gave a reason for letting "-free" pass: the claim is in the first half, and the first half is read like any other word. That holds only if the first half is on the list. "Forever" is not. The item also said every word of the old pattern was still banned; it was not, after a hyphen. The plan's sentence is replaced. The ticked item keeps its sentence and has a dated line under it.

**Trade-offs.** The list is longer: 52 words where there were 41, and nine harmless lines fail by decision where there were four ("Client-side only.", "Patience pays off.", a shell prompt `$`). A typed command on the end card would trip on its prompt; the plan says that this decision is reopened then. "Cost-free." now trips twice. Nothing reads the plan's table against the test; they are held together by three numbers and by a reader (noted on V3.10).

**Debugging step worth keeping.** With the clean-up switched off, "Open  source." with two spaces still failed, only with another word in the message. The pattern allows any number of spaces between the halves, so the clean-up is not what catches it. The no-break space and the no-break hyphen are the cases that need the clean-up, and each has its own line.

**Files:** `saas-video/PRODUCTION_PLAN.md` (v1.19: section 22, the version line, the "Next gate" row), `saas-video/tests/timeline.test.mjs`, `saas-video/TODO.md`, `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Not touched: `saas-video/src/` (no word of the film changed), the plan check, anything under `.venv/tmp/review/`.

**Checked:**
- `npm run check` passes: 864 plan checks, 13 tests (one extended). pytest 55.
- Seen failing on a copy under `.venv/tmp/builder/` (removed afterwards), 24 ways. Eight with a script line changed, the reviewer's own first: `beat 5 "Scores every issue. Royalty-free." at any frame says "free"`. Sixteen with the pattern or the lists changed, for example the thirteen words taken out: `"Hire yourself out on GitHub." must fail on hire; it trips on nothing`. "Duplicate-free, every hour." as a caption passes, typed with either hyphen.
- The fifteen lines in use pass. Nothing was rendered: no frame can differ.
- Not checked: whether 52 is the right number of words. That is a judgement, and the plan says where it stops and why.

**State:** 24 of 101 video items done. Next in the list: V1.11 (the last wordings, O1 and O2). HEAD is `02fce23`; nothing committed, no history touched. Not yet reviewed by the second agent.

## 2026-11-28, checkout `leadsense-video-lab`: the independent review of V1.20

**Asked:** not asked again. The owner's rule (`PREFERENCES.md`, section 4): a finished item gets its independent review in the same round if the reviewer is free. The `reviewer` had finished the cold read, so it got V1.20 as its next single task. The owner was told before it was sent.

**How:** the reviewer read a frozen copy (`.venv/tmp/review/snapshot-v120/`: the diff, the test before and after, the timing file, plan and list), because the main agent was writing the cold read into the live list at the same time. It ran its mutations on scratch copies and removed them. The brief listed what was already known, so that it would not be reported again.

**Verdict:** right in substance. One *must*, six *like*.

**The *must*.** "free" is allowed straight after a hyphen, so that "Duplicate-free" passes. But then "Forever-free.", "100%-free.", "Subscription-free." and "Royalty-free." pass too, and each says the product costs nothing or may be used freely. The old four-word pattern failed them. So the new test is looser than the old one in this one place, and the plan's reason ("the claim is in the first half") holds only when the first half is a listed word.

**The strongest *like*.** The test checks every word of its list, but it reads the same list the pattern is built from. Thirteen of the 41 words have no example line, and deleting them leaves every test passing.

**The others:** a sum written in words passes ("500 dollars"); spellings that look the same on screen pass ("Public-domain", two spaces, a no-break hyphen, a headline broken at "open-"); more harmless lines fail than the plan names (BSD as an operating system, `$` as a shell prompt), and plan and item disagree on four or five kinds; "every inflection is written out" is not quite true; the word boundary knows ASCII only.

**Checked by the main agent:** rows 1 to 6 reproduced with the pattern taken from the live test file (for example `banned("Royalty-free.")` returns nothing and the old pattern matches; the same thirteen words have no line).

**Decided:**
- One new item, V1.21, for all seven rows, placed right after V1.20, so it is next. Reason: all seven are in one test and one plan section, and the *must* has to be closed before gate G1. The item says to split off rows 3 to 7 if it grows.
- Its starting point for "-free": fail it everywhere, except in compounds written out on a short list. Safe unless allowed. The builder decides in the item (O12) and writes the reason.
- Nothing was fixed in this turn: recording a review is one task, the fix is another.

**Trade-off.** The list grows to 101 items. A note on V1.11 would have kept it at 100, but V1.11 decides wordings, not tests, and a *must* hidden in a note is easy to pass over.

**Files:** `saas-video/TODO.md` (a line under V1.20, the new item V1.21, the table "Independent review of V1.20", counts, log), `saas-video/PRODUCTION_PLAN.md` (v1.18: version line, "Next gate" row, 101 in section 13), `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`.

**Checked:** `npm run check` passes with 856 plan checks and 13 tests; pytest 55. Both agents have stopped; nothing is running.

**State:** 23 of 101 video items done. Next in the list: V1.21, then V1.11, then V1.5 (gate G1). Open *must* verdicts: five (V1.21: one; V1.11: two from the cold read and two from the review of V1.14). HEAD is `02fce23`; nothing committed, no history touched.

---

## 2026-11-28, checkout `leadsense-video-lab`: set-up, and V1.15, the cold read of the film's words

**Asked:** "setup the environment and start those tasks". The tasks were the two named the turn before: V1.20 for the `builder` (entry below) and V1.15 for the `reviewer`. Before that the owner had the rules of `PREFERENCES.md` registered; nothing in that file changed.

**Set-up** (a fresh checkout, everything inside the repo): `.venv` built with `python3 -m venv` and `pip` with no cache, `npm ci` in `saas-video/` with its cache and `HOME` under `.venv/tmp`. Baseline before any change: pytest 55 passed; `npm run check` 828 plan checks and 12 tests. The folder `saas-video/out/` did not exist: no cut had been rendered here.

**The two agents.** A new conversation has no agents, so `builder` and `reviewer` were started once, together, each with one task. Still two, no third.

**What changed about V1.15.** The item said that neither agent can read cold, because both knew the plan, and settled for a reading "knowing the plan". That was true in the earlier checkouts. Here the `reviewer` was new and had read nothing. So it was given the frames before anything else, and the reading is a cold one after all. The main agent rendered the frames itself, so that the reader had no reason to open a project file.

**Done:**
- Twelve hold frames rendered from the timing file, one for each text the film holds: film frames 70, 165, 236, 350, 445, 530, 650, 766, 938, 1083, 1186, 1310.
- The reader got the first frame alone and wrote three answers before it opened the second. Then eleven frames, one at a time, and twelve questions. The brief held no right answers.
- Its answers were checked against the sheet in the item and written into `saas-video/TODO.md` as a table of 14 rows, each with an owning item.

**Found:**
- Right: what the product does, who it is for, what to do next, what the score is, where it runs, what has to be true for the hourly check, and that nothing alerts you.
- Wrong, 1: "lead" was first read as a sales lead, a possible customer. A job tip came second. It became "an issue" only at "Scores every issue against your stack.", 19 seconds in.
- Wrong, 2: "Finding it is unpaid work." was heard as a promise: "the searching is unpaid, so the thing found must be paid". No banned word is in that line, so the test finished today in V1.20 cannot see it. The plan had already said that such a test cannot catch a claim made in other words; here is the first case.
- Smaller: the label "Comfort score 4 / 5" belongs to nothing in a cut without pictures; "Skips what you've already seen." comes before the viewer knows what is seen; beat 6 says "match" for what beat 5 calls "comfort"; "s1ngh" was read as "singh" for the third time; an address on GitHub made the reader guess "free and open source".

**Decided:**
- Both wrong answers are *must*, owned by V1.11, where the wording is decided (O2). Reason: the item named the first as the misreading to look for, and the second is the claim the film must not make (C9). *Must* here means "decide it with a written reason", not "change the words".
- No word of the film was changed in this item. A cold read reports; V1.11 decides.
- The plan's rows C9 and C13 now carry what the reader took the two lines to mean (plan v1.17).

**Trade-off.** One reader, still frames, read at leisure. It is weaker than a person watching the film once. It is far better than the reading "knowing the plan" that the item had settled for, and it cost one round.

**Not perfectly cold.** The reader said so itself: the folder's path holds "leadsense" and the owner's name, and the working cut prints a small label in the corner of every frame. Noted on V3.8 for the next cold read.

**Files:** `saas-video/TODO.md` (V1.15 ticked with its result, the new table, notes on V1.11, V2.6, V2.11, V3.8 and V10.8, counts, log), `saas-video/PRODUCTION_PLAN.md` (v1.17: version line, "Next gate" row, rows C9 and C13), `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Git-ignored material: `saas-video/out/qa/cold-read-v08/`.

**Checked:** `npm run check` passes with 845 plan checks and 13 tests; pytest 55. Counts agree in the four places (23 of 100).

**State:** 23 of 100 video items done. Next in the list: V1.11, then V1.5 (gate G1). HEAD is `02fce23`; nothing committed, no history touched.

---

## 2026-11-28, checkout `leadsense-video-lab`: V1.20, what the test of banned words guards

**Asked:** item V1.20 of the video list, and only that one, done by the `builder` while the `reviewer` read the still frames for V1.15. One of the video's tests keeps certain words out of the film's lines. The review of V1.12 had found it wrong in both directions: it rejected harmless compounds ("Duplicate-free", "Hands-free") and let through words that make the very claims it was meant to stop ("paying", "bounty", "job", "client", "Opensource", "MIT licensed"). The item asks for the decision first, in the plan, and only then the pattern.

**Looked at:** the old pattern, four words between word boundaries; why each of the eight examples landed on the wrong side (a hyphen counts as a word boundary; "paying" is not "paid"; "Opensource" has no space); the fifteen lines in use and the unused lines kept in the plan; which words the product's own pages use.

**Decided** (the agent's, O12; written into plan section 22 before the test was touched).
1. **What the test is for.** Two claims the plan's list of claims cannot back. That a lead is paid work: the product takes any open issue that holds its search word and cannot know whether anyone pays. That the product is free or under an open licence: the repository has no licence file, and that is the owner's to decide.
2. **What it is not.** It trips on words. It does not judge claims. "Make a living from issues." passes it. The list of claims and the reviews stay the real guard, and the plan says so.
3. **Which words.** Those a freelance developer reads as money, as someone who pays, or as a right to use the product, whatever the writer meant. So "job" fails even if a scheduled job was meant, and "client" even if an HTTP client was: the viewer cannot ask. "Pipeline" left the film for the same reason.
4. **How a word counts,** four ways. 41 whole words, every form written out (pay, pays, paid, paying, and so on). "Free" as a whole word, except straight after a hyphen, where it means "without". The spellings of "open source", and "licence", "license" and "GPL", anywhere, also inside a longer word. Any currency sign.

**Why written-out words and not stems.** A stem is shorter: `pay` would cover every form. It would also fail "payload", and `free` would fail "freelancer", the film's own audience. And "unpaid" is in the script and has to pass. A list of whole words can be read against the plan one word at a time.

**Why "-free" passes.** In "duplicate-free" the word means "without duplicates". What such a compound claims is in its first half, and the first half is read like any other word: "cost-free" fails on "cost".

**Not taken.** Letting "job" and "client" pass because they have a technical sense: those are two of the words the review named. Banning "freelance": it names the viewer. A longer list (salary, wage, contract, reward): a list never ends, and the plan now names the words it leaves out.

**Trade-offs.** Four kinds of harmless line now fail and would have to be reworded: "job" and "client" in their technical sense, "free" as a verb, "cost" said of the viewer's time. They are on the fail list on purpose, so nobody takes them for an accident. "Freelance work" passes although it says more than "freelancer". The test reads the film's script lines only; text inside the drawn interface and the text beside the film are read by hand at the claims check (V9.3).

**The test.** The pattern is built from four short lists in the test file. Two more lists stand beside them: 46 lines that must fail, each with the exact words it trips on, and 17 lines that must pass. A new test holds the pattern to both, and checks that each of the 41 words fails alone and passes inside a longer word. The old test now reports which word a line tripped on.

**Debugging step worth keeping.** With "free" allowed after a hyphen again, the first line to fail was not "Duplicate-free." but "Cost-free.": it tripped on two words where the list says one. The first message did not show that, so the messages now say what a line was expected to trip on and what it did trip on.

**Files:** `saas-video/PRODUCTION_PLAN.md` (v1.16: sections 5 and 22, the version line, the "Next gate" row), `saas-video/tests/timeline.test.mjs`, `saas-video/TODO.md`, `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Not touched: `saas-video/src/` (no word of the film changed), the plan check, the item V1.15, anything under `.venv/tmp/review/`.

**Checked:**
- `npm run check` passes: 837 plan checks, 13 tests (one new, one changed). pytest 55.
- Seen failing on a copy under `.venv/tmp/builder/` (removed afterwards), thirteen ways. Six with a script line changed, for example `beat 6 "Best paying matches first." at any frame says "paying"`. Seven with the pattern changed, for example the old pattern put back: `"Your next job is already on GitHub." must fail on job; it trips on nothing`. A caption reading "Duplicate-free, every hour." passes, as it should.
- The fifteen lines in use pass. Nothing was rendered: no frame can differ.
- Not checked: whether the list is the right size. A reviewer will find words that pass; the plan names eight of them and says why the list stops.

**State:** 22 of 100 video items done. Next in the list: V1.15 (the cold read; the reviewer is on it). HEAD is `02fce23`; nothing committed, no history touched. Not yet reviewed by the second agent.

## 2026-11-28, checkout `leadsense-video-next`: the task assignment is the agent's

**Asked:** "you can decide the task assignment". Before it: "lets leave it for later", and a check that nothing runs in the background (nothing did: no task, no routine, both agents stopped).

**Read as:** a delegation. Which item goes to which agent, and in what order, is now decided by the main agent and announced before each round. It is not read as an order to start; the last word on the work was "leave it for later".

**Decided with it.** The one assignment that waited for the owner: who reads the words cold (V1.15). Both agents know the plan and a third agent is ruled out. The `reviewer` reads, from the hold frames alone, the first frame before the rest, and the result is marked as a reading by someone who knows the plan. Weaker than a cold read, and said so in the record; a reading by a person stays welcome and does not block the gate.

**Order of the next rounds.** Builder V1.20 (the test of banned words) while the reviewer reads (V1.15: neither touches the other's files, and V1.20 changes no word). Then builder V1.11 (needs the answer of V1.15) while the reviewer checks V1.20. Then the review of V1.11, then the gate, V1.5.

**Files.** `PREFERENCES.md` (section 4), `saas-video/TODO.md` (a note on V1.15, a log row). No code. `npm run check` passes (828 plan checks, 12 tests). Nothing started, nothing running, nothing committed.

## 2026-11-28, checkout `leadsense-video-next`: `PREFERENCES.md`, the owner's rules in one file

**Asked:** "have u made prefrences.md? if not then make it it should have all the prefrences and rules i told you". There was none in this repository; the rules lived in the agent's notes and in the three root documents.

**Done:** `PREFERENCES.md` at the repo root, eleven sections: replies, staying inside the repo, size of a task, agents, history, nothing looked up online about AI models or benchmarks, tests, security first, living documents, plans and decisions, background work. Each rule has its date and, where the owner's words left room, the reading that is applied.

**Decided.** Working rules only, nothing personal: the repository is shared. One rule is a reading and marked as one: a finished item is reviewed in the same round, from "then whats stopping? review it". The file is updated in the same turn a rule is given or changed.

**Found on the way.** One standing rule had not been followed in this checkout: every reply ends with a short "Next" section. It is followed from this turn on.

**State.** No code, plan or list changed. The file is new and uncommitted, like the ten changed files; HEAD is still `0a46322`. Nothing running.

## 2026-11-28, checkout `leadsense-video-next`: V1.14 reviewed

**Asked:** "then whats stopping? review it". Nothing had been stopping it: the turn before was asked for V1.14 only, so the review of it waited to be asked for. Only the reviewer worked this time; the builder got no new item.

**How it was set up.** Nobody else was writing, so the reviewer read everything live and could run `npm run check` itself. The frozen copy from before the item (`.venv/tmp/review/snapshot2/`) was its "before". Its own measurements and mutations went under `.venv/tmp/review/work3/`.

**The review of V1.14.** Done and right in substance: the new last headline is true of the code, the four places that hold its numbers agree, and the reviewer compared all 1350 frames itself and came to the same 134 as the builder and the main agent. Two small *must* and seven *like*.
- *Must:* the claim's row says what the sentence leaves unsaid about "your own machine" and names GitHub as the one outside host. The dashboard also loads its styling script from a CDN and its fonts from Google on every visit. The sentence stays true; the row was incomplete.
- *Must:* "the tagline is shown twice in the film" counts the words-only cut. The dark block of beat 6 shows it a third time.
- *Like, strong:* the headline's six words rise 1.6 frames apart, because the timing file divides the entrance by the number of words. The plan says 3 frames apart. At the plan's step the headline is six frames short of the reading rule.

**Decided.** No new item. The two *must* are text in the plan and sit on V1.11, which confirms the words before the gate and now may not confirm the last headline before both are corrected. The stagger is a question of frames, not of words: it sits on V3.3 (timing review, before the timing lock) with V4.2 (the component that owns the rule).

**Trade-off.** The stagger could have been made an item before gate G1, since the reading rule is what a script lock rests on. Against that: G1 locks the words, and the words pass at the frames they have in the cut; what is in doubt is which of two rules the entrance follows, and that is decided once for every headline, not for this one.

**Verified after recording:** `npm run check` passes (828 plan checks, 12 tests); pytest 55. No file under `src/`, `tests/` or `scripts/` changed in this turn. HEAD is still `0a46322`; nothing committed, no history touched. Both agents have stopped.

## 2026-11-28, checkout `leadsense-video-next`: seventh round, V1.19 reviewed

**Asked:** "continue on that next item, v1.14". The builder took V1.14 (entry below); the reviewer, the same agent as before, checked V1.19.

**How the two were kept apart.** V1.14 changes the plan, the list, the timing file and the tests, and renders. So the reviewer got a second frozen copy (`.venv/tmp/review/snapshot2/`, plan v1.14 with the timing file and the tests) and was told to run nothing in the live folder. The first copy stayed as the "before": a `diff` of the two is the item.

**The review of V1.19.** Done and right, no *must*: no trace of the chart left, C15 true of the page, O8 right without Q13, records whole. Eight *like*. Two matter for the decision itself:
- The outline is ink, and the left side of the film's dashboard is the page's ink sidebar. That side of the line is ink on ink. The builder had thrown out another candidate for exactly this reason and did not hold the winner against it.
- The storyboard row 0 to 24 says the line runs around the row, draws the window's outline and does not move with the camera, while the camera pulls back. That is two rectangles and cannot be built as written.

**Decided.** V1.19 stays ticked. Nothing is built, so neither point can be seen yet; the place to see them is the style frame of the dashboard (V2.10), and its note now says that a "no" there sends the line's object back to a new item. The unbuildable row goes to V5.8 with the instruction to decide in the plan first. No new item: each finding sits on the item that opens the same lines.

**Trade-off.** A decision whose strongest objection can only be judged on a picture could have been reopened now. That would have been a second design round on paper, with the same blind spot. Waiting for the still costs nothing before G2, and gate G1 is about the words.

**Checked by the main agent, V1.14:** `npm run check` passes; pytest 55; all 1350 frames of v0.7 and v0.8 compared again byte for byte: 134 differ, the first 1140, the last 1274, all in beat 7; the sheet of beat 7 looked at (no empty frame, no overlap, the address complete from 1270). Row C21 read against `app/core/config.py` and the page.

**Verified after recording:** `npm run check` passes (805 plan checks, 12 tests); pytest 55. HEAD is still `0a46322`; nothing committed, no history touched. Both agents have stopped.

## 2026-11-28, checkout `leadsense-video-next`: V1.14, the last headline and the end card

**Asked:** item V1.14 of the video list, and only that one. Three decisions about the last seven seconds of the film, the agent's under O12: what the first frames of the last scene say (the tagline for a third time, or a fact the viewer is missing); whether the end card gets a verb above the address; whether the address needs longer than its 75 frames. Three small corrections in the plan ride along. The test of banned words is split off unless it is a few lines.

**Looked at:** the seven rows of the first review that touch the end of the film; what it takes to run the product, read in the code and not the README (`app/core/config.py`, `app/main.py`, `frontend/index.html` line 216; no account, no deploy file, no licence file); eleven candidate headlines against the plan's rules for words and the frames the scene has; three ways to break the chosen one, measured on one image; three ways to get from the dashboard scene into the last one.

**Decided.**
1. **The last headline is a fact: "It runs on your own machine."** Until now it was the tagline, "Keep your opportunity radar on.", shown for the third time. Two reviewers called that a wasted slot, and a cold reader asked first of all where the thing runs. The sentence is true today: there is no hosted LeadSense, you start it yourself. It is in the plan's list of claims as C21, with files and lines. It has the product as its subject, like the five captions before it, so it reads as the last fact and not as a slogan. It sits on two rows at full headline size, broken before the preposition.
2. **No verb on the end card.** "Get it on GitHub" was the candidate. The repository has no licence file, so "get it" would promise a right it does not grant; adding a licence is the owner's. The card would also hold four things where a reader found three crowded. The film still says what to do: the headline says what there is to do with the product, then the address is typed in.
3. **The address stands 80 frames, not 75.** The new headline is shorter than the old one and frees six frames; five go to the address. The scene keeps its 210 frames and the film its 45 seconds.

**The tagline now.** It is the brand's line under the name, in the reveal and on the end card: about 6.7 seconds on screen where it had 9.5. It is never a headline.

**Not taken, and why.** "Run it on your own machine.": an order presumes a right the repository does not grant. "It only checks while you run it.": true, but it names the limit and not the place, and ends the film on "only". "It checks while your machine is on.": not true, the process has to run. "Your leads stay on your machine.": true, silent on what it takes. Anything with "open source" or "free": no licence file.

**The join with the scene before.** The dashboard's dark block carried its sentence, the tagline, into the last scene, where it became the headline. It cannot become another sentence. Now the block alone survives: it grows into the dark background, its sentence fades while it grows, and the new headline's first word is there on the first frame. Two other ways were weighed and written into the plan.

**Trade-offs.** The film ends on a plain fact where it had the brand's line large: drier, less of a flourish. The join follows a field of colour, which is a weaker thing to follow than a sentence. "Your own machine" does not say that Python, a migration and two local servers are needed, or that it checks only while it runs; the text beside the film has to say that (V10.8). The end card still has no word that says what to do, by decision.

**Split off:** the test of banned words became V1.20. It needs a decision on what the test guards and a list of words on both sides. 100 video items now.

**Rode along:** two rows of the research table and one line of the quality checks in the plan still spoke of things that are gone (the old hook under "Today", a panel, a button press).

**Files:** `saas-video/PRODUCTION_PLAN.md` (v1.15), `saas-video/TODO.md`, `saas-video/src/timeline.ts`, `saas-video/src/qa/HeadlineBreaks.tsx`, `saas-video/tests/timeline.test.mjs`, `saas-video/HOW_TO_PLAY.md`, `saas-video/README.md` (the cut's file name), `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`.

**Checked:**
- `npm run check` passes: 793 plan checks, 12 tests (one new, two extended). pytest 55.
- Every new or changed test was seen failing on a copy, twelve ways; the plan check was seen failing five ways on the new rows.
- All 1350 frames of the old cut and the new one were rendered and compared byte for byte. 134 differ, film frames 1140 to 1237 and 1239 to 1274, all in the last scene. Looked at: the scene every fifth frame, the hand-over frame by frame, the first, a middle and the last frame at full size. No empty frame; the headline fades in even steps; the lock-up arrives on the next frame.
- Not checked: how the new ending feels at speed, and whether a fresh viewer reads "your own machine" as intended. That is the cold read (V1.15).

**State:** 21 of 100 video items done. Review cut: `saas-video/out/leadsense-text-animatic-v0.8.mp4` (git-ignored). Next in the list: V1.20. HEAD is `0a46322`; nothing committed. Not yet reviewed by the second agent.

## 2026-11-28, checkout `leadsense-video-next`: sixth round, V1.18 reviewed

**Asked:** start the two agents, never more than two, the same two for all later work, one task each; split what grows too large; nothing about AI models or benchmarks looked up online; history never changed.

**Set up first.** This checkout was fresh (`0a46322`, pulled the same hour): no `.venv`, no `node_modules`, no renders. Built both inside the repo with the commands of the walkthrough, section 8. Before any agent started: pytest 55, `npm run check` 713 plan checks and 11 tests.

**Who did what.** `builder`: V1.19 (entry below). `reviewer`: V1.18, the only finished item nobody had checked. The two worked at the same time, so the reviewer read plan, list and check script from a frozen copy (`.venv/tmp/review/snapshot1/`) and the product's code live. It was told not to read this journal or the walkthrough.

**The review of V1.18.** Done and right in substance: all six decisions and row C20 hold against the code, O8 agreed with the register both ways, beat 6 still adds up to 330 frames. Not clean: two small *must* and seven *like*.
- *Must:* plan 16 still lists the button press among the things the product does on screen. The item corrected that sentence in plan 3 and missed its twin.
- *Must:* the plan check sees a wait only when it is written "Waits for" with a capital. The register itself writes "waits for" in row C2. So the hole V1.18 said it closed (a row waiting for B1 again) is open in lower case.
- *Like, strong:* the user chip and the "Sign out" button are fixed parts of the page with nothing behind them, like the badges that were dropped, and are still to be drawn.
- *Like:* "High matches 9" against six rows that only close up after the filter; the check finds a dropped picture only by its exact label and only in the storyboard; O8 is checked one way; the caption sits under the block's sentence at stop D.

**Checked by the main agent.** Rows 1, 2, 3, 7 and 9 read in the live files after the builder had stopped (plan v1.14, the check script, `frontend/index.html`, `src/timeline.ts`): all true. Rows 4 to 8 rest on the reviewer's own runs, kept under `.venv/tmp/review/work/`.

**Decided.** No new item. Each finding is a note on the item that opens the same lines anyway: the two leftovers in the plan on V1.14, the next item; the check's four holes on V3.10; the chip on V2.7; the filter on V1.11; stop D on V3.5. The lower-case hole is a *must* and still waits until V3.10: today's plan is right (read), the hole only matters when somebody changes a row, and V3.10 is the item that rewrites this part of the check.

**Trade-off.** The reviewer proposed that the builder correct rows 1 and 2 "in passing" inside V1.19. The review ended after the builder; and an item that picks up other items' leftovers stops being one item. Cost: two wrong half-sentences stay in the plan until V1.14.

**Verified after recording:** `npm run check` passes (763 plan checks, 11 tests); pytest 55; no file under `src/`, `tests/` or `scripts/` changed in this round. HEAD is still `0a46322`; nothing committed, no history touched. Both agents have stopped.

## 2026-11-28, checkout `leadsense-video-next`: V1.19, what the film's line draws over the dashboard

**Asked:** item V1.19 of the video list, and only that one. The film has one line that runs through every scene and has a new job in each. Over the dashboard (beat 6) it was to draw the chart, as "the signal, collected". The page draws that chart from sixteen fixed numbers (product item Q13), so V1.18 ruled that it cannot stay. Open: what the line draws instead, what the card shows where the chart was, whether the colour "chart blue" is still needed, and whether the film still waits for Q13. A design decision, so the agent's (O12). Plan first; no source code, because nothing of beat 6 is built.

**Looked at:** the real page, part by part (`frontend/index.html`): the chart and its four day labels; the ink shell with the white panel inside it; the logo in the sidebar; the hairline rules of the table; the dark block with two rings in its corner. Product items Q13 and B3. What the line is in the other six beats, the two hand-offs around beat 6, and the reading-time table.

**Decided:** the line draws the **outline of the dashboard window**. In the first 24 frames of the beat it comes out of the score pill of the first row, where the gauge folded away at the end of beat 5, runs once around the row, and the dashboard fills in behind it. It then stays as the window's edge until the dark block covers it. The chart is out of the film.

**Why.** The decision had to meet five things, in this order: the object is real today or plainly the film's own drawing; the line still means something that fits "signal in the noise"; no frame number moves; the hand-off into beat 7 holds; the film waits for as few product fixes as it can.
- The window's outline is the film's own drawing, like the gauge. Nobody takes it for something the product does, and it waits for nothing. Its colour, ink, is the colour of the page's own shell.
- It gives the line a meaning the idea was missing. In the first two beats the line ran through the noise and held nothing. Here it closes around what was found, and the noise stays outside. The caption says the same in the same second: "Every lead in one dashboard."
- The line leaves from the place it went into at the end of beat 5, so the eye can follow it across the cut.
- The storyboard row 0 to 24 already said "the dashboard window forms around it". Nothing is re-timed.

**Why the others lost.** Seven were weighed: the five on the item and two found while reading the page.
- Keep the chart and wait for Q13: not real today, and Q13 can be closed by removing the chart, so the wait promises nothing.
- The rules the table rows sit on: six lines at once in the busiest second of the beat; and a ruled list says "in order", which is the claim that still waits (C11).
- A rule under "Total opportunities": a flat line is the film's own sign for "no signal"; growing with the number it becomes a progress bar the card does not have.
- The edge of the dark block: 280 frames of the longest beat without the line, and ink on ink cannot be seen.
- The pulse in the sidebar's logo (found on the page): real today, but it is already the line's object in beats 3 and 7, so the line would get no new job.
- The rule under the table's head, with titles at rest beneath it (found on the page): a good answer to beat 1, but the page's rule is a hairline, and at 6 px the film would redraw the product's table.

**With it.** The first card shows "Total opportunities" and the number, nothing else. Not taken: the page's chart without the line (a curve over "MON" to "SUN" is read as leads per day, whoever draws it), and something new in its place (an invented part inside a real card). The colour "chart blue" is gone; the line has two colours. Claim C15 is marked "not shown". No row of the register waits for Q13 any more, so Q13 left O8, as B1 did; B3 stays for "Best matches first." The film now waits for five product items: B5, Q6, B10, Q7, B3.

**Trade-offs.** After 24 frames the line is at rest: a frame, not an action. The stat cards, where the music opens up, have the counting numbers alone. The gesture is close to the ring of beat 4, a line closing around a thing. A 6 px ink edge is heavier than anything on the page. The first card has an empty lower half. Each of these is written on the item that will judge it (V2.10, V2.16, V3.5, V5.8).

**The check.** Not changed. The claims checks from V1.17 and V1.18 already hold this decision; they were seen failing seven ways on a copy (the chart's meaning or its day labels back in the storyboard, C15 waiting for Q13 again, C15 without a mark or without a quoted text, the item unticked). One direction is not held, tried and seen passing: Q13 written back into O8 while no row waits for it. That was read by hand.

**Files:** `saas-video/PRODUCTION_PLAN.md` (v1.14: sections 4, 6, 7.2, 7.5, 7.6, 9, 17, 18), `saas-video/TODO.md` (item ticked, decision log, log, O8, V11.1, row 3 of the claims table, notes on nine items), `TODO_CHECKLIST.md`, this journal, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Nothing under `saas-video/src`, `saas-video/tests` or `saas-video/scripts`.

**Checked:** `npm run check` passes (748 plan checks, 11 tests); pytest 55. Nothing rendered: no picture exists yet, the cut stays v0.7. The scratch copy under `.venv/tmp/builder/` is removed.

**State:** 20 of 99 video items done. Next in the list: V1.14. HEAD is `0a46322`; nothing committed. Not yet reviewed by the second agent.

## 2026-11-28, checkout `leadsense-video-work`: fifth round, V1.17 reviewed, a brief corrected in flight

**Asked:** "continue". The builder took V1.18 (entry below); the reviewer checked V1.17, the correction of the register that its own claims check had asked for.

**The review of V1.17.** Done and right; no mark of the 19 rows to change. It also checked the builder's three corrections to its own earlier report and agreed with all three. Two small *must* in the text around the rows: the publish decision O8 tied two product items (Q7, B3) to pictures, although two captions wait for them whatever happens to the pictures; and the "Your stack" panel was said to be covered by a product item that does not build such a screen.

**A fault in my own brief.** The first of those was also in my brief for V1.18: "an item whose picture is gone leaves O8's list". The review finished while the builder was still working, so the correction was sent to the builder at once instead of waiting for the end of the round (checked first in the frozen plan: C4 waits for Q7, C11 for B3). The builder applied it inside V1.18: an item stays in O8 while any row of the register, text or picture, waits for it.

**Trade-off.** The rule so far was: findings are written into the list by the main agent after the builder has stopped, so that only one hand writes. Sending a finding into a running item breaks the calm of that rule, and was right here because the finding was about the very lines the builder was editing; waiting would have meant a second item to undo them.

**Recorded:** a table under V1 (seven rows; four closed by V1.18, three as notes on V1.19, V3.10, V1.15 and V9.3).

**Verified, V1.18:** `npm run check` passes (711 plan checks, 11 tests); pytest 55; no file under `src/` or `tests/` changed in this round; the O8 line names B5, Q6, B10, Q7, B3 and Q13; the chart is its own item, V1.19, with candidates and none chosen. HEAD is still `7a99bfd`; nothing committed.

## 2026-11-28, checkout `leadsense-video-work`: V1.18, six pictures the product does not back

**Asked:** item V1.18 of the video list, and only that one. Six pictures of the planned film show the product doing things it does not do today (rows C14 to C19 of the claims register). For each: keep it and name the product fix it waits for, change it to what the product does, or drop it. A design decision, so the agent's (O12), with reasons in the decision log. Plan first; no source code, because none of these pictures is built.

**The aim behind the six.** The film should wait for as few product fixes as it can without losing what it is about. Every picture kept as "not yet" is one more thing to fix before publishing.

**The decisions.**
- The cursor presses "Force sync now": **dropped.** The button fails today (B1). It also argues against the film: beat 4 says the product checks by itself, and a hand pressing "sync" says the opposite. Before removing it, what hung on it was checked: one sound cue (gone, thirteen now); the ten frames 300 to 310 (now a hold on the dark block's sentence); the hand-off into beat 7 (needs the block and its sentence, not the button). No frame number moved.
- The "Live sync" dot blinks: **dropped, with its badge.** Showing the badge still, as the page has it, would have cost nothing to build. But the two words say the page keeps itself up to date, and it does not. And the owner's fix for it (Q13) may remove the badge; left out, the film is right either way.
- The panel "Your stack": **changed.** The levels are real; the screen is not, and no product item promises one. It becomes the film's own diagram, like the gauge: five rows of name and dots on the canvas, no window, no title, nothing to press. No title, because the title is what makes it a screen and the caption below already says "your stack".
- The pill is green at 4: **kept, waits for B5.** The 4 out of 5 waits for B5 already; the page's own "High matches" card counts from 4.
- The values on the cards: **kept, wait for Q6, B10, B5.** Each was held against how the page counts its card. 3.1 is reachable: 24 whole scores adding up to 74 or 75. A test will recompute the cards from the sample list when it is built.
- The line draws the chart: **cannot stay as "the signal, collected"**, because the chart is sixteen fixed numbers. What the line draws instead is a design task of its own: new item **V1.19**, with five candidates and no choice yet.

**A correction from the main agent, mid-item.** From the review of V1.17: a product item must not leave O8 just because a picture goes. Q7 is needed by the words "your stack" and B3 by "Best matches first.", whatever happens to the pictures. The rule now written under O8: an item is on the list for as long as any row, text or picture, waits for it. Only B1 left.

**Found on the way.** The page has three more fixed texts that say what the product is meant to do: the "Engine active" badge, a paragraph in the dark block, a line under the table's heading. Nobody had listed them. The film's dashboard does not draw them: new row C20.

**A hole closed in the check.** The first wording of O8 said "B1 left this list". The check looks for an item's name in that text, so a row waiting for B1 again would have passed. The sentence now stands under the O8 line, not in it. Found by trying the mutation, not by reading.

**The check, extended.** A new mark, "not shown", for a picture taken out: its row stays, waits for nothing, and no text it quotes may be in the storyboard. Seen failing eight ways in a copy, then removed.

**Files.** `saas-video/PRODUCTION_PLAN.md` (v1.13: sections 3, 4, 6, 7.2, 7.5, 7.6, 9, 11, 13, 17, 18, 22, header), `saas-video/TODO.md`, `saas-video/scripts/check-plan.mjs`, the three root documents. No source of the film, no test, nothing rendered: the cut stays v0.7.

**Checked.** `npm run check` passes: 711 plan checks, 11 tests. pytest 55 pass.

**Handed on, no word changed.** To V1.14: that it runs on the viewer's machine and only while it runs, that nothing notifies, that the levels are set in the code. To V1.11: "your stack" and "Best matches first."

**State.** 19 of 99 video items done. Next in the list: V1.19. Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-work`: fourth round, V1.16 reviewed

**Asked:** "continue". The builder took V1.17 (entry below); the reviewer checked V1.16, the fix for its own two findings.

**How the two were kept apart.** V1.17 changes the plan, the list and the plan check, and no source. So the reviewer read the code, the tests and the frames live, and the documents from a frozen copy (plan v1.11). It ran `npm test` but not `npm run check`, which reads the plan.

**The review of V1.16.** Done and right, no *must*. It measured the strength of every leaving line on every exit frame in the lossless frames (even steps; last drawn frames at 12.5, 11.7, 10.8 and 5.9%), compared all 1350 frames with v0.6 (194 differ, all inside an entrance or an exit; holds and swaps byte for byte the same) and put sixteen changes into a copy of the timing file, each of which turned a test red. Six *like* findings, among them: with an even fade the upward travel of an exit is hardly seen any more, and no test would notice if it were removed; the test of "even steps" only bounds the largest step.

**Confirmed by the main agent:** film frames 1244 and 1245 are the same picture (row 4); the text of the even-steps test (row 2); the fade in place on a sheet of frames 262 to 269 (row 1). Recorded as a table under V1 with notes on V4.2, V3.9 and V5.12. No new item: each finding belongs to work that is already listed.

**Also verified, V1.17:** `npm run check` passes with 662 plan checks (the check now has a part for claims) and 11 tests; pytest 55. The register has 19 rows and the O8 line names B1, B5, Q6, B10 and, while their pictures stay, Q13, B3 and Q7. HEAD is still `7a99bfd`; nothing committed.

## 2026-11-28, checkout `leadsense-video-work`: V1.17, the claims register says what is true today

**Asked:** item V1.17 of the video list, and only that one. A correction, not a design decision: make the video plan's claims register (section 6) say what the product does today, complete the text of decision O8 and of one risk row. No word, storyboard row or picture of the film was to change.

**Why it was needed.** The reviewer had followed the product's code instead of its README and found the register too kind in two rows and silent about nine things on screen. Its report was the starting point, not the source: every fact written into the plan was read in the code first.

**What the product does today, read line by line.**
- The hourly check sends one request: the ten newest open issues that hold one fixed word, `fastapi` (`app/services/automation.py` line 13, `app/services/github.py` lines 23 to 29). No token.
- Each stored issue gets the stack of that word and nothing else (`github.py` line 48), and its score is the sum of the levels for that stack (`app/services/scorer.py`). So every stored lead is `fastapi`, 4.
- The "Force sync now" route builds a lead with `score=`; the table's field is `comfort_score` (`app/api/leads.py` line 54). It fails on every new issue.
- The chart is sixteen numbers written into the page. "Live sync" is fixed text. The pill is green from 7; a 4 is amber.
- Run offline with the repository's Python, no server, no network: the `TypeError` of the route's line; 4 for `fastapi`, 13 for the film's three techs; the first check is 60 minutes after start.

**The register now: nineteen rows.** 6 yes (four with their condition), 3 partly, 7 not yet, 2 about the viewer's world, 1 the owner's to confirm.
- Re-marked: C4 "partly" to "not yet"; C6 "yes" to "partly".
- Conditions: C1 (open when found), C2 (while the process runs on the viewer's machine; first check after an hour; ten results, one word), C3 ("seen" means stored), C10 (every stored lead, not every match).
- New: "Best matches first." (not yet); "It's buried." and "Finding it is unpaid work." (about the viewer, not the product); six pictures: the button pressed, the chart drawn, the "Your stack" panel, the "Live sync" dot, the pill green at 4, the values on the cards.

**The sentence that mattered most.** Fixing B5 alone changes nothing a viewer can see: the average of one level is that level, so every score is still 4. The film's beats 5 and 6 need Q6, B10 and B5 together. The note under the table says so and lists which row waits for which item.

**O8 and the risk row.** Both named B5 alone. They now name B1, B5, Q6, B10, and Q13, B3, Q7 for as long as their pictures stay. The decision is the owner's and stays open; only its text is complete. The video item that asks the owner to confirm O8 before publishing (V11.1) quotes the new text.

**Where the report said more than the code.** Three places, written on the item: the request does have a time limit (the library's default, five minutes); "can only read fastapi" and "every lead scores 4" hold for leads stored by the hourly check, not for a lead posted by hand; "the same time for every lead" holds within one run of the server. None changes a verdict. Could not be confirmed by anyone here: whatever depends on GitHub's side.

**A check added.** The nine missing rows had passed 569 checks, because nothing compared the register with the texts on screen. The plan check now holds: rows numbered without a gap; every text of the reading-time table quoted in a claim; one mark per row; "partly" and "not yet" name what they wait for; O8 names every such item, in the plan and in the list. Seen failing six ways in a copy, then removed. What it cannot hold is written down too: whether a row is true, and whether a picture has a row.

**Files.** `saas-video/PRODUCTION_PLAN.md` (v1.12: sections 6, 17, 18, one row of 22, header), `saas-video/TODO.md`, `saas-video/scripts/check-plan.mjs`, the three root documents. No source of the film, no test, nothing rendered: the cut stays v0.7.

**Checked.** `npm run check` passes: 662 plan checks, 11 tests. pytest 55 pass.

**Not done here, by scope.** No word changed ("Best matches first.", "your stack": V1.11, V1.14). No picture kept, changed or dropped: V1.18.

**State.** 18 of 98 video items done. Next in the list: V1.18. Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-work`: the film's claims checked against the code

**Asked:** "continue". The builder took V1.16 (entry below). The reviewer had no finished item left to check, so it got the check the script lock needs most: is every statement of the film true of the product today?

**Why now.** The register of claims (plan 6) was written by the same hands as the words. Two claims had already been wrong once ("gig"; a filter called an order). After gate G1 the words are locked, and after V2 the pictures are drawn; a false claim found later costs a revision of both.

**How.** Frozen copy of the plan, the list and the timing file (the builder was editing plan 8 and the timing file). The product read live, since nobody changes it. The brief said: follow the code path, do not trust the README; do not start the server or call GitHub; mark what depends on GitHub as not checked. The reviewer wrote five offline probes with the product's own fixtures.

**Found.** Eight of ten claims true as worded. Three *must*:
- The film shows the cursor pressing "Force sync now". That route fails on every new issue (`score=` passed to a model whose field is `comfort_score`; product item B1). The register said "Yes".
- "Scores every issue against your stack" was marked "partly". Today every synced lead gets the stack `["fastapi"]` and the score 4. Decision O8 says "publish after B5"; B5 alone leaves every score at 4.
- The chart that the film's line draws at the end of beat 6 is sixteen fixed numbers.
Seven *like*: conditions the words leave out (the process must run on the viewer's machine; ten results per check; "seen" means stored), and pictures that do not match the page (the "Your stack" panel, the blinking dot, green at 4, card values).

**Confirmed by the main agent:** the lines in `app/api/leads.py`, `app/services/automation.py`, `app/services/github.py` and `frontend/index.html` for rows 1, 2, 3, 6 and the pill colours. Not read again: the scheduler's first run, the sort order, the skills table.

**Decision: two items, not one.** V1.17 makes the register true (plan 6 only, no word of the script changes): a mechanical job with a clear end. V1.18 decides picture by picture what the film may show: a design job, and for the chart possibly a new closing picture for beat 6. Mixing them would hide the design decision inside a correction. Both are before the gate, and V1.14 (the last headline) comes after them so that it works on a true register.

**What stays the owner's.** O8, publishing. Its text now needs more product items than B5. V1.17 completes the text; it does not answer it. The product faults themselves (B1, B5, Q6, B10, Q13, B3, Q7) are in the root checklist already and are not video work.

**Also verified, V1.16:** `npm run check` (553 plan checks, 11 tests) and pytest (55) pass; sheets of film frames 1224 to 1235 and 262 to 273 show the headline fading out in even steps and the lock-up on frame 1228, where the frame was empty before. HEAD is still `7a99bfd`; nothing committed.

## 2026-11-28, checkout `leadsense-video-work`: V1.16, exits that pop and one empty frame

**Asked:** item V1.16 of the video list, and only that one: two faults the bug hunt found on screen in the words-only cut.

**Fault 1: a line that leaves pops.** A leaving line faded on the `exit` curve from its `until` frame to its `gone` frame, and from `gone` on nothing is drawn. That curve keeps most of its change for the last step, and the last step was the one never drawn. So the last frame a viewer saw still had the line at 58% (headlines), about 50% (captions, the label) or 29% (the last caption of beat 6). Then nothing.

**Fault 2: one empty frame in beat 7.** A line that fades in was at zero strength on its `enter` frame. The headline's `gone` and the lock-up's `enter` are the same frame, so that frame had neither. The same shift made every fading line arrive one frame later than the storyboard says.

**One cause under both.** Nobody had written down what the four frame numbers of a line mean. The code read `enter` as "the curve starts here" (so: nothing yet) and `gone` as "nothing from here" (so: the curve's end is never seen). Each reading is defensible; together they lose a frame at one end and hide a step at the other.

**Decision (the agent's, video decision O12).**
- `enter` is the first frame with something to see. `gone` is the first frame with nothing. `readable` is the first frame complete and at rest; `until` the last frame at rest.
- An entrance curve is therefore anchored one frame before `enter`; an exit curve ends on `gone`.
- A line that leaves keeps the `exit` curve for its travel and fades in even steps.

**Why even steps.** The fault was a big last step. The smallest possible biggest step is the even one: an eighth on an 8-frame exit. A soft curve has a small last step but takes a quarter in the middle.

**Why not "end the exit one frame early".** It only moves the pop one frame earlier, and with an entrance still invisible on its first frame beat 7 would have had two empty frames. The brief warned of this trap; the chosen rule does not meet it, because the exit still ends on `gone` and the entrance shows on `enter`.

**Why entrances keep their fast curve.** A quick start is what an entrance is for. The fault there was the frame, not the shape.

**Measured on the rendered frames, last frame drawn, before and after.** Headlines 58% then 13%. Second caption of beat 4: 54% then 11%. Caption and label of beat 5: 50% then 11%. Last caption of beat 6: 29% then 6%.

**Beat 7.** Film frame 1227: headline at 13%. 1228: wordmark and tagline at 46% (was empty). 1229: both at 72%. The first frame of the beat, 1140, had no words either; it now shows the first word.

**Done, plan first.** Video plan v1.11 (sections 8.3, 8.4, 8.5, 16, 22, header). Video list: decision log, V1.16 ticked with its result, rows 5 and 6 of the bug hunt closed. Code: `saas-video/src/timeline.ts` (the fade, one anchor for every entrance, and two small functions for rising words and typed characters, moved out of the component so they can be tested), `saas-video/src/TextAnimatic.tsx` (draws from them), `saas-video/tests/timeline.test.mjs`. Cut name in `saas-video/HOW_TO_PLAY.md` and `saas-video/README.md`.

**Tests.** Three new, 11 in all: a line can be seen on its first frame and is whole on `readable`; no step of an exit is bigger than an eighth; beat 7 has no frame without words. "Seen" means above a tenth of full strength, not merely "the function returned something". All three were seen failing on a copy with the old behaviour put back; that copy was first shown to equal the committed file at 2527 states.

**A second pass on my own change.** The first version typed the address so that its last character arrived one frame before the plan's frame. No test failed and no hold got shorter, but it broke the definition just written ("`readable` is the first frame complete"). Re-anchored: first character on `enter`, last on `readable`; a test now holds it. It cut the changed frames from 224 to 194.

**Checked.**
- Every frame against the saved frames of v0.6: 1156 of 1350 byte for byte the same. The 194 that differ all lie inside an entrance or an exit, computed from the timing file frame by frame. No hold frame, no swap frame.
- Looked at in full size: 113, 391, 1139, 1227, 1228. One-frame sheets of the last three frames of each exit, of an entrance from the left and one from below, of 1224 to 1232 and of the address's first character.
- `saas-video/out/leadsense-text-animatic-v0.7.mp4`: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264, 11 s to render. Earlier cuts left in place.
- `npm run check` passes: 553 plan checks, 11 tests. pytest 55 pass.

**Not judged.** How the even fade feels at speed: frames only. **Not done here.** The four checks that can lie (V3.9 to V3.12), the logo reveal (V5.3), the words of beat 7 (V1.14).

**State.** 17 of 96 video items done. Next in the list: V1.14. Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-work`: bug hunt across the video

**Asked:** "check for any bugs or errors in the video".

**Who did what.** The builder was idle, so the reviewer read the live files this time. Its brief: defects, not taste; what the routine checks cannot see; reproduce where possible; write only into its own folder. The main agent ran the routine checks at the same time (`npm run check`: 531 plan checks and 8 tests; `npm run check:frames` on `TextAnimatic` and `LeadSensePromo`; pytest 55) and made its own sheets of the beat boundaries. All of those passed, which is the point of what follows.

**Found: ten defects.**
- On screen, small (3). Every exit in the text animatic is cut off at about half strength, because a line is removed on its `gone` frame while the exit curve keeps most of its change for the last step. One empty frame in beat 7 (film 1228) between the headline and the lock-up, because both share local frame 88 and a fading line is invisible on its first frame. In the logo reveal the resting tile jumps 108 px in one frame when the wordmark's box opens.
- Checks that lie (4). The tests pass when lines are never drawn or drawn off the frame. The plan check passes when a reading row contradicts the storyboard. A 25 fps, 54 s film passes all tests. The frame check cannot see an empty frame in the text animatic, because the corner label is on every frame.
- Fragile or stale (3). No colour matrix in the MP4. The contact sheet shows wrong pictures past the end. A comment and two guide lines that are no longer true.

**How each was confirmed.** Rows 5 and 6 on a sheet of film frames 1224 to 1235 and 258 to 292 (the headline at about 58%, then nothing, then the lock-up at 50%). Rows 1 to 4 by reading the test, lines 136 to 141 of the plan check and the `isBlank` function, and by the main agent's own frame check, which said "empty frames: none" for a cut with 100 wordless frames. Row 7 by the curve on the box width in `LogoReveal.tsx`; the jump itself was not measured a second time. Row 8 was not checked again.

**Decision: record, do not fix.** The owner's rule is one task at a time and large tasks split into the list. So the findings became a table and five new items, each small enough for one request: V1.16 (the two faults on screen in the text animatic; placed before V1.14, so it is the next item, because V1.14 changes the same beat) and V3.9 to V3.12 (one per lying check, before gate G3). The rest are notes on the items that will touch those files. Counts: 16 of 96.

**Trade-off.** The four checks could have been one item. Split in four, each has one mutation that must turn it red, which is a clearer "done" than "the checks are better".

**Checked afterwards:** `npm run check` and pytest pass with the new counts; HEAD is still `7a99bfd`; nothing committed.

## 2026-11-28, checkout `leadsense-video-work`: second round of the two agents, V1.12 reviewed

**Asked:** "continue". The same two agents got one task each: `builder` V1.13 (its own entry below), `reviewer` the check of V1.12.

**Frozen copy again.** Before either started: plan v1.9, the list, the timing file, its test, the two guides, the cut v0.5 and its 1350 lossless frames went to `.venv/tmp/review/snapshot-v112/`. The first copy (v1.8, v0.4) stayed as the state before the change, so the reviewer could compare the two without reading a live file.

**The review of V1.12.** Done and right, no *must*. Six *like* findings, each looked up before it was written down (the pattern of the banned-words test, plan line 98, the three "gig" in the root README). Two are strong: "Your next lead" can first be read as a person, and the cold read of V1.15 as written cannot report a first reading because it shows every frame at once. They are a table under V1 in the list, with notes on V1.14, V1.15, V1.11 and V9.3.

**A conflict found, not decided.** V1.15 asks for a fresh subagent that has not seen the plan. The owner's rule is two agents and never more, and both know the plan. That is the owner's rule to keep or to bend, so the item now says it waits for the owner to name the cold reader.

**Checked after both finished:** HEAD is still `7a99bfd`, nothing staged or stashed; `npm run check` passes with 8 tests; pytest 55 passed; v0.4 and v0.5 are untouched and v0.6 exists; frame 900 of v0.6 looked at ("Every lead in one dashboard." on one row).

**Not done:** nothing is committed. V1.13 has not been reviewed yet.

## 2026-11-28, checkout `leadsense-video-work`: V1.13, the caption over the dashboard

**Asked:** item V1.13 of the video list, and only that one. Two parts: the caption "One focused pipeline." (keep it with a reason, or replace it), and four stale wordings in the plan that the review of V1.10 found.

**What the product shows.** Read: `frontend/index.html` and `app/api/leads.py`. The dashboard is one page. `GET /leads/` returns every stored lead, no limit; the page loads them all, counts them in "Total opportunities" and shows eight rows at a time. The words "one focused pipeline" are the dashboard's own: they end the sentence in its dark block, and a section is headed "Pipeline health". So keeping the line had better ground than "one chart card".

**Decision: replaced.** "Every lead in one dashboard."
- It lost anyway because two readers, independently, read "pipeline" as CI/CD and found "focused" empty. The plan itself had to write "(the dashboard)" after the phrase to explain it.
- The new line answers the beat's question, "What do I get?".
- "Lead" is the film's noun since V1.12. What was buried in beat 2 is found here.
- "Dashboard" is the plain name. It names the whole thing, which the camera only shows in parts.
- "Every" is true (new claim C10), and the picture proves it when the total counts to 24.

**Not taken.** "Your best leads, in one place." ("best" twice in a row with the next caption, and not yet true while every row is shown). "Every match in one dashboard." ("match" twice in a row; a third noun). "Every lead in one place." and "All your leads in one place." ("place" names nothing).

**Cost, written down.** Five words where there were three, so the script has 52 words, not 50. The plan now gives the total as the sum of its script table and says why it changed; the number was not allowed to choose the line. "Every" is now in three captions. The caption still stays 188 frames and needs 56; that belongs to the items that judge long captions with the picture under them.

**The four wordings.** Plan 16 and 8.2 said "script line" and "headline or caption" where the rule covers every row of the reading-time table. Plan 22 said the test file has six cases; it now says "six at first" and points to `npm test`, so it cannot go stale again. Plan 5 said the label "Comfort score" keeps the dashboard's wording; the dashboard never shows the word, it is the README's.

**Done, plan first.** Video plan v1.10 (sections 2, 5, 6, 8.2, 9, 16, 22, header). Video list: decision log, V1.13 ticked with its result, rows 7, 14 and 18 of the first review and rows 3 and 4 of the review of V1.10 closed, notes on V1.11 and V3.6. Code: `saas-video/src/timeline.ts`, `saas-video/tests/timeline.test.mjs`. The cut's name in `saas-video/HOW_TO_PLAY.md` and `saas-video/README.md`.

**Tests.** Still 8 cases; three extended: the caption by its words, no line may say "pipeline", a caption is one row (it has to pass through a one-row window in a swap). Seen failing twice in a scratch copy, then removed.

**Checked.**
- Every frame against the saved frames of v0.5: 1138 of 1350 byte for byte the same. The 212 that differ are 831 to 1042: the caption, from its first visible frame until the swap has pushed it out.
- Frames 844 to 1032 are one picture: the hold, 188 frames. The swap's frames did not move.
- Frames 900 and 1039 in full size; one-frame sheets of the entrance and of the swap. The caption spans x 144 to 1259, well inside the margins.
- `saas-video/out/leadsense-text-animatic-v0.6.mp4`: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264, 11 s to render. v0.4 and v0.5 left in place.
- `npm run check` passes: 529 plan checks, 8 tests. pytest 55 pass.

**Found on the way, not changed.** "Best matches first." appears as the cursor sets the filter "Score 4+". A filter leaves the best matches; it does not put them first. The dashboard's order is newest first unless the sort is set to "Highest score". Written onto V1.11, which decides every line word for word.

**Corrected from the brief.** The 50-word total was said to be tested. It is not: only the plan states it.

**State.** 16 of 91 video items done. Next in the list: V1.14. Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-work`: two agents set up, V1.10 reviewed

**Asked:** start two agents and never more than two, reuse them, give each a role and one task at a time; a task that grows too large is split into items of the list; never look up AI models or benchmarks online; never change the history.

**Set up.** This checkout had no `node_modules`, `.venv` or `out/`. Built both inside the repository (`npm ci`, `.venv` with pip and no cache), ran the baseline (`npm run check` 500 plan checks and 7 tests, pytest 55) and rendered the cut v0.4 again from the committed source.

**The two agents.** `builder`: one item of `saas-video/TODO.md` per assignment, the only writer of tracked files, keeps the plan, the list and the three root documents current. `reviewer`: an independent check of one finished item, reads only, writes under the git-ignored `.venv/tmp/review/`. Both were told: one task, stay inside the repository, no git writes of any kind, nothing looked up online, no further agents. First tasks: builder V1.12 (entry below), reviewer V1.10.

**Why the reviewer got a frozen copy.** The two work at the same time. A reviewer that reads `src/` or runs `npm run check` while the builder edits measures half-finished work. So plan, list, timing file, its test and the MP4 were copied to `.venv/tmp/review/snapshot/` before either started, and the builder was told to leave v0.4 alone and give its cut a new number (v0.5).

**The review of V1.10.** Done and right, no *must*. Five *like* findings, each looked at again before it was written down (label timing in `src/timeline.ts`, the plan lines, the dashboard and README for the term "Comfort score", the word count from `LINES`: 40, 46, 47, 50 depending on what is counted). They are a table under V1 in the list, with notes on V1.13, V1.11, V2.6 and V3.3. No item was added and no count changed.

**Checked after both finished:** `git rev-parse HEAD` is still `7a99bfd` and nothing is staged or stashed; `npm run check` passes (plan checks and 8 tests); pytest 55 passed; the v0.4 file is untouched and v0.5 exists.

**Not done:** nothing is committed (decision O10, and the owner's rule on history). V1.12 itself has not been reviewed yet.

## 2026-11-28, checkout `leadsense-video-work`: V1.12, the hook's claim

**Asked:** item V1.12 of the video list, and only that one: the last *must* verdict of the independent review. The film opened with "Your next gig is already on GitHub." Two readers who had not seen each other's notes said it promises paid work that nothing in the film backs up. The design decision is the agent's (video decision O12).

**Truth first.** Read again: `README.md`, `app/services/github.py`, `app/db/models.py`, `frontend/index.html`. The product searches GitHub for `"<keyword>" state:open type:issue` and stores what it finds. It has no way to tell a paid issue from any other. So the claim the hook really made, "paid work for you is among the open issues", had nothing to put in the "source" column of the claims register. Marked honestly it was "not backed". The register only had the weaker claim "opportunities are open issues", which is true and is not what the line said.

**The three ways on the item.**
- (a) Keep the hook, explain it in a later line. Rejected: a later line can say what is scored; it cannot make an issue paid.
- (c) Keep it and write down why it is fair. Rejected: two readers flagged it independently, and the audience is one that distrusts marketing.
- (b) Change the hook to what the product does. Taken.

**The word.** "Your next lead is already on GitHub." One word changed.
- True as worded: a lead is a possibility, not an offer.
- It is the product's own word for an issue it has found: the name LeadSense, the `Lead` table, "Search leads" on the dashboard. The name that appears nine seconds later now explains itself.
- Same seven words, same break after the subject, and "It's buried." in the next beat still has a noun to point at.
- The stake stays where it is true: "Finding it is unpaid work." is about the searching.

**Candidates not taken.** "Your next gig could be on GitHub." (a hedge, and the gig is still unexplained). "An issue on GitHub needs your stack." (reads as a call for volunteers). "Someone on GitHub needs your stack." (leaves "It's buried." without a noun). "Somewhere on GitHub, an issue fits you." (39 characters need 78 frames; the hold has 72). The two examples written on the item were eight words each, one over the plan's own rule; found by counting.

**Cost, written down.** "Lead" pulls less than "gig". It can be read for a moment as a person (a team lead). And 36 characters need 72 frames where 35 needed 70: the hook's hold is 72, so its two spare frames are gone. The reading rule still holds.

**Done, plan first.**
- Video plan v1.9: claim C9 in the register, with a note on what the old hook claimed; one more rule for the words ("the words promise only what the product does"); script table, reading-time table, the concept's one-line idea, the storyboard of beat 1, the drawer of alternatives, the header rows.
- Video list: decision log row with the reasons; V1.12 ticked with its result; row 5 of the review table closed; notes on V1.15 (what the fresh reader is asked now) and V3.3 (a sixth line with no spare frame).
- Code: `saas-video/src/timeline.ts` (text and rows of beat 1), `saas-video/src/qa/HeadlineBreaks.tsx` (the two beat 1 candidates in the new words), `saas-video/tests/timeline.test.mjs` (one more case).
- Cut name v0.4 changed to v0.5 in `saas-video/HOW_TO_PLAY.md` and `saas-video/README.md`.

**The new test.** "The words promise only what the product does": the hook's text and rows; no line holds "gig", "paid", "free" or "open source"; no line has more than seven words. Seen failing twice in a scratch copy (removed): on the old words, and with "gigs" put into a caption.

**Checked.**
- All 1350 frames of the old cut were rendered before any code changed, and all of the new one after. 1243 are byte for byte the same. The 107 that differ are 7 to 113: the hook and nothing else.
- Frames 34 to 106 of the new cut are one picture (the hold). Frames 18, 60 and 111 looked at in full size; a sheet of beat 1, every fourth frame; the frame check.
- The widest row, "is already on GitHub.", has no changed word and measures the same in both cuts.
- `saas-video/out/leadsense-text-animatic-v0.5.mp4`: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264, 11 s to render. The v0.4 file was left in place.
- `npm run check` passes: 507 plan checks, 8 tests. pytest 55 pass.

**Not judged.** Whether "lead" stops the scroll, and whether it is misread. The one who chose a word cannot judge its pull; it goes to the fresh reader of V1.15.

**Seen and left alone.** `README.md` calls the product a "gig-tracking platform", and the brief in the video plan says paid work exists in public issue trackers. Neither is on screen. The first is the owner's.

**State.** 15 of 91 video items done. No *must* verdict is open. Next in the list: V1.13. Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-dev`: background tasks and automations checked, nothing to close

**Asked:** close or delete any background task or automation.

**Checked.** This chat's background commands and monitors: none running (the renders and installs of this session had all exited). Routines: none, in this chat or anywhere in the account. Subagents: the two reviewers of V1.9 finished on their own and are not running. Processes and listening ports from this repository: none (no Remotion, no headless browser, no Studio, no server); the only processes naming this folder are Ink itself.

**Done.** Nothing had to be stopped or deleted. No file other than this entry changed.

---

## 2026-11-28, checkout `leadsense-video-dev`: V1.10, three *must* verdicts of the review fixed

**Asked:** "continue". Taken as: the next item in the video list, V1.10, and only that one.

**What the three verdicts had in common.** None was about a word a viewer reads wrongly. Each was a place where the plan and the cut disagreed with each other, so that "the script" was not one thing that could be locked.

**Fix 1: "Comfort score 4 / 5".** The script table listed it and counted its three words. The reading-time table had no row for it. The words-only cut did not show it, on the ground that it is interface text, and the plan's rule says interface text is not script.
- Decision: both are right, and the rule needs one more sentence. It is a label in the picture, not a caption. But it is the only place the film says what the number 4 is, so a viewer has to read it, so it needs reading time like any line. The cold reader of V1.9 confirmed the gap from the other side: asked what the score is, it could not say.
- Frames: the gauge sweeps from 136 to 170 and the number lands at 170; the hold runs to 222. So readable from 170 to 222: 52 frames against 45 needed. No storyboard frame moved; the existing hold was already long enough, which had never been checked.
- In the cut: a stand-in label on the empty stage (56 px, two rows), so that the words-only version holds every word.

**Fix 2: "one line on screen at a time".** Broken by the wordmark with its tagline (beat 3) and by the end card (three things). Decision: the rule was shorthand for "one sentence to read at a time". It now says that, and names what is not a second sentence. The end card's wordmark and tagline also got rows in the reading-time table, which now has fifteen rows: every text a viewer has to read, script or not.

**Fix 3: "each line is a full sentence".** "Best matches first." has no verb; "Checks GitHub every hour." has no subject. Decision: the captions are right and the rule was written before they were. Headlines are full sentences; a caption may be clipped if it reads complete beside its picture.

**A simplification on the way.** The timing file had two lists: twelve script lines, and the end card's two lines "on screen but not rows of the table". With the table now holding every text, the two lists became one, in the table's order. The reading-time test runs over all fifteen, where it used to skip three.

**Checked.**
- 1255 of 1350 frames byte for byte the same as v0.3. The 95 that differ are 707 to 801: the label, from its second frame to its last.
- Frame 760 at full size; a sheet from 700 to 816. The label sits inside the margins (x 142 to 520).
- `out/leadsense-text-animatic-v0.4.mp4`: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264.
- `npm run check` passes: 500 plan checks (the reading rule is now recomputed for fifteen rows), 7 tests. pytest 55 pass.
- The word count: the plan said "about 50". Counted again with the label: 7, 7, 6, 9, 9, 6, 6 is exactly 50.

**Not done here.** The fourth *must*, the hook's claim that an issue is a gig, is a change of wording and has its own item (V1.12).

**State.** 14 of 91 video items done. Next in the list: V1.12. Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-dev`: V1.9, the text animatic reviewed by two subagents

**Asked:** "continue". Taken as: the next item in the video list, V1.9, and only that one.

**Why this item exists.** Since O12 the agent takes the design decisions and closes the script gate itself. The owner's look at the cut was the only check by someone who had not made it. V1.9 puts one back.

**Decision: two readers, not one.** The item named one subagent and allowed two. A reviewer who has read the script and the rules can check the cut against them, but can no longer say what a stranger understands, and that is the question a script lock should answer. So: a **reviewer** (frames and rules) and a **cold reader** (eleven frames in film order, no plan, told to ignore the corner label, told to say "I can't tell" and not to guess). Two is the owner's limit.

**What they were given.** Nothing about how the work was made. In `saas-video/out/qa/review-v03/`: a contact sheet per beat, the three swaps one frame per cell, one frame at half size from the middle of each line's hold, the headline candidates, the plan's sections 5, 7.4, 8.4, 15 and 16 cut into one file, and the maker's own review of v0.1, presented as a claim to check. Both were read-only and kept inside the repository.

**What came back.**
- **The cold reader understood the film.** Without the plan: it "scans GitHub issues every hour, scores each one for how well it fits my tech stack, and shows new ones in a list ranked best match first", for "freelance or contract developers". That is the sentence the brief wants remembered.
- **Four *must* verdicts.** (1) "Comfort score 4 / 5" is in the script table but not in the words-only cut, and it is the only place the film says what the number is. (2) The rule "one line on screen at a time" is broken by the end card and by the lock-up of beat 3. (3) The rule "each line is a full sentence" is not what the captions are. (4) The hook says "your next gig" and nothing in the film says why an issue is a gig. Both readers raised the last one without knowing of each other.
- **Fourteen *like* verdicts.** The strongest: "One focused pipeline." is vague ("pipeline" means CI to a developer); the tagline is shown three times and as the last headline it is "a wasted slot"; the viewer is never told where the tool runs or what they will find at the address.
- **The taste question of V1.7** (one row at 104 px for the last headline): the reviewer would ship it, and objects to the words, not the size.

**Checked before believing.** Two verdicts were marked "must, to check" by the reviewer, because its sheets skipped the frames.
- "Best matches first." still at full strength 9 frames after it should start to leave. Rendered 1116 to 1145 one frame per cell: it does fade from 1120, but the `exit` easing keeps it near full for 14 frames and it is still visible at the cut. Readable longer than the table says, never shorter. A fault of the fade's shape, moved to the item that builds that moment (V5.11).
- A possible overlap where the last headline hands over to the end card. The sheet from V1.7 (1212 to 1241) and the test from V1.8 both say no: headline out by 1227, lock-up from 1229. Closed.
One claim was checked in the product: the search is `"<keyword>" state:open type:issue`. The product does not know which issues are paid. The reviewers were right, and the claims register had no row for what the hook promises.

**Found on the way.** The repository has no licence file. The cold reader asked whether the tool is free or open source; today the film cannot truthfully say so. Written on V1.14 and reported to the owner. Not a design decision.

**What the review got wrong or could not know.** It measured the caption push as about 94 px (it is 110; 94 is the visible part). It could not see that the leaving and returning tagline in beat 7 is the animatic's shortcut: in the film the headline shrinks into the lock-up. Both are noted in the table's "after checking" column, so the record shows the verdict and the check side by side.

**Turned into work.** A table of 22 rows in the video list, each with an owner. `V1.10` now names its three fixes (the score label; the two rules). Four new items: `V1.12` the hook's claim, `V1.13` "One focused pipeline.", `V1.14` the last headline and the end card, `V1.15` a second cold read once the words have changed. `V1.11` shrank to the two formal decisions. Notes on ten later items. 91 items now, 13 done.

**Why the fixes were not made now.** One item per request. And three of them are choices of wording that each deserve their own look.

**Checked.** `npm run check` passes (plan checks and 7 tests); pytest 55 pass. No film code changed.

**State.** Next in the list: V1.10. Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-dev`: V1.7, headlines break between phrases

**Asked:** "continue". Taken as: the next item in the video list, V1.7, and only that one.

**The fault.** The three two-row headlines were broken where the rows happened to fit. Research R2 (an eye-tracking study of subtitle line breaks) says viewers prefer a break between phrases. "Your next gig is / already on GitHub." and "Finding it is / unpaid work." left the verb hanging at the end of row one. "Keep your opportunity / radar on." cut the compound "opportunity radar".

**Decisions (the agent's, under O12).**
- **Beats 1 and 2: break after the subject.** "Your next gig" / "is already on GitHub." and "Finding it" / "is unpaid work." Both follow the rule as the study states it, the upper row is the shorter, and both have more room to the safe margin than they need (121 px and 309 px at the tightest).
- **Beat 7: no break; one row at 104 px.** The sentence is a verb, its object and a particle: "keep ... on" wraps around "your opportunity radar". Every two-row break splits something. (a) "Keep your / opportunity radar on." parts the possessive from its noun. (c), the old one, cuts the compound. The rule added to the plan says what to do then: stay on one row at the largest size that keeps 50 px inside the safe margins. Measured at 100 px the row is 1466 px wide, so 14.66 px of width per px of size; the safe width is 1640; 104 px gives 1525, which is 60 and 55 px inside.
- **A second reason for one row, from the film itself.** This sentence is seen four times: as the tagline in beat 3, in the dark block of beat 6, as this headline, and under the lock-up at the end. In three of them it is one row. As a two-row headline it would have to re-flow into one row while shrinking (frames 80 to 98). On one row it only changes size.
- **Cost.** The last headline is smaller than the first two (104 against 150 px). It is still larger than every caption (84 px). Whether that is enough weight for the closing statement is taste; written on the item for the reviewer, with (a) beside it.

**How it was built.**
1. Plan first (v1.7): the rule in section 5, a note in the type table of 7.3, the break written into beats 1, 2 and 7 of section 9.
2. A review still, `HeadlineBreaks` (`src/qa/HeadlineBreaks.tsx`): every candidate at headline size, drawn by the same component as the film, with the safe margins as a dashed frame. With `only` set it shows one candidate at full size, which is what gets measured.
3. Measured each candidate from its rendered PNG (first and last pixel that is not background, per row). The numbers go back into the still as its notes, so the image carries them.
4. `src/timeline.ts`: the `rows` of the three headlines; a line may carry its own `size`. One test added.
5. Baseline of all frames rendered before the rows were changed; all frames again after.

**Checked.**
- 1081 of 1350 frames are byte for byte the same as v0.2. The 269 that differ are 7 to 113 (headline of beat 1), 195 to 269 (second headline of beat 2, from the frame it first shows in the swap window) and 1141 to 1227 (headline of beat 7). Nothing else moved.
- On the rendered cut the headlines measure as on the still: x 265 to 1658, 453 to 1470, 200 to 1724.
- Sheets looked at: the swap of beat 2 with the new rows; the headline of beat 7 leaving and the lock-up arriving.
- `out/leadsense-text-animatic-v0.3.mp4`: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264.
- `npm run check` passes (453 plan checks, 7 tests); pytest 55 pass.

**A mistake caught by the test run.** The new test first looked the headline up by its text. The same sentence is also the tagline of beat 3, which comes first in the list, so the lookup returned the tagline. Changed to look it up by beat and role.

**Seen, not changed.** At frame 1228 the text animatic shows no words for one frame: the headline is gone and the lock-up has not started to show. It was the same in v0.1. In the film the headline shrinks into the lock-up, so the gap belongs to the animatic only.

**State.** 12 of 87 video items done. Next in the list: V1.9 (review of the text animatic by a subagent). Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-dev`: V1.8, tests of the timing file

**Asked:** "continue". Taken as: the next item in the video list, V1.8, and only that one.

**Why tests here.** The three overlapping swaps of v0.1 passed 388 automatic checks. Those checks compare tables in the plan with each other. None of them asked the one question that mattered: at this frame, are two lines in the same place? V1.6 moved that arithmetic into a function (`lineState`), so it can now be asked without rendering anything.

**Decisions.**
- **Runner: Node's own (`node --test`).** No package to install, no network, under a second. The film's logic is TypeScript; pytest cannot import it. Node 26 reads `.ts` files directly, so there is no build step either.
- **One file, six cases.** The owner's rule is concise tests. Each case states one rule of the plan in one sentence.
- **`npm run check` ends with `npm test`.** One command still says whether the folder is sound; nothing new to remember.
- **A warning silenced, not a setting changed.** Node warns that `package.json` does not say whether files are ES modules. Adding `"type": "module"` would also change how the Remotion config and the lint config are read. The test command passes `--disable-warning=MODULE_TYPELESS_PACKAGE_JSON` instead.
- **Strict on purpose.** A line that rises word by word counts as fully there from its first frame. The test can then call an overlap one frame before the eye would. Better than a threshold that someone has to tune.

**The six cases.** Beats (seven, multiples of 15, 1350). Order of each line's four frames, inside its beat. Reading time of the twelve script lines. On screen exactly from entrance to gone. No two lines seen in the same place at any frame. The three swaps by name.

**Proof that they can fail (in scratch copies under `out/qa/scratch/`, removed afterwards).**
1. The v0.1 frames and marks put back: cases 5 and 6 fail. `beat 2 "It's buried." at 68 lies over "Finding it is unpaid work." by 157.5 px`.
2. The fix kept, the travel of the push halved: the same two fail, `... by 55.25 px`. This is the geometry worked out by hand in V1.6 (half the travel starts the new line inside the window), now confirmed by a machine.
In both copies the other four pass, which is right: neither change touches beats, order or reading time.

**Changed.** New `saas-video/tests/timeline.test.mjs`. `package.json`: `test` script; `check` runs Prettier on `tests` and ends with `npm test`. Plan v1.6: section 22 (command table, "Tests", the loop). `README.md`: the command and the folder. No film code, nothing rendered.

**Checked.** `npm run check`: lint, TypeScript, Prettier, 448 plan checks, 6 tests pass. pytest: 55 pass.

**Limits, written on the item.** The tests know the timing file, not the pixels: a fault in how the component draws is still for the frame review. Whether the file equals the plan's tables is a separate item (V3.1).

**State.** 11 of 87 video items done. Next in the list: V1.7 (headline line breaks). Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-dev`: V1.6, the three swaps are one push each

**Asked:** "continue". Taken as: the next item in the video list, V1.6, and only that one.

**The fault.** In the text animatic v0.1, wherever one line replaced another in the same place, both were bright there for 6 to 8 frames: the two headlines of beat 2, the two captions of beat 4, the two captions of beat 6. The old line left with the `exit` easing (slow start) while the new one arrived with `enter` (fast start), so in the middle both were near full strength.

**Decision (the agent's, under O12).** Two ways were written on the item. (a) One push: both lines ride the same move. (b) The new line waits until the old one is gone. Chosen: (a).
- (b) keeps the word-by-word rise but has no room: in beat 2 it leaves 14 frames for five words, one frame apart, under the plan's own stagger of 2 to 4; or the second line lands later and its hold drops under the 52 frames it needs; or the beat grows by 15 frames and the film is no longer 45 s.
- (a) moves no frame of the reading-time table, cannot overlap by construction, and is one rule for headlines and captions.
- Cost of (a): "Finding it is unpaid work." arrives as a block, not word by word. Accepted: a second line answering the first reads as one thought.

**The rule (plan 8.4, plan v1.5).** Both lines sit in one window, as tall as the taller of the two plus 0.15 of the type size above and below. Both travel up by the window's height, over the same frames, with the `move` easing. The window clips them. Nothing fades. Headline swap 22 frames, caption swap 14.

**Why the window is as tall as the taller line, and the travel as long as the window.** First idea: travel by half the sum of the two heights, which is the least that keeps them apart. Worked through for beat 2 (one row leaving, two rows arriving), that puts the top of the new line inside the window before the swap has begun. Travelling the whole window height starts the new line fully outside and ends the old one fully outside.

**How it was built.**
1. Plan first: 8.2 (a `swap` timing token), 8.4 (the rule), the swap rows of beats 2, 4 and 6. The reading-time table did not change.
2. `src/timeline.ts`: lines in a swap are marked `exit: "push"` and `entrance: "push"`; the old line's `gone` is the new line's `readable`; the new line's `enter` is the old line's `until` (captions: 110 and 222, were 114 and 226). New here: type sizes, `lineBox` (the rows a line fills at rest), the easing tokens, and `lineState(line, frame)`: offset, opacity and window, or nothing when the line is off screen. It has no JSX, so the tests of V1.8 can import it.
3. `src/TextAnimatic.tsx`: draws what `lineState` says and wraps a line in the window during a swap. The per-line arithmetic that used to live here is gone.

**A fault found by comparing every frame.** Before touching the code, all 1350 frames of v0.1 were rendered to PNG. After the change, 297 frames differed, not the expected 47. The extra ones were every two-row headline at rest: the second row had moved by a fraction of a pixel. Cause: the headline used to hang from its middle (`top: 540` with a shift of minus half its height); the new code gave it a computed top edge (382.5). The same place on paper; the browser rounds the rows differently. Put back the hanging from the middle, made the window's edges whole pixels, rendered again: 47 frames differ, 189 to 209, 486 to 498, 1033 to 1045.

**Checked.**
- 1303 of 1350 frames byte for byte the same as v0.1. The first and last frame of each swap are among them, so no hold lost a frame and the window clips no ink of a line at rest.
- From the timing file, every frame: 424 times two lines are on screen together; smallest gap 26 px; no overlap.
- Contact sheets, one frame per cell, of the three swaps; frames 199 and 492 at full size. No cell has two lines in one place.
- `npm run check:frames -- TextAnimatic`: no empty frame; the frozen stretches are the holds; the biggest changes are the two hard cuts between worlds, then the headline push (7.5, about the same as a headline leaving, 7.1).
- `out/leadsense-text-animatic-v0.2.mp4`: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264; rendered in 11 s.
- `npm run check` passes (446 checks); pytest 55 pass.

**Not checked.** How the push feels when played. Frames cannot say. Written on the item for the reviewer of V1.9. Seen on the frames: for about three frames in the middle of a caption swap both lines are cut by the window at once.

**State.** 10 of 87 video items done. Next in the list: V1.8 (tests of the timing file). Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-dev`: design handed to the agent; fixes, review and tests split into items

**Asked (first):** what is the state of the video and what comes next. Answered from the video list and its log, nothing run: 9 of 81 done, at gate G1, three lines of the text animatic fail at the swaps, next V1.6, V1.7, then the owner's gate.

**Asked (second):** "fix whatever needs to be fixed, design is not my thing. review ur works with a subagent if needed, make tests if needed too, but dont do all of these at once, split and add into todo".

**What that changes.** Until now every gate was the owner's: watch the cut, answer the open decisions. The plan was waiting at G1 for answers about length, wording and line breaks, which are design. The owner has now said those are not theirs to give. So the question became: who closes a design gate, and what replaces the second pair of eyes that the owner was?

**Decided, and why.**
- **O12, new and answered:** the agent takes the design decisions (wording, look, layout, timing, motion). That covers O1, O2, O4, O9, O11 and the choices inside items (line breaks, colours, easings). Each one is written into the decision log with a reason, so the owner can read later why a thing is as it is and overrule it.
- **Not handed over:** O3 (sound and whose track: rights), O5 (the address: a fact), O6 (extra versions: scope), O7 (where files live), O8 (when to publish), O10 (commits). "Design is not my thing" does not say "publish for me" or "commit for me". They stay on their defaults and stop nothing.
- **Gates G1 to G3 are closed by the agent; G4 and G5 stay the owner's.** G4 is one look at the finished film and G5 is the sign-off before publishing. Those are approvals of a product, not design choices.
- **An independent review before each design gate.** The maker judging its own work is how two faults reached the first clip. A subagent that did not build the work gets the frames and the plan sections, nothing about how it was made, and reports *must* and *like* verdicts. Two subagents at most (the owner's standing limit). At G3 a second one sees only frames and answers the viewer-test questions cold, as a stand-in for real viewers; the plan says plainly that this is weaker than people.
- **Tests: Node's own runner, on the timing file.** The owner's rule is offline tests with no extra setup. The film's logic is TypeScript, so pytest cannot import it; `node --test` needs no package and no network, and Node 26 reads `.ts` files directly. First target: `src/timeline.ts`, with the case the 388 checks missed: no two lines visible in the same place at any frame.

**Trade-offs.**
- Fewer stops for the owner, more weight on written reasons. A decision log that says only "kept the default" would be worthless; each entry has to name what was looked at.
- A subagent reads stills. It cannot feel pace. Kept as a limit in V3.8 and in the gate text.
- Test first or fix first? The test needs a plain function for "where is this line at frame f", which does not exist yet (it is inside the component). So V1.6 makes the fix and the function, V1.8 tests it and proves the test by undoing the fix once in a scratch copy.

**Done (documents only).**
- Plan v1.4: sections 13 (who closes which gate; new criteria for G1, G2, G3; roles), 15 ("Independent review"), 17 (O12, and who decides what), 22 ("Tests"; records), the header table, one risk row.
- Video list: 87 items (was 81), 9 done. New: V1.8 tests, V1.9 review by a subagent, V1.10 fix its *must* verdicts, V1.11 the agent's decisions for G1, V2.16 review of the style frames, V3.8 review of the animatic with a cold read. Changed: V1.5, V2.13, V3.4 are no longer the owner's; one line each on V1.6, V1.7, V2.1, V2.2, V3.1, V3.7; the owners of four review verdicts.
- Order in V1: V1.6, V1.8, V1.7, V1.9, V1.10, V1.11, V1.5.

**Setup of this checkout.** It had no `node_modules`, no `.venv` and no renders (`out/` is git-ignored). `npm ci` in `saas-video/` and the Python `.venv`, both inside the repository.

**Checked.** `npm run check`: lint, TypeScript, Prettier and the plan check, 443 checks pass (414 before; the extra ones come from the new items and references). pytest: 55 pass.

**Not done.** Nothing is fixed yet, no test exists, no subagent was started, no film code changed, nothing rendered here. Nothing committed.

---

## 2026-11-28, checkout `leadsense-video-alt`: open promises checked, none found

**Asked:** go ahead if any promises were made.

**Checked:** every reply of this session. None says "I will do X next". The closing "Your turn" section named the owner's gate (V1.5), which is the owner's work. The offer to delete the ALFRED routine in another chat was answered by the owner (leave it). The todo list's "next item in order" (V1.6) is the list's order, not a promise.

**Before this, same session (no file changes):** asked to clear anything running: this chat had no background tasks, routines or subagents and the repo no leftover processes or ports; a routine and a test run belonging to the ALFRED project were left alone. Asked for no history changes: none made.

**State.** No work started. Nothing committed. Nothing running.

---

## 2026-11-28, checkout `leadsense-video-alt`: research papers and design standards, turned into todo items

**Asked:** look for design research and relevant papers for better results and better practice, and add the tasks to the todo.

**How.** First read what the plan already cites (section 3 and 21: six practitioner sources from 2026-11-27), so nothing was researched twice. Then searched by question, not by keyword: how fast can on-screen text be read; where should a line break; what pulls the eye; does staggering help; which easing; how do cuts stay invisible; where and when should a brand appear; what does accessibility ask of a silent film. Read the papers that could be opened, and noted for each how much was read.

**Sources (eighteen).** Szarkowska and Gerber-Morón 2018 (subtitle speed); Gerber-Morón and Szarkowska 2018 (line breaks); Rajendran et al. 2013 and d'Ydewalle et al. 1991 (through those two); Abrams and Christ 2003 (motion onset); Chevalier, Dragicevic and Franconeri 2014 (staggering); Dragicevic et al. 2011 (slow in, slow out); Heer and Robertson 2007 and Tversky, Morrison and Bétrancourt 2002 (animation that helps or does not); Mayer 2008 (multimedia principles); Smith 2012 (cuts and attention); Teixeira, Wedel and Pieters 2010 (brand pulsing); Google's ABCD guidance; the Verizon Media and Publicis survey; Nielsen Norman Group on animation duration and on five test users; W3C WCAG 2.2 (1.2.1, 1.4.1, 2.2.2); Val Head on motion sensitivity. Links and how much of each was read: plan section 21.

**What it showed about this film (plan section 3, findings R1 to R17).**
1. **The caption competes with the action it describes.** In beat 4 the duplicate card is refused while the caption swaps; in beat 6 the rows close up while the caption swaps; in beat 5 the first match starts while the caption is still being read. Text that appears and things that start to move both capture the eye.
2. **Headline breaks are in the wrong place.** Two leave a verb at the end of the first line, one splits "opportunity radar".
3. **Two captions stay far longer than they need** (2.6 and 4.2 times), which in subtitle studies leads to reading again.
4. **Stagger is used where things must be followed,** which a study found does not help and can hurt.
5. **Beat 5 has two moments with four events in about a second or less.**
6. **The brand is absent for the first nine seconds and in beat 5.** A study of commercials favours short, off-centre brand moments over long central ones.
7. **The end card has an address and no verb.**
8. **Accessibility:** colour must never be the only sign; a silent film needs a text alternative; a loop on a page needs a stop; large fields of rows at different speeds can make some viewers unwell.
9. **Confirmed, no change:** the reading rule, no voice-over, the easing directions, arcs for cards, the hand-offs.

**Written.**
- Plan v1.3: second table in section 3 (R1 to R17, each with source, meaning here and todo), "read and not adopted", eighteen sources in section 21, eight check lines in section 16, decision O11 in section 17, gate G2 now names O11.
- `saas-video/TODO.md`: five new items (V1.7, V2.15, V3.5, V3.6, V3.7), decision O11, notes on seventeen items. 81 items, 9 done. Next in order is still V1.6.
- Root checklist, walkthrough (eight lessons) and this entry.

**Decisions and why.**
- **Nothing in the storyboard or the motion rules was changed.** Each change is an item that starts with the plan. A research pass that also re-timed three beats would be several tasks in one, and the owner has not seen the findings.
- **The early brand cue is an owner decision, not a change.** It alters the look and contradicts a choice made in the first round. Default stays "nothing before 0:09".
- **One audit item instead of six fixes.** The conflicts between text and action come from one missing question (where is the eye?), so one item asks it for every beat and fixes what it finds.
- **Vendor guidance and surveys are labelled as such** in the plan, next to the peer-reviewed work.

**Trade-offs.**
- The findings are carried over from other fields. The plan says so in the table's introduction; items V3.6 and V3.7 test two of them on this film instead of assuming.
- Five findings rest on excerpts. They are marked; none of them alone drives a new item except the easing one (R6), which only confirms the existing rule.

**Debugging.** Two publisher pages (ACM, HAL) timed out; the ACM summary line from the search result was used and marked. `context7`, `deepwiki` and `semgrep` are configured here but signed out; they were not needed, ordinary web search and page reads were used.

**Checks.** `npm run check` passes (counts 9 of 81, eleven decisions in plan and list, next item V1.6). pytest: 55 passed. Not checked: the findings themselves against this film; that is what the new items do.

**State.** Nothing committed. Nothing running.

---

## 2026-11-28, checkout `leadsense-video-alt`: review verdicts into the todo, and a guide to playing the video

**Asked:** add the verdicts to the todo with anything that needs work; make a `.md` file for a user on how to play the video.

**Done (documents only; no film code changed).**
- **Measured before judging.** Eleven hold frames rendered and their text edges read from the PNGs; hold and gap figures computed from `src/timeline.ts`. Both scripts are throw-away (`.venv/tmp/v14/`).
- **`saas-video/TODO.md`:** a section "Review of the text animatic v0.1" under V1: twelve rows, one per script line (hold against need, where the text sits, verdict, the item that handles it), and eight rows for the cut as a whole.
- **One new item, V1.6:** the three swaps, where the arriving line lies over the leaving one (beat 2 for 8 frames, beats 4 and 6 for 6). It names two ways out and recommends one (every swap is a single push with one easing), says the plan changes first, and has a done-when that can be checked on contact sheets. It stands before the gate V1.5 in the list, so the owner can watch a clean cut; it does not block the gate.
- **Notes on existing items** instead of new ones where the work already has a home: V1.5 (approve the headline line breaks of beats 2 and 7), V2.11 (address colour is missing from the plan; headline is tight), V2.12 (the sheet's frame number covers a corner), V3.3 (five lines with no spare frame; two long captions), V10.6 and V10.7 (the master's lines are wider than a square frame).
- **Plan:** decision O10 and one risk row said the video folder was untracked. It was committed on 2026-11-27 (`e4209df`). Both corrected; the item count in section 13 is now 76.
- **`saas-video/HOW_TO_PLAY.md`:** what there is to watch, how to play a file, how to make the file (it is git-ignored), how to watch it live in the browser, how to look at single frames, what can go wrong, how to give notes.

**Verdicts in short.** Nine lines pass, three fail on the way in (all at swaps), none fails the reading rule, all fit the safe margins. Five lines have no frame to spare. The cut is the right length and format, and its timing file equals the plan.

**Decisions and why.**
- The swap fix is an item, not a quick change: it alters the storyboard and a motion rule, and the rule is plan first.
- A small tool fault (the sheet's badge) went onto the item that next touches that file rather than becoming the first open item of a finished phase.
- The guide gives the plain commands without the repo-only cache settings first, then the one line that keeps caches inside the project, because a viewer needs the first and this project's rules need the second.

**Checks.** `npm run check`: passes (counts 9 of 76, next item V1.6). pytest: 55 passed. The guide's commands were run here: render, still, contact sheet and `npm run dev` (Studio answered on its port and was stopped again). Not run: opening the file in a player, which would open a window on the owner's screen.

**State.** Nothing committed. Nothing running.

---

## 2026-11-28, checkout `leadsense-video-alt`: video item V1.4, the text animatic

**Asked:** the state of the video, what is next, then "go on".

**State found.** Commit `e4209df` holds all of the video work (the earlier entries say "nothing committed"; it has been committed and pushed since). 8 of 75 video items done, next V1.4. The checkout was clean but bare: no `node_modules`, no `.venv`, no rendered files, because all are git-ignored.

**Setup (no code changed).** `.venv` with `pip install -r requirements-dev.txt`, and `npm ci` in `saas-video/`, both with `TMPDIR`, `HOME` and the caches inside the repo. Baseline before any edit: `npm run check` 386 checks pass, pytest 55 pass.

**Built (V1.4 only).**
- `saas-video/src/timeline.ts`: `BEATS` (seven, with length and world), `TOTAL_FRAMES` (1350), `beatStart()`, `LINES` (the twelve rows of the plan's reading-time table) and `END_CARD_LINES` (wordmark and tagline of the end card). Each line has four local frames: `enter`, `readable`, `until`, `gone`.
- `saas-video/src/TextAnimatic.tsx`, registered as `TextAnimatic` in a new folder `Animatics`: the beat's background colour, the beat's number and name top left, and the lines in the plan's type sizes and places (headlines 150 px centred, captions 84 px at x 140 in the caption band). Headlines rise word by word, captions slide in, the address types one character per frame.
- `src/qa/ContactSheet.tsx` got a `source` prop (`LeadSensePromo` or `TextAnimatic`) and is now as long as the film, so the sheet can show any frame of either.
- Render: `saas-video/out/leadsense-text-animatic-v0.1.mp4`, 1350 frames, 45.0 s, 1920×1080, h264, 11 s to render.

**Decisions and why.**
- Frame numbers live in `timeline.ts` only; the component is a pure function of the frame. Later items read the same file.
- Where the storyboard gives no entrance frame for a swap, the caption rule of plan 8.4 was applied: the old line leaves for 10 frames, the new one arrives for 10, 6 overlapping, ending on the table's "readable from" frame.
- Word spacing in time is worked out, not written down: the last word must land on the "readable from" frame, which gives 3 frames between words in beats 1 and 2 and 2 frames in beat 7.
- Line breaks of the two-line headlines in beats 2 and 7 were chosen here (the plan fixes only beat 1's) and are listed for the owner.
- Simplifications of a words-only cut: hard cuts between beats; beat 3's two lines end at the cut; the end card's shrink is shown as leave, then arrive; no blinking bar; no interface text.

**Checks.**
- By script (throw-away, `.venv/tmp/v14/verify-lines.mjs`): the file's beats equal the plan's beat table (name, length, world, absolute frames), its twelve lines equal the reading-time table (beat, words, character count, "readable from", "until"), every line's four frames are in order and inside its beat, the address is one character per frame.
- By frames: `npm run check:frames -- TextAnimatic` on all 1350 frames: no empty frame; the frozen stretches are the holds. For eleven of twelve lines the still run starts exactly on "readable from" and ends exactly on "until". The two big changes are the cuts at 375 and 1140 (ink to canvas and back), as expected.
- By eye: seven contact sheets, one per beat, and full-size frames at the start, the end, the holds and the swaps.
- `npm run check`: 388 checks pass (two more than before, for the newly ticked item). pytest: 55 passed.

**Found.**
1. **Lines overlap in place at the swaps.** Beat 2, frames 188 to 196: "It's buried." and "Finding it is unpaid work." are on top of each other for 8 frames, which is what the storyboard row asks for. The caption swaps in beats 4 and 6 do the same for 6 frames. Not changed (it is a storyboard change); written on V1.5 with one way out that keeps the reading-time table.
2. **Everything fits.** The widest headline row runs from x 180 to 1740; the longest caption ends near x 1640.

**Debugging.**
- First render of the end card: the wordmark arrived while the headline was leaving, two large words in the same place. Cause: my own stand-in for the shrink, not the plan. First fix (arrive 6 frames later) still left one bad frame, because the exit easing keeps the leaving line at about 60% until its last frame. Second fix: arrive on the frame the headline is gone. Frame 1229 viewed: clean.
- The contact sheet showed the wrong film until it got the `source` prop, and its length had to grow from 120 to 1350 frames or later frames would be cut off.

**Trade-offs.**
- No permanent check compares `timeline.ts` with the plan yet. That is item V3.1; a note there now says to include the lines, not only the beat lengths.
- The plan's version stays 1.2: only its status rows and file table were brought up to date.

**Could not be checked.** Whether the pace feels right. That is the point of the cut and is the owner's call at gate G1.

**State.** Nothing committed. Nothing running. Scratch frames under `saas-video/out/qa/` removed except the seven contact sheets.

---

## 2026-11-27, checkout `leadsense-video`: second check, review tools and a working method

**Asked:** check again, and improve the workflow, the planning or the lifecycle where it can be improved.

**Second check: what was looked at this time**
- Every frame, not a sample: all 120 frames rendered at quarter size and compared by a script; 30 of them looked at together on one contact sheet.
- The plan's logic, not only its arithmetic: is each decision due before the work that depends on it; is each risky technique tried before it is relied on; is each claim still true of the code (`app/api/leads.py` checks the URL before saving, `SYNC_INTERVAL_MINUTES` defaults to 60, the dashboard has the "Score 4+" filter).

**Found**
1. **A lull in the logo scene.** On the contact sheet the tile is finished at frame 12 and nothing else happens until the pulse line starts to show at about frame 30: over half a second of a square sitting still. Single frames never showed it; a strip of frames did at once. Recorded on todo V5.3, which rebuilds this opening.
2. **Three empty opening frames**, not six as written in the first check. Corrected in the plan, the todo list and the entry below.
3. **A decision was due too late.** The plan fixes every beat length on a 120 BPM grid and says a track with another tempo must be re-timed at the animatic, yet decision O3 (sound) was due only before the sound phase, after the timing lock. Now due at gate G3.
4. **The script could be locked without ever being seen in time.** Gate G1 asked the owner to approve words from a table. The first moving check of pace came after about fifteen items of design work. New item V1.4: a text animatic, the lines alone on the 45 s timeline, one small step, watched before G1.
5. **The riskiest technique was tested last.** Every cut depends on an object matching across two separately built scenes, and the plan first tried that at assembly. New item V4.5: a small hand-off test before any beat is animated, with a fallback written down (build linked beats as one scene).
6. **All video work is untracked in git** and nothing in the plan said so. New decision O10 and a risk row. Nothing was committed: that is the owner's call.
7. **Fonts come from Google at every render.** Offline renders fail, and a font update could change the film. New item V2.14: keep the font files in the project.
8. **Third-party marks were not covered.** The plan now says: the word "GitHub" only, no logo or Octocat, no real names or avatars.

**Built: three review tools (todo V0.4)**
- `npm run check`: lint, TypeScript, Prettier and `scripts/check-plan.mjs`, which recomputes the plan and the todo list: beat lengths and total, each storyboard table against its beat, the reading rule for all twelve lines, sound cues inside their beats, ten contrast ratios, the owner decisions in both files, todo counts, phase table, next item, dates on ticked items, and the pointer in `TODO_CHECKLIST.md`. 386 checks. These are the checks done by hand in the last two entries.
- `npm run sheet`: a `ContactSheet` composition that shows 30 frames of the master on one image using `<Freeze>`.
- `npm run check:frames`: renders every frame at quarter size, reads the PNGs with a small reader written for it, and reports empty frames, frozen stretches and the five biggest frame-to-frame changes (a big change at a cut means a hand-off does not match). `--strict` turns findings into a failure, for gates G4 and G5.

**Changed in the plan (v1.2)**
- New section 22, working method: the loop for one item, the three commands, a frame review procedure (contact sheet, first and last frame, the frames where animations meet, the frame check), and what "done" means for each kind of item.
- Gate criteria: one table saying exactly when each of the five gates is passed.
- Two tables that the check recomputes: reading times and text contrast. The reading-time table also added the wordmark, which had never been checked.
- `TODO.md`: phase table, decision log, 75 items (8 done).

**Debugging**
- The bundled ffmpeg has no `tile`, `fps` or `freezedetect` filter, so a contact sheet and freeze detection could not be done the usual way. Both were built inside the project instead.
- First contact sheet: every cell empty. A `<Still>` lasts one frame, and a scene is cut off at the length of the composition it is shown in, so every frozen frame after 0 was outside it. Registering the sheet as a 120-frame `<Composition>` fixed it.

**Mutation checks (each change made by hand, seen to fail, then undone)**
- Plan check: wrong beat length, a line on screen too short, a word changed in one place only, an item ticked without the counts, a colour under 4.5, a sound cue outside its beat, a storyboard row past the end of its beat. All seven caught.
- Frame check: run on the contact sheet itself (120 identical frames) it reports the frozen stretch and fails in strict mode; on the film it reports the three empty frames.

**Trade-offs**
- The checks parse Markdown tables, so the plan's tables now have a fixed shape. That is the price of having one document that is both readable and verified.
- The frame check does not fail by default, because the current first pass has known empty frames that a planned item removes. Strict mode is for the gates.
- No scene code was changed for the lull and the empty frames: V5.3 rebuilds that opening, and patching it twice would be wasted work.

**Checks**
- `npm run check`: passes. `.venv/bin/python -m pytest`: 55 passed.

**State**
- Nothing committed. Nothing running.

---

## 2026-11-27, checkout `leadsense-video`: check of the video work for bugs and errors

**Asked:** check and see for any bugs or errors.

**Scope:** the video work of this checkout (`saas-video/` code, render, plan and todo list). The app's own open bugs are already listed in `TODO_CHECKLIST.md` and were not re-audited.

**How it was checked**
- `npm run lint` (exit code read, not just the output), `npx prettier --check src`, `npx remotion compositions`.
- Twelve frames of the scene rendered and looked at, including frame 0 and the frames where two animations meet; the scene also rendered as its own composition.
- The MP4 read with `npx remotion ffprobe`: H.264, 1920×1080, 30 fps, 120 frames, `yuv420p`.
- The wordmark's right edge measured from the PNG with a small pure-Python reader (no image library is installed): the last letter ends 5 px inside the clip box, so it is not cut.
- The plan's numbers re-derived by script: beat lengths, each text line's time on screen against the reading rule, sound cue frames against the beat tables, contrast ratios.

**Found and fixed in the code**
1. **Ping ring visible too early.** `interpolate(frame, [36, 60], [0.55, 0])` with clamping returns 0.55 for every frame before 36, so the ring sat on screen as an empty rounded outline from frame 0 until the tile covered it at about frame 17. Fix: a third keyframe, `[33, 34.5, 54] → [0, 0.55, 0]`. This was in the clip sent earlier.
2. **Tile moved before the name appeared.** The clip box started opening at 1.5 s, the wordmark's fade at 1.6 s. For three frames the tile slid left next to nothing. Fix: the fade now runs 1.5 to 1.7 s.
3. **Ping crossed the wordmark.** The ring grew to 1.55×, wider than the gap to the text. Now 1.35× and finished 0.2 s sooner, so it stays in the gap.
4. **Formatting.** Four source files did not match the project's Prettier settings (lint does not run Prettier). Formatted.
5. `package.json` still said "My Remotion video".

**Found and fixed in the plan (now v1.1)**
6. **The reading rule was broken by the plan itself.** It said "1.5 s and 0.4 s per word", and five beats did not meet it (the hook line had 2.0 s, needed 2.8 s). The rule was also vague about when the clock starts. It is now measurable: 2 frames per character from the frame the last word lands, never under 45 frames. Beats 1, 2, 3, 4 and 7 were re-timed inside their existing lengths; all eleven lines pass, checked by script. The total stays 1350 frames.
7. **Style frame SF-4 described a moment that cannot happen** (ring three-quarters full with cards in flight; cards only fly after the ring closes).
8. **The "low" score pill colour** was 4.3:1, under the plan's own 4.5:1 rule. Now `#475569` (6.9:1).
9. Sound cues for beats 3, 4 and 7 moved with the re-timing. Todo items V2.5, V5.3, V5.4 and V5.5 updated.

**Found, not fixed (belongs to a planned item)**
- The first frames of the logo scene are empty ink (three fully empty, measured later by the frame check; first written here as six). The plan's revision of beat 3 (V5.3) replaces the opening with the line turning into the pulse, so it was noted there instead of patched twice.

**Checked and fine**
- Lock-up is centred (2.5 px off); wordmark not clipped; the pulse line draws without a stray dot; the stand-alone composition renders the same as the master; no render warnings; pytest collects only `tests/`.

**Checks after the fixes**
- Lint exit 0, Prettier clean, frames 0, 10, 36, 42, 47, 56 and 119 looked at, MP4 re-rendered (379 kB), `.venv/bin/python -m pytest`: 55 passed.

**Not checked**
- The video was still judged from frames, not played.

**State**
- Nothing committed. Nothing running.

---

## 2026-11-27, checkout `leadsense-video`: the whole video planned (production plan and todo list)

**Asked:** plan the whole video as a professional creative director and motion designer would: every phase and the full lifecycle, in a Markdown file; make a todo list and keep it; look online where inspiration is needed. Planning and writing only.

**Research (web, read 2026-11-27)**
- Studio Huncho on SaaS launch videos: one job (a stranger understands the product), structure problem → product → proof → call to action, real UI instead of abstract shapes, script first, must work on mute, plan cut-downs with the script.
- ngram's 2026 playbook: hook in the first five seconds, no logo openings, one call to action, about 2.5 spoken words per second as an upper bound.
- LocalEyes on the animation pipeline: brief, script, style frames, storyboard, animatic, design, animation, sound, review, delivery, each closed by an approval; the animatic is the last cheap place to change timing.
- A breakdown of 720 launch films on r/MotionDesign: the common four-part rhythm (hook 0 to 3 s, problem, kinetic UI, lock-up) and loudness practice.
- One page (Ripplix on UI animation) returned no article text, so nothing was taken from it.

**What was written**
- `saas-video/PRODUCTION_PLAN.md` (v1.0, 21 sections): creative brief, research and its consequences, concept, script, claims register, art direction, motion language, storyboard with frame-by-frame tables for seven beats, hand-offs, sound, deliverables, thirteen phases with five gates, technical pipeline, review rules, quality checks, nine owner decisions, risks, publishing, upkeep, sources.
- `saas-video/TODO.md`: 71 items in phases V0 to V12 (7 done), 9 owner decisions with defaults, rules for keeping the list, a log.
- `saas-video/STORYBOARD.md` removed: its content is now sections 7 to 9 of the plan.
- Phase V in `TODO_CHECKLIST.md` reduced to a pointer, so the video has one list, not two.

**Creative decisions and why**
- **Concept "Signal in the noise".** The product already owns the idea: a pulse-line logo, the tagline "Keep your opportunity radar on.", a line chart on the dashboard. One line runs through all seven beats and changes job in each (flat line, pulse, clock ring, connectors and gauge, chart, pulse). It gives the eye one thing to follow and makes the motion continuous instead of a slide show.
- **45 seconds, not 30.** Six beats in 30 s left under five seconds each, too short to read a line and see the product act. Research puts small single-purpose products at 30 to 45 s. A Problem beat was added, so there are seven.
- **Hook first, logo at 0:09 and only 3.5 s long.** Research is consistent that logo openings lose viewers. The first pass of the logo scene (4 s) will be shortened.
- **No voice-over.** The audience watches on mute; the on-screen text is the script (about 50 words).
- **Two worlds.** Dark for the outside world and the brand, light for inside the product. Entering the product is a move from dark to light.
- **Stage and caption band** for the product beats: the picture on top, one line of text below. They never compete, and square or vertical versions can be reframed later without rebuilding.
- **Every cut is a hand-off.** One object survives each change of beat (line, tile, card, row, dark block). The last one is found in the real dashboard: its dark block already carries the tagline, so it can grow into the end card.
- **All beat lengths are multiples of 15 frames**, one beat at 120 BPM, so a track can be laid under it without re-timing.
- **Style frames are built in code as stills** and then animated, so the look is approved early and nothing is thrown away.

**Honesty check found one real problem**
- The video's main product claim, a comfort score from 0 to 5 worked out from the issue's tech stack, is the decided design (D1) but not what the code does today: the score is a sum (the example stack gives 13, not 4) and the tech stack of a synced issue is not really detected (B5, Q6). The plan records this in a claims register and makes it owner decision O8: build now, publish after B5.

**Trade-offs**
- One video list in `saas-video/TODO.md` instead of the root checklist: the root file stays readable, at the price of a second place to look. The root file points to it and carries the counts.
- Items in `TODO.md` point to plan sections instead of repeating the full steps. With 71 items, repeating would bury the list; the plan is the single place where a beat is specified.
- Design tokens: the plan's tables are the source of truth. Code will hold them twice (a tokens file for generated parts, literal values on hand-editable elements), because the Remotion skills need literals for Studio editing.

**Checks**
- Beat lengths add up to 1350 frames; all are multiples of 15. Text contrast values in the plan were calculated, not estimated. Sound cue frames were checked against the beat tables (one cue row was wrong and was corrected).
- No code changed. `.venv/bin/python -m pytest`: 55 passed. `npm run lint`: clean.

**State**
- Nothing committed. Nothing running. Waiting at gate G1 (owner decisions O1, O2, O5).

---

## 2026-11-27, checkout `leadsense-video`: product video, step V1 (project, skills, storyboard, first scene)

**Asked:** make a SaaS video for this project with fluid motion graphics, use skills found online, in a separate directory named `saas-video`.

**How the work was cut**
- A whole video is a large task, so the standing rule applies: it was split into nine items (Phase V in `TODO_CHECKLIST.md`) and only V1 was done.

**Research**
- Neither Ink nor Claude Code generates video directly. The usual way is Remotion: the video is React code and a headless browser renders it frame by frame to MP4.
- Skills found:
  - `remotion-dev/skills` (official, 14 skills): API rules. Installed.
  - `Liamrjohnston/remotion-motion-graphics-skill` (MIT, third party, 4 skills): taste and camera rules. Only `cinematic-camera/SKILL.md` was copied, as reading material.
- Why the third-party pack was not installed whole: its main skill demands that every build passes its own gate script and asks for Instagram formats (4:3 or 9:16). Running an unknown script from the internet is a supply-chain risk, and the format does not fit a 16:9 product video. Its useful ideas (one world with a moving camera; hold, move, hold; flat colours; real UI only) are written into `saas-video/STORYBOARD.md`.

**What was done**
- `.venv` built with the usual recipe (in the background) so the Python suite can run.
- `npx create-video@latest --yes --blank --skills saas-video` with `TMPDIR`, the npm cache and `HOME` pointed inside the repo (`.venv/tmp`), so nothing was written outside it. Result: Remotion 4.0.547, React 19, skills in `saas-video/.agents/skills/` (`.claude/skills` is a link to it), `skills-lock.json` with a hash per skill.
- `npx remotion add @remotion/google-fonts` for Space Grotesk and DM Sans, the dashboard's fonts.
- Template file `src/Composition.tsx` removed. New: `src/fonts.ts`, `src/scenes/LogoReveal.tsx`, `src/LeadSensePromo.tsx`, `src/Root.tsx` (rewritten), `STORYBOARD.md`, `README.md` (rewritten).
- Scene 2, logo reveal (4 s): three faint radar rings grow from the centre; the butter tile springs in with a small overshoot and turn; the pulse line draws itself; a ping ring leaves the tile; the wordmark slides out of the tile while the lockup re-centres; the tagline from the dashboard rises in; the whole lockup drifts 5% larger so the hold is never dead.

**Decisions and trade-offs**
- 1920×1080 at 30 fps, about 30 s, no voice-over: the normal shape for a landing-page video. Sound is its own item (V8) because it needs the owner's choice of track.
- Colours, fonts, logo and the tagline come from `frontend/index.html`, so the video looks like the product.
- The skills ask for inline literal values in `style` and inline `interpolate()` calls, so Remotion Studio can edit them. That is why colours are repeated in the scene file instead of living in one theme file. Trade-off accepted: a little repetition for a video that can be tuned by hand in Studio.
- The wordmark is revealed by animating the width of a clipping box. The final width (984 px) is measured from a rendered frame, not computed. It must be re-measured if the font size changes.
- `out/` stays git-ignored (template default). Whether the final MP4 is committed is part of V9.

**Debugging**
- First frame check: the lockup sat 16 px left of centre (clip box 1010 px, wider than the text). Measured the text edges in the frame, set 984 px, re-rendered: centred.
- The ping ring crossed the "L" of the wordmark while it faded in. Moved the ping 0.1 s earlier and made it smaller (to 1.55× instead of 1.9×).
- Drawing the pulse line with `stroke-dasharray="1 1"` would leave a round dot at the far end before the draw starts (a zero-length dash with round caps). `"1 1.5"` moves that dash boundary off the path.
- A source note placed above the `---` block of the copied skill would have broken its front matter; it was moved below.

**Checks**
- `npm run lint` (eslint + `tsc`): clean.
- Frames 20, 40, 50, 55 and 119 rendered and looked at.
- `out/leadsense-promo.mp4`: 120 frames, 390 kB.
- `.venv/bin/python -m pytest`: 55 passed. `pytest.ini` has `testpaths = tests`, so pytest never walks into `saas-video/node_modules`.

**Not checked**
- The video was not played in a player or in Remotion Studio; only still frames were looked at.

**State**
- Python code unchanged. New folder `saas-video/` (untracked). Nothing committed. Nothing left running.

---

## 2026-11-27, session 1, ninth pass: open promises checked, none found

**Asked:** carry out any promise that is still open; otherwise make no further recommendations or promises.

**Check**
- Went back through every reply of this session. One promise was made: when the independent tester was started, to check its findings, report them and add them to the checklist. That was done in the seventh and eighth passes.
- The "Next steps" lines in other replies named the checklist order. They were not commitments to do the work unasked.
- Result: no promise is open, so no work was started.

**Owner instruction recorded**
- From now on replies carry no recommendations and no "next steps" unless a real promise was made. The order of work stays in `TODO_CHECKLIST.md`, where the owner can pick from it.

**State**
- No code or checklist change. 55 tests pass. Nothing committed. Nothing running.

---

## 2026-11-27, session 1, eighth pass: completeness check of the tester's findings, and clean-up of background work

**Asked:** are all findings in the checklist? And nothing may keep running in the background: close or delete any background task or automation.

**Completeness check**
- Went through the tester's 25 findings and every sub-point against `TODO_CHECKLIST.md`. Most were there after the seventh pass. Eight details were missing or too thin and were added:

| Detail from the report | Where it went |
|---|---|
| `/health` says healthy on a database without tables | B9: the check must query the `leads` table, because a bare `SELECT 1` would still pass |
| An unhandled 500 has no CORS header, so the dashboard sees a network failure | S18 |
| No GitHub API-version header; the default timeout is 300 s | S4 |
| `http://a.example\` accepted as an origin | S35: allow only letters, digits, dots, hyphens in the host |
| Upper-case variant of a URL and 20 parallel posts both give 500 | B4: only catching the database error fixes the parallel case |
| "Added" toast when the reload fails; search box hidden on small screens | Q10 |
| `HEAD /leads/` answers 405 | B11 (was left out on purpose in the seventh pass; now listed as low priority, so the list is complete) |
| The tester's "could not test" list | new Q15: real browser, fresh install, one real GitHub call, scheduler on, non-SQLite database |

- Added a table at the end of the checklist that maps each of the 25 findings to its item, so the answer to "is everything in?" can be checked by anyone. A script confirmed that every item ID named in the table exists.
- Counts: 11 done, 65 open.
- Lesson from this: "merged the findings" was true for the headline of each finding but not for every sub-point. A mapping table would have shown the gaps at once.

**Background work**
- This conversation: no background shell tasks, no monitors, no routines (all three lists are empty). The tester agent has status "completed"; it is not running.
- Processes: nothing from this project is running. Ports 8000, 8765 and 5500 are closed. No database file was left in the repo.
- A process list showed Python and pytest processes on this machine. Their working folders belong to other projects (other Ink sessions), not to this repo, so they were left alone. To tell whose they were, their working-folder paths were read from the process table; no file outside this repo was opened.
- Scratch clean-up inside `.venv/tmp`: removed `conftest.bak` and `mut.bak` (left from mutation checks). Kept on purpose: `probe.py`, `probe2.py` and `fresh-eyes/` (reproduction scripts named in this journal), `install.log`, pytest's cache and temp folders.

**State at end of pass**
- No code changed. 55 tests pass. Nothing committed. Nothing running.

---

## 2026-11-27, session 1, seventh pass: independent test by a separate agent

**Asked:** run a separate agent that knows nothing about the project, have it test the project and find bugs.

**How it was set up**
- One general-purpose agent, started with a written brief only. It was told not to read `TODO_CHECKLIST.md`, `PROJECT_JOURNAL.md` or `PROJECT_WALKTHROUGH_AND_LESSONS.md`, so its findings would not be shaped by ours. It could read the code, the README and the tests.
- Its rules were the owner's rules: stay inside the repo, no real network (GitHub faked), temporary files under `.venv/tmp/fresh-eyes/` only, existing `.venv`, no changes to project files, no fixes. It could start the real server only on `127.0.0.1` with `SCHEDULER_ENABLED=false` and a database inside `.venv/tmp`.
- It was asked for evidence: a reproduction and the real output for each finding, and a clear split between "ran it" and "read it".
- Trade-off of hiding our notes: it spent time re-finding known bugs. That was wanted, as a check that the checklist is right and nothing was mis-rated.

**What it did**
- Ran the suite (55 passed), wrote its own harness modelled on `tests/conftest.py`, ran the app in-process and as a real server on `127.0.0.1:8765`, ran the Alembic migrations on a fresh file, and ran the dashboard's script in Node with a stubbed page.
- It reported 25 findings. Its verdict: the security work held up under attack, but the product is not reliable, because the main feature (the sync button) is broken and the green test suite does not show it.

**Checking its report**
- Its report is a claim, not a fact, so the new findings were re-run here before they went into the checklist (throwaway script in `.venv/tmp/verify/`, deleted afterwards). All of them reproduced:

| Finding | Re-run result | Checklist |
|---|---|---|
| Long non-ASCII URL: `POST` 500, row saved, `GET /leads/` 500 from then on; same through the scheduled job | reproduced both ways | new S34 (critical) |
| Repeated URL in one GitHub batch: real session settings raise `IntegrityError`, the test fixture saves quietly | reproduced: `autoflush=False` fails, `autoflush=True` passes | new 1.3, B2 |
| Lone surrogate in a JSON title gives 500 | reproduced | S7 |
| `GET /leads` with `Host: evil.example` redirects to `http://evil.example/leads/` | reproduced (307) | S10 |
| `CORS_ORIGINS` accepts `:99999`, `:abc`, `http://.`, `:80` | reproduced | new S35 |
| `SYNC_INTERVAL_MINUTES=999999999999` crashes start-up with `OverflowError` | reproduced | new B12 |
| `%` in `Database_URL` breaks Alembic | reproduced | new B13 |
| "Top stack" card reads tags from the object prototype | confirmed in the code (`const stacks = {}`) | new Q12 |
| Chart is a fixed list of 16 points; status badges are static text | confirmed in the code | new Q13 |
| Dashboard says "/ 10" and offers "Score 7+" | confirmed in the code (lines 146, 171) | B5 |

- Findings that matched items already on the list (and so confirm them): sync 500 (B1), frozen `created_at` (B3), duplicate URL 500 (B4), no limits or login (S7, S16, S9, S11, S12), bad GitHub items (S15), score sum (B5), `/health` (B9), no host check (S10), config traps (B11), no timeout (S4), CDN script (S13, S23), link scheme (S24), one toast for every failure (Q10), two workers (Q11), README drift (now Q14), `temp.py`, UTF-16 requirements, `from_attribute` typo.
- What it said works: migrations (upgrade, downgrade, `alembic check` clean), create and list on a real server including 60 parallel creates, the scheduled job, the sync error mapping, the keyword allow-list (it also tried tabs, slashes, full-width and Arabic digits), CORS and the Origin check (also trailing-slash and comma-joined origins), and HTML escaping in the dashboard for every payload it tried.

**What this showed about our own work**
- *The harness had a real flaw.* The test session was built with default options, the real one with `autoflush=False`. On the duplicate path the two behave differently, so a test would pass where production fails. This is item 1.3 and is first in the order now: tests on a different configuration prove less than they seem to.
- *A green suite was read as more than it is.* All 55 tests are about the harness and the defences. No test sends a new issue through `POST /leads/sync`, so the suite stayed green with the main feature broken. That was a deliberate order (security first, B1 with its own item), but the tester is right that the README's main promise fails today. B1 with B2 moves up to directly after S34.
- *One critical bug was missed in two audits.* The long-URL case needs three facts together: Pydantic checks the length before encoding, the stored value is the encoded one, and the response model validates again. The second probe even tried a 3,000-character URL (refused) and stopped there.
- *Leftovers.* The tester found `tests/__pycache__/test_zz_probe...pyc`, left from the mutation check in the third pass. Deleted. Git-ignored, but untidy.

**Rule check on the agent**
- `git status --short` after its run is identical to before. No server process is left (`pgrep` is empty). Its scripts and one `server.log` remain in `.venv/tmp/fresh-eyes/`.
- It reported two incidental touches outside the repo, neither read by it: the tool runner stored one oversized output under `~/Library`, and one `lsof` call printed a system warning. Noted here because the rule is strict.

**Checklist changes**
- New: S34, S35, 1.3, 1.4, B12, B13, Q12, Q13, Q14. Extended with the tester's evidence: S7, S10, S15, S21, B1, B2, B3, B5, B11, Q10.
- Counts: 11 done, 64 open. New order at the top: 1.3, S34, then B1 with B2.
- Not adopted: the tester's remark that `HEAD /leads/` returns 405. It is true but nothing uses `HEAD`.

**State at end of pass**
- No code changed in this pass. 55 tests pass. Nothing committed.

---

## 2026-11-27, session 1, sixth pass: S5 (scheduler interval) and S6 (SQL echo off)

**Asked:** "okay go". Next two items in the checklist order.

**What changed**
- `app/core/config.py`: three settings.
  - `SYNC_INTERVAL_MINUTES: int = Field(default=60, ge=5)`.
  - `SCHEDULER_ENABLED: bool = True`.
  - `DB_ECHO: bool = False`.
- `app/main.py`: new function `build_scheduler()`. It adds the sync job only when `SCHEDULER_ENABLED` is true, with the interval from settings, `id='github_sync'`, `max_instances=1` and `coalesce=True`. The lifespan now calls it. The hard-coded `minutes=0.5` and its "change later" comment are gone.
- `app/db/session.py`: `echo=settings.DB_ECHO` instead of `echo=True`.
- `tests/conftest.py`: pins the three new settings before the app is imported.
- `tests/test_security.py`: 4 new tests (7 cases) and a `defaults` fixture that builds `Settings` with no environment values and no `.env`, to check what ships.
- `README.md`: new "Configuration" table; the start-up text now says 60 minutes.

**Decisions and trade-offs**
- *Default 60 minutes.* It is the value the original code comment asked for. GitHub's unauthenticated search limit is about 10 requests a minute, so 60 minutes is far inside it and leaves room for the sync button.
- *A floor of 5 minutes, checked at start-up.* The bug was a test value that shipped. A floor makes that mistake impossible to repeat: `0`, `0.5`, `4` and negative values stop the app with a validation error. Cost: nobody can poll faster than every 5 minutes without changing code; for a personal tool that is the point.
- *First run is one interval after start-up.* APScheduler's interval trigger waits one full interval first. Running at start-up was considered and rejected: with `uvicorn --reload` every saved file restarts the server, which would call GitHub on every save. The dashboard button covers "fetch now".
- *`max_instances=1` and `coalesce=True`.* A slow GitHub answer can no longer overlap the next run, and runs missed while the machine slept collapse into one instead of firing in a burst.
- *`SCHEDULER_ENABLED`.* Lets the API run without any background calls (development, a second worker). It also makes the start-up path testable.
- *`build_scheduler()` as a plain function.* The job settings can be checked without starting an event loop or waiting for time to pass: build, read the job, compare.
- *`DB_ECHO` as a setting, not just `False`.* Echo is useful when debugging a query, so it stays one environment variable away, but is off by default.

**Tests added**

| Test | Cases | Protects |
|---|---|---|
| `test_sync_job_runs_hourly_without_overlap` | 1 | shipped defaults give a 60-minute job with `max_instances=1`, `coalesce=True` |
| `test_sync_interval_has_a_floor` | 4 | `0`, `0.5`, `4`, `-60` are refused |
| `test_scheduler_can_be_switched_off` | 1 | no job is added; the app starts and stops cleanly through the real lifespan |
| `test_sql_echo_is_off` | 1 | default is off and the engine is built with echo off |

- `test_scheduler_can_be_switched_off` is the first test that runs the real lifespan (`with TestClient(app)`). It is safe because no job exists to fire.

**Checks run**
- Full suite: `55 passed, 1 warning` (the known B7 warning).
- Mutation checks, each restored and the suite re-run green:

| Defence switched off | Result |
|---|---|
| interval hard-coded back to 0.5 | 1 test failed |
| `max_instances=3` | 1 failed |
| `coalesce=False` | 1 failed |
| `SCHEDULER_ENABLED` ignored | 1 failed |
| floor removed | 3 failed (`0.5` is still refused, because it is not a whole number) |
| default changed to 1 minute, floor kept | 2 errors: pydantic-settings validates defaults, so `Settings()` itself refuses to build |
| engine built with `echo=True` | 1 failed |
| `DB_ECHO` default `True` | 1 failed |

**Found on the way**
- pydantic-settings validates default values (plain Pydantic models do not). A default below the floor cannot ship; the app would not start.
- `max_instances=1` works per process. Two server workers mean two schedulers and double fetches. Added as Q11.
- Starting the server is now quiet (no GitHub call for 60 minutes, no SQL echo), so a real-browser check of the dashboard on port 5500 no longer costs GitHub quota. Still not done here: no browser was used in this session.

**State at end of pass**
- 55 tests pass. Changed in this pass: `app/core/config.py`, `app/main.py`, `app/db/session.py`, `README.md`, tests, docs. Nothing committed. Next in order: S8, then tier 2 starting with S7.

---

## 2026-11-27, session 1, fifth pass: S2 (no internal error text) and S3 (keyword validation)

**Asked:** "okay go". Next two items in the checklist order.

**What changed**
- `app/services/github.py`
  - New exceptions `ProviderError` and `RateLimitError(ProviderError)`.
  - Status handling: 429, or 403 with `x-ratelimit-remaining: 0` or a `retry-after` header, raises `RateLimitError`; any other non-200 raises `ProviderError`.
  - New `KEYWORD_PATTERN = ^[A-Za-z0-9.][A-Za-z0-9 +.#-]{0,49}$`. `fetch_leads` checks the keyword with `re.fullmatch` before anything else and raises `ValueError`.
- `app/api/leads.py`
  - `keyword` is now `Query("fastapi", pattern=KEYWORD_PATTERN)`: a bad keyword gets 422 before any code runs.
  - `RateLimitError` gives `429 "GitHub rate limit reached. Try again later."`; every other exception gives `502 "Could not fetch leads from GitHub."`. The real error goes to the server log (`logger.exception`).
- `tests/conftest.py`: the fake GitHub now keeps its headers in a `CIMultiDict`, like the real `aiohttp` response, so header names are case-insensitive in tests too.
- `tests/test_security.py`: 5 new tests (24 cases).

**Decisions and trade-offs**
- *502, not 500.* The failure is in a service behind the API, not in the API. 502 says that, and the dashboard can tell "GitHub is down" from "LeadSense is broken". 429 is passed on so a client knows that waiting helps.
- *Catch every exception in the route, not only `ProviderError`.* Network errors from `aiohttp` are not wrapped yet (that is S4). Catching everything guarantees a fixed sentence today. Cost: a programming error inside the provider would also show as 502; the traceback is in the log.
- *When is 403 a rate limit?* GitHub uses 403 both for "forbidden" and for rate limits. Only a 403 with `x-ratelimit-remaining: 0` or `retry-after` is treated as a rate limit, so a real permission problem is not reported as "try again later".
- *Allow-list for the keyword, not escaping.* The keyword sits inside a quoted phrase: `"{keyword}" state:open type:issue`. Escaping quotes depends on GitHub's parser. Allowing only letters, digits, space and `+ . # -` leaves nothing to escape: no quote to end the phrase and no colon to form a qualifier. Cost: keywords with other characters (for example `node/express` or non-English words) are refused; the pattern is one line to widen.
- *First character must be a letter, digit or dot.* That refuses blank keywords without a lookahead. Lookaheads are not available: FastAPI passes `pattern` to Pydantic, whose regex engine (Rust) has no lookaround.
- *Check in two places.* The route check gives a clean 422. The provider check protects every other caller, today the scheduled job and later a keyword list from settings (B10). Both use the same constant, so they cannot drift.
- *`re.fullmatch`, not `re.match`.* In Python `$` also matches just before a trailing newline, so `re.match` would accept `"fastapi\n"`. `fullmatch` does not.
- *Where the pattern lives.* In `app/services/github.py`, because it describes what is safe for GitHub's search syntax. Another provider may need a different rule.

**Tests added**

| Test | Cases | Protects |
|---|---|---|
| `test_sync_hides_internal_errors` | 1 | body is the fixed 502 sentence; the real text is in the log only |
| `test_sync_maps_github_failures_to_fixed_answers` | 5 | 500 and plain 403 give 502; 429 and rate-limit 403 give 429 |
| `test_sync_refuses_unsafe_keywords` | 6 | quote + qualifier, `label:bug`, 51 chars, empty, blanks, newline: 422 and GitHub not called |
| `test_provider_refuses_unsafe_keywords` | 6 | same inputs raise `ValueError` in the provider, no call made |
| `test_sync_accepts_plain_keywords` | 6 | `fastapi`, `c++`, `c#`, `.net`, `aws lambda`, 50 chars pass and reach GitHub unchanged |

**Checks run**
- Full suite: `48 passed, 1 warning` (the known B7 warning).
- Mutation checks, each restored and the suite re-run green:

| Defence switched off | Tests that failed |
|---|---|
| route returns the exception text | 3 |
| route ignores `RateLimitError` | 3 |
| provider never raises `RateLimitError` | 3 |
| route pattern removed | 6 (got 502 from the provider check instead of 422) |
| provider check removed | 6 |
| pattern loosened to "any 1 to 50 characters" | 6 |

**Notes**
- The "route pattern removed" run shows the two layers working: with the route check gone, the provider check still stopped every bad keyword before GitHub was called.
- The scheduled job still prints the provider's error text with `print`. That is the server console, not a client, so it is outside S2; it is listed under B10 and S20.
- The dashboard shows one generic "Sync failed" message for every failure. It works with the new status codes; showing the API's sentence is Q10.

**State at end of pass**
- 48 tests pass. Changed in this pass: `app/services/github.py`, `app/api/leads.py`, tests, docs. Nothing committed. Next in order: S5, then S6.

---

## 2026-11-27, session 1, fourth pass: S1 (CORS allow-list) and S14 (Origin check on writes)

**Asked:** "okay go". The next two items in the checklist order were S1 and S14; S14 is written as "do right after S1". First change to app code.

**What changed**
- `app/core/config.py`: new setting `CORS_ORIGINS`.
  - Default: `http://127.0.0.1:5500`, `http://localhost:5500` (where the dashboard is served) and `http://127.0.0.1:8000`, `http://localhost:8000` (the API's own address, needed once S10 serves the dashboard from the API).
  - In the environment or `.env` it is a comma-separated list. `Annotated[list[str], NoDecode]` stops pydantic-settings from demanding JSON for a list.
  - A validator trims, lower-cases and removes a trailing slash, then refuses anything that is not an exact `http(s)://host[:port]`: `*`, `null`, wildcards in the host, paths, other schemes, user names. A bad value stops the app at start-up with a clear message.
- `app/main.py`:
  - `CORSMiddleware` now uses the list, `allow_credentials=False`, methods `GET` and `POST`, headers `Accept` and `Content-Type`.
  - New middleware `reject_foreign_origin_writes`: for any method other than `GET`, `HEAD`, `OPTIONS`, a request that carries an `Origin` header not on the list gets `403 {"detail": "Origin not allowed"}` before any route code runs.
- `tests/conftest.py`: pins `CORS_ORIGINS=http://127.0.0.1:5500` before the app is imported.
- `tests/test_security.py`: new file, 8 tests (15 cases).
- `README.md`: new dashboard instructions.

**Decisions and trade-offs**
- *Allow-list instead of a pattern.* Starlette also offers `allow_origin_regex`. A plain list is easier to read and cannot be too wide by accident.
- *No credentials.* The API has no cookies or login, so `allow_credentials` was never needed. With it on, Starlette echoes the caller's origin, which is what made `*` dangerous.
- *`file://` no longer works.* A page opened from disk has the origin `null`. Allowing `null` would also allow every sandboxed frame on every website, so it is refused. Cost: the dashboard must now be served on port 5500 (one command, in the README) until S10 serves it from the API. This is a visible change for the owner.
- *Requests without an `Origin` header pass the write check.* Browsers always send `Origin` on cross-site writes; curl, scripts and the scheduled job do not send it. Blocking them would break normal use and add nothing against browsers. Non-browser callers are the job of S12 (API key).
- *No comparison with the `Host` header.* "Origin equals Host" looks like a neat way to accept same-origin requests, but in a DNS-rebinding attack both are the attacker's name and would match. Only the fixed list is trusted.
- *Order of middleware.* The write check is added after CORS, so it is the outer layer and rejects first. Preflight (`OPTIONS`) is left to `CORSMiddleware`, which answers 400 for an unknown origin.
- *Settings are read once at import.* Changing `CORS_ORIGINS` needs a restart. Accepted; it is simple and matches how the engine is built.

**Tests added**

| Test | Cases | Protects |
|---|---|---|
| `test_allowed_origin_can_read` | 1 | listed origin gets the CORS header, and no credentials header |
| `test_unknown_origin_gets_no_cors_headers` | 1 | other sites cannot read answers |
| `test_preflight_allows_only_listed_origins_and_methods` | 1 | preflight: 200 and `GET, POST` for a listed origin, 400 for others |
| `test_cors_setting_refuses_loose_origins` | 6 | `*`, `null`, wildcard host, path, `ftp`, user name |
| `test_cors_setting_reads_a_comma_list` | 1 | parsing, normalising, local-only defaults |
| `test_foreign_origin_cannot_trigger_sync` | 2 | evil origin and `null` get 403, GitHub is never called |
| `test_foreign_origin_cannot_create_a_lead` | 1 | 403 and nothing stored |
| `test_dashboard_and_scripts_can_still_write` | 2 | listed origin and no origin still work |

**Checks run**
- Full suite: `24 passed, 1 warning` (the warning is the known B7 one).
- Mutation checks, each restored afterwards and the suite re-run green:

| Defence switched off | Tests that failed |
|---|---|
| `allow_origins=["*"]` | 3 (allowed read, unknown origin, preflight) |
| `allow_credentials=True` | 1 |
| `allow_methods=["*"]` | 1 |
| validator's exact-origin test | 3 (`null`, path, `ftp`) |
| validator's `*` and `@` test | 2 (wildcard host, user name) |
| write check middleware | 3 |

- `.env` form, tried in a scratch folder under `.venv/tmp`: `CORS_ORIGINS=http://127.0.0.1:3000, http://localhost:3000/` loads as two clean origins; `CORS_ORIGINS=*` stops the import with "CORS_ORIGINS needs exact origins like http://127.0.0.1:5500, got '*'".

**Debugging note**
- The first mutation of the validator (`if False and not exact or ...`) made only 3 of the 6 cases fail. Reason: `and` binds tighter than `or`, so the `*` and `@` checks were still active. A second mutation removed those two checks and the other cases failed. Lesson: check that a mutation really switched off what was meant.

**What is still open after this**
- A hostile page can still send a plain `GET`; it cannot read the answer. With DNS rebinding it could read (S10).
- Anything that is not a browser (no `Origin` header) can still read and write (S12, on hold).
- Not checked in a real browser: the dashboard served on port 5500 against a running API. Starting the server also starts the 30-second GitHub job (S5), so this was left for the owner or for after S5.

**State at end of pass**
- 24 tests pass. Changed: `app/core/config.py`, `app/main.py`, `README.md`, tests, docs. Nothing committed. Next in order: S2, then S3.

---

## 2026-11-27, session 1, third pass: test harness (items 1.1 and 1.2)

**Asked:** "move on". The next item in the checklist order was the test harness, so that is all that was done. App code is unchanged.

**New files**
- `requirements-dev.txt`: `-r requirements.txt`, `pytest==9.2.0`, `httpx2==2.16.2`.
- `pytest.ini`: `testpaths = tests`, `pythonpath = .`, `cache_dir = .venv/tmp/pytest_cache`.
- `tests/conftest.py`: the harness.
- `tests/test_smoke.py`: 9 tests.
- `README.md`: a short "Running the tests" section.

**How the harness works, and why**
- *Order of lines in `conftest.py`.* `TMPDIR`, `PROJECT_NAME` and `Database_URL` are set before `app` is imported, because `Settings()` and the engine are created at import time. `tempfile.tempdir = None` makes Python re-read `TMPDIR`, so `tmp_path` also lands in `.venv/tmp`.
- *`no_network` (autouse).* Wraps `socket.socket.connect` and `socket.getaddrinfo`. Anything that is not loopback raises `RuntimeError`.
  - Why `getaddrinfo` too: an unmocked `aiohttp` call first does a DNS lookup, which is itself a network call, before it ever connects.
  - Why loopback stays open: on Windows, asyncio builds its internal wake-up socket pair by connecting to `127.0.0.1`. The `requirements.txt` (UTF-16, `colorama`) shows the project was started on Windows, so blocking everything would break every test there. Trade-off: a test could talk to a server on the same machine without being stopped. Accepted, since the rule is about external services.
- *`session_factory`.* A new in-memory SQLite engine per test with `StaticPool`, so every session shares the one connection that holds the tables. It also replaces `app.services.automation.session`, so the scheduled job writes to the same test database as the API.
- *`client`.* Overrides `get_db` and builds `TestClient(app)` without a `with` block. The lifespan never runs, so the scheduler never starts and no job fires during tests.
- *`fake_github(items, status, headers, error)`.* Replaces `aiohttp.ClientSession` as seen from `app/services/github.py`. One small class plays the session and the response, and records `session_kwargs` and `calls`, which later items (S3, S4) need for their assertions.
- *`issue(number, title, login)`.* Builds one GitHub search item. It is a fixture rather than an import, so test files need no path tricks.
- *Style.* Plain sync tests; coroutines run with `asyncio.run`. No async plugin, so there is one less dependency and no event-loop settings to get wrong.

**The 9 tests**

| Test | Protects |
|---|---|
| `test_root_is_alive` | the app imports and answers |
| `test_leads_start_empty` | the test database is wired into the API |
| `test_create_lead_is_stored_and_listed` | create and list round trip |
| `test_each_test_gets_its_own_database` | no data leaks from one test to the next |
| `test_fetch_leads_maps_github_items` | field mapping and the exact search string sent to GitHub |
| `test_fetch_leads_raises_on_github_error` | a non-200 answer is an error |
| `test_scheduled_job_saves_new_leads_once` | the job writes to the test database, scores (`fastapi` = 4) and skips known URLs |
| `test_network_is_blocked` | the guard itself |
| `test_temp_files_stay_inside_the_repo` | the stay-inside-the-repo rule |

**Checks run**
- Full suite: `9 passed, 1 warning in 0.03s`.
- Mutation check 1: made both guards return instead of raise. `test_network_is_blocked` failed ("DID NOT RAISE"). Restored; the file is byte-identical to before.
- Mutation check 2: a throwaway test that called `GitHubProvider().fetch_leads` with no fake. It failed with `RuntimeError: DNS lookup is blocked in tests: 'api.github.com'`, so a forgotten mock cannot reach GitHub. Test file deleted.
- `pip install --dry-run -r requirements-dev.txt`: every line already satisfied, so pip reads the UTF-16 `requirements.txt` through the `-r` include.
- `git status`: only the docs, `pytest.ini`, `requirements-dev.txt` and `tests/` are new; no database file was created.

**Found on the way**
- The one warning is real: `LeadResponse` uses the old class-based `Config` (Pydantic deprecation). Left as it is; it belongs to B7.
- `Settings` rejects unknown keys in `.env`. Tried in a scratch folder under `.venv/tmp`: a `.env` with `GITHUB_TOKEN=x` makes `import app.core.config` fail with "Extra inputs are not permitted". So a stray key in a real `.env` would stop both the app and the tests. Environment variables set in `conftest.py` override `.env` values for known keys, but cannot hide unknown ones. Added to B11.
- Not tested yet on purpose: the known bugs (sync crash, timestamps, duplicate URL). Each gets its test with its own fix item.

**State at end of pass**
- 9 tests pass. App code unchanged. Nothing committed. Next in order: S1, then S14.

---

## 2026-11-27, session 1, second pass: full checklist, security first, and decision D4

**Asked:** fill the checklist with everything that might be needed, security as top priority; take the first option from the last report (D4, the earlier uncommitted work); keep the docs current. Code still unchanged.

**D4: where is the earlier work?**
- Looked everywhere inside this repository:
  - `git branch -a`: only `main` and `origin/main`, both at `9819002`.
  - `git stash list`: empty.
  - `git worktree list`: five Ink worktrees under `.ink/worktrees.noindex/`, all detached at `9819002`, all with a clean status and only the base files.
  - `git ls-remote origin`: GitHub has only `main` at `9819002`.
  - `git for-each-ref`: the only other refs are Ink's own snapshots of this session.
- Result: the earlier harness, security batch and bug fixes are not reachable from here. They can only be in another folder on this machine.
- Decision: redo the work here, one checklist item at a time. Reason: the owner's rule forbids reading outside the repo root, and the folder's path is not known from inside it. Trade-off: some work is repeated, but every step is tested and written down in this checkout, and the designs that worked before are already recorded in the checklist items.
- This stays reversible until the first fix lands: if the owner names the folder and allows reading it, or pushes the work from there, it can be brought over instead.

**Second offline probe (`.venv/tmp/probe2.py`, same set-up as the first)**

| Check | Result | Checklist |
|---|---|---|
| `POST /leads/` with a JSON body sent as `text/plain` | 422 | good: cross-site create needs a preflight (S14) |
| 2 MB title plus 5,000 tags | 200, stored | S7, S16 |
| Extra fields `id: 77`, `comfort_score: 99` | ignored | good |
| Empty title, `http://localhost/x` as URL | 200 | S7 |
| `javascript:alert(1)` as URL | 422 | good |
| 3,000-char URL | 422 (Pydantic's own limit is 2,083, the column is 255) | S7 |
| `/docs`, `/redoc`, `/openapi.json` | 200 | S17 |
| `Host: evil.example` | 200 | S10 |
| Response headers on `/` | only `content-type`, `content-length`, `vary` | S10 |

**Secret scan of git history**
- `git log -p` over all 11 commits, searched for `api_key`, `secret`, `token`, `password`, `ghp_`, `github_pat_`, private-key headers.
- Only hits: the commit title "strengthen local secret ignores" and comments in `alembic.ini` about `%(here)s` tokens. No secrets. Recorded under S19.
- Side note learned here: `git log --all` also walks Ink's snapshot refs (`refs/ink-snapshots/...`), which contain the working tree including the new docs. For history scans, scan `main` only, or expect those hits.

**Checklist rewrite**
- From 29 open items to 62: 33 security, 2 harness, 11 bugs, 10 quality, 6 features. IDs S1 to S13 and B1 to B11 kept their meaning; new items are S14 to S33, Q1 to Q10, 3.4 to 3.6.
- Security phase moved to the top, with a recommended order in six groups. First group = things a web page can reach today or that leak data: S1, S14, S2, S3, S5, S6, S8.
- New security items and why they were added:
  - S14 Origin check on writes: CORS does not stop a browser from sending a simple `POST /leads/sync`; it only hides the answer.
  - S15 GitHub answer treated as untrusted input.
  - S16 body size limit, S17 docs endpoints and bind address, S18 global error handler, S19 `.env.example` and secret rules, S20 logging without leaks, S25 database file location and permissions.
  - S21 and S22 dependency trimming, audit and hash pinning; S23 CSP and local fonts; S24 link scheme check in the dashboard.
  - S29 to S32 process: CI, threat model, regression suite, secret scan.
  - S26 to S28 and S33 are gates tied to future features (Discord, new providers, desktop wrapper, edit/delete endpoints), so the security work is planned before the feature, not after.
- Trade-off in the ordering: the harness (1.1, 1.2) is not a security item, but almost every security item needs it to be testable. It is listed second in the file and named as the prerequisite at the top of the security phase.
- Each item keeps the five parts (why, files, steps, tests, done when) so it can be picked up without this journal.

**Threat model**
- First version written in `PROJECT_WALKTHROUGH_AND_LESSONS.md` section 5. It is the reasoning behind the order above. Owner review is item S30.

**State at end of pass**
- Code unchanged, 0 tests, nothing committed. Changed files: the three docs only.

---

## 2026-11-27, session 1 in this checkout: setup and read-only audit

**Asked:** create `.venv` with pytest and the dependencies, inspect the repo, tests and docs, report what can be worked on next. No code edits.

**Starting state**
- Branch `main` at `9819002` ("chore: strengthen local secret ignores"), clean working tree, 11 commits.
- Tracked files: `app/` (10 small Python files, about 240 lines), `alembic/` (2 migrations), `frontend/index.html` (363 lines), `README.md`, `requirements.txt`, `alembic.ini`, `temp.py`, `.gitignore`.
- No `tests/` folder, no pytest config, none of the three living docs.

**Setup (done)**
```bash
mkdir -p .venv/tmp
export TMPDIR="$PWD/.venv/tmp" PIP_CONFIG_FILE=/dev/null PIP_DISABLE_PIP_VERSION_CHECK=1 PIP_NO_CACHE_DIR=1
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt pytest httpx2
```
- Python 3.15.2 (Homebrew). Install took about 40 seconds; several packages (seen in the log: `MarkupSafe`, `pydantic_core`) have no 3.15 wheels and compile from source.
- Installed: 70 pinned packages from `requirements.txt`, plus `pytest 9.2.0` and `httpx2 2.16.2`.
- `pytest` result: `collected 0 items`, "no tests ran".

**Decisions and trade-offs in the setup**
- `TMPDIR=.venv/tmp`: the rule is to create nothing outside the repo. `.venv/` is already in `.gitignore`, so the temp folder needs no new ignore line.
- `pip` with `--no-cache-dir` and `PIP_CONFIG_FILE=/dev/null` instead of `uv`: pip's cache and user config, and uv's cache, live in the home folder. Cost: no cache, so every reinstall downloads and recompiles. Accepted to keep the rule.
- `httpx2` was added because FastAPI's `TestClient` needs it; with plain `httpx` Starlette prints a deprecation warning. It is not in a requirements file yet, because that would be a file change outside the docs (checklist 1.1).
- `pytest -p no:cacheprovider` and `PYTHONDONTWRITEBYTECODE=1` were used so the first run left no `.pytest_cache` or `__pycache__` behind. `git status` stayed clean apart from the three new docs.

**How the audit was done**
1. Read every tracked file.
2. Wrote a throwaway probe at `.venv/tmp/probe.py` (ignored by git, not part of the project). It sets `Database_URL=sqlite+aiosqlite://`, blocks `socket.socket.connect`, creates the tables in an in-memory database, overrides `get_db`, and uses `TestClient(app)` without a `with` block so the scheduler never starts. GitHub is replaced with `unittest.mock.AsyncMock`.
3. First probe run failed with `ModuleNotFoundError: No module named 'app'`: the script sits in `.venv/tmp`, so the repo root was not on `sys.path`. Fixed by running with `PYTHONPATH=$PWD`. The real tests will not have this problem, because pytest's rootdir handling plus a `tests/` folder (or `pythonpath = .` in `pytest.ini`) puts the root on the path.

**Probe results (all offline)**

| Check | Result | Meaning |
|---|---|---|
| `POST /leads/` with `["python"]` | 200, `comfort_score: 0` | manual leads are never scored |
| Same body again | 500 | duplicate URL is an unhandled `IntegrityError` |
| Second lead 1.1 s later | same `created_at` as the first | timestamp default is evaluated once at import; value has no time zone |
| `POST /leads/sync`, fake GitHub returns 1 new issue | 500 | `Lead(score=...)`: the column is `comfort_score` |
| `POST /leads/sync`, provider raises `Exception("secret internal detail")` | 500, body contains the text | internal errors leak to the client |
| `calculate_score(["python","fastapi","django"])` | 12 | score is a sum, not 0 to 5 |
| CORS preflight from `https://evil.example` | origin echoed back, `allow-credentials: true` | any website can call the API |
| `GET /health` | `database: not_connected` | hard-coded |
| Console output | every SQL statement printed | `echo=True` |

**Findings from reading only (not run)**
- Scheduler interval is `minutes=0.5` with a comment to change it to 60.
- GitHub client: no timeout, no `User-Agent`, no rate-limit handling, crashes on `user: null`.
- `keyword` is unvalidated and is placed inside the GitHub search string.
- The sync loop exists twice (route and job); the route copy has the `score=` bug, the job copy is correct. This is why the background sync works while the button fails.
- `temp.py` is a Hacker News scratch script that makes network calls when run.
- `requirements.txt` is UTF-16 LE with CRLF and lists many packages the app never imports.
- Dashboard: escapes all values before `innerHTML` (good), links use `rel="noopener noreferrer"` (good), loads Tailwind from a CDN script and Google Fonts.
- Alembic: `env.py` takes the URL from settings; two migrations (`fresh_init`, `add_author`). Not run in this session.
- Git ignore already covers `.venv/`, `.env*`, databases and key files.

**Important context: earlier work is not in this checkout**
- Notes kept from a previous session on this repository say that a test harness (about 53 tests), a security batch and ten bug fixes were completed in a different checkout and were never committed.
- This folder is the clean base commit and contains none of that. The other folder was not read: the rule forbids reading outside this repo root.
- So the checklist here starts again from the audit. It reuses the designs that the earlier notes recorded as working (network-blocking fixture, in-memory `StaticPool` engine, `TestClient` without lifespan, shared `save_new_leads`, `Cooldown` with an injected clock). Whether to bring the old work over or redo it here is owner decision D4 (settled in the second pass, see the entry above).

**Owner decisions carried over**
- D1: score is a true 0 to 5 average, unknown tech = 0.
- D2: API key on write endpoints is wanted, but not yet.
- D3: dashboard CSS approach is still open.

**State at end of session**
- Code unchanged. New files: `TODO_CHECKLIST.md`, `PROJECT_JOURNAL.md`, `PROJECT_WALKTHROUGH_AND_LESSONS.md`. Nothing committed.
- Tests: 0.
