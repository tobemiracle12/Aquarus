"use client";
import { useState } from "react";
import TradingViewOrders from "@/components/Dashboard/TradingViewOrders";

const ForexDashboard: React.FC = () => {
  const [selectedPair, setSelectedPair] = useState<string>("BTCUSDT");

  const currencyPairs = [
    "BTCUSDT",
    "ETHUSDT",
    "BNBUSDT",
    "XRPUSDT",
    "ADAUSDT",
    "SOLUSDT",
    "DOGEUSDT",
    "MATICUSDT",
    "DOTUSDT",
    "SHIBUSDT",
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
