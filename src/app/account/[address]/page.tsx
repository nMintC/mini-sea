import Link from "next/link";
import Image from "next/image";
import { Copy, ExternalLink } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { NFTGrid } from "@/components/nft/NFTGrid";
import { EmptyState } from "@/components/nft/EmptyState";
import { nftsByOwner, nftsBySeller, eventsByAddress } from "@/lib/mock-data";
import { truncateAddress, formatEth, timeAgo } from "@/lib/utils";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ address: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { address } = await params;
  return {
    title: `Account ${truncateAddress(address)}`,
    description: `NFT portfolio and activity for wallet ${address}`,
  };
}

export default async function AccountPage({ params }: PageProps) {
  const { address } = await params;

  const collected = nftsByOwner(address);
  const listed    = nftsBySeller(address);
  const events    = eventsByAddress(address);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* ── Profile header ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        {/* Avatar — blockie-style placeholder */}
        <div
          className="h-20 w-20 rounded-2xl shrink-0 border-2 border-blue-500/40 overflow-hidden shadow-lg shadow-blue-500/10"
          aria-hidden
        >
          <Image
            src={`https://picsum.photos/seed/${address}/80/80`}
            alt="Account avatar"
            width={80}
            height={80}
            className="object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-white font-mono break-all">
              {truncateAddress(address, 6)}
            </h1>
            <button
              className="text-slate-500 hover:text-blue-400 transition-colors"
              aria-label="Copy full address"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>

          <p className="text-xs font-mono text-slate-500 mt-1 break-all">{address}</p>

          {/* Mini stats */}
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            <div>
              <span className="text-slate-500 mr-1">Collected</span>
              <span className="font-bold text-white">{collected.length}</span>
            </div>
            <div>
              <span className="text-slate-500 mr-1">Listed</span>
              <span className="font-bold text-white">{listed.length}</span>
            </div>
            <div>
              <span className="text-slate-500 mr-1">Transactions</span>
              <span className="font-bold text-white">{events.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <Tabs defaultValue="collected" className="mt-8">
        <TabsList className="bg-navy-800/60 border border-white/5 h-auto p-1 gap-1">
          <TabsTrigger
            value="collected"
            className="data-[state=active]:bg-blue-500 data-[state=active]:text-white text-slate-400 rounded-md px-4 py-2 text-sm font-medium"
          >
            Collected
            <Badge
              variant="secondary"
              className="ml-2 bg-white/10 text-slate-300 text-[10px] px-1.5 py-0"
            >
              {collected.length}
            </Badge>
          </TabsTrigger>

          <TabsTrigger
            value="listed"
            className="data-[state=active]:bg-blue-500 data-[state=active]:text-white text-slate-400 rounded-md px-4 py-2 text-sm font-medium"
          >
            Listed
            <Badge
              variant="secondary"
              className="ml-2 bg-white/10 text-slate-300 text-[10px] px-1.5 py-0"
            >
              {listed.length}
            </Badge>
          </TabsTrigger>

          <TabsTrigger
            value="activity"
            className="data-[state=active]:bg-blue-500 data-[state=active]:text-white text-slate-400 rounded-md px-4 py-2 text-sm font-medium"
          >
            Activity
            <Badge
              variant="secondary"
              className="ml-2 bg-white/10 text-slate-300 text-[10px] px-1.5 py-0"
            >
              {events.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        {/* Collected */}
        <TabsContent value="collected" className="mt-6">
          {collected.length > 0 ? (
            <NFTGrid nfts={collected} />
          ) : (
            <EmptyState
              title="No NFTs collected"
              description="This wallet hasn't collected any NFTs on MiniSea yet."
              action={
                <Link
                  href="/marketplace"
                  className="text-sm text-blue-400 hover:text-blue-300 font-medium underline underline-offset-2"
                >
                  Browse Marketplace
                </Link>
              }
            />
          )}
        </TabsContent>

        {/* Listed */}
        <TabsContent value="listed" className="mt-6">
          {listed.length > 0 ? (
            <NFTGrid nfts={listed} />
          ) : (
            <EmptyState
              title="No NFTs listed"
              description="This wallet doesn't have any active listings."
            />
          )}
        </TabsContent>

        {/* Activity */}
        <TabsContent value="activity" className="mt-6">
          {events.length > 0 ? (
            <div className="glass-card overflow-hidden">
              <div className="hidden sm:grid grid-cols-[2fr_1fr_1fr_1.5fr_1fr] gap-4 px-4 py-3 border-b border-white/5 text-xs font-medium uppercase tracking-wider text-slate-500">
                <span>Item</span>
                <span>Event</span>
                <span>Price</span>
                <span>Counterparty</span>
                <span className="text-right">Time</span>
              </div>
              <ul className="divide-y divide-white/5">
                {events.map((evt) => {
                  const isFrom = evt.from.toLowerCase() === address.toLowerCase();
                  const counterparty = isFrom ? evt.to : evt.from;
                  return (
                    <li
                      key={evt.id}
                      className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr_1.5fr_1fr] gap-3 sm:gap-4 px-4 py-3 items-center hover:bg-white/[0.02] transition-colors"
                    >
                      {/* Item */}
                      <div className="flex items-center gap-3">
                        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-white/10">
                          <Image
                            src={evt.nftImage}
                            alt={evt.nftName}
                            fill
                            sizes="36px"
                            className="object-cover"
                          />
                        </div>
                        <Link
                          href={`/assets/${evt.contractAddress}/${evt.tokenId}`}
                          className="text-sm font-medium text-white hover:text-blue-400 transition-colors truncate"
                        >
                          {evt.nftName}
                        </Link>
                      </div>

                      {/* Event */}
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
                        {isFrom ? `${evt.type} →` : `← ${evt.type}`}
                      </Badge>

                      {/* Price */}
                      <span className="text-sm text-white">
                        {evt.priceEth !== null ? formatEth(evt.priceEth) : "—"}
                      </span>

                      {/* Counterparty */}
                      <Link
                        href={`/account/${counterparty}`}
                        className="text-sm text-blue-400 hover:text-blue-300 font-mono flex items-center gap-1 truncate"
                      >
                        {truncateAddress(counterparty)}
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </Link>

                      {/* Time */}
                      <span className="text-xs text-slate-500 sm:text-right">
                        {timeAgo(evt.timestamp)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <EmptyState
              title="No activity"
              description="No transactions found for this wallet address."
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
