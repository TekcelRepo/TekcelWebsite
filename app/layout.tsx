import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Footer } from "@/marketing/components/Footer";
import { Analytics } from "@/marketing/components/Analytics";
import { BackToTop } from "@/marketing/components/BackToTop";
import { Header } from "@/marketing/components/Header";
import { Reveal } from "@/marketing/components/Reveal";
import { SmoothAnchors } from "@/marketing/components/SmoothAnchors";
import { Spotlight } from "@/marketing/components/Spotlight";
import { SITE_URL } from "@/marketing/site";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tekcel",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body>
        <Header />
        {/* clip: blocks that slide in from the side must not widen the page */}
        <main className="overflow-x-clip">{children}</main>
        <Footer />
        <BackToTop />
        <Reveal />
        <SmoothAnchors />
        <Spotlight />
        <Analytics />
      </body>
    </html>
  );
}
