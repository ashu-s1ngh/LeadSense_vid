import type { CSSProperties } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { displayFont, sansFont } from "./fonts";
import {
  BEATS,
  LINES,
  ENTER,
  RISE_PX,
  TOTAL_FRAMES,
  TYPE_SIZE,
  beatStart,
  lineBox,
  lineState,
  typeSize,
  type Line,
  type LineRole,
  type LineState,
  type World,
} from "./timeline";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const WORD_RISE = 10;

export const WORLD: Record<
  World,
  { background: string; strong: string; soft: string }
> = {
  ink: { background: "#17191c", strong: "#ffffff", soft: "#9aa3ab" },
  canvas: { background: "#eaf3fa", strong: "#17191c", soft: "#475569" },
};

// Type roles from plan 7.3; sizes and line heights are in the timing file.
const FACE: Record<LineRole, CSSProperties> = {
  headline: {
    fontFamily: displayFont,
    fontWeight: 700,
    letterSpacing: "-0.03em",
  },
  wordmark: {
    fontFamily: displayFont,
    fontWeight: 700,
    letterSpacing: "-0.04em",
  },
  caption: {
    fontFamily: displayFont,
    fontWeight: 700,
    letterSpacing: "-0.02em",
  },
  label: { fontFamily: sansFont, fontWeight: 500 },
  tagline: { fontFamily: sansFont, fontWeight: 500 },
  address: { fontFamily: sansFont, fontWeight: 500 },
};

// Across the frame (plan 7.4): the brand layout is one centred column, a
// caption starts at x 140.
const across = (line: Line): CSSProperties =>
  line.role === "caption" || line.role === "label"
    ? { left: 140, whiteSpace: "nowrap" }
    : { left: 0, width: 1920, textAlign: "center" };

const Words = ({ line, frame }: { line: Line; frame: number }) => {
  const count = line.rows.join(" ").split(" ").length;
  const rise = Math.min(WORD_RISE, line.readable - line.enter);
  const stagger =
    count > 1 ? (line.readable - line.enter - rise) / (count - 1) : 0;
  let index = 0;

  return (
    <>
      {line.rows.map((row) => (
        <div key={row}>
          {row.split(" ").map((word, i) => {
            const start = line.enter + index++ * stagger;
            const landed =
              line.entrance === "words"
                ? interpolate(frame, [start, start + rise], [0, 1], {
                    ...CLAMP,
                    easing: ENTER,
                  })
                : 1;
            return (
              <span key={word + i}>
                {i > 0 ? " " : null}
                <span
                  style={{
                    display: "inline-block",
                    opacity: landed,
                    translate: `0 ${(1 - landed) * RISE_PX}px`,
                  }}
                >
                  {word}
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </>
  );
};

export const LineView = ({
  line,
  frame,
  state,
  world,
}: {
  line: Line;
  frame: number;
  state: LineState;
  world: World;
}) => {
  const typed =
    line.entrance === "type"
      ? Math.floor(
          interpolate(
            frame,
            [line.enter, line.readable],
            [0, line.text.length],
            CLAMP,
          ),
        )
      : line.text.length;
  const { strong, soft } = WORLD[world];
  const box = lineBox(line);
  const windowTop = state.window ? state.window.top : 0;
  // A headline hangs from its middle, the other roles from their top edge.
  const down: CSSProperties =
    line.role === "headline"
      ? { top: box.top + box.height / 2 - windowTop, translate: "0 -50%" }
      : { top: box.top - windowTop };

  const text = (
    <div
      style={{
        position: "absolute",
        ...across(line),
        ...down,
        ...FACE[line.role],
        fontSize: typeSize(line),
        lineHeight: TYPE_SIZE[line.role].leading,
        color: line.role === "tagline" ? soft : strong,
        opacity: state.opacity,
        transform: `translate(${state.x}px, ${state.y}px)`,
      }}
    >
      {line.role === "headline" ? (
        <Words line={line} frame={frame} />
      ) : line.entrance === "type" ? (
        <>
          {line.text.slice(0, typed)}
          {/* The untyped part keeps its room, so the centred line does not shift. */}
          <span style={{ opacity: 0 }}>{line.text.slice(typed)}</span>
        </>
      ) : (
        line.rows.map((row) => <div key={row}>{row}</div>)
      )}
    </div>
  );

  // In a swap the line is seen only through the window it shares with the
  // other line (plan 8.4).
  return state.window ? (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: state.window.top,
        width: 1920,
        height: state.window.height,
        overflow: "hidden",
      }}
    >
      {text}
    </div>
  ) : (
    text
  );
};

// Review tool for gate G1, not part of the film: the script lines alone on the
// full timeline, so the pace of the words can be judged before anything is
// designed. Beats change with a hard cut.
export const TextAnimatic = () => {
  const frame = Math.min(useCurrentFrame(), TOTAL_FRAMES - 1);
  const beat = BEATS.findIndex((_, i) => frame < beatStart(i + 2)) + 1;
  const { name, world } = BEATS[beat - 1];
  const local = frame - beatStart(beat);

  return (
    <AbsoluteFill style={{ backgroundColor: WORLD[world].background }}>
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 100,
          fontFamily: sansFont,
          fontWeight: 500,
          fontSize: 32,
          color: WORLD[world].soft,
        }}
      >
        {beat} {name}
      </div>
      {LINES.filter((line) => line.beat === beat).map((line) => {
        const state = lineState(line, local);
        return state ? (
          <LineView
            key={line.text + line.role}
            line={line}
            frame={local}
            state={state}
            world={world}
          />
        ) : null;
      })}
    </AbsoluteFill>
  );
};
