import localFont from "next/font/local";
import { Poppins } from "next/font/google";

export const korium = localFont({
  variable: "--font-main",
  display: "swap",
  src: [
    {
      path: "../../public/fonts/T1KoriumVF.ttf",
      weight: "100 900",
      style: "normal",
    },
  ],
});

export const poppins = Poppins({
  variable: "--font-alt",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});
