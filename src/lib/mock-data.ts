import type { NFT, Collection, ActivityEvent, MarketplaceStat } from "./types";

// ─── Stable wallet addresses used consistently across mock data ────────────────
export const MOCK_ADDRESSES = {
  alice:   "0xAlice1234567890AbCdEf1234567890AbCdEf12",
  bob:     "0xBob1234567890AbCdEf1234567890AbCdEf1234",
  carol:   "0xCarol234567890AbCdEf1234567890AbCdEf123",
  dave:    "0xDave1234567890AbCdEf1234567890AbCdEf1234",
  treasury:"0xTreasury34567890AbCdEf1234567890AbCdEf1",
} as const;

// Stable contract addresses (fake, for mock routing)
export const MOCK_CONTRACTS = {
  cosmicApes:   "0x1111111111111111111111111111111111111111",
  pixelPunks:   "0x2222222222222222222222222222222222222222",
  neonDreams:   "0x3333333333333333333333333333333333333333",
  etherealLands:"0x4444444444444444444444444444444444444444",
} as const;

// ─── Mock NFTs (12 items) ──────────────────────────────────────────────────────
export const MOCK_NFTS: NFT[] = [
  {
    contractAddress: MOCK_CONTRACTS.cosmicApes,
    tokenId: "1",
    name: "Cosmic Ape #1",
    description: "A rare cosmic ape drifting through the digital nebula. One of the original 10,000 genesis apes.",
    image: "https://picsum.photos/seed/cosmicape1/600/600",
    collectionName: "Cosmic Apes",
    creator: MOCK_ADDRESSES.alice,
    owner: MOCK_ADDRESSES.bob,
    seller: MOCK_ADDRESSES.bob,
    priceEth: 1.5,
    isListed: true,
    likes: 247,
    traits: [
      { trait_type: "Background", value: "Nebula" },
      { trait_type: "Fur", value: "Cosmic Blue" },
      { trait_type: "Eyes", value: "Laser" },
      { trait_type: "Rarity", value: "Legendary" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.cosmicApes,
    tokenId: "2",
    name: "Cosmic Ape #2",
    description: "A fierce ape warrior from the outer rim of the galaxy, adorned with star-forged armor.",
    image: "https://picsum.photos/seed/cosmicape2/600/600",
    collectionName: "Cosmic Apes",
    creator: MOCK_ADDRESSES.alice,
    owner: MOCK_ADDRESSES.carol,
    seller: MOCK_ADDRESSES.carol,
    priceEth: 0.8,
    isListed: true,
    likes: 134,
    traits: [
      { trait_type: "Background", value: "Void" },
      { trait_type: "Fur", value: "Obsidian" },
      { trait_type: "Eyes", value: "Galaxy" },
      { trait_type: "Rarity", value: "Rare" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.cosmicApes,
    tokenId: "3",
    name: "Cosmic Ape #3",
    description: "The ancient guardian of the digital cosmos, holder of the sacred star-key.",
    image: "https://picsum.photos/seed/cosmicape3/600/600",
    collectionName: "Cosmic Apes",
    creator: MOCK_ADDRESSES.alice,
    owner: MOCK_ADDRESSES.alice,
    seller: MOCK_ADDRESSES.alice,
    priceEth: 2.2,
    isListed: true,
    likes: 389,
    traits: [
      { trait_type: "Background", value: "Aurora" },
      { trait_type: "Fur", value: "Gold" },
      { trait_type: "Eyes", value: "Third Eye" },
      { trait_type: "Rarity", value: "Mythic" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.pixelPunks,
    tokenId: "101",
    name: "Pixel Punk #101",
    description: "An 8-bit rebel punk with neon shades and a mohawk, living on the blockchain forever.",
    image: "https://picsum.photos/seed/pixelpunk101/600/600",
    collectionName: "Pixel Punks",
    creator: MOCK_ADDRESSES.bob,
    owner: MOCK_ADDRESSES.dave,
    seller: MOCK_ADDRESSES.dave,
    priceEth: 0.45,
    isListed: true,
    likes: 98,
    traits: [
      { trait_type: "Type", value: "Human" },
      { trait_type: "Hair", value: "Mohawk" },
      { trait_type: "Accessory", value: "Neon Shades" },
      { trait_type: "Rarity", value: "Uncommon" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.pixelPunks,
    tokenId: "102",
    name: "Pixel Punk #102",
    description: "A zombie punk with chaotic pixel eyes. One of only 88 zombie variants.",
    image: "https://picsum.photos/seed/pixelpunk102/600/600",
    collectionName: "Pixel Punks",
    creator: MOCK_ADDRESSES.bob,
    owner: MOCK_ADDRESSES.alice,
    seller: MOCK_ADDRESSES.alice,
    priceEth: 1.1,
    isListed: true,
    likes: 211,
    traits: [
      { trait_type: "Type", value: "Zombie" },
      { trait_type: "Hair", value: "Wild" },
      { trait_type: "Accessory", value: "Pipe" },
      { trait_type: "Rarity", value: "Rare" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.pixelPunks,
    tokenId: "103",
    name: "Pixel Punk #103",
    description: "An alien punk visitor from the pixel dimension, carrying encrypted secrets.",
    image: "https://picsum.photos/seed/pixelpunk103/600/600",
    collectionName: "Pixel Punks",
    creator: MOCK_ADDRESSES.bob,
    owner: MOCK_ADDRESSES.carol,
    seller: MOCK_ADDRESSES.carol,
    priceEth: 0,
    isListed: false,
    likes: 67,
    traits: [
      { trait_type: "Type", value: "Alien" },
      { trait_type: "Hair", value: "None" },
      { trait_type: "Accessory", value: "Earring" },
      { trait_type: "Rarity", value: "Epic" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.neonDreams,
    tokenId: "7",
    name: "Neon Dreams #7",
    description: "A vivid dreamscape captured on-chain — where neon rivers flow through digital mountains.",
    image: "https://picsum.photos/seed/neondreams7/600/600",
    collectionName: "Neon Dreams",
    creator: MOCK_ADDRESSES.carol,
    owner: MOCK_ADDRESSES.bob,
    seller: MOCK_ADDRESSES.bob,
    priceEth: 3.0,
    isListed: true,
    likes: 512,
    traits: [
      { trait_type: "Scene", value: "Cityscape" },
      { trait_type: "Palette", value: "Magenta-Cyan" },
      { trait_type: "Time", value: "Night" },
      { trait_type: "Rarity", value: "Legendary" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.neonDreams,
    tokenId: "8",
    name: "Neon Dreams #8",
    description: "Floating islands bathed in purple neon light, a timeless piece of generative art.",
    image: "https://picsum.photos/seed/neondreams8/600/600",
    collectionName: "Neon Dreams",
    creator: MOCK_ADDRESSES.carol,
    owner: MOCK_ADDRESSES.dave,
    seller: MOCK_ADDRESSES.dave,
    priceEth: 1.8,
    isListed: true,
    likes: 303,
    traits: [
      { trait_type: "Scene", value: "Islands" },
      { trait_type: "Palette", value: "Purple-Gold" },
      { trait_type: "Time", value: "Dusk" },
      { trait_type: "Rarity", value: "Epic" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.neonDreams,
    tokenId: "9",
    name: "Neon Dreams #9",
    description: "A tranquil digital ocean reflecting neon constellations. Serenity meets the blockchain.",
    image: "https://picsum.photos/seed/neondreams9/600/600",
    collectionName: "Neon Dreams",
    creator: MOCK_ADDRESSES.carol,
    owner: MOCK_ADDRESSES.alice,
    seller: MOCK_ADDRESSES.alice,
    priceEth: 0,
    isListed: false,
    likes: 178,
    traits: [
      { trait_type: "Scene", value: "Ocean" },
      { trait_type: "Palette", value: "Blue-Silver" },
      { trait_type: "Time", value: "Midnight" },
      { trait_type: "Rarity", value: "Rare" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.etherealLands,
    tokenId: "42",
    name: "Ethereal Land #42",
    description: "A prime parcel in the Ethereal metaverse. Build, explore, or hold — the choice is yours.",
    image: "https://picsum.photos/seed/etherealland42/600/600",
    collectionName: "Ethereal Lands",
    creator: MOCK_ADDRESSES.dave,
    owner: MOCK_ADDRESSES.carol,
    seller: MOCK_ADDRESSES.carol,
    priceEth: 5.5,
    isListed: true,
    likes: 721,
    traits: [
      { trait_type: "Zone", value: "Downtown" },
      { trait_type: "Terrain", value: "Plains" },
      { trait_type: "Resources", value: "Crystal" },
      { trait_type: "Rarity", value: "Mythic" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.etherealLands,
    tokenId: "43",
    name: "Ethereal Land #43",
    description: "A coastal parcel with breathtaking views and rare tide-crystal deposits.",
    image: "https://picsum.photos/seed/etherealland43/600/600",
    collectionName: "Ethereal Lands",
    creator: MOCK_ADDRESSES.dave,
    owner: MOCK_ADDRESSES.bob,
    seller: MOCK_ADDRESSES.bob,
    priceEth: 4.2,
    isListed: true,
    likes: 445,
    traits: [
      { trait_type: "Zone", value: "Coastal" },
      { trait_type: "Terrain", value: "Beach" },
      { trait_type: "Resources", value: "Tide Crystal" },
      { trait_type: "Rarity", value: "Legendary" },
    ],
  },
  {
    contractAddress: MOCK_CONTRACTS.etherealLands,
    tokenId: "44",
    name: "Ethereal Land #44",
    description: "A mountain fortress parcel overlooking the entire Ethereal valley.",
    image: "https://picsum.photos/seed/etherealland44/600/600",
    collectionName: "Ethereal Lands",
    creator: MOCK_ADDRESSES.dave,
    owner: MOCK_ADDRESSES.dave,
    seller: MOCK_ADDRESSES.dave,
    priceEth: 3.75,
    isListed: true,
    likes: 289,
    traits: [
      { trait_type: "Zone", value: "Highland" },
      { trait_type: "Terrain", value: "Mountain" },
      { trait_type: "Resources", value: "Iron Ore" },
      { trait_type: "Rarity", value: "Epic" },
    ],
  },
];

// ─── Mock Collections ─────────────────────────────────────────────────────────
export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: "cosmic-apes",
    contractAddress: MOCK_CONTRACTS.cosmicApes,
    name: "Cosmic Apes",
    description: "10,000 unique apes navigating the digital cosmos.",
    image: "https://picsum.photos/seed/cosmicapes-col/400/400",
    bannerImage: "https://picsum.photos/seed/cosmicapes-banner/1200/400",
    creator: MOCK_ADDRESSES.alice,
    totalItems: 10000,
    floorPriceEth: 0.8,
    volumeEth: 12450,
  },
  {
    id: "pixel-punks",
    contractAddress: MOCK_CONTRACTS.pixelPunks,
    name: "Pixel Punks",
    description: "The original 8-bit punk rebels, immortalized on-chain.",
    image: "https://picsum.photos/seed/pixelpunks-col/400/400",
    bannerImage: "https://picsum.photos/seed/pixelpunks-banner/1200/400",
    creator: MOCK_ADDRESSES.bob,
    totalItems: 5000,
    floorPriceEth: 0.45,
    volumeEth: 8900,
  },
];

// ─── Mock Activity Events (6 events) ─────────────────────────────────────────
export const MOCK_EVENTS: ActivityEvent[] = [
  {
    id: "evt-001",
    type: "Sale",
    nftName: "Cosmic Ape #1",
    nftImage: "https://picsum.photos/seed/cosmicape1/80/80",
    contractAddress: MOCK_CONTRACTS.cosmicApes,
    tokenId: "1",
    priceEth: 1.5,
    from: MOCK_ADDRESSES.alice,
    to: MOCK_ADDRESSES.bob,
    timestamp: "2026-06-19T03:00:00Z",
  },
  {
    id: "evt-002",
    type: "List",
    nftName: "Neon Dreams #7",
    nftImage: "https://picsum.photos/seed/neondreams7/80/80",
    contractAddress: MOCK_CONTRACTS.neonDreams,
    tokenId: "7",
    priceEth: 3.0,
    from: MOCK_ADDRESSES.bob,
    to: MOCK_ADDRESSES.bob,
    timestamp: "2026-06-19T02:30:00Z",
  },
  {
    id: "evt-003",
    type: "Mint",
    nftName: "Ethereal Land #42",
    nftImage: "https://picsum.photos/seed/etherealland42/80/80",
    contractAddress: MOCK_CONTRACTS.etherealLands,
    tokenId: "42",
    priceEth: null,
    from: MOCK_ADDRESSES.treasury,
    to: MOCK_ADDRESSES.carol,
    timestamp: "2026-06-19T01:00:00Z",
  },
  {
    id: "evt-004",
    type: "Transfer",
    nftName: "Pixel Punk #102",
    nftImage: "https://picsum.photos/seed/pixelpunk102/80/80",
    contractAddress: MOCK_CONTRACTS.pixelPunks,
    tokenId: "102",
    priceEth: null,
    from: MOCK_ADDRESSES.dave,
    to: MOCK_ADDRESSES.alice,
    timestamp: "2026-06-18T22:15:00Z",
  },
  {
    id: "evt-005",
    type: "Offer",
    nftName: "Ethereal Land #43",
    nftImage: "https://picsum.photos/seed/etherealland43/80/80",
    contractAddress: MOCK_CONTRACTS.etherealLands,
    tokenId: "43",
    priceEth: 3.9,
    from: MOCK_ADDRESSES.carol,
    to: MOCK_ADDRESSES.bob,
    timestamp: "2026-06-18T20:00:00Z",
  },
  {
    id: "evt-006",
    type: "Sale",
    nftName: "Cosmic Ape #3",
    nftImage: "https://picsum.photos/seed/cosmicape3/80/80",
    contractAddress: MOCK_CONTRACTS.cosmicApes,
    tokenId: "3",
    priceEth: 2.2,
    from: MOCK_ADDRESSES.carol,
    to: MOCK_ADDRESSES.alice,
    timestamp: "2026-06-18T18:45:00Z",
  },
];

// ─── Mock Marketplace Stats (4 stats) ─────────────────────────────────────────
export const MOCK_STATS: MarketplaceStat[] = [
  {
    id: "stat-volume",
    label: "Total Volume",
    value: "21,350 ETH",
    change: "+18.4%",
    changePositive: true,
    icon: "TrendingUp",
  },
  {
    id: "stat-nfts",
    label: "Total NFTs",
    value: "84,200",
    change: "+2,100",
    changePositive: true,
    icon: "Image",
  },
  {
    id: "stat-users",
    label: "Active Users",
    value: "12,540",
    change: "+5.2%",
    changePositive: true,
    icon: "Users",
  },
  {
    id: "stat-collections",
    label: "Collections",
    value: "1,847",
    change: "+34",
    changePositive: true,
    icon: "Layers",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Find a single NFT by contract address and token id (case-insensitive on address) */
export function findNFT(contractAddress: string, tokenId: string): NFT | undefined {
  return MOCK_NFTS.find(
    (n) =>
      n.contractAddress.toLowerCase() === contractAddress.toLowerCase() &&
      n.tokenId === tokenId
  );
}

/** Filter NFTs owned by a given address */
export function nftsByOwner(ownerAddress: string): NFT[] {
  return MOCK_NFTS.filter(
    (n) => n.owner.toLowerCase() === ownerAddress.toLowerCase()
  );
}

/** Filter listed NFTs by seller address */
export function nftsBySeller(sellerAddress: string): NFT[] {
  return MOCK_NFTS.filter(
    (n) =>
      n.isListed &&
      n.seller.toLowerCase() === sellerAddress.toLowerCase()
  );
}

/** Activity events involving a specific address */
export function eventsByAddress(address: string): ActivityEvent[] {
  const addr = address.toLowerCase();
  return MOCK_EVENTS.filter(
    (e) => e.from.toLowerCase() === addr || e.to.toLowerCase() === addr
  );
}
