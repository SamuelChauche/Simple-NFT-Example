import { defineChain } from "viem";

export const intuitionTestnet = defineChain({
  id: 13579,
  name: "Intuition Testnet",
  nativeCurrency: {
    name: "Testnet TRUST",
    symbol: "TTRUST",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://testnet.rpc.intuition.systems"],
      webSocket: ["wss://testnet.rpc.intuition.systems"],
    },
  },
  blockExplorers: {
    default: {
      name: "Explorer",
      url: "https://explorer.testnet.intuition.lol",
    },
  },
});
