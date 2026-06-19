"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NFTGrid } from "@/components/nft/NFTGrid";
import { PageHeader } from "@/components/nft/PageHeader";
import { EmptyState } from "@/components/nft/EmptyState";
import { MOCK_NFTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Art", "Gaming", "Music", "Photography", "Sports"] as const;
type Category = (typeof CATEGORIES)[number];

type SortKey = "price-asc" | "price-desc" | "likes" | "recent";

const SORT_OPTIONS: { label: string; value: SortKey }[] = [
  { label: "Price: Low → High", value: "price-asc" },
  { label: "Price: High → Low", value: "price-desc" },
  { label: "Most Liked", value: "likes" },
  { label: "Recently Listed", value: "recent" },
];

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [sort, setSort] = useState<SortKey>("price-asc");

  const filtered = useMemo(() => {
    let list = MOCK_NFTS.filter((n) => n.isListed);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (n) =>
          n.name.toLowerCase().includes(q) ||
          n.collectionName.toLowerCase().includes(q)
      );
    }

    // Category filter: only "All" has real data in Phase 1 (no category field on NFT type yet)
    if (category !== "All") {
      list = [];
    }

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.priceEth - b.priceEth);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.priceEth - a.priceEth);
        break;
      case "likes":
        list = [...list].sort((a, b) => b.likes - a.likes);
        break;
    }

    return list;
  }, [search, category, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <PageHeader
        title="Marketplace"
        subtitle="Explore and collect NFTs from top creators across Sepolia and Base Sepolia."
      />

      {/* ── Controls ── */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
          <Input
            id="marketplace-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search NFTs or collections…"
            className="pl-9 bg-navy-800/60 border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
          />
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-slate-500" />
          <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
            <SelectTrigger
              id="marketplace-sort"
              className="w-[180px] bg-navy-800/60 border-white/10 text-white focus:ring-blue-500"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-navy-800 border-white/10 text-white">
              {SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value} className="focus:bg-blue-500/20">
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* ── Category chips ── */}
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Category filter">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium border transition-colors",
              category === cat
                ? "bg-blue-500 border-blue-500 text-white"
                : "border-white/10 text-slate-400 hover:border-blue-500/40 hover:text-white bg-white/5"
            )}
            aria-pressed={category === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Result count ── */}
      <p className="mt-6 text-sm text-slate-500">
        {filtered.length} NFT{filtered.length !== 1 ? "s" : ""} found
      </p>

      {/* ── Grid or empty ── */}
      <div className="mt-4">
        {filtered.length > 0 ? (
          <NFTGrid nfts={filtered} />
        ) : (
          <EmptyState
            title={search ? "No results found" : `No ${category} NFTs yet`}
            description={
              search
                ? `Try a different search term.`
                : `${category} category support is coming in a future phase.`
            }
          />
        )}
      </div>
    </div>
  );
}
