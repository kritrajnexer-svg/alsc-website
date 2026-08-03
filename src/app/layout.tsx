import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alsc.com"),
  title: {
    default: "ALSC Private Limited | Precision Specialty Chemical Manufacturing",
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
    title: "ALSC Private Limited | Precision Specialty Chemical Manufacturing",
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
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} ${jetbrains.variable} h-full`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans text-body-base text-on-surface bg-background antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
