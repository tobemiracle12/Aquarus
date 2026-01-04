import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface CandlestickChartProps {
  data: {
    x: number | string; // Timestamp or formatted date
    y: [number, number, number, number]; // Open, High, Low, Close values
  }[];
}

const CandlestickChart: React.FC<CandlestickChartProps> = ({ data }) => {
  const options: ApexOptions = {
    chart: {
      type: "candlestick",
      height: 350,
    },
    title: {
      text: "Rose Coin Chart",
      align: "left",
      style: {
        color: "var(--primary-text)",
      },
    },
    xaxis: {
      type: "datetime",
      labels: {
        style: {
          colors: "var(--primary-text)", // X-axis labels
        },
      },
    },
    yaxis: {
      tooltip: {
        enabled: true,
      },
      labels: {
        style: {
          colors: "var(--primary-text)", // X-axis labels
        },
      },
    },
    grid: {
      borderColor: "var(--border)", // Grid lines
    },
    tooltip: {
      theme: "dark",
    },
  };

  const series = [
    {
      data: data,
    },
  ];

  return (
    <div className="text-[var(--primary-text)] ">
      <Chart options={options} series={series} type="candlestick" />
    </div>
  );
};

export default CandlestickChart;
