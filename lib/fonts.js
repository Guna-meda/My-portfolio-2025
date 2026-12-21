// Fonts for the product showcases. Each product keeps its own type, so the
// sections read like the real products: Aikya (Geist + Instrument Serif italic)
// and Scoutly (Bricolage Grotesque).
import { Geist, Geist_Mono, Instrument_Serif, Bricolage_Grotesque } from "next/font/google";

export const geist = Geist({ subsets: ["latin"], display: "swap" });
export const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap" });
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
