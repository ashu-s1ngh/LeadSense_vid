// The film's timing in one place, copied from PRODUCTION_PLAN.md: beat lengths
// from section 9, script lines from the reading-time table in section 5.
// Change the plan first, then this file.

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
  | "address";

// All frames are local to the beat.
export type Line = {
  readonly beat: number;
  readonly text: string;
  // The text as set on screen; more than one entry means a line break. A
  // headline breaks between phrases (plan 5, "Line-break rule"); each break is
  // written into its beat in plan 9.
  readonly rows: readonly string[];
  readonly role: LineRole;
  // Entrance starts.
  readonly enter: number;
  // The last word has landed ("Readable from" in the plan).
  readonly readable: number;
  // The line starts to leave ("Until" in the plan).
  readonly until: number;
  // The line is off screen. Equal to `until` when a cut or the end of the film
  // takes it away.
  readonly gone: number;
  // "push": the line is one half of a swap (plan 8.4). The leaving line's
  // `until` to `gone` and the arriving line's `enter` to `readable` are the
  // same frames.
  readonly entrance: "words" | "left" | "below" | "type" | "push";
  readonly exit: "up" | "fade" | "push";
};

// The twelve rows of the reading-time table, in order.
export const LINES: readonly Line[] = [
  {
    beat: 1,
    text: "Your next gig is already on GitHub.",
    rows: ["Your next gig", "is already on GitHub."],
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
    beat: 2,
    text: "Finding it is unpaid work.",
    rows: ["Finding it", "is unpaid work."],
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
    beat: 6,
    text: "One focused pipeline.",
    rows: ["One focused pipeline."],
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
    beat: 7,
    text: "Keep your opportunity radar on.",
    // No break follows the rule and fits; the owner picks one of three at
    // gate G1 (plan 9, beat 7). Until then, the break of review cut v0.2.
    rows: ["Keep your opportunity", "radar on."],
    role: "headline",
    enter: 0,
    readable: 18,
    until: 80,
    gone: 88,
    entrance: "words",
    exit: "up",
  },
  {
    beat: 7,
    text: "github.com/ashu-s1ngh/LeadSense",
    rows: ["github.com/ashu-s1ngh/LeadSense"],
    role: "address",
    enter: 104,
    readable: 135,
    until: 210,
    gone: 210,
    entrance: "type",
    exit: "up",
  },
];

// Beat 7, frames 80 to 98: the headline shrinks to tagline size under the
// lock-up. Both stay to the last frame. They are on screen but are not rows of
// the reading-time table. In the text animatic they arrive as the headline
// has left (80 to 88), so the two never sit on top of each other.
export const END_CARD_LINES: readonly Line[] = [
  {
    beat: 7,
    text: "LeadSense",
    rows: ["LeadSense"],
    role: "wordmark",
    enter: 88,
    readable: 98,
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
    enter: 88,
    readable: 98,
    until: 210,
    gone: 210,
    entrance: "below",
    exit: "up",
  },
];
