import { AbsoluteFill, Freeze } from "remotion";
import { sansFont } from "../fonts";
import { LeadSensePromo } from "../LeadSensePromo";
import { TextAnimatic } from "../TextAnimatic";

const SOURCES = { LeadSensePromo, TextAnimatic };

export type ContactSheetProps = {
  readonly source: keyof typeof SOURCES;
  readonly from: number;
  readonly step: number;
  readonly columns: number;
  readonly rows: number;
};

const SOURCE_WIDTH = 1920;
const SOURCE_HEIGHT = 1080;
export const SHEET_WIDTH = 1920;

export const sheetHeight = ({ columns, rows }: ContactSheetProps) =>
  Math.round((SHEET_WIDTH / columns) * (SOURCE_HEIGHT / SOURCE_WIDTH) * rows);

// Review tool, not part of the film: many frames of one timeline on one image,
// so motion can be judged without playing the video.
export const ContactSheet = (props: ContactSheetProps) => {
  const { source, from, step, columns, rows } = props;
  const Source = SOURCES[source];
  const cellWidth = SHEET_WIDTH / columns;
  const cellHeight = sheetHeight(props) / rows;

  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff" }}>
      {Array.from({ length: columns * rows }, (_, i) => {
        const frame = from + i * step;
        return (
          <div
            key={frame}
            style={{
              position: "absolute",
              left: (i % columns) * cellWidth,
              top: Math.floor(i / columns) * cellHeight,
              width: cellWidth - 2,
              height: cellHeight - 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "relative",
                width: SOURCE_WIDTH,
                height: SOURCE_HEIGHT,
                transformOrigin: "0 0",
                transform: `scale(${cellWidth / SOURCE_WIDTH})`,
              }}
            >
              <Freeze frame={frame}>
                <Source />
              </Freeze>
            </div>
            <div
              style={{
                position: "absolute",
                left: 6,
                top: 6,
                padding: "2px 8px",
                borderRadius: 6,
                backgroundColor: "#ffffff",
                color: "#17191c",
                fontFamily: sansFont,
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              {frame}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
