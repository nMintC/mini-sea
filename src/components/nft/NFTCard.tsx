import Link from "next/link";
import Image from "next/image";
import { Heart, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn, formatEth } from "@/lib/utils";
import type { NFT } from "@/lib/types";

interface NFTCardProps {
  nft: NFT;
  className?: string;
}

export function NFTCard({ nft, className }: NFTCardProps) {
  const href = `/assets/${nft.contractAddress}/${nft.tokenId}`;

  return (
    <Link
      href={href}
      className={cn(
        "group glass-card flex flex-col overflow-hidden",
        "hover:border-blue-500/40 hover:glow-blue transition-all duration-300",
        className
      )}
      aria-label={`View ${nft.name}`}
    >
      {/* ── Image ── */}
      <div className="relative aspect-square overflow-hidden bg-navy-800">
        <Image
          src={nft.image}
          alt={nft.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-navy-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="flex items-center gap-1.5 rounded-full bg-blue-500 px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
            <ExternalLink className="h-3.5 w-3.5" />
            View
          </span>
        </div>

        {/* Listed badge */}
        {nft.isListed && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-blue-500/90 text-white border-0 text-[10px] font-semibold uppercase tracking-wide">
              For Sale
            </Badge>
          </div>
        )}
      </div>

      {/* ── Info ── */}
      <div className="p-3 flex flex-col gap-1.5">
        <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wider truncate">
          {nft.collectionName}
        </p>
        <h3 className="text-sm font-semibold text-white truncate">{nft.name}</h3>

        <div className="flex items-center justify-between mt-1 pt-2 border-t border-white/5">
          {nft.isListed ? (
            <div>
              <p className="text-[10px] text-slate-500">Price</p>
              <p className="text-sm font-bold text-blue-400">{formatEth(nft.priceEth)}</p>
            </div>
          ) : (
            <p className="text-xs text-slate-600 italic">Not listed</p>
          )}

          <div className="flex items-center gap-1 text-slate-500">
            <Heart className="h-3.5 w-3.5" />
            <span className="text-xs">{nft.likes}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
