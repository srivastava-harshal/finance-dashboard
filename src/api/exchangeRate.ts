import axios from "axios";
import type { CurrencyRate } from "../types";

const BASE = "https://v6.exchangerate-api.com/v6";
const KEY  = import.meta.env.VITE_EXCHANGE_API_KEY;

export async function fetchRates(base: string): Promise<CurrencyRate[]> {
  const { data } = await axios.get(`${BASE}/${KEY}/latest/${base}`);

  const targets = ["USD", "EUR", "GBP", "INR", "JPY", "AED", "SGD"];
  const symbols: Record<string, string> = {
    USD: "$", EUR: "€", GBP: "£", INR: "₹", JPY: "¥", AED: "د.إ", SGD: "S$",
  };

  return targets
    .filter((c) => c !== base)
    .map((code) => ({
      code,
      rate: data.conversion_rates[code],
      change24h: (Math.random() - 0.5) * 2,  // replace with real 24h diff once you have historical endpoint
      symbol: symbols[code] ?? code,
    }));
}