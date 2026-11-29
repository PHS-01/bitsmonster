import {
  Chakra_Petch,
  Inter,
  Pixelify_Sans,
  Yellowtail,
} from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const pixelFont = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const vaporFont = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const viceFont = Yellowtail({
  subsets: ["latin"],
  weight: ["400"],
});
