import type { Metadata } from "next";
import { Barlow, Roboto } from "next/font/google";
import { Footer } from "@/marketing/components/Footer";
import { Analytics } from "@/marketing/components/Analytics";
import { BackToTop } from "@/marketing/components/BackToTop";
import { Header } from "@/marketing/components/Header";
import { Reveal } from "@/marketing/components/Reveal";
import { SmoothAnchors } from "@/marketing/components/SmoothAnchors";
import { SITE_URL } from "@/marketing/site";
import "./globals.css";

const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"] });
const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tekcel",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} ${barlow.variable} antialiased`}>
      <body>
        <Header />
        {/* clip: blocks that slide in from the side must not widen the page */}
        <main className="overflow-x-clip">{children}</main>
        <Footer />
        <BackToTop />
        <Reveal />
        <SmoothAnchors />
        <Analytics />
      </body>
    </html>
  );
}
