import type { CurrencyRate } from "../types";

interface Props {
  rate: CurrencyRate;
  base: string;
  amount: number;
}

export function CurrencyCard({ rate, base, amount }: Props) {
  const isPositive = rate.change24h >= 0;
  const converted = (amount * rate.rate).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });

  return (
    <div className="currency-card" data-positive={isPositive}>
      <div className="currency-card__header">
        <div className="currency-card__code-row">
          <span className="currency-card__symbol">{rate.symbol}</span>
          <span className="currency-card__code">{rate.code}</span>
        </div>
        <span className="currency-card__badge" data-positive={isPositive}>
          {isPositive ? "▲" : "▼"} {Math.abs(rate.change24h).toFixed(2)}%
        </span>
      </div>

      <div className="currency-card__rate">
        {rate.rate.toFixed(4)}
        <span className="currency-card__pair">
          {" "}
          {base}/{rate.code}
        </span>
      </div>

      <div className="currency-card__converted">
        <span className="currency-card__converted-label">
          {amount.toLocaleString()} {base} =
        </span>
        <span className="currency-card__converted-value">
          {rate.symbol}
          {converted}
        </span>
      </div>
    </div>
  );
}