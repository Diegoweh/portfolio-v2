import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

import { MotionProvider } from "@/components/motion";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const title = "Diego Celaya — Full-Stack Developer";
const description =
  "Full-stack developer in Mazatlán, México building fast, polished web products with React, Next.js, TypeScript, PostgreSQL and Python.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Diego Celaya", url: "https://github.com/Diegoweh" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Diego Celaya",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="min-h-svh overflow-x-clip">
        <MotionProvider>{children}</MotionProvider>
        <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[60]" />
      </body>
    </html>
  );
}
