import { SparklineChart } from "./SparklineChart";
import type { StockQuote } from "../types";

export function StockCard({ stock }: { stock: StockQuote }) {
  const isPositive = stock.changePercent >= 0;

  return (
    <div className="stock-card">
      <div className="stock-header">
        <span className="stock-symbol">{stock.symbol}</span>
        <span className="stock-name">{stock.name}</span>
      </div>

      <div className="stock-price">${stock.price.toFixed(2)}</div>

      <SparklineChart data={stock.sparkline} positive={isPositive} />

      <div className={`stock-change ${isPositive ? "positive" : "negative"}`}>
        {isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%
        <span className="stock-change-abs">
          ({isPositive ? "+" : ""}{stock.change.toFixed(2)})
        </span>
      </div>
    </div>
  );
}