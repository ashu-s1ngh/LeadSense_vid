import { Composition, Folder } from "remotion";
import { LeadSensePromo } from "./LeadSensePromo";
import { ContactSheet, SHEET_WIDTH, sheetHeight } from "./qa/ContactSheet";
import { LogoReveal } from "./scenes/LogoReveal";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="LeadSensePromo"
        component={LeadSensePromo}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={120}
      />
      <Folder name="Scenes">
        <Composition
          id="LogoReveal"
          component={LogoReveal}
          width={1920}
          height={1080}
          fps={30}
          durationInFrames={120}
          defaultProps={{
            style: {
              backgroundColor: "#17191c",
              justifyContent: "center",
              alignItems: "center",
              overflow: "hidden",
            },
          }}
        />
      </Folder>
      <Folder name="QA">
        {/* A composition, not a <Still>: a still lasts one frame, and scenes
            are cut off at the length of the composition they are shown in. */}
        <Composition
          id="ContactSheet"
          component={ContactSheet}
          width={SHEET_WIDTH}
          height={900}
          fps={30}
          durationInFrames={120}
          defaultProps={{ from: 0, step: 4, columns: 6, rows: 5 }}
          calculateMetadata={({ props }) => ({ height: sheetHeight(props) })}
        />
      </Folder>
    </>
  );
};
