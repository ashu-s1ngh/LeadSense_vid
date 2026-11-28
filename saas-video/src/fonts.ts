import { loadFont as loadDmSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";

// Same families as frontend/index.html: Space Grotesk for display, DM Sans for
// body. The weights are the ones the type table names (plan 7.3); `npm run
// check` compares them.
export const displayFont = loadSpaceGrotesk("normal", {
  weights: ["700"],
  subsets: ["latin"],
}).fontFamily;

export const sansFont = loadDmSans("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
}).fontFamily;
