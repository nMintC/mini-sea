// ─── Core Domain Types ────────────────────────────────────────────────────────

export interface NFTTrait {
  trait_type: string;
  value: string | number;
}

export interface NFT {
  contractAddress: string;
  tokenId: string;
  name: string;
  description: string;
  image: string;
  collectionName: string;
  creator: string;        // wallet address
  owner: string;          // wallet address
  seller: string;         // wallet address (same as owner when listed)
  priceEth: number;       // price in ETH (0 = not for sale)
  isListed: boolean;
  traits: NFTTrait[];
  likes: number;
}

export interface Collection {
  id: string;
  contractAddress: string;
  name: string;
  description: string;
  image: string;
  bannerImage: string;
  creator: string;
  totalItems: number;
  floorPriceEth: number;
  volumeEth: number;
}

export type ActivityEventType =
  | "Sale"
  | "Transfer"
  | "List"
  | "Offer"
  | "Mint"
  | "Cancel";

export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  nftName: string;
  nftImage: string;
  contractAddress: string;
  tokenId: string;
  priceEth: number | null;
  from: string;
  to: string;
  timestamp: string; // ISO string
}

export interface MarketplaceStat {
  id: string;
  label: string;
  value: string;
  change: string;      // e.g. "+12.5%"
  changePositive: boolean;
  icon: string;        // lucide icon name
}
