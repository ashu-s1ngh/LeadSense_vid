# LeadSense product video: todo list

The work list for `PRODUCTION_PLAN.md`. Last updated: 2026-11-28.

**Progress: 14 of 91 done.** Now at: phase V1, before gate G1 (script lock). Done on the way to it: the swaps (V1.6), tests of the timing file (V1.8), headline breaks (V1.7), the independent review of the text animatic (V1.9, table under V1) and its three fixes to the rules and the script table (V1.10). One *must* verdict is still open: the hook's claim (V1.12). The owner handed the design decisions to the agent on 2026-11-28 (O12), so the agent closes the gate once the items before V1.5 are done. The text animatic v0.4 can be watched (how: `HOW_TO_PLAY.md`). Next item in order: V1.12.

| Phase | Done | Total |
|---|---|---|
| V0 Discovery | 4 | 4 |
| V1 Strategy, concept, script | 9 | 15 |
| V2 Art direction and style frames | 0 | 16 |
| V3 Storyboard and animatic | 0 | 8 |
| V4 Build kit | 0 | 5 |
| V5 Animation | 1 | 13 |
| V6 Assembly | 0 | 5 |
| V7 Sound | 0 | 3 |
| V8 Review | 0 | 4 |
| V9 Quality checks | 0 | 4 |
| V10 Delivery | 0 | 9 |
| V11 Publish and measure | 0 | 3 |
| V12 Archive and maintain | 0 | 2 |

## How this list is kept

- One item per request. An item is small enough to finish, check and document in one go.
- Each item names its spec (a section of `PRODUCTION_PLAN.md`), the files it touches and when it counts as done. Read the spec before starting.
- Every item follows the loop in plan section 22: build, `npm run check`, the frame review (contact sheet, first and last frame, the frames where animations meet, `npm run check:frames`), then `.venv/bin/python -m pytest` from the repository root.
- Tick an item only when its "done when" is true and it meets "What done means" in plan section 22. Add the date. Update the progress line, the phase table and the log at the bottom. `npm run check` fails if the counts, the next item or the phase table are wrong.
- New work gets the next free number in its phase. Finished items stay in place. If the plan changes, change the plan first, then this list.
- Items marked **owner** wait for the owner. Items marked **optional** are only done if the owner asks (decision O6).
- Design decisions are the agent's (O12, 2026-11-28): wording, look, layout, timing, motion. Each one is written into the decision log with its reason. The owner can overrule any of them; that becomes a revision item.
- Before gates G1, G2 and G3 a subagent that did not build the work reviews it (plan 15, "Independent review"; two subagents at most). Its verdicts go into a table under the phase, each with the item that owns it. A *must* is fixed before the gate.
- An item that adds or changes logic adds or extends a test in `tests/` (plan 22, "Tests"; from V1.8 on). A fix for a fault that a test could have caught comes with that test.

## Owner decisions (plan section 17)

Work continues on the default until answered. Since O12 the ones marked *design* are decided by the agent at the item shown; the others stay the owner's and do not stop the work.

- [ ] O1 Length and shape: 45 s master, seven beats (default: yes). *Design:* the agent decides in V1.11.
- [ ] O2 Concept and script, word for word (default: as written in plan sections 4 and 5). *Design:* the agent decides in V1.11.
- [ ] O3 Sound: none, your track, or a licence-free track chosen for you (default: no sound; needed by gate G3, because the track's tempo sets the beat lengths)
- [ ] O4 Dashboard data: invented sample issues or real synced rows (default: invented). *Design:* the agent decides in V2.13.
- [ ] O5 Address on the end card (default: `github.com/ashu-s1ngh/LeadSense`). Both reviewers of V1.9 note that the digit in "s1ngh" is easy to read as "singh" and mistype; the address is the owner's, so it is only noted here.
- [ ] O6 Extra versions: 15 s cut-down, square, vertical (default: none)
- [ ] O7 Where final files live (default: git-ignored `out/`)
- [ ] O8 Publish only after checklist item B5 (score 0 to 5) is fixed (default: yes)
- [ ] O9 Name shown in the dashboard: "Aashu M." or neutral initials (default: neutral initials). *Design:* the agent decides in V2.13.
- [ ] O10 Version control: commit again at each gate (default: nothing is committed until you say so). The folder was committed on 2026-11-27 (`e4209df`); everything since V1.4 is uncommitted.
- [ ] O11 Brand before 0:09: a small wordmark in a corner during beats 1, 2 and 5, or nothing (default: nothing before 0:09; needed by gate G2; from research R10) *Design:* the agent decides in V2.13.
- [x] O12 Who takes the design decisions: the agent (answered 2026-11-28). The owner keeps O3, O5, O6, O7, O8 and O10, and can overrule any design decision.

**Decision log.** Filled in when a decision is answered.

| Date | Decision | Answer |
|---|---|---|
| 2026-11-28 | O12 Who takes the design decisions | The agent. The owner's words: "fix whatever needs to be fixed, design is not my thing. review ur works with a subagent if needed, make tests if needed too, but dont do all of these at once, split and add into todo". Covers O1, O2, O4, O9, O11 and every design choice inside an item. Does not cover O3, O5, O6, O7, O8, O10. Written into plan 13, 15, 17 and 22 (plan v1.4). |
| 2026-11-28 | Design, by the agent (O12), in V1.6: how one line replaces another | One push through a shared window, same frames, same easing (`move`), no fade. Looked at: the two ways written on V1.6. The other way (the new line starts when the old one is gone) left 14 frames for five words in beat 2, or made the beat 15 frames longer. The push keeps every frame of the reading-time table, makes an overlap impossible by construction, and gives headlines and captions one rule. Cost: the second headline of beat 2 arrives as a block, not word by word. Plan 8.4. |
| 2026-11-28 | Design, by the agent (O12), in V1.7: where the headlines break | Beats 1 and 2: after the subject ("Your next gig" / "is already on GitHub.", "Finding it" / "is unpaid work."). Beat 7: no break, one row at 104 px. Looked at: all seven candidates on one image with measured margins. Why beat 7 is one row: both two-row breaks split a phrase (one parts "your" from its noun, the other cuts "opportunity radar"); on one row the sentence has the same shape as the tagline in beat 3, the dark block in beat 6 and the lock-up, so it only changes size and never re-flows; and it is 60 and 55 px inside the safe margins where the old break had 46 and 42. Why 104 px: the largest whole size that stays 50 px inside. Cost: the last headline is smaller than the first two (104 against 150 px). Plan 5, 7.3, 9. |

---

## V0 Discovery

- [x] V0.1 Read the product: README, dashboard, scorer (2026-11-27)
- [x] V0.2 Set up the Remotion project and skills in `saas-video/` (2026-11-27)
  - Remotion 4.0.547; 14 official skills in `.agents/skills/`; `cinematic-camera` kept as reference text.
- [x] V0.3 Research: launch-video structure, production pipeline, motion and sound practice (2026-11-27)
  - Result: plan sections 3 and 21.
- [x] V0.4 Review tools: `npm run check` (plan and todo consistency), `npm run sheet` (contact sheet), `npm run check:frames` (empty, frozen and jumping frames) (2026-11-27)
  - Files: `scripts/check-plan.mjs`, `scripts/check-frames.mjs`, `src/qa/ContactSheet.tsx`. Method: plan section 22.

## V1 Strategy, concept, script (gate G1: script lock)

- [x] V1.1 Creative brief (2026-11-27). Plan section 2.
- [x] V1.2 Concept "Signal in the noise" (2026-11-27). Plan section 4.
- [x] V1.3 Script v1 and claims register (2026-11-27). Plan sections 5 and 6.
- [x] V1.4 Text animatic: the script lines alone on the 45 s timeline (2026-11-28)
  - Spec: plan 5 (script and reading-time table), plan 9 (beat lengths). Files: new `src/timeline.ts` (beat lengths, total 1350), new `src/TextAnimatic.tsx` registered as `TextAnimatic`: ink or canvas background per beat, the beat's name small in a corner, each line appearing and leaving at the frames in the reading-time table. No pictures.
  - Done when: `out/leadsense-text-animatic-v0.1.mp4` is 45 s long, and every line is on screen for the frames the table says.
  - Result: 1350 frames, 45.0 s, 1920×1080, h264, 30 fps (`npx remotion ffprobe`). `src/timeline.ts` equals the plan's beat table and all twelve rows of the reading-time table (beat, words, "readable from", "until"). In the rendered frames eleven of the twelve lines are pixel-still from exactly their "readable from" frame to their "until" frame (`npm run check:frames -- TextAnimatic`); the wordmark in beat 3 cannot be separated that way, because the tagline is still arriving beside it, and was checked from the file and the contact sheet.
  - What it is not: the cuts are hard; the two lines of beat 3 end at the cut instead of leaving in beat 4; in beat 7 the headline leaves and the lock-up arrives instead of one shrinking into the other; "Comfort score 4 / 5" is interface text and is not shown. The contact sheet takes a `source` now: `npm run sheet -- --props='{"source":"TextAnimatic","from":0,"step":4}'`.
- [x] V1.6 Swaps: the old and the new line must not sit on top of each other (2026-11-28)
  - Why: verdicts 3, 7 and 10 below. At each of the three swaps both lines are bright in the same place for a moment: beat 2, absolute frames 188 to 196 (two headlines in the centre, 8 frames); beat 4, 489 to 495; beat 6, 1036 to 1042 (captions, 6 frames each). The leaving line uses the `exit` easing, which starts slowly; the arriving line uses `enter`, which starts fast; so in the middle both are near full strength. Plan 8.4 has a rule for a caption swap and none for a headline swap.
  - Order: before the gate. Gate G1 needs it (plan 13).
  - Plan first (sections 8.4, 9 beat 2, and 5 if a frame in the reading-time table moves). The agent chooses (O12) and writes the choice and its reason into the plan and the decision log. (a) Recommended: every swap is one push: both lines ride the same move with the same easing (`move`), by one line of height, the old one clipped as it leaves; they can never overlap, and one rule covers headlines and captions. The swapped-in headline then does not rise word by word. (b) No overlap in time: the new line starts on the frame the old one is gone. In beat 2 that leaves 14 frames for five words (1 frame apart, under the stagger token of 2 to 4) unless the second line lands later than local frame 90, which shortens its hold below the 52 frames it needs, so the beat would have to grow by 15 frames.
  - Files: `PRODUCTION_PLAN.md`, `src/timeline.ts` (the `enter`, `gone` and entrance of the six lines involved), `src/TextAnimatic.tsx` (the push), then render `out/leadsense-text-animatic-v0.2.mp4`. Keep the rule "where is this line and how visible is it at frame f" in a plain function in `src/timeline.ts` (no JSX), so that V1.8 can test it without a render.
  - Done when: on contact sheets of the three swaps, one frame per cell (from 186, 487 and 1034), no cell shows two lines sharing a place; `npm run check` passes with the reading-time table unchanged or re-timed in the plan first; the v0.2 cut is 45 s.
  - Result: choice (a), one push, written into plan 8.4 (plan v1.5) and the decision log. Both lines sit in one window (the taller of the two plus 0.15 of the type size above and below: 362 px for the headlines, 110 px for the captions) and travel up by its height over the same frames with `move`; the window clips them; nothing fades. Headline swap 22 frames (local 68 to 90), caption swaps 14 (110 to 124, 222 to 236). The reading-time table is unchanged. The second headline of beat 2 no longer rises word by word.
  - Checked: (1) every frame of v0.2 against every frame of v0.1 at full size: 1303 of 1350 are byte for byte the same; the 47 that differ are 189 to 209, 486 to 498 and 1033 to 1045, which is the three swaps and nothing else. The first and last frame of each swap are the same as before, so no hold lost a frame and the window cuts no ink at rest. (2) From the timing file, at every frame of the film: 424 times two lines are on screen together, the smallest gap between them is 26 px, none overlap. (3) By eye: contact sheets one frame per cell, `out/qa/v02-swap-186.png`, `-484.png` and `-1030.png` (the caption sheets start 3 and 4 frames earlier than this item named, because the swaps now start at 485 and 1032), and frames 199 and 492 at full size. (4) `out/leadsense-text-animatic-v0.2.mp4`: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264, render 11 s.
  - Code: `src/timeline.ts` now also holds the type sizes, `lineBox` (where a line rests), the easing tokens and `lineState(line, frame)` (offset, opacity and window of a line at a frame, or nothing when it is off screen); `src/TextAnimatic.tsx` only draws what `lineState` says. Lines in a swap are marked `exit: "push"` and `entrance: "push"`.
  - Not judged: how the push feels at speed. A reader of frames cannot; it goes to the reviewer in V1.9. Seen on the frames: for about three frames in the middle of a caption swap both lines are cut by the window at once (frame 492).
- [x] V1.8 Tests of the timing file: `npm test` (2026-11-28)
  - Why: the three overlapping swaps passed 388 automatic checks, because nothing asked what two lines do at the same frame. Asked by the owner on 2026-11-28 ("make tests if needed").
  - Spec: plan 22, "Tests". Needs V1.6 (the fix and the plain line-state function).
  - Files: new `tests/timeline.test.mjs` (Node's built-in runner; imports `src/timeline.ts` directly); `package.json` (`"test": "node --test tests/"`; `check` runs it; Prettier also covers `tests`); the command table in plan 22 (add the row once the command exists); `README.md` if it lists commands.
  - Cases, each small: the beats add up to 1350 and are multiples of 15; for every line `enter < readable <= until <= gone`; every hold is at least 2 frames per character and at least 45; at every frame from 0 to 1349 no two lines in the same place are visible together; the three swap pairs by name (beat 2, beat 4, beat 6).
  - Done when: `npm test` passes on the v0.2 timing; it fails when the V1.6 fix is undone in a scratch copy inside the repository (try it once and write the failure message here); `npm run check` runs it; no new package; pytest still passes.
  - Result: `tests/timeline.test.mjs`, six cases, under a second, no render and no network: (1) seven beats, multiples of 15, 1350 in all; (2) every line enters, is readable, leaves and is gone in that order, inside its beat; (3) each of the twelve script lines is held for 2 frames per character and at least 45; (4) `lineState` gives nothing before a line's entrance and after it is gone, and a line that a cut takes away stays to the end of its beat; (5) at every frame of every beat no two lines are seen in the same place; (6) the three swaps by name: the two lines find each other, share their frames (22, 14, 14), ride one window, and rest at both ends. `npm test` runs them; `npm run check` runs `npm test` last; Prettier covers `tests`. No new package.
  - Seen failing, twice, each in a scratch copy under `out/qa/scratch/` (removed afterwards). With the six frames and marks of v0.1 put back, cases 5 and 6 fail: `beat 2 "It's buried." at 68 lies over "Finding it is unpaid work." by 157.5 px`. With the fix kept but the travel halved, the same two fail: `... lies over "Finding it is unpaid work." by 55.25 px` (the new line starts inside the window, which is why the rule in plan 8.4 says the whole height). The other four cases pass in both copies, as they should.
  - Limits: case 5 counts a line that rises word by word as fully there from its first frame, so it is stricter than the picture. The tests know the timing file, not the rendered frames: a fault in how `src/TextAnimatic.tsx` draws a line is still for the frame review. Whether the file equals the plan's tables is V3.1.
- [x] V1.7 Headline line breaks follow the phrase (2026-11-28)
  - Why: research R2 (plan 3, second round). Viewers prefer a line broken between phrases, not inside one. Today's breaks were chosen by fit: "Your next gig is / already on GitHub." and "Finding it is / unpaid work." leave the verb at the end of line one; "Keep your opportunity / radar on." cuts the compound "opportunity radar".
  - Plan first: in plan 5, under "Rules for the words", add the rule: a two-line headline breaks between phrases (never between article and noun, adjective and noun, the parts of a compound, possessive and noun, or auxiliary and verb); lines of similar length; the upper one shorter if they differ; sense before shape. In plan 9, write the break of each two-line headline into its beat.
  - Candidates: beat 1 "Your next gig / is already on GitHub."; beat 2 "Finding it / is unpaid work."; beat 7 has no clean two-line break, so render three and pick one (the agent's choice, O12): (a) "Keep your / opportunity radar on." (keeps the compound, parts "your" from its noun), (b) one line at a smaller size, (c) as now.
  - Files: `PRODUCTION_PLAN.md`; `src/timeline.ts` (the `rows` of the three headlines); one image with every candidate at its hold frame, with the measured left and right margins, for the record and for the reviewer of V1.9.
  - Done when: the rule and the breaks are in the plan; the choice for beat 7 is in the decision log with its reason; every row is inside the safe margins (measured, not estimated); the image of candidates exists; `npm run check` passes.
  - Result: the rule is in plan 5 ("Line breaks"), the size note in plan 7.3, the break of each headline in plan 9 (plan v1.7). Beat 1: "Your next gig" / "is already on GitHub." Beat 2: "Finding it" / "is unpaid work." Beat 7: one row at 104 px, candidate (b). Decision and reasons: the decision log above.
  - Measured on frames rendered at 1920×1080 (the widest row of each; "inside" is the distance to the safe margin at x 140 and x 1780):

    | Candidate | Widest row, x | Inside, left and right | Used |
    |---|---|---|---|
    | Beat 1, before: "Your next gig is" / "already on GitHub." | 335 to 1586 | 195 and 193 px | no |
    | Beat 1, by phrase: "Your next gig" / "is already on GitHub." | 265 to 1658 | 125 and 121 px | yes |
    | Beat 2, before: "Finding it is" / "unpaid work." | 527 to 1399 | 387 and 380 px | no |
    | Beat 2, by phrase: "Finding it" / "is unpaid work." | 453 to 1470 | 313 and 309 px | yes |
    | Beat 7 (c), before: "Keep your opportunity" / "radar on." | 186 to 1737 | 46 and 42 px | no |
    | Beat 7 (a): "Keep your" / "opportunity radar on." | 224 to 1698 | 84 and 81 px | no |
    | Beat 7 (b): one row at 104 px | 200 to 1724 | 60 and 55 px | yes |

  - The image: `out/qa/headline-breaks.png`, made by the new review still `HeadlineBreaks` (`src/qa/HeadlineBreaks.tsx`): all seven candidates with the safe margins drawn in and the measured numbers under each. `--props='{"only":6,"notes":[]}'` shows one candidate alone at full size, for measuring.
  - Code: `src/timeline.ts`: the `rows` of the three headlines; a line can carry its own `size` (beat 7: 104). One more test case: the rows of every line spell its text, a headline has two rows at most, the one-row headline hangs from the middle of the frame.
  - Checked: every frame against v0.2 at full size: 1081 of 1350 are byte for byte the same; the 269 that differ are 7 to 113, 195 to 269 and 1141 to 1227, which is the three headlines and nothing else. On the rendered cut the three headlines measure exactly as in the table (frames 60, 240 and 1180). Sheets looked at: `out/qa/v03-sheet-186.png` (the swap of beat 2 with the new rows) and `-1212.png` (the headline of beat 7 leaving). New cut `out/leadsense-text-animatic-v0.3.mp4`: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264. `npm run check` passes with 7 tests; pytest passes.
  - Not judged: whether 104 px on one row carries enough weight as the film's last statement. That is taste; it goes to the reviewer in V1.9 with candidate (a) beside it.
- [x] V1.9 Independent review of the text animatic v0.3 by a subagent (2026-11-28)
  - Why: the agent now closes gate G1 itself (O12), and the maker does not see its own faults (plan 15, "Independent review"). Asked by the owner on 2026-11-28 ("review ur works with a subagent").
  - Needs: V1.6, V1.8 and V1.7 done, so that the cut reviewed is the cut to be locked.
  - Steps: render one contact sheet per beat of v0.3 and one-frame-per-cell sheets of the three swaps (from 186, 484 and 1030); add `out/qa/headline-breaks.png` (V1.7) and ask about the one-row headline of beat 7 against candidate (a); start one subagent (two at most) with only these: the sheets, plan sections 5, 7.4, 8.4 and 16, the review table of v0.1 below, and the note format of plan 15. Ask: is each line readable, inside the margins, clean on the way in and out; do the headline breaks read as phrases; do the words, in this order and at this pace, tell a stranger what the product is; what did the v0.1 review get wrong. The reviewer changes no file.
  - Files: a new table in this file, "Independent review of the text animatic v0.3": one row per verdict, *must* or *like*, the item that owns it. New items for verdicts that have no home.
  - Done when: every verdict has a row and an owning item; each *must* quotes the reviewer; `npm run check` passes.
  - Result: two subagents, both read-only. The **reviewer** got the frames and the rules (seven beat sheets, three swap sheets, eleven hold frames at half size, the headline candidates, plan 5, 7.4, 8.4, 15 and 16, the v0.1 review). The **cold reader** got only the eleven hold frames in film order and nothing else, and was asked what the product is, who it is for and what to do next. A cold reader was added to what this item named, because a reviewer who has read the script cannot say what a stranger understands. Material: `out/qa/review-v03/`.
  - Verdicts: the table "Independent review of the text animatic v0.3" below. 22 rows: 4 *must* open, 2 that the reviewer marked "must, to check" and that were checked and are not faults of the words, 14 *like*, 2 rows of passes.
  - The cold reader's answer, without the plan: "It scans GitHub issues every hour, scores each one for how well it fits my tech stack, and shows new ones in a list ranked best match first. The aim is to find freelance work without manual searching." For: "Freelance or contract developers looking for paid work." Next: open the address. That is the sentence the brief wants remembered (plan 2).
  - The taste question of V1.7: the reviewer would ship the one-row headline of beat 7, not candidate (a). Its reason: (a) "gives a whole 150 px row to 'Keep your'" and breaks the possessive rule. Its objection is to the words, not the size (rows 8 and 14).
  - New items from the verdicts: V1.12 (the hook's claim), V1.13 ("One focused pipeline."), V1.14 (what the last headline says, and the end card), V1.15 (cold read of the final words). V1.10 now lists its three fixes. Notes on V1.11, V1.5, V2.11, V3.3, V4.2, V5.1, V5.2, V5.11, V5.12 and V10.2.
  - Limits both stated: they read still frames. Not judged: whether the pushes feel like one move, the felt pace of the 1.5 s lines and the 6 to 7 s holds, the 25% phone test.
- [x] V1.10 Fix the *must* verdicts of V1.9 that are about rules and the script table (rows 1, 2 and 6) (2026-11-28)
  - Scope: three fixes, none changes a word a viewer reads. The *must* about the hook's claim (row 5) is a change of wording and has its own item, V1.12.
  - Fix 1, row 1: "Comfort score 4 / 5". The script table in plan 5 lists it as text on screen and counts its three words, but it has no row in the reading-time table and the text animatic does not show it. Decide what it is. Recommended: it is a label inside the picture (the gauge of beat 5), not a caption; the plan's own rule says text inside the interface is not script. Then: mark it so in the script table, give it a row in the reading-time table all the same (it is the only place the film says what the number is, and a viewer has to read it: 19 characters, 45 frames at least, inside local frames 136 to 222 of beat 5), and show it in the text animatic as a small label on the stage so that the words-only cut holds every word a viewer reads.
  - Fix 2, row 2: the rule "One line on screen at a time" (plan 5) is broken by the lock-up of beat 3 (wordmark and tagline) and by the end card (wordmark, tagline, address), and the script table does not list the tagline on the end card. Reword the rule so that it says what is meant: one sentence to read at a time; the wordmark with its tagline is one unit; the end card is the one frame that holds three things, and it stays to the end. List the end card's three lines in the script table as they are shown.
  - Fix 3, row 6: the rule "Each line is a full sentence of seven words or fewer" (plan 5) is not what the captions are: "One focused pipeline." and "Best matches first." have no verb, three captions have no subject. Reword it to what is done and meant: headlines are full sentences; a caption may be a clipped sentence that reads complete beside its picture; seven words at most.
  - Also here: under the v0.1 review table, the note that its x spans for beats 1, 2 and 7 are replaced by the table in V1.7 (row 15).
  - Files: `PRODUCTION_PLAN.md` first (section 5; section 9 beat 5 if the label gets frames); `src/timeline.ts` and `src/TextAnimatic.tsx` (the label, with a new role if needed); `tests/timeline.test.mjs` (the count of script lines, the label's reading time); `scripts/check-plan.mjs` only if the reading-time table's shape changes; then render `out/leadsense-text-animatic-v0.4.mp4`.
  - Done when: rows 1, 2 and 6 of the V1.9 table are closed; the frames outside beat 5 are the same as in v0.3; `npm run check` passes with the tests.
  - Result (plan v1.8, section 5 first):
    - Fix 1: "Comfort score 4 / 5" is a label in the picture, on the gauge, and it has to be read: it is the only place the film says what the number is. The script table says so; the reading-time table has a row for it (beat 5, readable from local 170, when the 4 has landed, until 222: 52 frames, needs 45); the storyboard's hold row names it. The text animatic shows it on the stage (DM Sans 500, 56 px, two rows, x 142 to 520, y 432 to 545), from local 136 to 232.
    - Fix 2: the rule now reads "one sentence to read at a time" and names the three things that are not a second sentence (wordmark with tagline; a label in the picture; the end card). The script table lists the end card as it is shown, and the reading-time table has rows for its wordmark and tagline (readable from 98 to 210, 112 frames each). The table now has fifteen rows: every text a viewer has to read.
    - Fix 3: the rule now reads "seven words or fewer; a headline is a full sentence; a caption may be a clipped sentence that reads complete beside its picture".
    - The note under the v0.1 review table is there (row 15).
  - Code: `src/timeline.ts`: `LINES` holds all fifteen rows in the table's order (the separate list for the end card is gone); a new role `label`. `src/TextAnimatic.tsx` draws the label. Test: the count is 15, the label is one of them, and the reading rule is now tested for all fifteen.
  - Checked: every frame against v0.3 at full size: 1255 of 1350 are byte for byte the same; the 95 that differ are 707 to 801, the label and nothing else. Frame 760 at full size and a sheet of 700 to 816. `out/leadsense-text-animatic-v0.4.mp4`: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264. `npm run check` passes (the plan check now recomputes fifteen reading rows); 7 tests; pytest passes.
  - Still open from the review: row 5, the hook's claim (*must*, V1.12).
- [ ] V1.12 The hook's claim: why an open issue is a gig (row 5, *must*)
  - Why: both reviewers, independently. "Your next gig is already on GitHub." promises paid work. The product searches open issues by keyword (`../app/services/github.py`: `"<keyword>" state:open type:issue`); it does not know whether an issue is paid. Nothing in the film says why an issue is a gig. The cold reader called it "the biggest gap, because the promise in frame 1 is never backed up".
  - Truth first: claim C1 in plan 6 says "opportunities are open issues", which is true and is not what the hook says. Write the claim the hook really makes into the register, and mark it honestly.
  - Decide (the agent, O12), with the reason: (a) keep the hook and ground it in one later line, for example the caption of beat 5 names what is scored ("Scores every open issue against your stack." already does part of it); (b) soften the hook so it promises what the product does ("Your next gig could be an open issue."; "Somewhere on GitHub, an issue fits you exactly." is in the drawer of plan 5); (c) keep it as it is and write down why that is fair to the viewer. Check each candidate against the reading rule, the line-break rule and the tone (calm, exact, a little dry).
  - Files: plan 6 and plan 5 first, then plan 9 (beat 1 or 5); `src/timeline.ts`; tests; `HeadlineBreaks` if a headline changes; render the next cut.
  - Done when: the register has a row for what the hook claims, marked true, partly or not yet; row 5 is closed with the choice and its reason in the decision log; `npm run check` passes.
- [ ] V1.13 The caption "One focused pipeline." (rows 7, 14 and 18, *like*, strong)
  - Why: both reviewers. To a developer "pipeline" first means CI/CD or a data pipeline; "focused" does no work. It is the vaguest line and has the longest hold with nothing to read (188 frames, needs 45). The cold reader: "Best matches first." does the job this line should have done.
  - Decide: keep, or replace. Candidates to weigh: the drawer's "Your best leads, in one place."; a line that names the thing ("Every match in one dashboard."). The word in the product is "pipeline" (the chart card of the dashboard), so keeping it has a reason too; write down whichever wins and why. Reading rule and seven words at most.
  - Files: plan 5 and plan 9 (beat 6) first; `src/timeline.ts`; tests; render the next cut.
  - Done when: rows 7, 14 and 18 are closed (changed, or kept with a written reason); `npm run check` passes.
- [ ] V1.14 What the last headline says, and the end card (rows 8, 13, 16, 17 and 19, *like*)
  - Why: both reviewers. The tagline is shown three times (beat 3, the headline of beat 7, the end card) and is on screen about 9 of 45 seconds; as the headline it leaves and is back a quarter of a second later; it "names no fact" and is "the least dry phrase in the script". Meanwhile the viewer is never told what they will find at the address, that the tool runs on their own machine, or what it needs from them; and the end card has no word that says what to do.
  - Decide: (1) the first 80 frames of beat 7: the tagline again as planned (it is the brand's line and the dark block of the dashboard carries it into the beat, hand-off 6 → 7 in plan 10), or a fact the viewer is missing, with the tagline kept under the wordmark only; (2) research R11: a verb on the end card ("Get it on GitHub" above the address) or none; (3) whether the address needs longer than its 75 frames.
  - Facts that can be said today (checked 2026-11-28): it runs on the developer's own machine (FastAPI, SQLite; plan 2). Facts that cannot: "open source" and "free to use", because the repository has no licence file; that is the owner's to add, not a design decision.
  - Files: plan 5, 6 (a new claim needs a row), 9 (beat 7) and 10 (the hand-off, if the sentence in the dark block no longer becomes the headline) first; `src/timeline.ts`; tests; render the next cut.
  - Done when: rows 8, 13, 16, 17 and 19 are closed (changed, or kept with a written reason); every new statement is in the claims register and true; `npm run check` passes.
- [ ] V1.15 Cold read of the final words by a fresh subagent
  - Why: V1.10 and V1.12 to V1.14 change words after the review. The cut that is locked must be the cut that was read (plan 15, "Independent review").
  - Steps: one subagent, read-only, frames only, no plan: one hold frame per line of the latest cut, in film order. The same questions as in V1.9, and one more: why would an issue on GitHub be a gig for you?
  - Done when: its answers are added under the V1.9 table; it can say what the product does, who it is for, what to do next and what the score is; anything it could not answer is a row with an owning item. Skip this item, ticked with the reason, only if V1.10 to V1.14 changed no word.
- [ ] V1.11 Design decisions for gate G1, taken by the agent: O1 and O2
  - Why: O12. These were the owner's to answer at the gate.
  - Decide, each with a reason of one or two sentences and what was looked at: O1 (45 s and seven beats: keep or change, judged on the latest cut and the V1.9 verdicts); O2 (the concept and every line word for word, as left by V1.10 and V1.12 to V1.14, with the breaks from V1.7). The end-card verb is decided in V1.14.
  - Files: the decision log above; tick O1 and O2 with the date. A change of words at this point goes back to its item.
  - Done when: O1 and O2 are ticked and in the decision log with their reasons; `npm run check` passes.
  - Not decided here: O5 (the address itself) and O10 (commits) are the owner's and stay on their defaults.
- [ ] V1.5 Gate G1, script lock: closed by the agent (O12)
  - Done when: every line of the G1 row in plan 13 is true: every V1 item above this one is ticked, no *must* verdict is open, O1 and O2 are in the decision log, `npm run check` passes with the tests. Then the plan's header table ("Status", "Next gate") is updated and the words are locked (plan 15, "What can change when").
  - For the owner, not blocking: O5 (the address on the end card) and O10 (commits) stay on their defaults until answered. The locked cut can be watched at any time: `HOW_TO_PLAY.md`.
  - Notes from the owner are still welcome in the form of plan section 15 (a time, what is wrong for a viewer, *must* or *like*). After the gate a note becomes a revision item.

### Review of the text animatic v0.1 (2026-11-28)

What was judged: timing against the reading rule (plan 5), fit inside the safe margins (plan 7.4: 140 px left and right, 100 px top and bottom; captions in the band y 800 to 980), and how each line arrives and leaves. Measured on rendered frames at 1920×1080. "Hold" is frames fully readable; "needs" is 2 frames per character, at least 45. Not judged: whether the pace feels right. That was left to the owner at G1; since O12 it is judged by the reviewer in V1.9 and decided in V1.11.

| No. | Beat | Line | Hold / needs | Text spans x | Verdict | Work |
|---|---|---|---|---|---|---|
| 1 | 1 | Your next gig is already on GitHub. | 72 / 70 | 335 to 1586 | Pass | none |
| 2 | 2 | It's buried. | 45 / 45 | 605 to 1321 | Pass, no frame to spare | watch in V3.3 |
| 3 | 2 | Finding it is unpaid work. | 52 / 52 | 527 to 1399 | **Fail on the way in:** lies over "It's buried." for 8 frames. Timing passes, no frame to spare. Line break not yet approved. | V1.6, V1.7 |
| 4 | 3 | LeadSense | 69 / 45 | inside the tagline's width | Pass | none |
| 5 | 3 | Keep your opportunity radar on. (tagline) | 62 / 62 | 482 to 1439 | Pass, no frame to spare | watch in V3.3 |
| 6 | 4 | Checks GitHub every hour. | 80 / 50 | 143 to 1161 | Pass | none |
| 7 | 4 | Skips what you've already seen. | 62 / 62 | 142 to 1385 | **Fail on the way in:** lies over the first caption for 6 frames. Timing passes, no frame to spare. | V1.6 |
| 8 | 5 | Scores every issue against your stack. | 200 / 76 | 142 to 1636 | Pass. The longest caption: 144 px to spare on the right. On screen 7.5 s, which is long with no picture and is meant to sit under the three matches and the gauge. | judge in V1.11 and in V3.3 |
| 9 | 6 | One focused pipeline. | 188 / 45 | 143 to 982 | Pass. On screen 7 s, under stops A and B. | judge in V1.11 and in V3.3 |
| 10 | 6 | Best matches first. | 74 / 45 | 143 to 876 | **Fail on the way in:** lies over the first caption for 6 frames. | V1.6 |
| 11 | 7 | Keep your opportunity radar on. (headline) | 62 / 62 | 186 to 1737 | Pass, tight: 46 and 43 px inside the margins, no frame to spare. Line break not yet approved. | V1.7; keep the size in mind at V2.11 |
| 12 | 7 | github.com/ashu-s1ngh/LeadSense | 75 / 62 | 429 to 1490 | Pass. Its colour is not in the plan (the cut uses the strong white; the tagline above it is soft grey). | V2.11 |

Verdicts on the whole cut:

| What | Verdict | Work |
|---|---|---|
| Length and format | Pass: 1350 frames, 45.0 s, 1920×1080, 30 fps, h264 | none |
| Timing file against the plan | Pass: seven beats and twelve lines equal the plan's tables. Checked once by a throw-away script; nothing checks it on every run yet. | V3.1 |
| Lines held for the frames in the table | Pass for eleven lines, to the frame, in the rendered pixels. The wordmark of beat 3 was checked from the file and by eye only. | V3.1 |
| Words on screen | 47 words; a line is on screen in 1258 of 1350 frames. Longest stretch with no words: frames 802 to 829 (0.9 s), where beat 5 folds into beat 6. | none |
| Spare time | Five of twelve lines have no frame to spare. Any slower entrance or longer wording breaks the reading rule there. | V3.3 |
| Square and vertical versions | Would fail as they are: the widest headline row is 1551 px and the longest caption 1495 px, both wider than a 1080 px frame. They need their own breaks or sizes; moving the caption band alone (plan 7.4) is not enough. | V10.6, V10.7 (optional, O6) |
| Review tool | The frame number on the contact sheet covers the beat name in the top-left corner. | V2.12 |
| Version control | The plan said the folder was untracked; it was committed on 2026-11-27. Corrected in the plan and on O10. V1.4's work is uncommitted. | O10 (the owner's) |

**Corrections from the independent review (V1.9, row 15).** This review judged mechanics only. Its count of 47 words did not ask where the other three of "about 50" were: they are the label "Comfort score 4 / 5", in the cut since v0.4. It saw the tagline twice; it is shown three times (beat 3, the headline of beat 7, the end card). It passed beat 3 line by line although wordmark and tagline are read together (V3.3). Its x spans for beats 1, 2 and 7 are replaced by the table in V1.7.

### Independent review of the text animatic v0.3 (2026-11-28)

Two subagents that did not build the work (V1.9). "Reviewer": frames and rules. "Cold": frames only. A *must* quotes its author. "After checking" is what the agent found when it looked at the claim; a row is closed only by its owning item.

| No. | Who | Where | Verdict | Must or like | After checking | Owner |
|---|---|---|---|---|---|---|
| 1 | Reviewer | Beat 5, 19.0 to 27.0 s | "The script table lists 'Comfort score 4 / 5' (counted '6 + 3') but it never appears and has no reading-table row. The words being locked are not the whole script." Also: "what the score measures: 'comfort' never appears." | **must** | True. V1.4 left it out as interface text and said so; the script table still lists it. | V1.10: closed 2026-11-28 |
| 2 | Reviewer | Beat 7, 41.0 to 45.0 s | "'Keep your opportunity radar on.' returns in grey under the wordmark about 7 frames after the same sentence left as headline. It is not in the script for the end card and has no reading row. Three lines are on screen against 'one line at a time'." | **must** | True for the rule and the script table. The leaving and returning is the animatic only: in the film the headline shrinks into the lock-up (plan 9, beat 7). | V1.10 (rule, table): closed 2026-11-28; V1.14 (the repeat) |
| 3 | Reviewer | Beat 6, frames 1120 to 1129 | "The table says 'Best matches first.' starts leaving at local 310 (abs 1120), but at 1129 it is still at rest and full strength." | must, to check | Checked on a one-frame sheet (1116 to 1145): the line fades from 1120 as timed, but the `exit` easing keeps it near full strength until about 1134 and it is still visible at the cut. It is readable longer than the table says, never shorter. Not a fault of the words: the fade's shape. | *like*: V5.11 |
| 4 | Reviewer | Beat 7, frames 1225 to 1230 | "No sheet shows the headline handing over to the end card ... the kind of overlap v0.1 failed on, and the swap rule does not cover it." | must, unverified | Checked on a one-frame sheet (1212 to 1241) and by the test "no two lines are ever seen in the same place": no overlap. Headline leaves 1220 to 1227, frame 1228 has no words, the lock-up shows from 1229. The frame without words is the animatic only. | closed; the empty frame: V5.12 |
| 5 | Reviewer, Cold | Beats 1 and 5 | Reviewer: "'Your next gig is already on GitHub.' promises paid work; 'Scores every issue against your stack.' talks about issues. Nothing says why an open issue is a gig, so a distrustful developer reads the hook as hype." Cold: "Why an issue counts as paid work ... This is the biggest gap, because the promise in frame 1 is never backed up." | **must** (claim) | True. The product searches open issues by keyword; it does not know which are paid. The claims register has no row for what the hook promises. | V1.12 |
| 6 | Reviewer | Captions, beats 4 to 6 | "The rule says 'Each line is a full sentence'. 'One focused pipeline.' and 'Best matches first.' have no verb; three captions have no subject. Viewer unharmed, but rule and script disagree." | **must** (by the letter) | True. The rule is wrong, not the captions. | V1.10: closed 2026-11-28 |
| 7 | Reviewer, Cold | Beat 6, 28.1 to 34.4 s | "One focused pipeline." is vague: "pipeline" means CI/CD to this audience, "focused" does no work; it has the most spare time of any line (188 frames, needs 45). | like, strong | Agreed that it is the weakest line. | V1.13 |
| 8 | Reviewer, Cold | Beats 3 and 7 | The tagline is on screen about 9 of 45 s in three showings and names no fact; "opportunity radar" is the least dry phrase; alone as the headline and again a moment later it felt like "a wasted slot that could have answered a question". | like | Three showings: correct. The v0.1 review missed the third. | V1.14 |
| 9 | Reviewer | Beat 3, 10.1 to 12.5 s | Wordmark and grey tagline are read together: 40 characters need 80 frames; they share 69. The reading rule is applied per line. | like | Correct arithmetic. The rule says nothing about two lines that arrive together. | V3.3 |
| 10 | Reviewer | Frames 374 to 375 | Wordmark and tagline are cut at full strength to an empty canvas; every other line leaves first. | like | The animatic only, and written on V1.4: in the film they leave in the first 8 frames of beat 4. Declined for the animatic. | none (V5.4 builds it) |
| 11 | Reviewer | Beat 2, frames 195 to 203 | In the headline push the 150 px glyphs are sliced by an invisible edge on flat ink; at 199 to 200 the lower half of "It's buried." floats over "Finding it", which "looks like a glitch in stills". Needs motion to judge. | like | Seen. In the film the headline sits on a band over the moving rows (plan 9, beat 2), so the edge has something to be. | V4.2, V5.2 |
| 12 | Reviewer | Frames 0 to 7 | Blank ink; the hook is complete at frame 34. Frame 0 as a poster would be empty. | like | The animatic has no picture. In the film the rows stream from frame 0. Players that take frame 0 as the thumbnail still show no words. | V5.1, V10.2 |
| 13 | Reviewer, Cold | End card, 42.5 to 45.0 s | The address is complete for the last 2.5 s only and no word says what to do; where to go is clear, what will be found there is not. | like | 75 frames against 62 needed: passes the rule, with the least room of the beat. | V1.14 |
| 14 | Reviewer | Whole film | Five lines have no spare frame while the vaguest line has 143 spare; the address gets 2.5 s while the repeated headline takes the first 2.9 s of the beat. | like | Correct. | V3.3; V1.13, V1.14 |
| 15 | Reviewer | The v0.1 review | It judged mechanics only; it counted 47 words against "about 50" without seeing that the gap is the missing "Comfort score 4 / 5"; it missed the third showing of the tagline; it passed beat 3 line by line; its x spans for beats 1, 2 and 7 are stale. | like | All four correct. | V1.10: closed 2026-11-28 |
| 16 | Cold | Whole film | Never told: whether it is free or open source; where it runs; what it needs from the viewer (a token, a list of skills); what to do with a match. | like | It runs on the viewer's own machine: true and sayable. "Open source": the repository has no licence file, so not sayable today. | V1.14 |
| 17 | Cold | Tone | Dry and direct in the middle, not hype. The tagline reads as marketing filler, and "opportunity" clashes with the plain "gig". Liked: "Finding it is unpaid work." and "Skips what you've already seen." | like | The tagline is the product's own (dashboard, claim C7). How often the film uses it is a choice. | V1.14 |
| 18 | Cold | Beat 6 | "One focused pipeline." holds about 6 s, "long for three vague words". | like | Same line as row 7. | V1.13, V3.6 |
| 19 | Cold | End card | Three things on the card, and the address, the only one to act on, is the smallest white line; the grey tagline is smaller and lower in contrast. | like | Sizes are 190, 64 and 64 px; the address and the tagline are the same size. A matter for the look. | V2.11 |
| 20 | Cold | The address | The "1" in "s1ngh" is easy to read as "singh" and mistype. (The reviewer says the same.) | like | The address is the owner's (O5). | O5, noted there |
| 21 | Reviewer | Swaps | Pass: no cell with two lines in one place, no blank frame, no jump; both lines move together and land at 210, 499 and 1046. "About 94 px of travel in 14 frames is a quiet way to replace a caption." | pass | The travel is 110 px, the height of the window; 94 px is what can be seen of it. | none |
| 22 | Reviewer, Cold | Reading, margins, breaks | Pass: eleven of twelve reading rows match the sheets (the twelfth is row 3); captions and headlines inside the margins; "Your next gig / is already on GitHub." and "Finding it / is unpaid work." break after the subject and "fall naturally"; everything legible; the one-row headline of beat 7 is the one to ship. | pass | | none |

## V2 Art direction and style frames (gate G2: look lock)

Spec for all: plan section 7. Each style frame is a `<Still>` in `src/stills/`, registered in folder `StyleFrames` in `src/Root.tsx`, and rendered to `out/styleframes/`.

- [ ] V2.1 Design tokens and fonts
  - Files: new `src/design/tokens.ts` (colours, type sizes, easings, timing tokens from plan 7.2, 7.3, 8.2, 8.3); `src/fonts.ts` (add DM Sans 600 and 700).
  - Done when: lint passes and the tokens match the plan's tables value for value. Checked by a new case in `tests/` that reads the tables of plan 7.2, 7.3, 8.2 and 8.3 and compares them with the file (plan 22, "Tests").
- [ ] V2.14 Fonts kept in the project (do this right after V2.1)
  - Why: fonts are fetched from Google at every render; offline renders fail and a font update could change the film. Files: `public/fonts/` (Space Grotesk and DM Sans files with their OFL licence text), `src/fonts.ts` (load local files; see `.agents/skills/remotion-markup/local-fonts.md`).
  - Done when: a render works with the network off, and the last frame of beat 3 is pixel-identical to before.
- [ ] V2.2 Style frame SF-1, Hook
  - Spec: plan 9, beat 1, the moment at local frame 60. Files: `src/stills/SF1Hook.tsx`.
  - From research R10, for decision O11: render a second version with a small wordmark in a corner, inside the safe margin and away from the centre, so the two can be compared at gate G2 (by the reviewer in V2.16, decided in V2.13).
  - Done when: the still shows five rows of issue titles dimmed, the flat line, and the two-line headline inside the safe margins.
- [ ] V2.3 Style frame SF-2, Problem
  - Spec: beat 2, local frame 100 ("Finding it is unpaid work." over the pulled-back wall). Files: `src/stills/SF2Problem.tsx`.
  - Done when: about twenty rows are visible and the headline is clearly readable over them.
- [ ] V2.4 Issue card, tech chip and score pill as static parts
  - Spec: plan 7.5. Files: `src/components/IssueCard.tsx`, `TechChip.tsx`, `ScorePill.tsx`.
  - Done when: a test still shows one card with three chips and each of the three pill colours.
- [ ] V2.5 Style frame SF-4, Watch
  - Spec: beat 4, local frame 90 (ring closed, one card taken in, two in flight, caption). Files: `src/stills/SF4Watch.tsx`. Needs V2.4.
  - Done when: stage and caption band follow the product layout in plan 7.4.
- [ ] V2.6 Style frame SF-5, Score
  - Spec: beat 5, local frame 180 (card, "Your stack" panel, three connectors, gauge at 4, caption). Files: `src/stills/SF5Score.tsx`. Needs V2.4.
  - Done when: skill levels equal the values in `../app/services/scorer.py` and the score reads 4 / 5.
- [ ] V2.7 Dashboard, part 1: window, sidebar, header
  - Spec: plan 7.5 and `../frontend/index.html`. Files: `src/components/dashboard/Shell.tsx`.
  - Done when: a still of the shell matches the real dashboard's colours, radii and texts.
- [ ] V2.8 Dashboard, part 2: stat cards and chart card
  - Files: `src/components/dashboard/Stats.tsx`. Sample numbers from plan 9, beat 6.
  - Done when: five cards in the real colours; chart line in chart blue.
- [ ] V2.9 Dashboard, part 3: table, filters and the dark block
  - Files: `src/components/dashboard/LeadsTable.tsx`, `SyncBlock.tsx`. Six sample rows from plan 7.5.
  - Done when: the full dashboard renders as one still at 1920×1080.
- [ ] V2.10 Style frame SF-6, Pipeline
  - Spec: beat 6, stop A, with caption. Files: `src/stills/SF6Pipeline.tsx`. Needs V2.7 to V2.9.
  - Done when: the smallest interface text is at least 30 px tall on screen.
- [ ] V2.11 Style frame SF-7, Call to action
  - Spec: beat 7, local frame 200. Files: `src/stills/SF7CallToAction.tsx`; move the lock-up out of `src/scenes/LogoReveal.tsx` into `src/components/Lockup.tsx` and use it in both.
  - Done when: the still is the poster frame, and beat 3 still renders the same as before.
  - From the review of the text animatic: decide the colour of the address and add it to plan 7.2 (the animatic uses strong white for the address and soft grey for the tagline); the two-line headline at 150 px comes within 43 px of the right safe margin (no longer: one row at 104 px since V1.7).
  - From the review of V1.9 (row 19): on the end card the address is the only thing to act on and is no larger than the tagline. Give it more weight than the tagline (size, colour or position) and check the grey tagline's contrast at 64 px.
- [ ] V2.15 Research checks on the seven style frames: colour is never alone, words sit at their object
  - Why: research R14 (WCAG 1.4.1: colour must not be the only way information is shown) and R8 (a word that explains one object belongs at that object).
  - Steps: (1) a review composition in `src/qa/` that shows the seven stills in grey and with a red-green simulation (an SVG colour-matrix filter over the stills; name the source of the matrix in a comment); (2) list every state that colour encodes: the three pill levels, a matched row against an unmatched one, the refused duplicate, the "Live sync" dot, the ticks; write beside each its second cue (number, shape, icon, strike-through, text); (3) on each still, check that a word explaining one object is inside that object's group and not in the caption band.
  - Files: `src/qa/` (new composition), the stills where a second cue is missing, plan 7.2 (the rule "Green appears only when something matches" gains "and never as the only sign").
  - Done when: `out/styleframes/contact-sheet-grey.png` and `contact-sheet-redgreen.png` exist; the list of states is written here with a second cue for each; no state is told by colour alone.
- [ ] V2.12 Contact sheet of all seven style frames
  - Files: a `ContactSheet` still that places SF-1 to SF-7 on one image. Done when: `out/styleframes/contact-sheet.png` exists and has been checked against plan 16 (brand, legibility).
  - While in `src/qa/ContactSheet.tsx`: move the frame number so it no longer covers the top-left corner of each cell (review of the text animatic, 2026-11-28).
- [ ] V2.16 Independent review of the seven style frames by a subagent
  - Why: O12 and plan 15, "Independent review". Needs V2.12 (the contact sheet) and V2.15 (grey and red-green sheets).
  - Steps: one subagent (two at most) gets the seven stills at full size, the three contact sheets, both versions of SF-1 (with and without the corner wordmark, O11) and plan sections 7 and 16. Ask: do the seven read as one film; what is read first on each still, and is that the right thing; is anything too small, too close to an edge or told by colour alone; does the dashboard look like the product (`../frontend/index.html`). The reviewer changes no file.
  - Files: a table here, "Independent review of the style frames": one row per verdict, *must* or *like*, the item that owns it; new items V2.17 and up for *must* verdicts, one fix per request.
  - Done when: every verdict has a row and an owning item; `npm run check` passes.
- [ ] V2.13 Gate G2, look lock: closed by the agent (O12); decide O4, O9 and O11
  - Decide, each with a reason and what was looked at: O4 (invented or real rows), O9 (the name in the dashboard), O11 (wordmark before 0:09, from the two versions of SF-1 and the reviewer's verdict).
  - Done when: every line of the G2 row in plan 13 is true: no *must* verdict of V2.16 is open; O4, O9 and O11 are ticked and in the decision log with their reasons; contrast and safe margins pass; the plan's header table is updated.

## V3 Storyboard and animatic (gate G3: timing lock)

- [ ] V3.5 Attention audit of the storyboard: one place for the eye at every moment
  - Why: research R1, R4, R5, R6, R7 and R9. Text that appears and anything that starts to move both pull the eye; for about half of a line's reading time the eye is not on the picture; staggered starts do not help the eye follow; cuts work when the eye is already at the surviving object. The storyboard was timed for reading and for rhythm, never for where the viewer looks.
  - Steps: for each beat, one row per 15 frames: where the eye should be (one place), what starts to move, what text arrives or swaps. Mark a conflict when (a) a caption arrives or swaps while a must-see action starts or ends; (b) two must-see things start within 6 frames of each other in different places; (c) more than three events fall in 30 frames; (d) at a cut, the surviving object is not where the eye was; (e) things the viewer must follow start one after another, or use an easing other than `move`.
  - Known conflicts to settle: beat 4, the duplicate is refused (106 to 130) while the caption swaps (110 to 124); beat 6, the rows close up (216 to 234) while the caption swaps (222 to 236); beat 5, the first match starts at 64 while the caption is still being read (readable from 22, needs 76 frames); beat 5, four events in 136 to 170 and four in 222 to 240.
  - Plan first: add to plan 8 the rules "words first or action first, never both at once" and "things the viewer follows start together and use `move`; stagger is for arrivals only". Re-time the storyboard rows in plan 9 and the reading-time table in plan 5 where a conflict is fixed (beat lengths stay multiples of 15). Put the audit tables in a new section at the end of the plan, "Attention map", not under the storyboard tables, which the check parses. Then `src/timeline.ts`.
  - Done when: every conflict found is either fixed in the storyboard or kept with a written reason; `npm run check` passes; the text animatic still renders at 45 s.
- [ ] V3.1 Timeline file checked against the plan
  - Spec: plan 9 (table of beats) and 10. V1.8 tests the file's own rules; this item ties the file to the plan. Files: `src/timeline.ts` (made in V1.4): add the hand-off positions; `scripts/check-plan.mjs`: compare the beat lengths in the file with the plan's table, and its `LINES` with the reading-time table (V1.4 did both once by hand; Node can import the `.ts` file directly as long as it holds no enums or other syntax that needs compiling).
  - Done when: `npm run check` fails if the file and the plan disagree (try it once by changing a number).
- [ ] V3.2 Animatic
  - Files: new `src/Animatic.tsx`, registered as `Animatic`: the seven stills on the timeline with hard cuts, script lines appearing at their planned frames.
  - Done when: `out/leadsense-animatic-v0.1.mp4` renders at 45 s.
- [ ] V3.6 Long captions: stay, dim or leave
  - Why: research R1. Subtitles left up longer than needed were read again, which takes the eye off the picture. The captions of beats 5 and 6 stay 200 and 188 frames and need 76 and 45. The cold reader of V1.9 (row 18) felt the second one as too long without knowing the numbers.
  - Steps: in the animatic (V3.2) render beat 5 and stops A and B of beat 6 three ways: the caption stays as now; it dims to the soft text colour 15 frames after it has been read; it leaves after it has been read and the stage is alone. Watch each on mute. Against leaving: a viewer who looks away and back has no line to read. If undecided, show two of them to the viewers of V3.7.
  - Files: `src/Animatic.tsx` (a switch for the three variants), then the choice in plan 8.4 and plan 9, then `src/timeline.ts`.
  - Done when: one of the three is written into the plan with the reason, and the reading rule still passes `npm run check`.
- [ ] V3.3 Timing review of the animatic
  - Spec: plan 5 (reading rules) and 16 (legibility). Check each line's time on screen; adjust beat lengths in `src/timeline.ts` and the plan if a line is too short.
  - From research R3: compare the headline of beat 1 rising word by word (as planned) and rising line by line, each line as one phrase. Phrase by phrase is the form that tested better in subtitles. Write the choice into plan 8.4 before V4.2 builds the headline.
  - From the review of the text animatic: five lines have no frame to spare ("It's buried.", "Finding it is unpaid work.", the tagline in beat 3, "Skips what you've already seen.", the headline in beat 7); look at them first. Also judge the two long captions with the picture under them (beat 5: 7.5 s, beat 6: 7 s).
  - From the review of V1.9 (rows 9 and 14): two lines that arrive together are read together. Add to the reading rule in plan 5 that their characters are added up (wordmark and tagline in beat 3: 40 characters, 80 frames, they share 69), and re-time beat 3 or write down why a name does not need reading time. Move spare frames from the lines that have many to the five that have none.
  - Done when: every line meets the reading rule and the plan's tables match the file.
- [ ] V3.7 Viewer test sheet: fixed questions for three to five people
  - Why: research R17 (about five viewers are enough for one round) and R7 (whether the busy moments can be followed is a question only a viewer can answer). The plan asks one person one question.
  - Files: new `VIEWER_TEST.md` in this folder. Who: three to five people who do not know LeadSense and are close to the audience in plan 2. How: on mute, once, no introduction, on a phone or a laptop. Questions, asked in this order and written before anyone watches: what does this product do; who is it for; what was the number 4 and where did it come from; where would you go next; was there a moment you could not read or follow, and when. What counts as a right answer to each. A table for the results, with initials only and no recordings kept.
  - Plan first: the G3 line in plan 13 already names the test as the owner's, not required for the gate (plan v1.4); add the file name `VIEWER_TEST.md` to it. The same questions are used for the cold read in V3.8.
  - Done when: the file exists; V3.4 and V8.2 point to it; `npm run check` passes.
- [ ] V3.8 Independent review of the animatic by a subagent, with a cold read
  - Why: O12 and plan 15, "Independent review". The gate asked for a person outside the project; until the owner has viewers, a reviewer who knows nothing of the plan stands in. Needs V3.2, V3.5, V3.6, V3.3 and V3.7.
  - Steps: two subagents, no more. The first gets one frame per half second of the animatic (90 frames, in order) and nothing else, and answers the five questions of `VIEWER_TEST.md`; its answers are marked right or wrong against the sheet. The second gets the contact sheets per beat and plan sections 5, 8, 9 and 16, and reports verdicts on timing and attention: every line readable in its time; one place for the eye at every moment; no caption swap on top of a must-see action.
  - Limits to write down with the result: a reader of still frames is not a viewer of a film; it cannot judge pace by feel, and it reads every frame for as long as it likes.
  - Files: `VIEWER_TEST.md` (a results row marked "cold read by a subagent, not a person"); a table here, "Independent review of the animatic"; new items V3.9 and up for *must* verdicts.
  - Done when: both reports are in; every verdict has a row and an owning item; `npm run check` passes.
- [ ] V3.4 Gate G3, timing lock: closed by the agent (O12)
  - Done when: every line of the G3 row in plan 13 is true: no *must* verdict of V3.8 is open; the cold read could say what LeadSense does; every line meets the reading rule; the plan's header table is updated.
  - For the owner, not blocking: O3 (sound). If it is unanswered here, its default is locked: no sound, the 120 BPM grid. Also the owner's and optional: show the animatic muted to three to five people with `VIEWER_TEST.md`; their answers count for more than the cold read and can reopen the timing as revision items.

## V4 Build kit

Spec for all: plan 8 (motion language) and 14 (layout).

- [ ] V4.1 `SignalLine`: a path that draws from one end, with colour, width and a spike amount
  - Done when: a test composition shows it flat, drawing, and spiking into the logo pulse.
- [ ] V4.2 `Headline` and `Caption`: word-by-word entrance, joint exit, caption swap
  - Done when: a test composition shows an entrance, a swap and an exit with the timings in plan 8.4.
  - From research R3: the unit that rises (word or line) is a setting of `Headline`, set to what V3.3 chose.
  - From the review of V1.9 (row 11): the swap window needs something to be the edge of (a band, or a short fade at the window's edge). Show both in the test composition and pick in motion.
- [ ] V4.3 `Camera` and `Cursor`: one wrapper with shared keyframes for focal point and zoom; an arrow cursor with a click state
  - Done when: a test composition moves between two stops with a hold at each.
  - From research R6 and R13: the camera and anything else the eye follows use the `move` easing (slow in, slow out); the click and its feedback take 3 to 9 frames, like the real interface.
- [ ] V4.4 Counting numbers and the gauge arc
  - Files: `src/components/CountUp.tsx`, `Gauge.tsx`. Done when: numbers step in whole values without changing width; the gauge sweeps 0 to 5.
- [ ] V4.5 Hand-off test: prove how one object crosses a cut
  - Spec: plan 10. Two small test scenes on one track: a card that ends scene A at a set position and size, and the same card starting scene B there (the 4 → 5 hand-off in miniature). Positions come from `src/timeline.ts`.
  - From research R9: also check that the surviving object is where the eye already is at the cut (the place of the last thing read or the last thing that started to move), not only that position and size match.
  - Done when: `npm run check:frames` shows no jump at the cut larger than the frames around it, and the method is written into plan 10. If separate scenes cannot match, plan 10 is changed to build the linked beats as one scene.

## V5 Animation

Spec for each: its beat in plan 9, the motion rules in plan 8. Each scene is `src/scenes/<Name>.tsx`, registered in folder `Scenes`. Blocking first (right moves at the right frames), polish in V6.5 and V8.

- [x] V5.0 Beat 3, first pass: logo reveal, 120 frames (2026-11-27). `src/scenes/LogoReveal.tsx`.
- [ ] V5.1 Beat 1, Hook (120 frames). Files: `src/scenes/Hook.tsx`, shared `src/components/IssueStream.tsx`.
  - From research R16 (large fields moving at different speeds can make some viewers unwell): set a top speed for a row in the plan before building, and keep the stream dimmed whenever text is on screen.
  - From the review of V1.9 (row 12): frame 0 must already show the rows and the line, never plain ink.
- [ ] V5.2 Beat 2, Problem (150 frames). Files: `src/scenes/Problem.tsx`. Uses `IssueStream`.
  - From the review of V1.9 (row 11): in the headline swap the glyphs are cut by the window's edge. On flat ink that edge is invisible and reads as a glitch in stills; here it must be the edge of the ink band the headline sits on. Judge it in motion.
  - From research R16: this beat shrinks the whole world to 0.42 while twenty rows run at full strength and half as fast again. Dim the rows under the two headlines as in beat 1, and judge the pull-back on a large screen.
- [ ] V5.3 Beat 3, Reveal, revision: rename to `Reveal`, shorten to 105 frames, start from the flat line spiking into the pulse, with the timings in plan 9. Known faults of the first pass to remove: three empty frames at the start, and a lull from frame 12 to 30 where the tile sits finished before the pulse draws.
- [ ] V5.4 Beat 4, Watch, part 1 (local frames 0 to 110): colour spread, clock ring, four cards taken in, counter.
- [ ] V5.5 Beat 4, Watch, part 2 (106 to 195): the duplicate is refused, caption swap, card handed back.
- [ ] V5.6 Beat 5, Score, part 1 (0 to 60): card, caption, chips, "Your stack" panel.
- [ ] V5.7 Beat 5, Score, part 2 (64 to 240): three matches, gauge, count to 4, fold into a row.
  - From research R5 and R7: the parts that fold away at the end start together; the four events of 136 to 170 follow the order settled in V3.5.
- [ ] V5.8 Beat 6, Pipeline, stop A (0 to 96): pull back, rows in, caption.
- [ ] V5.9 Beat 6, Pipeline, stop B (96 to 196): travel, numbers count, chart line draws.
- [ ] V5.10 Beat 6, Pipeline, stop C (196 to 280): cursor, filter to "Score 4+", rows close up, caption swap.
  - From research R5 and R13: the rows that stay move up together as one group, with no stagger; the click and the label change take 3 to 9 frames; the caption swap does not overlap the rows closing up (V3.5).
- [ ] V5.11 Beat 6, Pipeline, stop D (280 to 330): travel, button press, dark block fills the frame.
  - From the review of V1.9 (row 3): the caption's 20-frame fade with the `exit` easing is invisible for its first 14 frames and unfinished at the cut. Under the growing dark block that may not show; check it on a one-frame sheet and use `move` or a plain fade if it does.
  - From research R13: the button press and its feedback take 3 to 9 frames.
- [ ] V5.12 Beat 7, Call to action (210 frames): headline, lock-up, typed address, heartbeat, still end.
  - From the review of V1.9 (rows 4 and 8): the headline must turn into the line under the lock-up in one move, with no frame without words between them (the text animatic has one, frame 1228). What the headline says is decided in V1.14.

## V6 Assembly

- [ ] V6.1 Master timeline: all seven beats in `src/LeadSensePromo.tsx` from `src/timeline.ts`; composition length 1350.
- [ ] V6.2 Hand-offs 1 → 2 → 3 (plan 10): matching frames checked side by side.
- [ ] V6.3 Hand-offs 3 → 4 → 5.
- [ ] V6.4 Hand-offs 5 → 6 → 7.
- [ ] V6.5 Pacing and polish pass: contact sheets of every beat read as film strips; `npm run check:frames -- LeadSensePromo` reports no frozen stretch and no unexplained jump; overlaps, drift and easing brought to plan 8.
  - Done when: review cut `out/leadsense-master-16x9-v0.1.mp4` exists.

## V7 Sound (needs O3)

- [ ] V7.1 Music: place the track in `public/audio/` with its licence note; trim to 45 s; fades; cuts on the beat. Spec: plan 11.
- [ ] V7.2 Sound effects from the cue list in plan 11.
- [ ] V7.3 Mix and loudness check (about −14 LUFS, peak at most −1 dB).

## V8 Review (gate G4: picture lock)

- [ ] V8.1 Internal critique of v0.1 against plan 16; write the fix list here as new items.
- [ ] V8.2 **owner** Review round 1 on v0.1: timestamped notes (plan 15). Run the viewer test of V3.7 again on this cut.
- [ ] V8.3 Apply round 1 notes; render v0.2.
- [ ] V8.4 **owner** Review round 2 on v0.2; gate G4.

## V9 Quality checks

Spec: plan 16.

- [ ] V9.1 Frame check: `npm run check:frames -- LeadSensePromo --strict` passes, and one frame every half second (90 frames) is looked at.
- [ ] V9.2 Legibility: reading times, safe margins, contrast, frames at 25% size.
- [ ] V9.3 Claims check against plan 6 and the product as it is that day.
- [ ] V9.4 Technical check with `npx remotion ffprobe`: size, frame rate, length, codec, audio.

## V10 Delivery (gate G5: final sign-off)

Spec: plan 12.

- [ ] V10.1 Master render, PNG frames, CRF 16: `leadsense-master-16x9-v1.0.mp4`.
- [ ] V10.2 Poster frame and social card.
  - From the review of V1.9 (row 12): players that take frame 0 as the thumbnail show the rows without words. Set the poster where the platform allows it, and say so in the README snippet.
- [ ] V10.3 Silent loop of the dashboard (MP4 and GIF). From research R15 (WCAG 2.2.2): a GIF cannot be paused, so the GIF is five seconds or shorter or stops after a few rounds, and the MP4 is the one meant for pages.
- [ ] V10.4 Bumper, 6 s.
- [ ] V10.5 **optional** Cut-down, 15 s.
- [ ] V10.6 **optional** Square version. At master sizes the widest headline row (1551 px) and the longest caption (1495 px) do not fit 1080 px: new line breaks or sizes are needed.
- [ ] V10.7 **optional** Vertical version. Same limit as V10.6.
- [ ] V10.8 Text description of the video and a README snippet (not yet placed in the README). From research R15 (WCAG 1.2.1): the description is the text alternative of a silent film, so it gives every line of on-screen text and what happens, in order.
- [ ] V10.9 **owner** Gate G5: final sign-off; answer O7.

## V11 Publish and measure

- [ ] V11.1 **owner** Confirm O8 (publish after B5), then add the loop or master and the description to `../README.md`. From research R15 and R16: on the page, a still that links to the video or a player with controls; nothing that plays by itself or loops without a stop; the description beside it.
- [ ] V11.2 Draft the posts for X, LinkedIn and Reddit (text only; posting is the owner's).
- [ ] V11.3 **owner** Record the numbers before posting and two weeks after (plan 19).

## V12 Archive and maintain

- [ ] V12.1 Record version, date, Remotion version and render commands of each delivered file in the log below.
- [ ] V12.2 Standing rule: when the dashboard or the score display changes, check beats 5 and 6 against the product and open revision items.

---

## Log

| Date | Change |
|---|---|
| 2026-11-28 | V1.10 done: three *must* verdicts of the review closed (plan v1.8, section 5). The label "Comfort score 4 / 5" is named as a label in the picture, has a reading row and is in the words-only cut; the rules "one line at a time" and "full sentence" say what is meant; the reading-time table has fifteen rows, every text a viewer reads. Review cut `out/leadsense-text-animatic-v0.4.mp4`: 45.0 s. Compared with v0.3 frame by frame: only the 95 frames of the label differ. `npm run check` passes; pytest 55 pass. One *must* open: the hook's claim (V1.12). |
| 2026-11-28 | V1.9 done: text animatic v0.3 reviewed by two subagents that did not build it, a reviewer with the rules and a cold reader with frames only. 22 verdicts in a table under V1: 4 *must* open (the score label missing from the words-only cut, the "one line at a time" rule against the end card, the rule "full sentence" against the captions, and the hook's claim that an issue is a gig), 2 checked and found not to be faults of the words, 14 *like*, 2 rows of passes. Four new items: V1.12 (the hook's claim), V1.13 ("One focused pipeline."), V1.14 (the last headline and the end card), V1.15 (cold read of the final words); V1.10 lists its three fixes; notes on ten items. No film code changed. `npm run check` passes; pytest 55 pass. |
| 2026-11-28 | V1.7 done: headline breaks by phrase (plan v1.7: rule in section 5, size note in 7.3, breaks in section 9). Beats 1 and 2 break after the subject; beat 7 is one row at 104 px. New review still `HeadlineBreaks`; image `out/qa/headline-breaks.png`. One more test (7 now). Review cut `out/leadsense-text-animatic-v0.3.mp4`: 45.0 s. Compared with v0.2 frame by frame: only the 269 frames of the three headlines differ. `npm run check` passes; pytest 55 pass. |
| 2026-11-28 | V1.8 done: `tests/timeline.test.mjs` (six cases, Node's built-in runner, no new package), `npm test`, and `npm run check` now ends with it. Seen failing on the v0.1 timing and on a halved push, in scratch copies. Plan v1.6: command table and "Tests" in section 22. No film code changed, nothing rendered. `npm run check` passes; pytest 55 pass. |
| 2026-11-28 | V1.6 done: the three swaps are one push each (plan v1.5, section 8.4; beat 2, 4 and 6 rows reworded, no frame of the reading-time table moved). `src/timeline.ts` gained `lineBox` and `lineState`; `src/TextAnimatic.tsx` draws from them. Review cut `out/leadsense-text-animatic-v0.2.mp4`: 45.0 s, render time 11 s. Compared with v0.1 frame by frame: only the 47 frames of the three swaps differ. `npm run check` passes; pytest 55 pass. |
| 2026-11-28 | The owner handed the design decisions to the agent ("fix whatever needs to be fixed, design is not my thing"), asked for a review by a subagent and for tests where needed, and for the work to be split, not done at once. Plan v1.4: new decision O12 (answered); gates G1 to G3 are closed by the agent after an independent review, G4 and G5 stay the owner's; "Independent review" in plan 15; "Tests" in plan 22. Six new items: V1.8 (tests of the timing file), V1.9 (review of the text animatic by a subagent), V1.10 (fix its *must* verdicts), V1.11 (the agent decides O1, O2 and the end-card verb), V2.16 (review of the style frames), V3.8 (review of the animatic, with a cold read). V1.5, V2.13 and V3.4 are no longer the owner's; V1.6, V1.7, V2.1, V2.2, V3.1 and V3.7 got a line each. Checkout `leadsense-video-dev` set up (`npm ci`, `.venv`). No film code changed, nothing fixed yet, no subagent started. |
| 2026-11-28 | Second round of research: eighteen sources (papers on subtitle reading, line breaks, attention, animated transitions, cuts and branding; WCAG; two practitioner guides) written into plan 3 as findings R1 to R17, with sources in plan 21 and new check lines in plan 16. Plan is now v1.3. Five new items: V1.7 (line breaks), V2.15 (colour and labels on the stills), V3.5 (attention audit), V3.6 (long captions), V3.7 (viewer test sheet). One new owner decision, O11 (brand before 0:09). Notes on seventeen existing items. No film code changed and the storyboard is not re-timed yet. |
| 2026-11-28 | Review of text animatic v0.1 written into this list: a verdict for each of the twelve lines and eight for the cut as a whole (under V1). One new item, V1.6 (swaps), placed before the gate; notes added to V1.5, V2.11, V2.12, V3.3, V10.6 and V10.7. Plan: O10 and one risk row corrected (the folder was committed on 2026-11-27). New `HOW_TO_PLAY.md`. No film code changed. |
| 2026-11-28 | V1.4 done in a fresh checkout (`leadsense-video-alt`; `npm ci` and the Python `.venv` built first). New `src/timeline.ts` and `src/TextAnimatic.tsx`; `ContactSheet` can show either timeline. Review cut `out/leadsense-text-animatic-v0.1.mp4`: 45.0 s, render time 11 s. Found: lines overlap in place at the three swaps (noted on V1.5). `npm run check` 388 checks pass; pytest 55 pass. |
| 2026-11-27 | Project set up; skills installed; beat 3 first pass rendered (was item V1 in the root checklist). |
| 2026-11-27 | Second check and method. Found: the first pass of beat 3 has a lull (frames 12 to 30) and three empty opening frames, both noted on V5.3; decision O3 (sound) was due after the timing lock although the tempo sets the timing (now due at G3); the plan had no step where the words are seen in time before the script is locked (new V1.4, text animatic). Added: review tools (V0.4), plan section 22 (working method), gate criteria, reading-time and contrast tables that the check recomputes, phase table and decision log here, decision O10 (commits), items V2.14 (fonts in the project) and V4.5 (hand-off test). The old V1.4 is now V1.5. Plan v1.2. |
| 2026-11-27 | Check for errors. Code: the ping ring was visible as an empty outline for the first half second (fixed); the tile slid left three frames before the wordmark became visible (fixed); source files were not in Prettier format (fixed). Plan v1.1: the reading rule was vague and five beats broke it; the rule is now 2 frames per character and beats 1, 2, 3, 4 and 7 are re-timed; style frame SF-4 described an impossible moment; the low score pill colour was below the contrast rule; three sound cues were moved with the re-timing. Items V2.5, V5.3, V5.4 and V5.5 updated to match. |
| 2026-11-27 | Full production plan written (`PRODUCTION_PLAN.md` v1.0); this list created from it. The earlier nine-item list (V1 to V9 in `../TODO_CHECKLIST.md`) and `STORYBOARD.md` are replaced by the plan and this file. Length changed from 30 s to 45 s; beats changed from six to seven (a Problem beat was added). |
