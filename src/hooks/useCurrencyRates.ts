import { useQuery } from "@tanstack/react-query";
import { fetchRates } from "../api/exchangeRate";
import type { BaseCurrency } from "../types";

export function useCurrencyRates(base: BaseCurrency) {
  return useQuery({
    queryKey:  ["currency-rates", base],      // cache key — changes when base changes
    queryFn:   () => fetchRates(base),
    staleTime: 1000 * 60 * 5,                 // treat data as fresh for 5 mins
    refetchInterval: 1000 * 60 * 10,          // background refetch every 10 mins
    refetchIntervalInBackground: false,        // pause when tab not visible
    retry: 2,
  });
}