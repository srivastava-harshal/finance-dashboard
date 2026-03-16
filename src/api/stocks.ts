import axios from "axios";
import type { StockQuote, SparklinePoint } from "../types";

const KEY = import.meta.env.VITE_TWELVE_DATA_KEY;

const WATCHLIST = ["AAPL", "GOOGL", "MSFT", "TSLA", "NVDA"];

export async function fetchStockQuotes(): Promise<StockQuote[]> {
  const symbols = WATCHLIST.join(",");

  const [quoteRes, timeSeriesRes] = await Promise.all([
    axios.get(`https://api.twelvedata.com/quote?symbol=${symbols}&apikey=${KEY}`),
    axios.get(`https://api.twelvedata.com/time_series?symbol=${symbols}&interval=1h&outputsize=24&apikey=${KEY}`),
  ]);

  return WATCHLIST.map((sym) => {
    const q  = quoteRes.data[sym];
    const ts = timeSeriesRes.data[sym]?.values ?? [];

    const sparkline: SparklinePoint[] = ts
      .slice()
      .reverse()
      .map((v: { datetime: string; close: string }) => ({
        time:  v.datetime,
        price: parseFloat(v.close),
      }));

    return {
      symbol:        sym,
      name:          q.name,
      price:         parseFloat(q.close),
      change:        parseFloat(q.change),
      changePercent: parseFloat(q.percent_change),
      sparkline,
    };
  });
}