# LeadSense project journal

Newest entry first. Each entry says what was asked, what was done, what was found, what was decided and why.

---

## 2026-11-28, checkout `leadsense-video-main`: second run of the two agents; independent review of V1.7

**Asked:** okay go ahead.

**How it was read.** The next item in the list was the owner's gate (V1.5), which only the owner can answer. The list says work continues on the defaults until a decision is answered, so the same two agents got one task each: the builder the next item that is not the owner's (V2.1, the entry below), the reviewer the item the builder had just finished (V1.7). The gate was left open and no decision was ticked.

**Review of V1.7: done and right; what the owner is shown is true.** The reviewer measured all 13 rows of the seven candidates on pixels (equal to the printed margins within 1 px), rendered the sheet again (identical byte for byte), compared the cells with the cut, and compared v0.3 with v0.2 (different only on frames 7 to 113 and 195 to 269). No *must*. Four *like*:
1. A missing candidate for beat 7: the one clean break, "Keep / your opportunity radar on.", fits at 132 px. Checked here by arithmetic: 1823 px at 150 px times 132/150 is 1604 px, under the 1640 px between the margins. The sheet's sentence "no break follows the rule and fits" holds only at 150 px.
2. The watch guide does not mention the candidates image.
3. The check line "never inside one" has no exception, and beat 7 fails it today.
4. An unknown candidate id renders a cropped sheet without an error.

**What was done with them.** One new item before the gate, V1.9, holds all four, plan first, and leaves `timeline.ts` alone. It does not decide the exception to the rule: the owner's pick at G1 becomes the rule. The reviewer's recommendation for beat 7, (b) one row, is written with the table and on V1.5, with its reasons (the only option that splits no phrase; the sentence comes from beat 6 as one row and leaves as a one-row tagline, so two rows would reflow twice).

**The builder's run (V2.1)** was checked before it was reported: `git status`, the tokens file read, the diff of `fonts.ts` and `package.json`, `npm run check` (502 checks) and pytest (55) run again, no process left.

**Checks after writing the review in.** `npm run check` passes with 512 checks; `.venv/bin/python -m pytest`: 55 passed.

**State.** 83 video items, 13 done; next in order V1.9, then the owner's gate V1.5; the next item after that which is not the owner's is V2.14. Both agents idle. Nothing committed. Nothing running.

---

## 2026-11-28, checkout `leadsense-video-main`: video item V2.1, design tokens and fonts

**Asked:** do item V2.1, one item only: a tokens file holding the plan's colours, type, timing and easing values, matching the plan value for value, and two more weights of DM Sans in the font file. Prove the match and show the proof can fail. Do not move existing code onto the tokens. Make sure existing renders do not change. The reviewer was checking V1.7 from the rendered files at the same time, so the cut, the candidates image and the sheets had to stay untouched and the font file had to work at every save.

**Why this item now.** The owner's gate V1.5 is still open. The owner said to go on, and the list says work continues on the defaults, so the first item that is not the owner's was taken. V1.5 stays "next in order" in the list.

**Baseline first.** Four stills rendered before any change, into `.venv/tmp/v21/`: `TextAnimatic` frame 60 (a headline) and frame 1300 (wordmark, tagline and address, so DM Sans is on screen), the last frame of `LeadSensePromo`, and the `HeadlineBreaks` sheet.

**Code.**
- `saas-video/src/design/tokens.ts` (new). `COLOR`: 14 colours. `PILL`: the three score pills, each a text and a background colour. Together the 17 rows of plan 7.2. `TYPE`: headline, wordmark, caption, tagline, address and interface text, with face, weight, size, and line height and tracking where the plan states them. `TIMING`: the eight rows of 8.2 in frames (ranges as `min` and `max`; `swap` as 14 for a caption and 22 for a headline). `CURVE`: the six rows of 8.3 as numbers. `EASING`: the same six as functions for `interpolate()`, built from `CURVE`. The only import is `Easing` from Remotion.
- `saas-video/src/fonts.ts`: DM Sans in 500, 600 and 700 (was 500 only).
- `saas-video/scripts/check-plan.mjs`: a new block that imports the tokens file and compares it with the plan's four tables, and the weights in `src/fonts.ts` with the type table. 61 checks.
- `saas-video/package.json`: the check runs Node with `--disable-warning=MODULE_TYPELESS_PACKAGE_JSON`, so importing a `.ts` file does not print a warning on every run.

**How the match is proved.** The check reads each table from the plan's text and each value from the imported file. Names are matched by rule ("chart blue" is `chartBlue`). It runs both ways: a row with no token fails, and a token with no row fails. Each easing is checked twice: the numbers in `CURVE` against the plan's cell, and the function in `EASING` against the same curve built again from the plan's text, at nineteen points.

**Testing the test.** In a throw-away folder under `.venv/tmp/` (copies of the script, the tokens, the font file, the plan and the list, so no real file was ever wrong) twenty changes of one value each: fourteen in the tokens, one in the font file, four in the plan, one broken import. Each made the check fail and name the token.

**Found.**
1. The first version of the easing check compared functions only, and a spring with damping 100 passed as damping 200. Not a fault in the check's logic: Remotion's spring easing is the same curve for every damping from 20 up (measured at 20, 21, 30, 50, 100, 200 and 400; at 19.9 and below it differs). So behaviour cannot prove that number. `CURVE` was added to hold the numbers, and they are compared on their own.
2. The animatic's own type table has line heights the plan does not state (1 for wordmark and caption, 1.2 for tagline and address). The tokens hold only what the plan states. Note on V4.2: plan first.
3. `npm run check` now needs Node 22.18 or newer, which imports a `.ts` file as it is; `package.json` still allows Node 20.19. The machine here runs Node 26. Written into the plan (section 22) and the README, not changed.
4. The font-weight check finds the weights by the shape of the Google loader call. Item V2.14 replaces that call with local files; a note there says the check must change in the same step.

**Renders.** The four stills rendered again after the change are identical byte for byte to the four from before. Text in DM Sans 600 or 700 has not been seen on screen: nothing uses those weights until the issue card (V2.4).

**Decided, and why.**
- Tokens are for shared components, stills, review tools and the check. Scene parts that are edited in Studio keep literal values, as the Remotion skills ask and plan 8.5 says. The file says so at the top.
- No existing code was moved onto the tokens. `src/TextAnimatic.tsx` keeps `WORLD`, `TYPE` and three easing constants; it is the cut waiting at the gate. The note is on V4.2, which builds the shared headline and caption.
- Layout numbers (plan 7.4) and shapes (7.5) are not in the file: the item names four tables, and the first still (V2.2) will show which of them are needed. Note on V2.2.
- The plan went to v1.6 for sections 14 and 22 only. No value of the look or the motion changed.
- The item was not split.

**Docs.** `saas-video/TODO.md`: V2.1 ticked with its result, notes on V2.14, V2.2 and V4.2, log row; 82 items, 13 done; "next in order" stays V1.5. `saas-video/README.md`: the file and the Node version. `TODO_CHECKLIST.md` pointer and state; walkthrough: lessons and the file map.

**Checks.** `npm run check` passes with 502 checks (lint, types, formatting, plan, tokens and todo). `.venv/bin/python -m pytest`: 55 passed.

**State.** Uncommitted. New: `saas-video/src/design/tokens.ts`. Changed in this item: `src/fonts.ts`, `scripts/check-plan.mjs`, `package.json`, the plan, the list, the README and the three root documents. The throw-away folder and the eight test stills are deleted. Nothing running.

---

## 2026-11-28, checkout `leadsense-video-main`: two agents set up; independent review of V1.8

**Asked:** start two agents, each on one task at a time and nothing more, divide the roles between them, never more than two, and keep reusing them.

**Roles.** *Builder*: does one todo item per assignment; the only one that changes tracked files; keeps the plan, the list and the three root documents current. *Reviewer*: checks one finished item per assignment, independently; writes only under `.venv/tmp/review/`; was told not to read this journal or the walkthrough, so that it does not start from the builder's conclusions; at most eight findings, each with evidence and *must* or *like*; given a short list of what is already known. Both carry the standing rules (one task, split if too big, stay inside the repository, the checks after every change, no commits, no further agents). They are reused by name; a third is never started.

**Why this split and not two builders.** Two writers would edit the same files (`TODO.md`, the plan, this journal) and the counts the check script verifies. One writer and one reader cannot collide. It also gives every item a second pair of eyes that did not make it.

**Running at once without stepping on each other.** The reviewer judged V1.8 from what was rendered (the MP4 of cut v0.2, the three sheets), not from source the builder was changing for V1.7. The builder was told not to overwrite those files, so its new cut is v0.3. The review's findings were written into the list only after the builder had finished.

**Result of the review of V1.8.** Done and right. No *must*. Five *like*, each checked again here before it was accepted:
1. The cut-off look at the swaps is longer than the note said: the arriving headline of beat 2 is sliced by the lower box edge for ten frames (195 to 204), not three; the captions for four frames each (491 to 494, 1038 to 1041). The earlier note had looked only at the leaving line. Now a point for the owner at the gate (V1.5) and notes on V5.2, V5.5 and V5.10, with two remedies named: a drawn band, or a soft edge (which needs the plan changed first, because 8.4 says nothing fades).
2. A push on a line that is neither headline nor caption would do nothing, silently. Note on V3.1 (the check of the timeline file).
3. Nothing checks that the two lines of a swap share their frames. Note on V3.1.
4. Plan 8.4 argued with a 110 px box, an estimate from before the build; the box is 120 px. Corrected: `move` has moved a caption 2.3 px two frames in, `settle` 36 px (recomputed with Remotion's `Easing`).
5. Two stale wordings, corrected: "the code still fades" under the ticked V1.8, and a code comment that said "the same box".

**What the reviewer confirmed from the cut itself:** no frame with two lines in one place; 22 and 14 frames; nothing fades; no glyph cut at rest; all twelve holds; positions on the `move` curve within 1 px. It could not reproduce the comparison with v0.1 (no v0.1 frames existed any more), and said so.

**The builder's run** is the next entry below (V1.7). Checked here before reporting it: `git status`, the new composition, the image `out/qa/headline-breaks.png` viewed, the cut probed (1350 frames, 45.0 s), `npm run check` and pytest run again.

**Checks.** After the corrections: `npm run check` passes with 435 checks; `.venv/bin/python -m pytest`: 55 passed.

**State.** Both agents idle, to be reused. Nothing committed. Nothing running.

---

## 2026-11-28, checkout `leadsense-video-main`: video item V1.7, headline line breaks by phrase, review cut v0.3

**Asked:** do item V1.7, one item only, plan first: write the rule for headline line breaks into the plan, change the breaks in the timeline file, measure every row against the safe margins on rendered frames, and make one image of all candidates for the owner. Do not decide beat 7 for the owner. A second agent was reviewing cut v0.2 at the same time, so that cut and the three swap sheets had to stay untouched.

**Task.** Research finding R2: viewers prefer a line broken between phrases. The three two-line headlines were broken by what fits. Two of them left "is" hanging at the end of the upper row; the third cut "opportunity radar" in two.

**Baseline first.** Before any change, all 1350 frames of the cut were rendered at full size into `.venv/tmp/v17/before` (git-ignored). A small scratch script (`.venv/tmp/v17/measure.mjs`, a PNG reader copied from `scripts/check-frames.mjs`) reads, for each row of text in a frame, the first and the last pixel column that is not background. On the old frames it gave the numbers the review of v0.1 had recorded (335 to 1586, 527 to 1399, 186 to 1737), so the tool and the old review agree.

**Plan (now v1.5), before the code.**
- Section 5, "Rules for the words": a new "Line-break rule". Break between phrases, never inside one (article and noun, adjective and noun, the parts of a compound, possessive and noun, auxiliary and verb). Rows of similar length, the shorter on top. Sense before shape. Every row inside the safe margins, measured on a rendered frame. A break moves no character and no frame, so the reading-time table does not change. A headline with no break that follows the rule and fits goes to the owner with its candidates.
- Section 9: a "Line break" line in beats 1, 2 and 7, with the measured row widths. Beat 1: "Your next gig / is already on GitHub.". Beat 2: "Finding it / is unpaid work.". Beat 7: open, three candidates.
- Also: the version line, the "Next gate" row (v0.3 and the image), the R2 row of section 3, and the G1 line of the gate criteria (the breaks are approved there).

**Code.**
- `saas-video/src/timeline.ts`: `rows` of the headlines of beats 1 and 2. Beat 7 keeps its `rows`, with a comment that the owner picks.
- `saas-video/src/qa/HeadlineBreaks.tsx` (new) and its registration in `saas-video/src/Root.tsx` as the still `HeadlineBreaks`: seven candidates, each drawn at the first frame of its hold, half size, with the safe margins as yellow lines and the measured margins written underneath. With `--props='{"only":"7a"}'` it draws one candidate alone at 1920×1080 with nothing added, which is what was measured.
- `saas-video/src/TextAnimatic.tsx`: `LineView` and `WORLD` are exported so the sheet draws a line exactly as the cut does; `LineView` takes an optional `fontSize`, used only by candidate (b).

**Measured (first and last text column per row; the safe margins are columns 140 and 1779).**
- Beat 1, new: 508 to 1406 and 265 to 1658. Old: 437 to 1482 and 335 to 1586.
- Beat 2, new: 650 to 1276 and 453 to 1470. Old: 579 to 1349 and 527 to 1399.
- Beat 7 (a) "Keep your / opportunity radar on.": 622 to 1307 and 224 to 1698.
- Beat 7 (b) one row at 108 px: 170 to 1753.
- Beat 7 (c) as now: 186 to 1737 and 664 to 1262.
- Every row is inside. For beats 1, 2 and 7 (c) the same numbers were then read from frames of the new cut itself (frames 34, 105, 210, 261, 1158).

**Found.**
1. Beat 7 really has no clean break. The only break between phrases is after the verb, "Keep / your opportunity radar on."; its lower row is 1823 px wide (columns 52 to 1874) and there are 1640 px between the margins. "Keep your opportunity radar / on." does not fit on two rows at all.
2. One row at the headline size is wider than the frame. It fits at 108 px (30 and 26 px inside the margins); at 112 px it ends 4 px outside on the right. So (b) is shown at 108 px, the largest size in steps of 4 px. That size is not in the type table (plan 7.3); if the owner picks (b), the plan changes first.
3. The first try at (b) scaled the 150 px headline down. Wrong: the row had already wrapped at 150 px, so the picture showed two small rows. Seen on the measurement (two bands instead of one), fixed by giving the line a real font size.
4. The clip box of the swap in beat 2 still fits. The rows are wider now but not taller: y 405 to 700, box y 360 to 720.

**Comparison with v0.2, every frame at full size.** 182 of 1350 frames differ: absolute 7 to 113 (the headline of beat 1 is on screen) and 195 to 269 (the second headline of beat 2, from the frame it enters the clip box). The other 1168 are identical byte for byte. The still stretches are the same in both sets (beat 1: 34 to 106; beat 2: 209 to 262), so no hold moved.

**Looked at.** The image of candidates; two contact sheets, one frame per cell: `out/qa/breaks-b1.png` (frames 4 to 39: the words still rise in reading order across the new break) and `out/qa/breaks-b2.png` (186 to 215: the push, no cell with two lines in one place, nothing cut at rest).

**Decided, and why.**
- Beats 1 and 2 break after the subject. It is the strongest boundary in both sentences, the upper row is the shorter, and both fit with more than 120 px to spare.
- Beat 7 is not decided here. Each candidate breaks one part of the rule or the type table, which is a matter of taste and of the brand line, so it is the owner's. The cut keeps (c), the break it had, so nothing is pre-judged.
- The item was not split. The cut and its file name follow from the two changed rows; there was no second kind of work.
- `npm run check:frames` was not run: it rewrites `out/qa/frames-TextAnimatic` while the reviewer may be reading `out/qa/`. The full-size comparison is the stricter test.

**Cut.** `saas-video/out/leadsense-text-animatic-v0.3.mp4`: h264, 1920×1080, 30 fps, 1350 frames, 45.0 s (`npx remotion ffprobe`), render time 11 s. v0.2 and the three swap sheets are untouched.

**Docs.** `saas-video/TODO.md`: V1.7 ticked with its result, V1.5 names v0.3 and lists the three choices for beat 7, verdict rows 1, 3 and 11 carry the v0.3 note, log row; 82 items, 12 done, next V1.5. The file name is v0.3 in `saas-video/HOW_TO_PLAY.md`, `saas-video/README.md` (which also lists the new command) and the plan's "Next gate" row. `TODO_CHECKLIST.md` pointer and state; walkthrough: lessons.

**Checks.** `npm run check` passes with 431 checks (lint, types, formatting, plan and todo). `.venv/bin/python -m pytest`: 55 passed.

**State.** Eleven files changed or new (three source files changed, one new, seven documents), uncommitted. The cut, the image and the two sheets are in `saas-video/out/` (git-ignored). The two full-size frame folders are deleted. Nothing running.

---

## 2026-11-28, checkout `leadsense-video-main`: video item V1.8, the swaps built, review cut v0.2

**Asked:** go on.

**Task.** V1.8, the second half of the split: build the push decided in V1.6 into the text animatic and render v0.2.

**Baseline first.** Before touching code: `npm run check:frames -- TextAnimatic` on the old code, and all 1350 frames rendered at full size as PNG files into `out/qa/v01` (88 MB, git-ignored, deleted at the end).

**Code.**
- `saas-video/src/timeline.ts`: `"push"` added to the `entrance` and `exit` types. Six lines changed, no `readable` or `until` moved. Beat 2: "It's buried." `gone` 76 to 90, exit `push`; "Finding it is unpaid work." entrance `push`. Beat 4: first caption `gone` 120 to 124, exit `push`; second caption `enter` 114 to 110, entrance `push`. Beat 6: first caption `gone` 232 to 236, exit `push`; second caption `enter` 226 to 222, entrance `push`. The comment about a 6-frame overlap is gone.
- `saas-video/src/TextAnimatic.tsx`: a `MOVE` easing; `SWAP_BOX` (headline y 360 to 720, caption y 830 to 950); a line that takes part in a swap is drawn inside an `overflow: hidden` box at that place and travels the box height, out as its `until` to `gone` runs, in as its `enter` to `readable` runs. Opacity stays 1. `place()` takes the top of the box it draws in.

**How the box sizes were set.** Headline: two rows of 157.5 px are 315 px; 360 px leaves 22.5 px above and below for ascenders and descenders. Caption: the 84 px line sits at y 848 to 932; the box y 830 to 950 leaves 18 px each side and stays inside the caption band (800 to 980). Then tested, not trusted: see the comparison.

**Comparison with v0.1, every frame at full size.** 47 of 1350 frames differ: absolute 189 to 209, 486 to 498 and 1033 to 1045. Those are the insides of the three pushes (188 to 210, 485 to 499, 1032 to 1046; the first and last frame of each are identical to v0.1 because nothing has moved yet or everything has landed). The other 1303 frames are identical byte for byte. So: all twelve holds are unchanged, no glyph is cut at rest, nothing else moved.

**Looked at.** Three contact sheets, one frame per cell, from absolute frames 186, 487 and 1034 (`out/qa/swap-b2.png`, `swap-b4.png`, `swap-b6.png`). No cell has two lines in one place. In beat 2 the old line barely moves for six frames (188 to 194), most of the travel happens in the next seven, and the new line settles over the last eight. In beats 4 and 6 both captions are in the box together for about three frames, one above the other.

**Found.** (1) In beat 2 the box edge cuts the headline in mid-air for about three frames (198 to 200), because the animatic has no band behind it. Not a fault of the rule; the film draws the band. Note written on V5.2. (2) The quarter-size frame check reports the holds one to two frames longer at each push (for example 146 to 189 instead of 146 to 188): the first pixels of an eased move do not show at that size. The full-size comparison is the exact one.

**Cut.** `saas-video/out/leadsense-text-animatic-v0.2.mp4`: h264, 1920×1080, 30 fps, 1350 frames, 45.0 s, `yuv420p` (`npx remotion ffprobe`).

**Docs.** `saas-video/TODO.md`: V1.8 ticked with its result, verdict rows 3, 7 and 10 marked fixed in v0.2, V1.5 names v0.2, notes on V5.2 and V5.5, log row; 82 items, 11 done, next V1.7. The file name is v0.2 in `saas-video/HOW_TO_PLAY.md`, `saas-video/README.md` and the plan's "Next gate" row. `TODO_CHECKLIST.md` pointer and state; walkthrough: lessons of the build.

**Checks.** `npm run check` passes with 423 checks (lint, types, formatting, plan and todo). `.venv/bin/python -m pytest`: 55 passed.

**State.** Nine files changed (two source files, seven documents), uncommitted. The two full-size frame folders are deleted; the cut and the three sheets are in `saas-video/out/` (git-ignored). Nothing running.

---

## 2026-11-28, checkout `leadsense-video-main`: video item V1.6 split, the swap rule decided

**Asked:** first, the state of the video and what is next; then whether a guide for watching it exists (make one only if not); then: pick one task from the todo and continue, splitting it if it gets too big.

**State found.** Fresh checkout at `ce7b2fc`, clean. That commit holds everything from `leadsense-video-alt` (V1.4, the review, the research round), although the todo list still said that work was uncommitted. 9 of 81 video items done, next V1.6. No `node_modules`, no `out/`, no `.venv`.

**The guide.** `saas-video/HOW_TO_PLAY.md` exists, covers a viewer (play the MP4) and a developer (render it, Studio, single frames, troubleshooting), and is linked from `saas-video/README.md`. Nothing new was made.

**Setup.** `npm ci` in `saas-video/` and the Python `.venv`, both in the background with `TMPDIR`, the npm cache and `HOME` inside `.venv/tmp`. Baseline before any edit: `npm run check` 414 checks, pytest 55 passed.

**The task: V1.6 (swaps).** At three places a line replaces another in the same spot and for 6 to 8 frames both are bright there. The item said: plan first, then `timeline.ts` and `TextAnimatic.tsx`, then render v0.2. That is a decision plus a build, so it was split. Done now: the decision, in the plan. Left as new item V1.8: the build and the cut.

**Decision (plan v1.4, section 8.4, "Swaps").** One push. Both lines sit in one clip box as tall as the taller line. The old one moves up by the box height while the new one comes up from below by the same distance, same frames, same easing. They are always one box apart, so they cannot share a place. Nothing fades; the box edge does the hiding, and the box lies on flat ground (the caption band, the ink band in beat 2). A swapped-in headline arrives whole. 14 frames for a caption, 22 for a headline.

**Why this and not the other choice.** "No overlap in time" (new line starts when the old one is gone) leaves 14 frames for five words in beat 2, or makes the beat 15 frames longer and moves every later beat and sound cue. The push fits the windows the swaps already have (beat 2: 68 to 90; beat 4: 110 to 124; beat 6: 222 to 236), so no frame in the reading-time table moves.

**Why the `move` easing.** The plan had two candidates: `move` (travel between two rests) and `settle` (described as "pushes with no bounce"). Computed per frame with Remotion's own `Easing`, for a 14-frame push over 110 px: `move` gives 0, 0, 2, 5, 11, 20, 34, 55, 76, 90, 99, 105, 108, 110, 110; `settle` gives 0, 12, 33, 54, 71, 83, 92, 98, 103, 105, 107, 108, 109, 109, 110. With `settle` the old line is 33 px away two frames in, while it is still being read; with `move` it is 2 px away, and the new line is within 2 px of rest two frames before the end. Five of twelve lines have no reading frame to spare, so the quiet ends matter. `move` is also the slow-in, slow-out curve of research finding R6. The use of `settle` in 8.3 now says "a whole panel or scene".

**Written.**
- `saas-video/PRODUCTION_PLAN.md` v1.4: "Swaps" bullet in 8.4 (replaces the sentence "overlapping by 6 frames"); token `swap` in 8.2; uses of `move` and `settle` in 8.3; beat 2, the 68–90 row and the build notes; one line under Motion in section 16; decision O10 names the second commit.
- `saas-video/TODO.md`: V1.6 ticked as "the rule"; new V1.8 "the build" right after it, with the six lines of `timeline.ts` and their new values, the clip box, the files that name the cut, and when it is done; verdict rows 3, 7 and 10 point to V1.8; O10 and one verdict row corrected about the commit. 82 items, 10 done; next V1.8.
- This file, `TODO_CHECKLIST.md` (pointer counts and state) and `PROJECT_WALKTHROUGH_AND_LESSONS.md` ("Lessons from the swap rule").

**Not changed.** No film code. The cut is still v0.1 and still shows the overlaps. The swap windows themselves: item V3.5 (captions must not swap while the action they describe happens) may move them later; the rule holds wherever they sit.

**Open question for the gate.** The second headline of beat 2 no longer rises word by word. If the owner wants the word rise back there, the only way is the longer beat.

**Checks.** `npm run check` passes with 420 checks (414 before; lint, types, formatting, plan and todo consistency, including the reading-time table against the storyboard). `.venv/bin/python -m pytest`: 55 passed. Nothing was rendered, because no film code changed.

**State.** Five files changed, all documents, uncommitted. Nothing running.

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
