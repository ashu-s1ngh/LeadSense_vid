# LeadSense product video: todo list

The work list for `PRODUCTION_PLAN.md`. Last updated: 2026-11-28.

**Progress: 9 of 81 done.** Now at: phase V1, at gate G1 (script lock): the text animatic is ready to watch (how: `HOW_TO_PLAY.md`) and has been reviewed (verdicts under V1). Next item in order: V1.6.

| Phase | Done | Total |
|---|---|---|
| V0 Discovery | 4 | 4 |
| V1 Strategy, concept, script | 4 | 7 |
| V2 Art direction and style frames | 0 | 15 |
| V3 Storyboard and animatic | 0 | 7 |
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

## Owner decisions (plan section 17)

Work continues on the default until answered.

- [ ] O1 Length and shape: 45 s master, seven beats (default: yes)
- [ ] O2 Concept and script, word for word (default: as written in plan sections 4 and 5)
- [ ] O3 Sound: none, your track, or a licence-free track chosen for you (default: no sound; needed by gate G3, because the track's tempo sets the beat lengths)
- [ ] O4 Dashboard data: invented sample issues or real synced rows (default: invented)
- [ ] O5 Address on the end card (default: `github.com/ashu-s1ngh/LeadSense`)
- [ ] O6 Extra versions: 15 s cut-down, square, vertical (default: none)
- [ ] O7 Where final files live (default: git-ignored `out/`)
- [ ] O8 Publish only after checklist item B5 (score 0 to 5) is fixed (default: yes)
- [ ] O9 Name shown in the dashboard: "Aashu M." or neutral initials (default: neutral initials)
- [ ] O10 Version control: commit again at each gate (default: nothing is committed until you say so). The folder was committed on 2026-11-27 (`e4209df`); everything since V1.4 is uncommitted.
- [ ] O11 Brand before 0:09: a small wordmark in a corner during beats 1, 2 and 5, or nothing (default: nothing before 0:09; needed by gate G2; from research R10)

**Decision log.** Filled in when a decision is answered.

| Date | Decision | Answer |
|---|---|---|
| | | |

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
- [ ] V1.6 Swaps: the old and the new line must not sit on top of each other
  - Why: verdicts 3, 7 and 10 below. At each of the three swaps both lines are bright in the same place for a moment: beat 2, absolute frames 188 to 196 (two headlines in the centre, 8 frames); beat 4, 489 to 495; beat 6, 1036 to 1042 (captions, 6 frames each). The leaving line uses the `exit` easing, which starts slowly; the arriving line uses `enter`, which starts fast; so in the middle both are near full strength. Plan 8.4 has a rule for a caption swap and none for a headline swap.
  - Order: can be done before or after the gate. Before is better: the owner then watches a clean cut.
  - Plan first (sections 8.4, 9 beat 2, and 5 if a frame in the reading-time table moves). Choose one and write it down. (a) Recommended: every swap is one push: both lines ride the same move with the same easing (`move`), by one line of height, the old one clipped as it leaves; they can never overlap, and one rule covers headlines and captions. The swapped-in headline then does not rise word by word. (b) No overlap in time: the new line starts on the frame the old one is gone. In beat 2 that leaves 14 frames for five words (1 frame apart, under the stagger token of 2 to 4) unless the second line lands later than local frame 90, which shortens its hold below the 52 frames it needs, so the beat would have to grow by 15 frames.
  - Files: `PRODUCTION_PLAN.md`, `src/timeline.ts` (the `enter`, `gone` and entrance of the six lines involved), `src/TextAnimatic.tsx` (the push), then render `out/leadsense-text-animatic-v0.2.mp4`.
  - Done when: on contact sheets of the three swaps, one frame per cell (from 186, 487 and 1034), no cell shows two lines sharing a place; `npm run check` passes with the reading-time table unchanged or re-timed in the plan first; the v0.2 cut is 45 s.
- [ ] V1.7 Headline line breaks follow the phrase
  - Why: research R2 (plan 3, second round). Viewers prefer a line broken between phrases, not inside one. Today's breaks were chosen by fit: "Your next gig is / already on GitHub." and "Finding it is / unpaid work." leave the verb at the end of line one; "Keep your opportunity / radar on." cuts the compound "opportunity radar".
  - Plan first: in plan 5, under "Rules for the words", add the rule: a two-line headline breaks between phrases (never between article and noun, adjective and noun, the parts of a compound, possessive and noun, or auxiliary and verb); lines of similar length; the upper one shorter if they differ; sense before shape. In plan 9, write the break of each two-line headline into its beat.
  - Candidates: beat 1 "Your next gig / is already on GitHub."; beat 2 "Finding it / is unpaid work."; beat 7 has no clean two-line break, so show three: (a) "Keep your / opportunity radar on." (keeps the compound, parts "your" from its noun), (b) one line at a smaller size, (c) as now.
  - Files: `PRODUCTION_PLAN.md`; `src/timeline.ts` (the `rows` of the three headlines); one image with every candidate at its hold frame, with the measured left and right margins, for the owner at V1.5.
  - Done when: the rule and the breaks are in the plan; every row is inside the safe margins (measured, not estimated); the image of candidates exists; `npm run check` passes.
- [ ] V1.5 **owner** Gate G1: watch the text animatic on mute; answer O1, O2, O5 and O10
  - Done when: the decisions are ticked above and entered in the decision log, and any change is written into the plan.
  - Watch: `out/leadsense-text-animatic-v0.1.mp4` (v0.2 once V1.6 is done). How to make and play it: `HOW_TO_PLAY.md`.
  - Also to answer here: the line breaks of the two-line headlines. V1.7 puts the candidates on one image; pick one for beat 7.
  - Also to answer here, from research R11: should the end card say what to do, for example "Get it on GitHub" above the address? Today it shows the address and no verb. This is a change of script, so it belongs to O2.
  - How to give notes: plan section 15 (a time, what is wrong for a viewer, *must* or *like*).

### Review of the text animatic v0.1 (2026-11-28)

What was judged: timing against the reading rule (plan 5), fit inside the safe margins (plan 7.4: 140 px left and right, 100 px top and bottom; captions in the band y 800 to 980), and how each line arrives and leaves. Measured on rendered frames at 1920×1080. "Hold" is frames fully readable; "needs" is 2 frames per character, at least 45. Not judged: whether the pace feels right. That is the owner's verdict at G1.

| No. | Beat | Line | Hold / needs | Text spans x | Verdict | Work |
|---|---|---|---|---|---|---|
| 1 | 1 | Your next gig is already on GitHub. | 72 / 70 | 335 to 1586 | Pass | none |
| 2 | 2 | It's buried. | 45 / 45 | 605 to 1321 | Pass, no frame to spare | watch in V3.3 |
| 3 | 2 | Finding it is unpaid work. | 52 / 52 | 527 to 1399 | **Fail on the way in:** lies over "It's buried." for 8 frames. Timing passes, no frame to spare. Line break not yet approved. | V1.6, V1.5 |
| 4 | 3 | LeadSense | 69 / 45 | inside the tagline's width | Pass | none |
| 5 | 3 | Keep your opportunity radar on. (tagline) | 62 / 62 | 482 to 1439 | Pass, no frame to spare | watch in V3.3 |
| 6 | 4 | Checks GitHub every hour. | 80 / 50 | 143 to 1161 | Pass | none |
| 7 | 4 | Skips what you've already seen. | 62 / 62 | 142 to 1385 | **Fail on the way in:** lies over the first caption for 6 frames. Timing passes, no frame to spare. | V1.6 |
| 8 | 5 | Scores every issue against your stack. | 200 / 76 | 142 to 1636 | Pass. The longest caption: 144 px to spare on the right. On screen 7.5 s, which is long with no picture and is meant to sit under the three matches and the gauge. | judge at G1 and in V3.3 |
| 9 | 6 | One focused pipeline. | 188 / 45 | 143 to 982 | Pass. On screen 7 s, under stops A and B. | judge at G1 and in V3.3 |
| 10 | 6 | Best matches first. | 74 / 45 | 143 to 876 | **Fail on the way in:** lies over the first caption for 6 frames. | V1.6 |
| 11 | 7 | Keep your opportunity radar on. (headline) | 62 / 62 | 186 to 1737 | Pass, tight: 46 and 43 px inside the margins, no frame to spare. Line break not yet approved. | V1.5; keep the size in mind at V2.11 |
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
| Version control | The plan said the folder was untracked; it was committed on 2026-11-27. Corrected in the plan and on O10. V1.4's work is uncommitted. | O10 at V1.5 |

## V2 Art direction and style frames (gate G2: look lock)

Spec for all: plan section 7. Each style frame is a `<Still>` in `src/stills/`, registered in folder `StyleFrames` in `src/Root.tsx`, and rendered to `out/styleframes/`.

- [ ] V2.1 Design tokens and fonts
  - Files: new `src/design/tokens.ts` (colours, type sizes, easings, timing tokens from plan 7.2, 7.3, 8.2, 8.3); `src/fonts.ts` (add DM Sans 600 and 700).
  - Done when: lint passes and the tokens match the plan's tables value for value.
- [ ] V2.14 Fonts kept in the project (do this right after V2.1)
  - Why: fonts are fetched from Google at every render; offline renders fail and a font update could change the film. Files: `public/fonts/` (Space Grotesk and DM Sans files with their OFL licence text), `src/fonts.ts` (load local files; see `.agents/skills/remotion-markup/local-fonts.md`).
  - Done when: a render works with the network off, and the last frame of beat 3 is pixel-identical to before.
- [ ] V2.2 Style frame SF-1, Hook
  - Spec: plan 9, beat 1, the moment at local frame 60. Files: `src/stills/SF1Hook.tsx`.
  - From research R10, for decision O11: render a second version with a small wordmark in a corner, inside the safe margin and away from the centre, so the owner can compare the two at gate G2.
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
  - From the review of the text animatic: decide the colour of the address and add it to plan 7.2 (the animatic uses strong white for the address and soft grey for the tagline); the two-line headline at 150 px comes within 43 px of the right safe margin.
- [ ] V2.15 Research checks on the seven style frames: colour is never alone, words sit at their object
  - Why: research R14 (WCAG 1.4.1: colour must not be the only way information is shown) and R8 (a word that explains one object belongs at that object).
  - Steps: (1) a review composition in `src/qa/` that shows the seven stills in grey and with a red-green simulation (an SVG colour-matrix filter over the stills; name the source of the matrix in a comment); (2) list every state that colour encodes: the three pill levels, a matched row against an unmatched one, the refused duplicate, the "Live sync" dot, the ticks; write beside each its second cue (number, shape, icon, strike-through, text); (3) on each still, check that a word explaining one object is inside that object's group and not in the caption band.
  - Files: `src/qa/` (new composition), the stills where a second cue is missing, plan 7.2 (the rule "Green appears only when something matches" gains "and never as the only sign").
  - Done when: `out/styleframes/contact-sheet-grey.png` and `contact-sheet-redgreen.png` exist; the list of states is written here with a second cue for each; no state is told by colour alone.
- [ ] V2.12 Contact sheet of all seven style frames
  - Files: a `ContactSheet` still that places SF-1 to SF-7 on one image. Done when: `out/styleframes/contact-sheet.png` exists and has been checked against plan 16 (brand, legibility).
  - While in `src/qa/ContactSheet.tsx`: move the frame number so it no longer covers the top-left corner of each cell (review of the text animatic, 2026-11-28).
- [ ] V2.13 **owner** Gate G2: approve the look; answer O4, O9 and O11

## V3 Storyboard and animatic (gate G3: timing lock)

- [ ] V3.5 Attention audit of the storyboard: one place for the eye at every moment
  - Why: research R1, R4, R5, R6, R7 and R9. Text that appears and anything that starts to move both pull the eye; for about half of a line's reading time the eye is not on the picture; staggered starts do not help the eye follow; cuts work when the eye is already at the surviving object. The storyboard was timed for reading and for rhythm, never for where the viewer looks.
  - Steps: for each beat, one row per 15 frames: where the eye should be (one place), what starts to move, what text arrives or swaps. Mark a conflict when (a) a caption arrives or swaps while a must-see action starts or ends; (b) two must-see things start within 6 frames of each other in different places; (c) more than three events fall in 30 frames; (d) at a cut, the surviving object is not where the eye was; (e) things the viewer must follow start one after another, or use an easing other than `move`.
  - Known conflicts to settle: beat 4, the duplicate is refused (106 to 130) while the caption swaps (110 to 124); beat 6, the rows close up (216 to 234) while the caption swaps (222 to 236); beat 5, the first match starts at 64 while the caption is still being read (readable from 22, needs 76 frames); beat 5, four events in 136 to 170 and four in 222 to 240.
  - Plan first: add to plan 8 the rules "words first or action first, never both at once" and "things the viewer follows start together and use `move`; stagger is for arrivals only". Re-time the storyboard rows in plan 9 and the reading-time table in plan 5 where a conflict is fixed (beat lengths stay multiples of 15). Put the audit tables in a new section at the end of the plan, "Attention map", not under the storyboard tables, which the check parses. Then `src/timeline.ts`.
  - Done when: every conflict found is either fixed in the storyboard or kept with a written reason; `npm run check` passes; the text animatic still renders at 45 s.
- [ ] V3.1 Timeline file checked against the plan
  - Spec: plan 9 (table of beats) and 10. Files: `src/timeline.ts` (made in V1.4): add the hand-off positions; `scripts/check-plan.mjs`: compare the beat lengths in the file with the plan's table, and its `LINES` with the reading-time table (V1.4 did both once by hand; Node can import the `.ts` file directly as long as it holds no enums or other syntax that needs compiling).
  - Done when: `npm run check` fails if the file and the plan disagree (try it once by changing a number).
- [ ] V3.2 Animatic
  - Files: new `src/Animatic.tsx`, registered as `Animatic`: the seven stills on the timeline with hard cuts, script lines appearing at their planned frames.
  - Done when: `out/leadsense-animatic-v0.1.mp4` renders at 45 s.
- [ ] V3.6 Long captions: stay, dim or leave
  - Why: research R1. Subtitles left up longer than needed were read again, which takes the eye off the picture. The captions of beats 5 and 6 stay 200 and 188 frames and need 76 and 45.
  - Steps: in the animatic (V3.2) render beat 5 and stops A and B of beat 6 three ways: the caption stays as now; it dims to the soft text colour 15 frames after it has been read; it leaves after it has been read and the stage is alone. Watch each on mute. Against leaving: a viewer who looks away and back has no line to read. If undecided, show two of them to the viewers of V3.7.
  - Files: `src/Animatic.tsx` (a switch for the three variants), then the choice in plan 8.4 and plan 9, then `src/timeline.ts`.
  - Done when: one of the three is written into the plan with the reason, and the reading rule still passes `npm run check`.
- [ ] V3.3 Timing review of the animatic
  - Spec: plan 5 (reading rules) and 16 (legibility). Check each line's time on screen; adjust beat lengths in `src/timeline.ts` and the plan if a line is too short.
  - From research R3: compare the headline of beat 1 rising word by word (as planned) and rising line by line, each line as one phrase. Phrase by phrase is the form that tested better in subtitles. Write the choice into plan 8.4 before V4.2 builds the headline.
  - From the review of the text animatic: five lines have no frame to spare ("It's buried.", "Finding it is unpaid work.", the tagline in beat 3, "Skips what you've already seen.", the headline in beat 7); look at them first. Also judge the two long captions with the picture under them (beat 5: 7.5 s, beat 6: 7 s).
  - Done when: every line meets the reading rule and the plan's tables match the file.
- [ ] V3.7 Viewer test sheet: fixed questions for three to five people
  - Why: research R17 (about five viewers are enough for one round) and R7 (whether the busy moments can be followed is a question only a viewer can answer). The plan asks one person one question.
  - Files: new `VIEWER_TEST.md` in this folder. Who: three to five people who do not know LeadSense and are close to the audience in plan 2. How: on mute, once, no introduction, on a phone or a laptop. Questions, asked in this order and written before anyone watches: what does this product do; who is it for; what was the number 4 and where did it come from; where would you go next; was there a moment you could not read or follow, and when. What counts as a right answer to each. A table for the results, with initials only and no recordings kept.
  - Plan first: the G3 line in plan 13 changes from "one person" to "three to five people, with the questions of `VIEWER_TEST.md`".
  - Done when: the file exists; V3.4 and V8.2 point to it; `npm run check` passes.
- [ ] V3.4 **owner** Gate G3: approve the timing; answer O3 (sound and, with it, the tempo); show the animatic muted to one person outside the project and note what they say the product does (three to five people with the sheet from V3.7, once that item is done)

## V4 Build kit

Spec for all: plan 8 (motion language) and 14 (layout).

- [ ] V4.1 `SignalLine`: a path that draws from one end, with colour, width and a spike amount
  - Done when: a test composition shows it flat, drawing, and spiking into the logo pulse.
- [ ] V4.2 `Headline` and `Caption`: word-by-word entrance, joint exit, caption swap
  - Done when: a test composition shows an entrance, a swap and an exit with the timings in plan 8.4.
  - From research R3: the unit that rises (word or line) is a setting of `Headline`, set to what V3.3 chose.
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
- [ ] V5.2 Beat 2, Problem (150 frames). Files: `src/scenes/Problem.tsx`. Uses `IssueStream`.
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
  - From research R13: the button press and its feedback take 3 to 9 frames.
- [ ] V5.12 Beat 7, Call to action (210 frames): headline, lock-up, typed address, heartbeat, still end.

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
| 2026-11-28 | Second round of research: eighteen sources (papers on subtitle reading, line breaks, attention, animated transitions, cuts and branding; WCAG; two practitioner guides) written into plan 3 as findings R1 to R17, with sources in plan 21 and new check lines in plan 16. Plan is now v1.3. Five new items: V1.7 (line breaks), V2.15 (colour and labels on the stills), V3.5 (attention audit), V3.6 (long captions), V3.7 (viewer test sheet). One new owner decision, O11 (brand before 0:09). Notes on seventeen existing items. No film code changed and the storyboard is not re-timed yet. |
| 2026-11-28 | Review of text animatic v0.1 written into this list: a verdict for each of the twelve lines and eight for the cut as a whole (under V1). One new item, V1.6 (swaps), placed before the gate; notes added to V1.5, V2.11, V2.12, V3.3, V10.6 and V10.7. Plan: O10 and one risk row corrected (the folder was committed on 2026-11-27). New `HOW_TO_PLAY.md`. No film code changed. |
| 2026-11-28 | V1.4 done in a fresh checkout (`leadsense-video-alt`; `npm ci` and the Python `.venv` built first). New `src/timeline.ts` and `src/TextAnimatic.tsx`; `ContactSheet` can show either timeline. Review cut `out/leadsense-text-animatic-v0.1.mp4`: 45.0 s, render time 11 s. Found: lines overlap in place at the three swaps (noted on V1.5). `npm run check` 388 checks pass; pytest 55 pass. |
| 2026-11-27 | Project set up; skills installed; beat 3 first pass rendered (was item V1 in the root checklist). |
| 2026-11-27 | Second check and method. Found: the first pass of beat 3 has a lull (frames 12 to 30) and three empty opening frames, both noted on V5.3; decision O3 (sound) was due after the timing lock although the tempo sets the timing (now due at G3); the plan had no step where the words are seen in time before the script is locked (new V1.4, text animatic). Added: review tools (V0.4), plan section 22 (working method), gate criteria, reading-time and contrast tables that the check recomputes, phase table and decision log here, decision O10 (commits), items V2.14 (fonts in the project) and V4.5 (hand-off test). The old V1.4 is now V1.5. Plan v1.2. |
| 2026-11-27 | Check for errors. Code: the ping ring was visible as an empty outline for the first half second (fixed); the tile slid left three frames before the wordmark became visible (fixed); source files were not in Prettier format (fixed). Plan v1.1: the reading rule was vague and five beats broke it; the rule is now 2 frames per character and beats 1, 2, 3, 4 and 7 are re-timed; style frame SF-4 described an impossible moment; the low score pill colour was below the contrast rule; three sound cues were moved with the re-timing. Items V2.5, V5.3, V5.4 and V5.5 updated to match. |
| 2026-11-27 | Full production plan written (`PRODUCTION_PLAN.md` v1.0); this list created from it. The earlier nine-item list (V1 to V9 in `../TODO_CHECKLIST.md`) and `STORYBOARD.md` are replaced by the plan and this file. Length changed from 30 s to 45 s; beats changed from six to seven (a Problem beat was added). |
