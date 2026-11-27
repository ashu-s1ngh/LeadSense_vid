# LeadSense product video: todo list

The work list for `PRODUCTION_PLAN.md`. Last updated: 2026-11-27.

**Progress: 8 of 75 done.** Now at: phase V1, before gate G1 (script lock). Next item in order: V1.4.

| Phase | Done | Total |
|---|---|---|
| V0 Discovery | 4 | 4 |
| V1 Strategy, concept, script | 3 | 5 |
| V2 Art direction and style frames | 0 | 14 |
| V3 Storyboard and animatic | 0 | 4 |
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
- [ ] O10 Version control: commit `saas-video/` now and again at each gate (default: nothing is committed until you say so)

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
- [ ] V1.4 Text animatic: the script lines alone on the 45 s timeline
  - Spec: plan 5 (script and reading-time table), plan 9 (beat lengths). Files: new `src/timeline.ts` (beat lengths, total 1350), new `src/TextAnimatic.tsx` registered as `TextAnimatic`: ink or canvas background per beat, the beat's name small in a corner, each line appearing and leaving at the frames in the reading-time table. No pictures.
  - Done when: `out/leadsense-text-animatic-v0.1.mp4` is 45 s long, and every line is on screen for the frames the table says.
- [ ] V1.5 **owner** Gate G1: watch the text animatic on mute; answer O1, O2, O5 and O10
  - Done when: the decisions are ticked above and entered in the decision log, and any change is written into the plan.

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
- [ ] V2.12 Contact sheet of all seven style frames
  - Files: a `ContactSheet` still that places SF-1 to SF-7 on one image. Done when: `out/styleframes/contact-sheet.png` exists and has been checked against plan 16 (brand, legibility).
- [ ] V2.13 **owner** Gate G2: approve the look; answer O4 and O9

## V3 Storyboard and animatic (gate G3: timing lock)

- [ ] V3.1 Timeline file checked against the plan
  - Spec: plan 9 (table of beats) and 10. Files: `src/timeline.ts` (made in V1.4): add the hand-off positions; `scripts/check-plan.mjs`: compare the beat lengths in the file with the plan's table.
  - Done when: `npm run check` fails if the file and the plan disagree (try it once by changing a number).
- [ ] V3.2 Animatic
  - Files: new `src/Animatic.tsx`, registered as `Animatic`: the seven stills on the timeline with hard cuts, script lines appearing at their planned frames.
  - Done when: `out/leadsense-animatic-v0.1.mp4` renders at 45 s.
- [ ] V3.3 Timing review of the animatic
  - Spec: plan 5 (reading rules) and 16 (legibility). Check each line's time on screen; adjust beat lengths in `src/timeline.ts` and the plan if a line is too short.
  - Done when: every line meets the reading rule and the plan's tables match the file.
- [ ] V3.4 **owner** Gate G3: approve the timing; answer O3 (sound and, with it, the tempo); show the animatic muted to one person outside the project and note what they say the product does

## V4 Build kit

Spec for all: plan 8 (motion language) and 14 (layout).

- [ ] V4.1 `SignalLine`: a path that draws from one end, with colour, width and a spike amount
  - Done when: a test composition shows it flat, drawing, and spiking into the logo pulse.
- [ ] V4.2 `Headline` and `Caption`: word-by-word entrance, joint exit, caption swap
  - Done when: a test composition shows an entrance, a swap and an exit with the timings in plan 8.4.
- [ ] V4.3 `Camera` and `Cursor`: one wrapper with shared keyframes for focal point and zoom; an arrow cursor with a click state
  - Done when: a test composition moves between two stops with a hold at each.
- [ ] V4.4 Counting numbers and the gauge arc
  - Files: `src/components/CountUp.tsx`, `Gauge.tsx`. Done when: numbers step in whole values without changing width; the gauge sweeps 0 to 5.
- [ ] V4.5 Hand-off test: prove how one object crosses a cut
  - Spec: plan 10. Two small test scenes on one track: a card that ends scene A at a set position and size, and the same card starting scene B there (the 4 → 5 hand-off in miniature). Positions come from `src/timeline.ts`.
  - Done when: `npm run check:frames` shows no jump at the cut larger than the frames around it, and the method is written into plan 10. If separate scenes cannot match, plan 10 is changed to build the linked beats as one scene.

## V5 Animation

Spec for each: its beat in plan 9, the motion rules in plan 8. Each scene is `src/scenes/<Name>.tsx`, registered in folder `Scenes`. Blocking first (right moves at the right frames), polish in V6.5 and V8.

- [x] V5.0 Beat 3, first pass: logo reveal, 120 frames (2026-11-27). `src/scenes/LogoReveal.tsx`.
- [ ] V5.1 Beat 1, Hook (120 frames). Files: `src/scenes/Hook.tsx`, shared `src/components/IssueStream.tsx`.
- [ ] V5.2 Beat 2, Problem (150 frames). Files: `src/scenes/Problem.tsx`. Uses `IssueStream`.
- [ ] V5.3 Beat 3, Reveal, revision: rename to `Reveal`, shorten to 105 frames, start from the flat line spiking into the pulse, with the timings in plan 9. Known faults of the first pass to remove: three empty frames at the start, and a lull from frame 12 to 30 where the tile sits finished before the pulse draws.
- [ ] V5.4 Beat 4, Watch, part 1 (local frames 0 to 110): colour spread, clock ring, four cards taken in, counter.
- [ ] V5.5 Beat 4, Watch, part 2 (106 to 195): the duplicate is refused, caption swap, card handed back.
- [ ] V5.6 Beat 5, Score, part 1 (0 to 60): card, caption, chips, "Your stack" panel.
- [ ] V5.7 Beat 5, Score, part 2 (64 to 240): three matches, gauge, count to 4, fold into a row.
- [ ] V5.8 Beat 6, Pipeline, stop A (0 to 96): pull back, rows in, caption.
- [ ] V5.9 Beat 6, Pipeline, stop B (96 to 196): travel, numbers count, chart line draws.
- [ ] V5.10 Beat 6, Pipeline, stop C (196 to 280): cursor, filter to "Score 4+", rows close up, caption swap.
- [ ] V5.11 Beat 6, Pipeline, stop D (280 to 330): travel, button press, dark block fills the frame.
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
- [ ] V8.2 **owner** Review round 1 on v0.1: timestamped notes (plan 15).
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
- [ ] V10.3 Silent loop of the dashboard (MP4 and GIF).
- [ ] V10.4 Bumper, 6 s.
- [ ] V10.5 **optional** Cut-down, 15 s.
- [ ] V10.6 **optional** Square version.
- [ ] V10.7 **optional** Vertical version.
- [ ] V10.8 Text description of the video and a README snippet (not yet placed in the README).
- [ ] V10.9 **owner** Gate G5: final sign-off; answer O7.

## V11 Publish and measure

- [ ] V11.1 **owner** Confirm O8 (publish after B5), then add the loop or master and the description to `../README.md`.
- [ ] V11.2 Draft the posts for X, LinkedIn and Reddit (text only; posting is the owner's).
- [ ] V11.3 **owner** Record the numbers before posting and two weeks after (plan 19).

## V12 Archive and maintain

- [ ] V12.1 Record version, date, Remotion version and render commands of each delivered file in the log below.
- [ ] V12.2 Standing rule: when the dashboard or the score display changes, check beats 5 and 6 against the product and open revision items.

---

## Log

| Date | Change |
|---|---|
| 2026-11-27 | Project set up; skills installed; beat 3 first pass rendered (was item V1 in the root checklist). |
| 2026-11-27 | Second check and method. Found: the first pass of beat 3 has a lull (frames 12 to 30) and three empty opening frames, both noted on V5.3; decision O3 (sound) was due after the timing lock although the tempo sets the timing (now due at G3); the plan had no step where the words are seen in time before the script is locked (new V1.4, text animatic). Added: review tools (V0.4), plan section 22 (working method), gate criteria, reading-time and contrast tables that the check recomputes, phase table and decision log here, decision O10 (commits), items V2.14 (fonts in the project) and V4.5 (hand-off test). The old V1.4 is now V1.5. Plan v1.2. |
| 2026-11-27 | Check for errors. Code: the ping ring was visible as an empty outline for the first half second (fixed); the tile slid left three frames before the wordmark became visible (fixed); source files were not in Prettier format (fixed). Plan v1.1: the reading rule was vague and five beats broke it; the rule is now 2 frames per character and beats 1, 2, 3, 4 and 7 are re-timed; style frame SF-4 described an impossible moment; the low score pill colour was below the contrast rule; three sound cues were moved with the re-timing. Items V2.5, V5.3, V5.4 and V5.5 updated to match. |
| 2026-11-27 | Full production plan written (`PRODUCTION_PLAN.md` v1.0); this list created from it. The earlier nine-item list (V1 to V9 in `../TODO_CHECKLIST.md`) and `STORYBOARD.md` are replaced by the plan and this file. Length changed from 30 s to 45 s; beats changed from six to seven (a Problem beat was added). |
