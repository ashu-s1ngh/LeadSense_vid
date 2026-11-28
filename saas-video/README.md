# LeadSense product video

A [Remotion](https://www.remotion.dev) project: the video is React code in `src/`, rendered to MP4.

- Plan (brief, script, look, motion, storyboard, phases): `PRODUCTION_PLAN.md`
- Work list: `TODO.md`
- How to watch the video: `HOW_TO_PLAY.md`
- How each item is done and checked: plan section 22
- Agent skills: `.agents/skills/` (14 official Remotion skills, plus `cinematic-camera` as reference)

## Commands

Run from this folder. The exports keep npm's cache and temp files inside the repo.

```bash
export TMPDIR="$PWD/../.venv/tmp" npm_config_cache="$PWD/../.venv/tmp/npm-cache" npm_config_update_notifier=false HOME="$PWD/../.venv/tmp/home"
npm i --loglevel=error                 # once, after cloning
npm run check                          # lint, TypeScript, Prettier, plan and todo consistency, then the tests
npm test                               # tests of src/timeline.ts only (tests/, Node's own runner, under a second)
npm run sheet                          # contact sheet: 30 frames on one image, out/qa/contact-sheet.png
npm run sheet -- --props='{"source":"TextAnimatic","from":120,"step":5}'   # the same for the text animatic
npm run check:frames -- LeadSensePromo # empty, frozen and jumping frames (add --strict to fail on findings)
npm run dev                            # live preview (Remotion Studio)
npx remotion render LeadSensePromo out/leadsense-promo.mp4 --is-production=false
npx remotion render TextAnimatic out/leadsense-text-animatic-v0.7.mp4 --is-production=false   # words only, 45 s, about 11 s to render
npx remotion render LeadSensePromo out/frames --frames=20,50,119 --image-format=png --is-production=false
```

`out/` and `node_modules/` are git-ignored. Rendering needs the network once (Chrome Headless Shell, Google Fonts).

## Layout

| File | Job |
|---|---|
| `src/Root.tsx` | Registers `LeadSensePromo` (the full video) and each scene on its own |
| `src/LeadSensePromo.tsx` | The timeline: scenes in order |
| `src/timeline.ts` | Beat lengths and the script lines with their frames, copied from the plan; where each line is at a frame (`lineState`). No JSX, so tests can import it |
| `src/TextAnimatic.tsx` | The script lines alone on the 45 s timeline, to judge words and pace (gate G1) |
| `src/scenes/` | One file per scene |
| `src/fonts.ts` | Space Grotesk and DM Sans, same as the dashboard |
| `src/qa/` | Review tools that are not part of the film: `ContactSheet` (many frames on one image), `HeadlineBreaks` (line-break candidates with the safe margins) |
| `scripts/` | `check-plan.mjs` (plan and todo consistency), `check-frames.mjs` (frame check) |
| `tests/` | `timeline.test.mjs`: tests of the timing file, run by `npm test` (Node 22.18 or newer; no package, no network, no render) |

Remotion is free for individuals and teams of up to 3; larger companies need a licence.
