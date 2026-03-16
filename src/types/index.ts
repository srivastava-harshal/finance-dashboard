export interface CurrencyRate {
    code: string;
    rate: number;
    change24h: number;
    symbol: string;
  }
  
  export interface StockQuote {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    sparkline: SparklinePoint[];
  }
  
  export interface SparklinePoint {
    time: string;
    price: number;
  }
  
  export type BaseCurrency = "USD" | "EUR" | "GBP" | "INR" | "JPY";