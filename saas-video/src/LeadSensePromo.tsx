import { Track, useVideoConfig } from "remotion";
import { LogoReveal } from "./scenes/LogoReveal";

// Scenes are added here one by one; the plan is in STORYBOARD.md.
export const LeadSensePromo = () => {
  const { fps } = useVideoConfig();

  return (
    <Track name="Scenes">
      <LogoReveal
        name="Logo reveal"
        durationInFrames={4 * fps}
        style={{
          backgroundColor: "#17191c",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      />
    </Track>
  );
};
