import type { BaseCurrency } from "../types";

interface Props {
  value: BaseCurrency;
  onChange: (currency: BaseCurrency) => void;
  amount: number;
  onAmountChange: (amount: number) => void;
}

const CURRENCIES: { code: BaseCurrency; label: string; symbol: string }[] = [
  { code: "USD", label: "US Dollar", symbol: "$" },
  { code: "EUR", label: "Euro", symbol: "€" },
  { code: "GBP", label: "British Pound", symbol: "£" },
  { code: "INR", label: "Indian Rupee", symbol: "₹" },
  { code: "JPY", label: "Japanese Yen", symbol: "¥" },
];

export function CurrencySelector({
  value,
  onChange,
  amount,
  onAmountChange,
}: Props) {
  return (
    <div className="currency-selector">
      <div className="currency-selector__field">
        <label className="currency-selector__label" htmlFor="amount-input">
          Amount
        </label>
        <input
          id="amount-input"
          className="currency-selector__input"
          type="number"
          min={1}
          value={amount}
          onChange={(e) => onAmountChange(Math.max(1, Number(e.target.value)))}
        />
      </div>

      <div className="currency-selector__field">
        <label className="currency-selector__label" htmlFor="base-select">
          Base currency
        </label>
        <div className="currency-selector__select-wrap">
          <select
            id="base-select"
            className="currency-selector__select"
            value={value}
            onChange={(e) => onChange(e.target.value as BaseCurrency)}
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.symbol} {c.code} — {c.label}
              </option>
            ))}
          </select>
          <span className="currency-selector__chevron">▾</span>
        </div>
      </div>
    </div>
  );
}