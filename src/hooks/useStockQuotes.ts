import { useQuery } from "@tanstack/react-query";
import { fetchStockQuotes } from "../api/stocks";

export function useStockQuotes() {
  return useQuery({
    queryKey: ["stock-quotes"],
    queryFn:  fetchStockQuotes,
    staleTime: 1000 * 60 * 2,            // stocks go stale faster
    refetchInterval: 1000 * 60 * 5,
    retry: 2,
  });
}