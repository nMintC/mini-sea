import { cn } from "@/lib/utils";
import { NFTCard } from "./NFTCard";
import type { NFT } from "@/lib/types";

interface NFTGridProps {
  nfts: NFT[];
  className?: string;
  columns?: 2 | 3 | 4;
}

const colClass: Record<number, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export function NFTGrid({ nfts, className, columns = 4 }: NFTGridProps) {
  return (
    <div className={cn("grid gap-4", colClass[columns] ?? colClass[4], className)}>
      {nfts.map((nft) => (
        <NFTCard
          key={`${nft.contractAddress}-${nft.tokenId}`}
          nft={nft}
        />
      ))}
    </div>
  );
}
