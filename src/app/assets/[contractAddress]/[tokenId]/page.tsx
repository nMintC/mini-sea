import Image from "next/image";
import Link from "next/link";
import { Copy, Heart, ExternalLink, Tag, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/nft/EmptyState";
import { findNFT, MOCK_EVENTS } from "@/lib/mock-data";
import { truncateAddress, formatEth, timeAgo } from "@/lib/utils";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ contractAddress: string; tokenId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { contractAddress, tokenId } = await params;
  const nft = findNFT(contractAddress, tokenId);
  return {
    title: nft ? nft.name : "NFT Not Found",
    description: nft?.description,
  };
}

export default async function AssetDetailPage({ params }: PageProps) {
  const { contractAddress, tokenId } = await params;
  const nft = findNFT(contractAddress, tokenId);

  if (!nft) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <EmptyState
          title="NFT Not Found"
          description={`No NFT found at contract ${truncateAddress(contractAddress)} · token #${tokenId}`}
          action={
            <Button asChild variant="outline" className="border-white/10 text-slate-300 hover:bg-white/5">
              <Link href="/marketplace">Back to Marketplace</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const relatedEvents = MOCK_EVENTS.filter(
    (e) =>
      e.contractAddress.toLowerCase() === contractAddress.toLowerCase() &&
      e.tokenId === tokenId
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* ── Left — Image ── */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-navy-800 shadow-2xl shadow-black/40">
            <Image
              src={nft.image}
              alt={nft.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          {/* ── Traits ── */}
          <div className="glass-card p-4">
            <h2 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
              <Tag className="h-4 w-4 text-blue-400" />
              Properties
            </h2>
            {nft.traits.length > 0 ? (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {nft.traits.map((trait) => (
                  <div
                    key={trait.trait_type}
                    className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-center"
                  >
                    <p className="text-[10px] font-medium uppercase tracking-wider text-blue-400">
                      {trait.trait_type}
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {String(trait.value)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No traits recorded.</p>
            )}
          </div>
        </div>

        {/* ── Right — Details ── */}
        <div className="space-y-5">
          {/* Collection + name */}
          <div>
            <p className="text-sm font-medium text-blue-400">{nft.collectionName}</p>
            <h1 className="text-3xl font-extrabold text-white mt-1">{nft.name}</h1>
            <div className="flex items-center gap-3 mt-2">
              <span className="flex items-center gap-1 text-slate-500 text-sm">
                <Heart className="h-4 w-4" />
                {nft.likes} likes
              </span>
              {nft.isListed && (
                <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/20 border text-xs">
                  For Sale
                </Badge>
              )}
            </div>
          </div>

          {/* Creator / Owner */}
          <div className="glass-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Creator</span>
              <Link
                href={`/account/${nft.creator}`}
                className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 font-mono transition-colors"
              >
                {truncateAddress(nft.creator)}
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Owner</span>
              <Link
                href={`/account/${nft.owner}`}
                className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 font-mono transition-colors"
              >
                {truncateAddress(nft.owner)}
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex items-start gap-2">
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wider shrink-0 mt-0.5">Contract</span>
              <span className="text-xs font-mono text-slate-400 break-all">{contractAddress}</span>
              <button
                className="shrink-0 text-slate-600 hover:text-blue-400 transition-colors mt-0.5"
                aria-label="Copy contract address"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="glass-card p-4">
            <h2 className="text-sm font-semibold text-slate-300 mb-2">Description</h2>
            <p className="text-sm text-slate-400 leading-relaxed">{nft.description}</p>
          </div>

          {/* Price + Buy */}
          <div className="glass-card p-5 border border-blue-500/20">
            {nft.isListed ? (
              <>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Current Price</p>
                <p className="text-3xl font-extrabold text-blue-400 mt-1">
                  {formatEth(nft.priceEth)}
                </p>
                <div className="mt-4 flex gap-3">
                  <Button
                    disabled
                    size="lg"
                    className="flex-1 bg-blue-500/40 text-blue-200 cursor-not-allowed font-semibold"
                    title="Buying will be enabled in Phase 4"
                  >
                    Buy Now — Coming in Phase 4
                  </Button>
                  <Button
                    disabled
                    size="lg"
                    variant="outline"
                    className="border-white/10 text-slate-400 cursor-not-allowed"
                    title="Offers will be enabled in Phase 4"
                  >
                    Make Offer
                  </Button>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
                  <Info className="h-3.5 w-3.5" />
                  Buying and offers will be enabled in Phase 4.
                </div>
              </>
            ) : (
              <p className="text-slate-400 text-sm text-center py-2">
                This NFT is not currently listed for sale.
              </p>
            )}
          </div>

          {/* Token ID */}
          <p className="text-xs text-slate-600">
            Token ID: <span className="font-mono text-slate-500">#{tokenId}</span>
          </p>
        </div>
      </div>

      {/* ── Item Activity ── */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-white mb-4">Item Activity</h2>
        <div className="glass-card overflow-hidden">
          <div className="hidden sm:grid grid-cols-[1.5fr_1fr_1.5fr_1.5fr_1fr] gap-4 px-4 py-3 border-b border-white/5 text-xs font-medium uppercase tracking-wider text-slate-500">
            <span>Event</span>
            <span>Price</span>
            <span>From</span>
            <span>To</span>
            <span className="text-right">Time</span>
          </div>

          {relatedEvents.length === 0 ? (
            <p className="text-center text-slate-500 py-10 text-sm">
              No activity recorded for this item yet.
            </p>
          ) : (
            <ul className="divide-y divide-white/5">
              {relatedEvents.map((evt) => (
                <li
                  key={evt.id}
                  className="grid grid-cols-1 sm:grid-cols-[1.5fr_1fr_1.5fr_1.5fr_1fr] gap-3 sm:gap-4 px-4 py-3 items-center"
                >
                  <Badge
                    variant="outline"
                    className={`w-fit text-[10px] border ${
                      evt.type === "Sale"
                        ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
                        : evt.type === "List"
                        ? "bg-purple-500/15 text-purple-400 border-purple-500/20"
                        : "bg-blue-500/15 text-blue-400 border-blue-500/20"
                    }`}
                  >
                    {evt.type}
                  </Badge>
                  <span className="text-sm text-white">
                    {evt.priceEth !== null ? formatEth(evt.priceEth) : "—"}
                  </span>
                  <Link
                    href={`/account/${evt.from}`}
                    className="text-sm text-blue-400 hover:text-blue-300 font-mono transition-colors truncate"
                  >
                    {truncateAddress(evt.from)}
                  </Link>
                  <Link
                    href={`/account/${evt.to}`}
                    className="text-sm text-blue-400 hover:text-blue-300 font-mono transition-colors truncate"
                  >
                    {truncateAddress(evt.to)}
                  </Link>
                  <span className="text-xs text-slate-500 sm:text-right">
                    {timeAgo(evt.timestamp)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
