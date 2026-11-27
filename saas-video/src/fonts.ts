import { loadFont as loadDmSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";

// Same families as frontend/index.html: Space Grotesk for display, DM Sans for body.
export const displayFont = loadSpaceGrotesk("normal", {
  weights: ["700"],
  subsets: ["latin"],
}).fontFamily;

export const sansFont = loadDmSans("normal", {
  weights: ["500"],
  subsets: ["latin"],
}).fontFamily;
