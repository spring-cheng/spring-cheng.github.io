import type { Metadata } from "next";
import { PT_Serif, Instrument_Sans } from "next/font/google";
import { GeistPixelCircle } from "geist/font/pixel";
import "./globals.css";

const display = PT_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Spring Cheng's Portfolio",
  description:
    "Spring Cheng is a software engineer building web, mobile, and desktop applications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
<html
      lang="en"
      className={`${display.variable} ${body.variable} ${GeistPixelCircle.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
