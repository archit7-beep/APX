import type { Metadata } from "next";
import { Bebas_Neue, DM_Mono, DM_Sans, Permanent_Marker } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
});

const marker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker",
});

export const metadata: Metadata = {
  title: "Apocalypse Tech — The Last Tech You'll Ever Need",
  description:
    "Small-batch, military-grade electronics for those who refuse to settle. Shop headsets, keyboards, mice, monitors, and custom gear.",
  icons: {
    icon: [
      { url: "/apocalypse-tech-badge.png", type: "image/png" },
    ],
    shortcut: "/apocalypse-tech-badge.png",
    apple: "/apocalypse-tech-badge.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${dmSans.variable} ${bebas.variable} ${dmMono.variable} ${marker.variable} antialiased bg-[#F4F1ED] text-[#111111] min-h-screen flex flex-col selection:bg-[#E06D2D] selection:text-white`}
      >
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
