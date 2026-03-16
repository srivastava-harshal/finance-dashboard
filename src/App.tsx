import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useCurrencyRates } from "./hooks/useCurrencyRates";
import { useStockQuotes }   from "./hooks/useStockQuotes";
import { CurrencyCard }     from "./components/CurrencyCard.tsx";
import { CurrencySelector } from "./components/CurrencySelector.tsx";
import type { BaseCurrency } from "./types";
import "./App.css";
import { StockCard } from "./components/stockCard.tsx";

const queryClient = new QueryClient();

function Dashboard() {
  const [base, setBase] = useState<BaseCurrency>(
    () => (localStorage.getItem("base") as BaseCurrency) ?? "USD"
  );
  const [amount, setAmount] = useState<number>(
    () => Number(localStorage.getItem("amount")) || 1000
  );

  const handleBaseChange = (c: BaseCurrency) => {
    setBase(c);
    localStorage.setItem("base", c);
  };
  const handleAmountChange = (n: number) => {
    setAmount(n);
    localStorage.setItem("amount", String(n));
  };

  const {
    data: rates,
    isLoading: ratesLoading,
    isError: ratesError,
    dataUpdatedAt,
    isFetching,
  } = useCurrencyRates(base);

  const {
    data: stocks,
    isLoading: stocksLoading,
    isError: stocksError,
  } = useStockQuotes();

  const lastUpdated = dataUpdatedAt
    ? new Date(dataUpdatedAt).toLocaleTimeString()
    : null;

  return (
    <div className="dashboard">
      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="dashboard__header">
        <div className="dashboard__title-group">
          <h1 className="dashboard__title">Finance Dashboard</h1>
          <div className="dashboard__meta">
            {lastUpdated && (
              <span className="dashboard__updated">
                {isFetching ? "Refreshing…" : `Updated ${lastUpdated}`}
              </span>
            )}
          </div>
        </div>
        <CurrencySelector
          value={base}
          onChange={handleBaseChange}
          amount={amount}
          onAmountChange={handleAmountChange}
        />
      </header>

      {/* ── Currency section ───────────────────────────────────── */}
      <section className="dashboard__section">
        <h2 className="dashboard__section-title">
          Exchange rates
          <span className="dashboard__section-sub">Base: {base}</span>
        </h2>

        {ratesError ? (
          <div className="dashboard__error">
            Failed to load exchange rates. Check your API key in <code>.env</code>.
          </div>
        ) : (
          <div className="currency-grid">
            {ratesLoading
              ? Array(6).fill(0).map((_, i) => (
                  <div key={i} className="skeleton skeleton--currency" />
                ))
              : rates?.map((r) => (
                  <CurrencyCard key={r.code} rate={r} base={base} amount={amount} />
                ))}
          </div>
        )}
      </section>

      {/* ── Stocks section ─────────────────────────────────────── */}
      <section className="dashboard__section">
        <h2 className="dashboard__section-title">
          Stocks
          <span className="dashboard__section-sub">24h performance</span>
        </h2>

        {stocksError ? (
          <div className="dashboard__error">
            Failed to load stock data. Check your Twelve Data API key.
          </div>
        ) : (
          <div className="stock-grid">
            {stocksLoading
              ? Array(5).fill(0).map((_, i) => (
                  <div key={i} className="skeleton skeleton--stock" />
                ))
              : stocks?.map((s) => (
                  <StockCard key={s.symbol} stock={s} />
                ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Dashboard />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}