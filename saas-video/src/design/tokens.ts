// The film's design tokens, copied from PRODUCTION_PLAN.md: colours (7.2),
// type (7.3), timing (8.2) and easing (8.3). Change the plan first, then this
// file. `npm run check` compares every value here with the plan's tables.
//
// For shared components, stills, review tools and checks. Scene parts that
// are `Interactive` elements keep literal inline styles (plan 8.5), so they
// repeat these values and do not import them.
//
// No imports from the project: the check loads this file with plain Node.
import { Easing } from "remotion";

// Plan 7.2. A token of several words is written in camel case: "chart blue"
// is `chartBlue`, "text on ink, strong" is `textOnInkStrong`.
export const COLOR = {
  ink: "#17191c",
  canvas: "#eaf3fa",
  panel: "#ffffff",
  butter: "#f7f1dc",
  mist: "#e5f2fb",
  lavender: "#ebe5f3",
  sage: "#e1f0e5",
  chartBlue: "#74b2dc",
  textOnInkStrong: "#ffffff",
  textOnInkSoft: "#9aa3ab",
  noiseOnInk: "#6b7280",
  textOnLightStrong: "#17191c",
  textOnLightSoft: "#475569",
  liveDot: "#34d399",
} as const;

// Plan 7.2, the rows written as one colour on another: the score pills.
export const PILL = {
  good: { text: "#047857", background: "#ecfdf5" },
  middle: { text: "#b45309", background: "#fffbeb" },
  low: { text: "#475569", background: "#f1f5f9" },
} as const;

// Plan 7.3. Sizes in px at 1920 wide; tracking in em. A value the plan does
// not state (the line height of every role but the headline) is not here.
export const TYPE = {
  headline: {
    face: "Space Grotesk",
    weight: 700,
    size: 150,
    lineHeight: 1.05,
    tracking: -0.03,
  },
  wordmark: { face: "Space Grotesk", weight: 700, size: 190, tracking: -0.04 },
  caption: { face: "Space Grotesk", weight: 700, size: 84, tracking: -0.02 },
  tagline: { face: "DM Sans", weight: 500, size: 64 },
  address: { face: "DM Sans", weight: 500, size: 64 },
  // Text inside the interface. `minSize` is after the camera's scale. Numbers
  // use tabular figures.
  interfaceText: {
    face: "DM Sans",
    weights: [500, 600, 700],
    numbers: { face: "Space Grotesk", weight: 700 },
    minSize: 30,
  },
} as const;

// Plan 8.2. Frames at 30 fps.
export const TIMING = {
  micro: { min: 6, max: 8 },
  enter: { min: 12, max: 18 },
  exit: { min: 8, max: 10 },
  swap: { caption: 14, headline: 22 },
  travel: { min: 18, max: 24 },
  stagger: { min: 2, max: 4, totalMax: 12 },
  readingHold: { perCharacter: 2, min: 45 },
  beat: 15,
} as const;

// Plan 8.3, as numbers. `EASING` below is built from these.
export const CURVE = {
  enter: { bezier: [0.16, 1, 0.3, 1] },
  exit: { bezier: [0.7, 0, 0.84, 0] },
  move: { bezier: [0.65, 0, 0.35, 1] },
  overshoot: { bezier: [0.34, 1.56, 0.64, 1] },
  settle: { spring: { damping: 200 } },
  linear: "none",
} as const;

// Plan 8.3, ready for `interpolate()`. Scale animations also use
// `output: 'perceptual-scale'`.
export const EASING = {
  enter: Easing.bezier(...CURVE.enter.bezier),
  exit: Easing.bezier(...CURVE.exit.bezier),
  move: Easing.bezier(...CURVE.move.bezier),
  overshoot: Easing.bezier(...CURVE.overshoot.bezier),
  settle: Easing.spring(CURVE.settle.spring),
  linear: Easing.linear,
} as const;
