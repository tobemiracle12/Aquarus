"use client";
import React, { useState, useEffect } from "react";
import CandlestickChart from "@/components/Admin/CandlestickChart";
import Aside from "@/components/Admin/Aside";

interface CandlestickData {
  x: number; // Timestamp
  y: [number, number, number, number]; // Open, High, Low, Close
}

const generateDefaultData = (): CandlestickData[] => {
  const data: CandlestickData[] = [];
  const now = Date.now();
  const oneHour = 60 * 60 * 1000;

  for (let i = 0; i < 24; i++) {
    const timestamp = now - (24 - i) * oneHour;
    const open = +(Math.random() * 100 + 50).toFixed(2);
    const high = +(open + Math.random() * 10).toFixed(2);
    const low = +(open - Math.random() * 10).toFixed(2);
    const close = +(Math.random() * (high - low) + low).toFixed(2);

    data.push({
      x: timestamp,
      y: [open, high, low, close],
    });
  }

  return data;
};

const SetToken = () => {
  const [chartData, setChartData] = useState<CandlestickData[]>([]);

  useEffect(() => {
    const data = generateDefaultData();
    setChartData(data);
  }, []);

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Rose Coin Token</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <CandlestickChart data={chartData} />
              </div>
            </div>
          </div>
          <Aside />
        </div>
      </div>
    </>
  );
};

export default SetToken;
