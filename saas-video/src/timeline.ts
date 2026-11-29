// The film's timing in one place, copied from PRODUCTION_PLAN.md: beat lengths
// from section 9, script lines from the reading-time table in section 5.
// Change the plan first, then this file.
//
// No JSX here: Node reads this file directly for the tests.
import { Easing, interpolate } from "remotion";

export const FPS = 30;

export type World = "ink" | "canvas";

export type Beat = {
  readonly name: string;
  readonly length: number;
  readonly world: World;
};

export const BEATS: readonly Beat[] = [
  { name: "Hook", length: 120, world: "ink" },
  { name: "Problem", length: 150, world: "ink" },
  { name: "Reveal", length: 105, world: "ink" },
  { name: "Watch", length: 195, world: "canvas" },
  { name: "Score", length: 240, world: "canvas" },
  { name: "Pipeline", length: 330, world: "canvas" },
  { name: "Call to action", length: 210, world: "ink" },
];

export const TOTAL_FRAMES = BEATS.reduce((sum, beat) => sum + beat.length, 0);

// First absolute frame of a beat; beats are numbered from 1 as in the plan.
export const beatStart = (beat: number) =>
  BEATS.slice(0, beat - 1).reduce((sum, b) => sum + b.length, 0);

export type LineRole =
  | "headline"
  | "wordmark"
  | "tagline"
  | "caption"
  | "label"
  | "address";

// All frames are local to the beat. What the four frames of a line mean is in
// plan 8.5: `enter` is the first frame with something to see, `readable` the
// first frame complete and at rest, `until` the last frame at rest, `gone` the
// first frame with nothing.
export type Line = {
  readonly beat: number;
  readonly text: string;
  // The text as set on screen; more than one entry means a line break.
  readonly rows: readonly string[];
  readonly role: LineRole;
  // Type size in px when it is not the size of the role (plan 7.3).
  readonly size?: number;
  // The first frame with something of the line to see. A line that arrives in
  // a swap is the exception: it is still out of sight on this frame.
  readonly enter: number;
  // The last word has landed ("Readable from" in the plan).
  readonly readable: number;
  // The exit starts from this frame; the line is still at rest on it ("Until"
  // in the plan).
  readonly until: number;
  // The first frame with nothing of the line. Equal to `until` when a cut or
  // the end of the film takes it away.
  readonly gone: number;
  // "push": the line arrives in a swap, pushing out the line that was in its
  // place. It then enters on the other line's `until` and is readable on the
  // other line's `gone` (plan 8.4).
  readonly entrance: "words" | "left" | "below" | "type" | "push";
  // "push": the line is pushed out by the line that replaces it.
  readonly exit: "up" | "fade" | "push";
};

// The fifteen rows of the reading-time table, in order: every text a viewer
// has to read. Twelve are script lines; the label of beat 5 and the lock-up of
// the end card are not.
export const LINES: readonly Line[] = [
  {
    // "Lead", not "gig": the product cannot know whether an issue is paid
    // (plan 6, claim C9). The line says what a lead is: an issue (todo
    // V1.24). 33 characters: the hold has 6 frames to spare.
    beat: 1,
    text: "Your next lead is a GitHub issue.",
    rows: ["Your next lead", "is a GitHub issue."],
    role: "headline",
    enter: 6,
    readable: 34,
    until: 106,
    gone: 114,
    entrance: "words",
    exit: "up",
  },
  {
    beat: 2,
    text: "It's buried.",
    rows: ["It's buried."],
    role: "headline",
    enter: 10,
    readable: 23,
    until: 68,
    gone: 90,
    entrance: "words",
    exit: "push",
  },
  {
    // "Slow", not "unpaid": a reader heard in "unpaid" that what is found is
    // paid (plan 6, claim C13; todos V1.24 and V1.27). 24 characters: the
    // hold has 4 frames to spare.
    beat: 2,
    text: "Finding it is slow work.",
    rows: ["Finding it", "is slow work."],
    role: "headline",
    enter: 68,
    readable: 90,
    until: 142,
    gone: 150,
    entrance: "push",
    exit: "up",
  },
  {
    // Wordmark and tagline leave in the first 8 frames of beat 4; here the cut
    // to beat 4 takes them away.
    beat: 3,
    text: "LeadSense",
    rows: ["LeadSense"],
    role: "wordmark",
    enter: 18,
    readable: 36,
    until: 105,
    gone: 105,
    entrance: "left",
    exit: "up",
  },
  {
    beat: 3,
    text: "Keep your opportunity radar on.",
    rows: ["Keep your opportunity radar on."],
    role: "tagline",
    enter: 30,
    readable: 43,
    until: 105,
    gone: 105,
    entrance: "below",
    exit: "up",
  },
  {
    beat: 4,
    text: "Checks GitHub every hour.",
    rows: ["Checks GitHub every hour."],
    role: "caption",
    enter: 16,
    readable: 30,
    until: 110,
    gone: 124,
    entrance: "left",
    exit: "push",
  },
  {
    beat: 4,
    text: "Skips what you've already seen.",
    rows: ["Skips what you've already seen."],
    role: "caption",
    enter: 110,
    readable: 124,
    until: 186,
    gone: 195,
    entrance: "push",
    exit: "up",
  },
  {
    beat: 5,
    text: "Scores every issue against your stack.",
    rows: ["Scores every issue against your stack."],
    role: "caption",
    enter: 8,
    readable: 22,
    until: 222,
    gone: 232,
    entrance: "left",
    exit: "up",
  },
  {
    // A label inside the picture, on the gauge: readable once the number has
    // counted up to 4. Here it stands alone on the empty stage.
    beat: 5,
    text: "Comfort score 4 / 5",
    rows: ["Comfort score", "4 / 5"],
    role: "label",
    enter: 136,
    readable: 170,
    until: 222,
    gone: 232,
    entrance: "below",
    exit: "up",
  },
  {
    // Says where the leads are (plan 6, claim C10). One row: it is pushed out
    // through a caption window.
    beat: 6,
    text: "Every lead in one dashboard.",
    rows: ["Every lead in one dashboard."],
    role: "caption",
    enter: 20,
    readable: 34,
    until: 222,
    gone: 236,
    entrance: "left",
    exit: "push",
  },
  {
    beat: 6,
    text: "Best matches first.",
    rows: ["Best matches first."],
    role: "caption",
    enter: 222,
    readable: 236,
    until: 310,
    gone: 330,
    entrance: "push",
    exit: "fade",
  },
  {
    // The fact the viewer is still missing: where the product runs (plan 6,
    // claim C21). Until cut v0.7 this headline was the tagline a third time.
    // It breaks before the preposition (plan 5) and holds 57 frames; it needs
    // 56.
    beat: 7,
    text: "It runs on your own machine.",
    rows: ["It runs", "on your own machine."],
    role: "headline",
    enter: 0,
    readable: 18,
    until: 75,
    gone: 83,
    entrance: "words",
    exit: "up",
  },
  // Beat 7, frames 75 to 93: the headline leaves and the lock-up arrives where
  // it stood. The lock-up enters on the headline's `gone`, so no frame between
  // them is without words and the two never sit on top of each other. The
  // tagline is the brand's line here and in beat 3, never a headline.
  {
    beat: 7,
    text: "LeadSense",
    rows: ["LeadSense"],
    role: "wordmark",
    enter: 83,
    readable: 93,
    until: 210,
    gone: 210,
    entrance: "below",
    exit: "up",
  },
  {
    beat: 7,
    text: "Keep your opportunity radar on.",
    rows: ["Keep your opportunity radar on."],
    role: "tagline",
    enter: 83,
    readable: 93,
    until: 210,
    gone: 210,
    entrance: "below",
    exit: "up",
  },
  {
    // One character a frame, 31 of them. It then stands 80 frames to the end;
    // a sentence of its length needs 62.
    beat: 7,
    text: "github.com/ashu-s1ngh/LeadSense",
    rows: ["github.com/ashu-s1ngh/LeadSense"],
    role: "address",
    enter: 99,
    readable: 130,
    until: 210,
    gone: 210,
    entrance: "type",
    exit: "up",
  },
];

// Type sizes from plan 7.3, in px; `leading` is the line height as a factor.
export const TYPE_SIZE: Record<
  LineRole,
  { readonly size: number; readonly leading: number }
> = {
  headline: { size: 150, leading: 1.05 },
  wordmark: { size: 190, leading: 1 },
  caption: { size: 84, leading: 1 },
  label: { size: 56, leading: 1.2 },
  tagline: { size: 64, leading: 1.2 },
  address: { size: 64, leading: 1.2 },
};

export const typeSize = (line: Line) => line.size ?? TYPE_SIZE[line.role].size;

export type Box = { readonly top: number; readonly height: number };

// The rows of the frame a line fills when it is at rest (layout from plan
// 7.4). Brand layout is one centred column; in the product layout the caption
// sits in the band below the stage.
export const lineBox = (line: Line): Box => {
  const height =
    line.rows.length * typeSize(line) * TYPE_SIZE[line.role].leading;
  if (line.role === "caption") {
    return { top: 848, height };
  }
  if (line.role === "label") {
    // On the stage, where the gauge will be.
    return { top: 420, height };
  }
  if (line.role === "headline") {
    return { top: 540 - height / 2, height };
  }
  // Beat 3 stacks wordmark and tagline; beat 7 adds the address below.
  const stackTop = line.beat === 7 ? 336 : 388;
  const offset = { wordmark: 0, tagline: 226, address: 331 }[line.role];
  return { top: stackTop + offset, height };
};

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// Easing tokens from plan 8.3.
export const ENTER = Easing.bezier(0.16, 1, 0.3, 1);
export const EXIT = Easing.bezier(0.7, 0, 0.84, 0);
export const MOVE = Easing.bezier(0.65, 0, 0.35, 1);
export const RISE_PX = 40;
export const SLIDE_PX = 60;
// Frames a word of a headline takes to rise (plan 8.4).
const WORD_RISE = 10;
// Room above and below the lines in a swap window, as a part of the type size:
// descenders reach below the line box.
const SWAP_PAD = 0.15;

// The line that pushes this one out, and the line this one pushes out.
export const pushedOutBy = (line: Line) =>
  line.exit === "push"
    ? LINES.find(
        (other) =>
          other.beat === line.beat &&
          other.entrance === "push" &&
          other.enter === line.until,
      )
    : undefined;
export const pushesOut = (line: Line) =>
  line.entrance === "push"
    ? LINES.find(
        (other) =>
          other.beat === line.beat &&
          other.exit === "push" &&
          other.until === line.enter,
      )
    : undefined;

// A swap (plan 8.4): both lines share one window and travel up by its height
// over the same frames with the same easing, so they cannot overlap.
const swap = (leaving: Line, arriving: Line, frame: number) => {
  const a = lineBox(leaving);
  const b = lineBox(arriving);
  const pad = Math.round(
    SWAP_PAD * Math.max(typeSize(leaving), typeSize(arriving)),
  );
  // Whole pixels, so that text is drawn the same inside the window and out.
  const top = Math.floor(Math.min(a.top, b.top) - pad);
  const bottom = Math.ceil(Math.max(a.top + a.height, b.top + b.height) + pad);
  const progress = interpolate(
    frame,
    [arriving.enter, arriving.readable],
    [0, 1],
    { ...CLAMP, easing: MOVE },
  );
  return { window: { top, height: bottom - top }, progress };
};

export type LineState = {
  // Offset from the place of rest, in px.
  readonly x: number;
  readonly y: number;
  readonly opacity: number;
  // During a swap: the only part of the frame the line can be seen in.
  readonly window: Box | null;
};

// An entrance is anchored on the frame before `enter`, where there is nothing,
// and on its last frame, where the line is at rest: so there is something to
// see on `enter` itself (plan 8.5).
const entrance = (frame: number, enter: number, landed: number) =>
  interpolate(frame, [enter - 1, landed], [0, 1], {
    ...CLAMP,
    easing: ENTER,
  });

// How far the word at `index` of a line has risen and faded in at a frame, 0
// to 1. Only headlines that rise word by word have words that differ: the
// first word starts on `enter`, the last has landed on `readable`.
export const wordProgress = (line: Line, index: number, frame: number) => {
  if (line.entrance !== "words") return 1;
  const count = line.text.split(" ").length;
  const rise = Math.min(WORD_RISE, line.readable - line.enter);
  const stagger =
    count > 1 ? (line.readable - line.enter - rise) / (count - 1) : 0;
  const start = line.enter + index * stagger;
  return entrance(frame, start, start + rise);
};

// How many characters of a line are there at a frame. Only a line that is
// typed has fewer than all: the first one is there on `enter`, the last one
// arrives on `readable`.
export const typedCharacters = (line: Line, frame: number) =>
  line.entrance === "type"
    ? Math.floor(
        interpolate(
          frame,
          [line.enter, line.readable],
          [1, line.text.length],
          CLAMP,
        ),
      )
    : line.text.length;

// Where a line is and how visible it is at a frame local to its beat; null
// when it is not on screen. Words that rise one by one and characters that
// are typed are not counted here (see `wordProgress`, `typedCharacters`): such
// a line counts as fully there from its `enter`.
export const lineState = (line: Line, frame: number): LineState | null => {
  if (frame < line.enter || (frame >= line.gone && line.gone > line.until)) {
    return null;
  }
  const out = pushedOutBy(line);
  const pushedIn = pushesOut(line);
  // A line that leaves by itself fades in even steps from `until` to `gone`
  // and travels on the exit curve (plan 8.4). The exit curve keeps most of its
  // change for the last step, which would make the fade a pop.
  const faded =
    line.gone > line.until && !out
      ? interpolate(frame, [line.until, line.gone], [0, 1], CLAMP)
      : 0;
  const leaving = EXIT(faded);
  const arrived = entrance(frame, line.enter, line.readable);
  const fadesIn = line.entrance === "left" || line.entrance === "below";
  let y =
    (line.entrance === "below" ? (1 - arrived) * RISE_PX : 0) -
    (line.exit === "up" ? leaving * RISE_PX : 0);
  let window: Box | null = null;
  if (pushedIn && frame < line.readable) {
    const push = swap(pushedIn, line, frame);
    window = push.window;
    y += (1 - push.progress) * push.window.height;
  }
  if (out && frame >= line.until) {
    const push = swap(line, out, frame);
    window = push.window;
    y -= push.progress * push.window.height;
  }
  return {
    x: line.entrance === "left" ? (arrived - 1) * SLIDE_PX : 0,
    y,
    opacity: (fadesIn ? arrived : 1) * (1 - faded),
    window,
  };
};
