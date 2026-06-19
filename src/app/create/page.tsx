"use client";

import { useState } from "react";
import { Upload, Plus, X, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/nft/PageHeader";
import { cn } from "@/lib/utils";

interface Trait {
  trait_type: string;
  value: string;
}

export default function CreatePage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [priceEth, setPriceEth] = useState("");
  const [traits, setTraits] = useState<Trait[]>([{ trait_type: "", value: "" }]);
  const [dragOver, setDragOver] = useState(false);

  function addTrait() {
    setTraits((prev) => [...prev, { trait_type: "", value: "" }]);
  }

  function removeTrait(idx: number) {
    setTraits((prev) => prev.filter((_, i) => i !== idx));
  }

  function updateTrait(idx: number, field: keyof Trait, val: string) {
    setTraits((prev) =>
      prev.map((t, i) => (i === idx ? { ...t, [field]: val } : t))
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-10">
      <PageHeader
        title="Create NFT"
        subtitle="Design your NFT below. Minting will be available in Phase 3."
      />

      {/* ── Phase notice ── */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3">
        <Info className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
        <p className="text-sm text-blue-300">
          <span className="font-semibold">Phase 1 — UI Skeleton.</span> Form inputs
          are fully interactive, but uploading to IPFS, minting on-chain, and form
          submission are reserved for Phase 3.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        {/* ── Upload box ── */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Image, Video, Audio, or 3D Model
          </label>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
            className={cn(
              "flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed",
              "aspect-video cursor-pointer transition-colors",
              dragOver
                ? "border-blue-500 bg-blue-500/10"
                : "border-white/10 bg-navy-800/40 hover:border-blue-500/40 hover:bg-blue-500/5"
            )}
            role="button"
            aria-label="Upload NFT file"
            tabIndex={0}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-700">
              <Upload className="h-5 w-5 text-slate-400" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-slate-300">
                Drag &amp; drop or{" "}
                <span className="text-blue-400 underline underline-offset-2 cursor-pointer">
                  browse files
                </span>
              </p>
              <p className="text-xs text-slate-500 mt-1">
                JPG, PNG, GIF, SVG, MP4, WEBM, MP3, WAV, OGG, GLB, GLTF
              </p>
              <p className="text-xs text-slate-600 mt-0.5">Max size: 100 MB</p>
            </div>
            <Badge variant="outline" className="border-orange-500/40 text-orange-400 text-[10px]">
              Upload disabled — Phase 3
            </Badge>
          </div>
        </div>

        {/* ── Name ── */}
        <div>
          <label htmlFor="nft-name" className="block text-sm font-medium text-slate-300 mb-1.5">
            Name <span className="text-red-400">*</span>
          </label>
          <Input
            id="nft-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Cosmic Ape #1337"
            maxLength={100}
            className="bg-navy-800/60 border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
          />
          <p className="text-xs text-slate-600 mt-1 text-right">{name.length}/100</p>
        </div>

        {/* ── Description ── */}
        <div>
          <label htmlFor="nft-description" className="block text-sm font-medium text-slate-300 mb-1.5">
            Description
          </label>
          <textarea
            id="nft-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your NFT — its story, rarity, and what makes it special."
            rows={4}
            maxLength={1000}
            className={cn(
              "w-full rounded-md border px-3 py-2 text-sm resize-none",
              "bg-navy-800/60 border-white/10 text-white placeholder:text-slate-500",
              "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0",
              "transition-colors"
            )}
          />
          <p className="text-xs text-slate-600 mt-1 text-right">
            {description.length}/1000
          </p>
        </div>

        {/* ── Price ── */}
        <div>
          <label htmlFor="nft-price" className="block text-sm font-medium text-slate-300 mb-1.5">
            Price (ETH)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium pointer-events-none">
              Ξ
            </span>
            <Input
              id="nft-price"
              type="number"
              min="0"
              step="0.001"
              value={priceEth}
              onChange={(e) => setPriceEth(e.target.value)}
              placeholder="0.05"
              className="pl-7 bg-navy-800/60 border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
            />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Listing price in ETH. Leave blank to mint without listing.
          </p>
        </div>

        {/* ── Traits ── */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300">
              Properties (Traits)
            </label>
            <button
              type="button"
              onClick={addTrait}
              className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" /> Add trait
            </button>
          </div>

          <div className="space-y-2">
            {traits.map((trait, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <Input
                  value={trait.trait_type}
                  onChange={(e) => updateTrait(idx, "trait_type", e.target.value)}
                  placeholder="e.g. Background"
                  className="bg-navy-800/60 border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-blue-500 flex-1"
                  aria-label={`Trait type ${idx + 1}`}
                />
                <Input
                  value={trait.value}
                  onChange={(e) => updateTrait(idx, "value", e.target.value)}
                  placeholder="e.g. Nebula"
                  className="bg-navy-800/60 border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-blue-500 flex-1"
                  aria-label={`Trait value ${idx + 1}`}
                />
                {traits.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTrait(idx)}
                    className="text-slate-500 hover:text-red-400 transition-colors p-1 shrink-0"
                    aria-label={`Remove trait ${idx + 1}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Mint button ── */}
        <div className="pt-2">
          <Button
            disabled
            size="lg"
            className="w-full bg-blue-500/40 text-blue-200 cursor-not-allowed font-semibold"
            title="Minting will be enabled in Phase 3"
          >
            Mint NFT — Coming in Phase 3
          </Button>
          <p className="text-xs text-slate-600 text-center mt-2">
            Smart contract minting will be available once Phase 3 is complete.
          </p>
        </div>
      </div>
    </div>
  );
}
