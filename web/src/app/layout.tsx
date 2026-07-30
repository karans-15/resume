import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://karan-shah.vercel.app"),
  title: "Karan Shah — Applied AI & Backend",
  description:
    "Software Engineer building production AI systems at Atlassian and Uber. Evals, platforms, and measurable impact.",
  openGraph: {
    title: "Karan Shah",
    description:
      "Software Engineer · Applied AI & Backend. Production AI systems at Atlassian and Uber.",
    type: "website",
    images: [{ url: "/profile.jpg", width: 642, height: 720, alt: "Karan Shah" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
