import type { Metadata } from "next";
import { Instrument_Serif, Work_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollNavDock from "@/components/layout/ScrollNavDock";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DPIXEL | Architectural Visualization Studio",
    template: "%s | DPIXEL",
  },
  description:
    "DPIXEL transforms architectural concepts into extraordinary visual experiences through architectural visualization, CGI and cinematic storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${workSans.variable}`}
    >
      <body className="antialiased">
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
          <ScrollNavDock />
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  );
}