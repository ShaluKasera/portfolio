import { Geist } from "next/font/google";

/** Used for headings and body text. To change the font, swap it here. */
const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const fontVariables = sans.variable;
