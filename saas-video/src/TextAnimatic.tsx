import type { CSSProperties } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { displayFont, sansFont } from "./fonts";
import {
  BEATS,
  END_CARD_LINES,
  LINES,
  TOTAL_FRAMES,
  beatStart,
  type Line,
  type LineRole,
  type World,
} from "./timeline";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ENTER = Easing.bezier(0.16, 1, 0.3, 1);
const EXIT = Easing.bezier(0.7, 0, 0.84, 0);
const WORD_RISE = 10;
const RISE_PX = 40;
const SLIDE_PX = 60;

const WORLD: Record<
  World,
  { background: string; strong: string; soft: string }
> = {
  ink: { background: "#17191c", strong: "#ffffff", soft: "#9aa3ab" },
  canvas: { background: "#eaf3fa", strong: "#17191c", soft: "#475569" },
};

// Type roles from plan 7.3.
const TYPE: Record<LineRole, CSSProperties> = {
  headline: {
    fontFamily: displayFont,
    fontWeight: 700,
    fontSize: 150,
    lineHeight: 1.05,
    letterSpacing: "-0.03em",
  },
  wordmark: {
    fontFamily: displayFont,
    fontWeight: 700,
    fontSize: 190,
    lineHeight: 1,
    letterSpacing: "-0.04em",
  },
  caption: {
    fontFamily: displayFont,
    fontWeight: 700,
    fontSize: 84,
    lineHeight: 1,
    letterSpacing: "-0.02em",
  },
  tagline: {
    fontFamily: sansFont,
    fontWeight: 500,
    fontSize: 64,
    lineHeight: 1.2,
  },
  address: {
    fontFamily: sansFont,
    fontWeight: 500,
    fontSize: 64,
    lineHeight: 1.2,
  },
};

// Where each role sits (plan 7.4): brand layout is one centred column, product
// layout has one caption line in the band below the stage, starting at x 140.
const place = (line: Line): CSSProperties => {
  if (line.role === "caption") {
    return { left: 140, top: 848, whiteSpace: "nowrap" };
  }
  const centred: CSSProperties = { left: 0, width: 1920, textAlign: "center" };
  if (line.role === "headline") {
    return { ...centred, top: 540, translate: "0 -50%" };
  }
  // Beat 3 stacks wordmark and tagline; beat 7 adds the address below.
  const stackTop = line.beat === 7 ? 336 : 388;
  const offset = { wordmark: 0, tagline: 226, address: 331 }[line.role];
  return { ...centred, top: stackTop + offset };
};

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
            const landed = interpolate(frame, [start, start + rise], [0, 1], {
              ...CLAMP,
              easing: ENTER,
            });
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

const LineView = ({
  line,
  frame,
  world,
}: {
  line: Line;
  frame: number;
  world: World;
}) => {
  const leaving =
    line.gone > line.until
      ? interpolate(frame, [line.until, line.gone], [0, 1], {
          ...CLAMP,
          easing: EXIT,
        })
      : 0;
  const arrived = interpolate(frame, [line.enter, line.readable], [0, 1], {
    ...CLAMP,
    easing: ENTER,
  });
  const moves = line.entrance === "left" || line.entrance === "below";
  const x = line.entrance === "left" ? (arrived - 1) * SLIDE_PX : 0;
  const y =
    (line.entrance === "below" ? (1 - arrived) * RISE_PX : 0) -
    (line.exit === "up" ? leaving * RISE_PX : 0);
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

  return (
    <div
      style={{
        position: "absolute",
        ...place(line),
        ...TYPE[line.role],
        color: line.role === "tagline" ? soft : strong,
        opacity: (moves ? arrived : 1) * (1 - leaving),
        transform: `translate(${x}px, ${y}px)`,
      }}
    >
      {line.entrance === "words" ? (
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
      {[...LINES, ...END_CARD_LINES]
        .filter(
          (line) =>
            line.beat === beat &&
            local >= line.enter &&
            (local < line.gone || line.gone === line.until),
        )
        .map((line) => (
          <LineView
            key={line.text + line.role}
            line={line}
            frame={local}
            world={world}
          />
        ))}
    </AbsoluteFill>
  );
};
