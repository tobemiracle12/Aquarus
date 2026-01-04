"use client";
import { useState } from "react";
import TradingViewOrders from "@/components/Dashboard/TradingViewOrders";

const ForexDashboard: React.FC = () => {
  const [selectedPair, setSelectedPair] = useState<string>("BTC/USDT");

  const currencyPairs = [
    "BTC/USDT",
    "ETH/USDT",
    "BNB/USDT",
    "XRP/USDT",
    "ADA/USDT", // Cardano to Tether
    "SOL/USDT", // Solana to Tether
    "DOGE/USDT", // Dogecoin to Tether
    "MATIC/USDT", // Polygon to Tether
    "DOT/USDT", // Polkadot to Tether
    "SHIB/USDT",
  ];

  return (
    <>
      <div className="flex">
        <div className="f_custom_container">
          <div className="py-6">
            <select
              className="border py-2 my-4 bg-[var(--info)]"
              value={selectedPair}
              onChange={(e) => setSelectedPair(e.target.value)}
            >
              {currencyPairs.map((pair) => (
                <option key={pair} value={pair}>
                  {pair}
                </option>
              ))}
            </select>
            <TradingViewOrders pair={selectedPair} theme="dark" />
          </div>
        </div>
      </div>
    </>
  );
};

export default ForexDashboard;
