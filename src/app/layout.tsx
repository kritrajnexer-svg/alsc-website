import type { Metadata, Viewport } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE } from "@/data/site";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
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
    <html lang="en" className={`${openSans.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}