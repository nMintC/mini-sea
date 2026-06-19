"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/nft/PageHeader";
import { MOCK_EVENTS } from "@/lib/mock-data";
import { truncateAddress, formatEth, timeAgo, cn } from "@/lib/utils";
import type { ActivityEventType } from "@/lib/types";

const ALL_TYPES: ActivityEventType[] = ["Sale", "Transfer", "List", "Offer", "Mint", "Cancel"];

const EVENT_COLORS: Record<ActivityEventType, string> = {
  Sale:     "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  Transfer: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  List:     "bg-purple-500/15 text-purple-400 border-purple-500/20",
  Offer:    "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Mint:     "bg-cyan-500/15 text-cyan-400 border-cyan-500/20",
  Cancel:   "bg-red-500/15 text-red-400 border-red-500/20",
};

export default function ActivityPage() {
  const [activeFilter, setActiveFilter] = useState<ActivityEventType | "All">("All");

  const filtered =
    activeFilter === "All"
      ? MOCK_EVENTS
      : MOCK_EVENTS.filter((e) => e.type === activeFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <PageHeader
        title="Activity"
        subtitle="Live feed of NFT transactions, listings, and offers across MiniSea."
      />

      {/* ── Filter pills ── */}
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Event type filter"
      >
        <button
          onClick={() => setActiveFilter("All")}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium border transition-colors",
            activeFilter === "All"
              ? "bg-blue-500 border-blue-500 text-white"
              : "border-white/10 text-slate-400 hover:border-blue-500/40 hover:text-white bg-white/5"
          )}
          aria-pressed={activeFilter === "All"}
        >
          All
        </button>

        {ALL_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setActiveFilter(type)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium border transition-colors",
              activeFilter === type
                ? "bg-blue-500 border-blue-500 text-white"
                : "border-white/10 text-slate-400 hover:border-blue-500/40 hover:text-white bg-white/5"
            )}
            aria-pressed={activeFilter === type}
          >
            {type}
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div className="mt-6 glass-card overflow-hidden">
        {/* Table header */}
        <div className="hidden sm:grid grid-cols-[2fr_1fr_1.5fr_1.5fr_1fr] gap-4 px-4 py-3 border-b border-white/5 text-xs font-medium uppercase tracking-wider text-slate-500">
          <span>Item</span>
          <span>Price</span>
          <span>From</span>
          <span>To</span>
          <span className="text-right">Time</span>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-slate-500 py-16 text-sm">
            No {activeFilter} events yet.
          </p>
        ) : (
          <ul className="divide-y divide-white/5">
            {filtered.map((evt) => (
              <li
                key={evt.id}
                className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1.5fr_1.5fr_1fr] gap-3 sm:gap-4 px-4 py-3 items-center hover:bg-white/[0.02] transition-colors"
              >
                {/* Item */}
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-white/10">
                    <Image
                      src={evt.nftImage}
                      alt={evt.nftName}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <Link
                      href={`/assets/${evt.contractAddress}/${evt.tokenId}`}
                      className="text-sm font-medium text-white hover:text-blue-400 transition-colors truncate block"
                    >
                      {evt.nftName}
                    </Link>
                    <Badge
                      variant="outline"
                      className={cn("text-[10px] border mt-0.5", EVENT_COLORS[evt.type])}
                    >
                      {evt.type}
                    </Badge>
                  </div>
                </div>

                {/* Price */}
                <span className="text-sm font-medium text-white">
                  {evt.priceEth !== null ? formatEth(evt.priceEth) : "—"}
                </span>

                {/* From */}
                <Link
                  href={`/account/${evt.from}`}
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors font-mono truncate"
                >
                  {truncateAddress(evt.from)}
                </Link>

                {/* To */}
                <Link
                  href={`/account/${evt.to}`}
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors font-mono truncate"
                >
                  {truncateAddress(evt.to)}
                </Link>

                {/* Time */}
                <span className="text-xs text-slate-500 sm:text-right flex items-center sm:justify-end gap-1">
                  {timeAgo(evt.timestamp)}
                  <Link
                    href={`/assets/${evt.contractAddress}/${evt.tokenId}`}
                    className="text-slate-600 hover:text-blue-400 transition-colors"
                    aria-label="View NFT"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-4 text-xs text-slate-600 text-center">
        Showing {filtered.length} of {MOCK_EVENTS.length} events · Live blockchain
        indexing will be added in Phase 5.
      </p>
    </div>
  );
}
