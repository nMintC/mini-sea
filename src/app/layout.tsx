import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Web3Provider } from "@/providers/Web3Provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: "MiniSea — NFT Marketplace",
    template: "%s | MiniSea",
  },
  description:
    "Discover, collect, and sell extraordinary NFTs on MiniSea — the community-owned NFT marketplace.",
  keywords: ["NFT", "marketplace", "Web3", "Ethereum", "Sepolia", "digital art"],
  openGraph: {
    title: "MiniSea — NFT Marketplace",
    description: "Discover, collect, and sell extraordinary NFTs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-dvh flex flex-col bg-navy-950">
        <Web3Provider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Web3Provider>
      </body>
    </html>
  );
}
