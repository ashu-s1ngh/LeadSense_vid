# How to play the LeadSense video

For anyone who wants to watch the video, with no need to know how it is built. Last updated: 2026-11-28.

## What there is to watch

The video is still being made. Two things exist today:

| Name | What it is | Length |
|---|---|---|
| `TextAnimatic` | The script lines alone on the full timeline, no pictures. It is for judging the words and the pace. | 45 s |
| `LeadSensePromo` | The film itself. So far it holds one scene, the logo reveal. | 4 s |

The finished 45-second film does not exist yet. `TODO.md` shows how far it is.

## 1. You already have the file

If someone sent you `leadsense-text-animatic-v0.7.mp4`, or it is in the `out/` folder, that is all you need. It is a normal MP4.

- **Mac:** double-click it. It opens in QuickTime Player.
- **Windows or Linux:** double-click it, or open it with [VLC](https://www.videolan.org/vlc/).
- **Any computer:** drag the file into a browser window.

In QuickTime Player: Space plays and pauses, the left and right arrow keys move one frame at a time while paused, and View > Loop repeats the video.

The animatic has no sound. Nothing is wrong with your speakers.

## 2. You do not have the file: make it

The rendered file is not stored in git, so a fresh copy of the project has no video in it. Making it takes about a minute the first time.

You need [Node.js](https://nodejs.org) 20.19 or newer and an internet connection for the first run (it downloads a small browser and the fonts).

Open a terminal in this folder (`saas-video/`) and run:

```bash
npm ci
npx remotion render TextAnimatic out/leadsense-text-animatic-v0.7.mp4 --is-production=false
```

The file is then at `out/leadsense-text-animatic-v0.7.mp4`. On a Mac, this opens it:

```bash
open out/leadsense-text-animatic-v0.7.mp4
```

For the logo reveal, use the film's name instead:

```bash
npx remotion render LeadSensePromo out/leadsense-promo.mp4 --is-production=false
```

**Keeping everything inside the project folder.** By default npm keeps its cache in your home folder. This project's rule is to stay inside the repository, so run this once in the terminal before the commands above:

```bash
mkdir -p ../.venv/tmp/home
export TMPDIR="$PWD/../.venv/tmp" npm_config_cache="$PWD/../.venv/tmp/npm-cache" npm_config_update_notifier=false HOME="$PWD/../.venv/tmp/home"
```

## 3. Watch it live in the browser

This shows the video without making a file, and lets you stop on any frame.

```bash
npm run dev
```

A browser tab opens (Remotion Studio). If it does not, open the address the terminal prints, usually `http://localhost:3000`.

1. In the list on the left, open the folder **Animatics** and choose **TextAnimatic**. The film is **LeadSensePromo**, at the top.
2. Press Space to play and pause.
3. Use the left and right arrow keys to move one frame at a time, or drag the marker on the timeline.

Studio shows the current time and frame number beside the play button. The video has 30 frames per second, so frame 300 is 0:10.

To stop, go back to the terminal and press Ctrl+C.

## 4. Look at single pictures instead

One frame as an image (here frame 60, two seconds in):

```bash
npx remotion still TextAnimatic out/frame-60.png --frame=60 --is-production=false
```

Thirty frames on one image, like a film strip (here every fifth frame from frame 120, which is beat 2):

```bash
npm run sheet -- --props='{"source":"TextAnimatic","from":120,"step":5}'
```

The image is saved as `out/qa/contact-sheet.png`.

## Where each part of the video starts

| Beat | Starts at | Frame |
|---|---|---|
| 1 Hook | 0:00 | 0 |
| 2 Problem | 0:04 | 120 |
| 3 Reveal | 0:09 | 270 |
| 4 Watch | 0:12.5 | 375 |
| 5 Score | 0:19 | 570 |
| 6 Pipeline | 0:27 | 810 |
| 7 Call to action | 0:38 | 1140 |

## If something goes wrong

| What you see | What to do |
|---|---|
| `command not found: npm` | Install Node.js from [nodejs.org](https://nodejs.org), then open a new terminal. |
| `Cannot find module` or `remotion: command not found` | Run `npm ci` in this folder first. |
| The first render seems stuck | It is downloading a browser. Wait a minute. It happens once. |
| The text is in the wrong typeface | The fonts come from Google at render time. Check the internet connection and render again. |
| `out/` is empty or missing | Normal after cloning. Make the file with section 2. |
| The browser tab does not open | Open the address printed in the terminal. If port 3000 is taken, Remotion picks another one and prints it. |
| The video plays but has no sound | Correct. There is no sound yet. |

## Telling us what you think

One list of notes. For each note give the time ("0:21"), say what is wrong for you as a viewer ("I can't finish reading this line") and mark it *must* or *like*. The full rule is in `PRODUCTION_PLAN.md`, section 15.
