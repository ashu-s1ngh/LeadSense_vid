import { AbsoluteFill } from "remotion";
import { sansFont } from "../fonts";
import { LineView, WORLD } from "../TextAnimatic";
import { lineState, type Line } from "../timeline";

export type HeadlineBreaksProps = {
  // Index of one candidate to show alone at full size (for measuring), or
  // null for the sheet of all candidates.
  readonly only: number | null;
  // One note per candidate, printed under its cell: the measured margins.
  readonly notes: readonly string[];
};

const candidate = (
  label: string,
  rows: readonly string[],
  size?: number,
): { label: string; line: Line } => ({
  label,
  line: {
    beat: 1,
    text: rows.join(" "),
    rows,
    role: "headline",
    size,
    enter: 0,
    readable: 1,
    until: 2,
    gone: 2,
    entrance: "words",
    exit: "up",
  },
});

// Line breaks considered for the two-line headlines (plan 5, todo V1.7), in
// the words in use: the hook says "lead" since todo V1.12 and what a lead is
// since todo V1.26, the second headline of beat 2 says "slow" since todo
// V1.26, and the headline of beat 7 is a fact and no longer the tagline
// since todo V1.14.
export const CANDIDATES = [
  candidate("Beat 1, before", ["Your next lead is", "a GitHub issue."]),
  candidate("Beat 1, by phrase (chosen)", [
    "Your next lead",
    "is a GitHub issue.",
  ]),
  candidate("Beat 2, before", ["Finding it is", "slow work."]),
  candidate("Beat 2, by phrase (chosen)", ["Finding it", "is slow work."]),
  candidate("Beat 7, after the preposition", [
    "It runs on",
    "your own machine.",
  ]),
  candidate("Beat 7, by phrase (chosen)", ["It runs", "on your own machine."]),
  // At 150 px the sentence is wider than the frame. 117 px is the largest
  // whole size that keeps one row 50 px inside the safe margins.
  candidate("Beat 7, one row at 117 px", ["It runs on your own machine."], 117),
];

const COLUMNS = 4;
const CELL_WIDTH = 1920 / COLUMNS;
const CELL_HEIGHT = 1080 / COLUMNS;
const NOTE_HEIGHT = 84;
export const HEADLINE_SHEET_HEIGHT =
  Math.ceil(CANDIDATES.length / COLUMNS) * (CELL_HEIGHT + NOTE_HEIGHT);

const Frame = ({ line, guides }: { line: Line; guides: boolean }) => {
  const state = lineState(line, line.readable);
  return (
    <AbsoluteFill style={{ backgroundColor: WORLD.ink.background }}>
      {state ? (
        <LineView line={line} frame={line.readable} state={state} world="ink" />
      ) : null}
      {guides ? (
        // Safe margins (plan 7.4): 140 px left and right, 100 px top and bottom.
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 100,
            width: 1640,
            height: 880,
            boxSizing: "border-box",
            border: "4px dashed #f5d76e",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

// Review tool, not part of the film: every candidate line break at headline
// size on one image, with the safe margins drawn in.
export const HeadlineBreaks = ({ only, notes }: HeadlineBreaksProps) => {
  if (only !== null) {
    return <Frame line={CANDIDATES[only].line} guides={false} />;
  }
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff" }}>
      {CANDIDATES.map(({ label, line }, i) => (
        <div
          key={label}
          style={{
            position: "absolute",
            left: (i % COLUMNS) * CELL_WIDTH,
            top: Math.floor(i / COLUMNS) * (CELL_HEIGHT + NOTE_HEIGHT),
            width: CELL_WIDTH - 2,
            height: CELL_HEIGHT + NOTE_HEIGHT,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 1920,
              height: 1080,
              transformOrigin: "0 0",
              transform: `scale(${1 / COLUMNS})`,
            }}
          >
            <Frame line={line} guides />
          </div>
          <div
            style={{
              position: "absolute",
              left: 10,
              top: CELL_HEIGHT + 8,
              color: "#17191c",
              fontFamily: sansFont,
              fontWeight: 500,
              fontSize: 18,
              lineHeight: 1.3,
            }}
          >
            <div>{label}</div>
            <div style={{ color: "#475569" }}>{notes[i] ?? ""}</div>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
