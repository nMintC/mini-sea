import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NFTGrid } from "@/components/nft/NFTGrid";
import { StatCard } from "@/components/nft/StatCard";
import { MOCK_NFTS, MOCK_STATS } from "@/lib/mock-data";

export default function HomePage() {
  const featuredNFTs = MOCK_NFTS.filter((n) => n.isListed).slice(0, 8);

  return (
    <div className="flex flex-col">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
        {/* Background blobs */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full
                     bg-gradient-radial from-blue-600/20 via-transparent to-transparent blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-20 right-0 h-[400px] w-[400px] rounded-full
                     bg-gradient-radial from-cyan-500/10 via-transparent to-transparent blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl text-center">
          {/* Tag */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400 mb-6">
            <Zap className="h-3 w-3" />
            Phase 1 — UI Foundation · Sepolia &amp; Base Sepolia
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Discover &amp; Collect{" "}
            <span className="gradient-text">Extraordinary</span> NFTs
          </h1>

          <p className="mt-6 text-lg text-slate-400 sm:text-xl max-w-xl mx-auto leading-relaxed">
            MiniSea is a community-owned NFT marketplace. Browse rare digital art,
            gaming assets, and virtual worlds — all in one place.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 shadow-lg shadow-blue-500/25 w-full sm:w-auto"
            >
              <Link href="/marketplace">
                Explore Marketplace
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/10 bg-white/5 hover:bg-white/10 text-white w-full sm:w-auto"
            >
              <Link href="/create">Create NFT</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 -mt-4">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {MOCK_STATS.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
      </section>

      {/* ── Featured NFTs ──────────────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Featured NFTs</h2>
            <p className="text-slate-400 text-sm mt-1">
              Handpicked from top collections
            </p>
          </div>
          <Link
            href="/marketplace"
            className="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <NFTGrid nfts={featuredNFTs} />
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-20 mb-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600/30 via-navy-800 to-cyan-600/20 border border-white/10 p-8 sm:p-12 text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-cyan-500/5"
          />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to create your first NFT?
          </h2>
          <p className="text-slate-400 mb-6 max-w-md mx-auto">
            Minting will be available in Phase 3 — but you can design your NFT right now.
          </p>
          <Button
            asChild
            className="bg-white text-navy-950 hover:bg-slate-100 font-semibold px-8"
          >
            <Link href="/create">Start Creating</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
