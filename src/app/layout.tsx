import type { Metadata } from "next";
import { Roboto, Roboto_Condensed } from "next/font/google";
import "./globals.css";
const body = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-body" });
const cond = Roboto_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-cond" });
export const metadata: Metadata = {
  title: "StormSignal — Weather Intelligence & Resilience Platform",
  description: "Space-powered, AI weather intelligence that turns forecasts into operational decisions.",
  icons: { icon: "/logo-mark.png" },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${body.variable} ${cond.variable}`}><body>{children}</body></html>;
}
