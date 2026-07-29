import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alsc.com"),
  title: {
    default: "ALSC Private Limited | Precision Specialty Chemicals",
    template: "%s | ALSC Private Limited",
  },
  description: SITE.tagline,
  keywords: [
    "specialty chemicals",
    "chemical manufacturing",
    "Gujarat",
    "Saykha GIDC",
    "ALSC Private Limited",
    "chemical solutions",
    "pharmaceutical chemicals",
    "agrochemicals",
  ],
  openGraph: {
    title: "ALSC Private Limited | Precision Specialty Chemicals",
    description: SITE.tagline,
    type: "website",
    url: "https://www.alsc.com",
    siteName: SITE.name,
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}