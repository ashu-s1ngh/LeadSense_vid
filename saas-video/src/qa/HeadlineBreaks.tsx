import { AbsoluteFill } from "remotion";
import { sansFont } from "../fonts";
import { LineView, WORLD } from "../TextAnimatic";
import { LINES, type Line } from "../timeline";

const FRAME_WIDTH = 1920;
const FRAME_HEIGHT = 1080;
const SAFE = 140; // plan 7.4: safe margin left and right
const COLUMNS = 2;
const CELL_WIDTH = FRAME_WIDTH / COLUMNS;
const CELL_HEIGHT = (CELL_WIDTH * FRAME_HEIGHT) / FRAME_WIDTH;
const LABEL_HEIGHT = 150;

type Candidate = {
  readonly id: string;
  readonly beat: number;
  readonly text: string;
  readonly name: string;
  readonly rows: readonly string[];
  // Type size, when it is not the headline size.
  readonly size?: number;
  readonly note: string;
  // Per row: the first and the last pixel column that holds text.
  readonly measured: readonly (readonly [number, number])[];
};

// The numbers in `measured` are not calculated here. Each candidate was
// rendered alone at 1920×1080 (`--props='{"only":"7a"}'`) and the columns were
// read from the pixels of the PNG, on 2026-11-28 (todo V1.7). Measure again
// when a candidate, the face or the size changes.
export const CANDIDATES: readonly Candidate[] = [
  {
    id: "1-old",
    beat: 1,
    text: "Your next gig is already on GitHub.",
    name: "Beat 1, as in v0.2",
    rows: ["Your next gig is", "already on GitHub."],
    note: 'Breaks after the verb: "is" hangs at the end of row 1.',
    measured: [
      [437, 1482],
      [335, 1586],
    ],
  },
  {
    id: "1-new",
    beat: 1,
    text: "Your next gig is already on GitHub.",
    name: "Beat 1, by the rule",
    rows: ["Your next gig", "is already on GitHub."],
    note: "Breaks between subject and predicate. Upper row shorter.",
    measured: [
      [508, 1406],
      [265, 1658],
    ],
  },
  {
    id: "2-old",
    beat: 2,
    text: "Finding it is unpaid work.",
    name: "Beat 2, as in v0.2",
    rows: ["Finding it is", "unpaid work."],
    note: 'Breaks after the verb: "is" hangs at the end of row 1.',
    measured: [
      [579, 1349],
      [527, 1399],
    ],
  },
  {
    id: "2-new",
    beat: 2,
    text: "Finding it is unpaid work.",
    name: "Beat 2, by the rule",
    rows: ["Finding it", "is unpaid work."],
    note: "Breaks between subject and predicate. Upper row shorter.",
    measured: [
      [650, 1276],
      [453, 1470],
    ],
  },
  {
    id: "7a",
    beat: 7,
    text: "Keep your opportunity radar on.",
    name: "Beat 7, candidate (a)",
    rows: ["Keep your", "opportunity radar on."],
    note: 'Keeps "opportunity radar" whole. Parts "your" from its noun.',
    measured: [
      [622, 1307],
      [224, 1698],
    ],
  },
  {
    id: "7b",
    beat: 7,
    text: "Keep your opportunity radar on.",
    name: "Beat 7, candidate (b)",
    rows: ["Keep your opportunity radar on."],
    size: 108,
    note: "One row, no break. Type 108 px instead of 150 px.",
    measured: [[170, 1753]],
  },
  {
    id: "7c",
    beat: 7,
    text: "Keep your opportunity radar on.",
    name: "Beat 7, candidate (c)",
    rows: ["Keep your opportunity", "radar on."],
    note: 'As in v0.2. Cuts "opportunity radar" in two. Upper row longer.',
    measured: [
      [186, 1737],
      [664, 1262],
    ],
  },
];

export type HeadlineBreaksProps = {
  // The id of one candidate: draw it alone, full size, with nothing added.
  readonly only: string | null;
};

const ROWS = Math.ceil((CANDIDATES.length + 1) / COLUMNS);

export const headlineBreaksSize = ({ only }: HeadlineBreaksProps) =>
  only
    ? { width: FRAME_WIDTH, height: FRAME_HEIGHT }
    : { width: FRAME_WIDTH, height: ROWS * (CELL_HEIGHT + LABEL_HEIGHT) };

const lineOf = ({ beat, text }: Candidate): Line => {
  const line = LINES.find(
    (l) => l.beat === beat && l.text === text && l.role === "headline",
  );
  if (!line) {
    throw new Error(`No headline "${text}" in beat ${beat}`);
  }
  return line;
};

const inTheCut = (candidate: Candidate) =>
  !candidate.size &&
  candidate.rows.join("/") === lineOf(candidate).rows.join("/");

// One candidate as the text animatic draws it, on the first frame of its hold.
const Frame = ({ candidate }: { candidate: Candidate }) => {
  const line = lineOf(candidate);
  return (
    <div
      style={{
        position: "absolute",
        width: FRAME_WIDTH,
        height: FRAME_HEIGHT,
        backgroundColor: WORLD.ink.background,
      }}
    >
      <LineView
        line={{ ...line, rows: candidate.rows }}
        frame={line.readable}
        world="ink"
        fontSize={candidate.size}
      />
    </div>
  );
};

const label = { fontFamily: sansFont, fontWeight: 500, color: "#17191c" };

// Review sheet for gate G1, not part of the film: every candidate line break
// of the two-line headlines, with the safe margins drawn and the measured
// margins written under each.
export const HeadlineBreaks = ({ only }: HeadlineBreaksProps) => {
  const alone = CANDIDATES.find((c) => c.id === only);
  if (alone) {
    return <Frame candidate={alone} />;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff" }}>
      {CANDIDATES.map((candidate, i) => {
        const left = Math.min(...candidate.measured.map(([l]) => l));
        const right = Math.max(...candidate.measured.map(([, r]) => r));
        const inside = left >= SAFE && right < FRAME_WIDTH - SAFE;
        return (
          <div
            key={candidate.id}
            style={{
              position: "absolute",
              left: (i % COLUMNS) * CELL_WIDTH,
              top: Math.floor(i / COLUMNS) * (CELL_HEIGHT + LABEL_HEIGHT),
              width: CELL_WIDTH - 4,
            }}
          >
            <div
              style={{
                position: "relative",
                height: CELL_HEIGHT,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: FRAME_WIDTH,
                  height: FRAME_HEIGHT,
                  transformOrigin: "0 0",
                  scale: CELL_WIDTH / FRAME_WIDTH,
                }}
              >
                <Frame candidate={candidate} />
                {[SAFE, FRAME_WIDTH - SAFE].map((x) => (
                  <div
                    key={x}
                    style={{
                      position: "absolute",
                      left: x - 2,
                      top: 0,
                      width: 4,
                      height: FRAME_HEIGHT,
                      backgroundColor: "#f2c94c",
                    }}
                  />
                ))}
              </div>
            </div>
            <div style={{ ...label, padding: "10px 16px", fontSize: 22 }}>
              <div style={{ fontSize: 26 }}>
                {candidate.name}
                {inTheCut(candidate) ? " · in the cut now" : ""}
              </div>
              <div style={{ color: "#475569" }}>{candidate.note}</div>
              <div>
                {candidate.measured
                  .map(
                    ([l, r], row) =>
                      `row ${row + 1}: ${l} px left, ${FRAME_WIDTH - 1 - r} px right`,
                  )
                  .join(" · ")}
              </div>
              <div style={{ color: inside ? "#166534" : "#b91c1c" }}>
                {inside
                  ? `Inside the safe margins by ${left - SAFE} px left, ${FRAME_WIDTH - SAFE - 1 - right} px right`
                  : `Outside the safe margins by ${Math.max(0, SAFE - left)} px left, ${Math.max(0, right - (FRAME_WIDTH - SAFE - 1))} px right`}
              </div>
            </div>
          </div>
        );
      })}
      <div
        style={{
          ...label,
          position: "absolute",
          left: (CANDIDATES.length % COLUMNS) * CELL_WIDTH,
          top:
            Math.floor(CANDIDATES.length / COLUMNS) *
            (CELL_HEIGHT + LABEL_HEIGHT),
          width: CELL_WIDTH - 4,
          padding: "40px 48px",
          fontSize: 26,
          lineHeight: 1.45,
        }}
      >
        <div style={{ fontSize: 34, marginBottom: 18 }}>
          Headline line breaks, for gate G1
        </div>
        {[
          "The rule (plan 5): break between phrases, never inside one. Rows of similar length, the upper one shorter. Sense before shape.",
          "To pick: beat 7, candidate (a), (b) or (c). No break there follows the rule and fits.",
          "Each picture is the first frame of the line's hold, as the text animatic draws it.",
          `Yellow lines: the safe margins, ${SAFE} px from each edge.`,
          "Numbers: from the edge of the frame to the nearest text, per row, measured on the frame at full size.",
        ].map((text) => (
          <div key={text} style={{ marginBottom: 12 }}>
            {text}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
