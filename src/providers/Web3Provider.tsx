"use client";

import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { http } from "viem";

import { sepolia, baseSepolia } from "wagmi/chains";
import { RainbowKitProvider, getDefaultConfig, darkTheme } from "@rainbow-me/rainbowkit";
import "@rainbow-me/rainbowkit/styles.css";

// ─── wagmi / RainbowKit config ────────────────────────────────────────────────
// WalletConnect projectId: replace with your own from https://cloud.walletconnect.com
// For Phase 1 UI-only usage, this placeholder is acceptable.
const wagmiConfig = getDefaultConfig({
  appName: "MiniSea",
  // NOTE: Replace this placeholder with a real WalletConnect Cloud project ID
  // before deploying. Sign up free at https://cloud.walletconnect.com
  projectId: "minisea_phase1_placeholder",
  chains: [sepolia, baseSepolia],
  transports: {
    [sepolia.id]: http(),
    [baseSepolia.id]: http(),
  },
  ssr: true,
});

const queryClient = new QueryClient();

// ─── Provider wrapper ─────────────────────────────────────────────────────────
export function Web3Provider({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={darkTheme({
            accentColor: "#3b82f6",
            accentColorForeground: "white",
            borderRadius: "medium",
            fontStack: "system",
            overlayBlur: "small",
          })}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
