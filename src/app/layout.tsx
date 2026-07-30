import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}