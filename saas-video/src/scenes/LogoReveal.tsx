import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { displayFont, sansFont } from "../fonts";

const RING_COUNT = 3;

// Decorative radar rings, generated as one template (not edited one by one).
const RadarRings = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      {Array.from({ length: RING_COUNT }, (_, i) => {
        const start = i * 0.7 * fps;
        const progress = interpolate(
          frame,
          [start, start + 3.2 * fps],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 1500,
              height: 1500,
              marginLeft: -750,
              marginTop: -750,
              borderRadius: "50%",
              border: "3px solid #ffffff",
              opacity: interpolate(progress, [0, 0.15, 1], [0, 0.12, 0]),
              scale: 0.15 + progress * 0.95,
            }}
          />
        );
      })}
    </>
  );
};

const LogoTile = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{ position: "relative", width: 240, height: 240, flexShrink: 0 }}
    >
      <Interactive.Div
        name="Ping"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 80,
          border: "4px solid #f7f1dc",
          opacity: interpolate(
            frame,
            [1.1 * fps, 1.15 * fps, 1.8 * fps],
            [0, 0.55, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
          scale: interpolate(frame, [1.15 * fps, 1.8 * fps], [1, 1.35], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      />
      <Interactive.Div
        name="Logo tile"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 80,
          backgroundColor: "#f7f1dc",
          color: "#17191c",
          scale: interpolate(frame, [0.2 * fps, 1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [0.2 * fps, 1 * fps], ["-24deg", "0deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <svg
          width={126}
          height={126}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M3 12h4l2.5-7 4.5 14 2.5-7H21"
            pathLength={1}
            strokeDasharray="1 1.5"
            strokeDashoffset={interpolate(
              frame,
              [0.7 * fps, 1.5 * fps],
              [1, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.65, 0, 0.35, 1),
              },
            )}
          />
        </svg>
      </Interactive.Div>
    </div>
  );
};

const Wordmark = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        overflow: "hidden",
        // Final width = 56px gap + the measured width of the wordmark.
        width: interpolate(frame, [1.5 * fps, 2.4 * fps], [0, 984], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <Interactive.Div
        name="Wordmark"
        style={{
          paddingLeft: 56,
          whiteSpace: "nowrap",
          fontFamily: displayFont,
          fontSize: 190,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          lineHeight: 1.2,
          color: "#ffffff",
          opacity: interpolate(frame, [1.5 * fps, 1.7 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(
            frame,
            [1.5 * fps, 2.4 * fps],
            ["-90px 0px", "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          ),
        }}
      >
        LeadSense
      </Interactive.Div>
    </div>
  );
};

const Tagline = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Tagline"
      style={{
        position: "absolute",
        top: "100%",
        left: 0,
        right: 0,
        marginTop: 44,
        textAlign: "center",
        whiteSpace: "nowrap",
        fontFamily: sansFont,
        fontSize: 64,
        fontWeight: 500,
        color: "#9aa3ab",
        opacity: interpolate(frame, [2.3 * fps, 3 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(
          frame,
          [2.3 * fps, 3 * fps],
          ["0px 44px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
      }}
    >
      Keep your opportunity radar on.
    </Interactive.Div>
  );
};

const Lockup = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <Interactive.Div
      name="Lockup"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        scale: interpolate(frame, [0, durationInFrames], [1, 1.05], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <LogoTile />
      <Wordmark />
      <Tagline />
    </Interactive.Div>
  );
};

const LogoRevealInner = () => (
  <>
    <RadarRings />
    <Lockup />
  </>
);

export const LogoReveal = Interactive.create({
  Component: LogoRevealInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
