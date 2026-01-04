import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  TooltipItem,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { formatMoney } from "@/lib/helpers";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const PieChart: React.FC<{ deposits: number; withdrawals: number }> = ({
  deposits,
  withdrawals,
}) => {
  const total = Number(deposits) + Number(withdrawals);

  const data = {
    labels: ["Deposits", "Withdrawals"],
    datasets: [
      {
        data: [deposits, withdrawals],
        backgroundColor: ["#28a745", "#e30a0a"],
        hoverBackgroundColor: ["#218838", "#c82333"],
        borderColor: ["#ffffff", "#ffffff"],
        borderWidth: 0,
        cutout: "70%",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          font: {
            size: 14,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem: TooltipItem<"pie">) => {
            const value = tooltipItem.raw;
            const percentage = ((Number(value) / total) * 100).toFixed(2);
            return `${value} (${percentage}%)`;
          },
        },
      },
      datalabels: {
        color: "#fff",
        font: {
          weight: "bold" as const,
          size: 14,
        },
        formatter: (value: number) => {
          const percentage = ((value / total) * 100).toFixed(2);
          return `${formatMoney(value)}\n${percentage}%`;
        },
      },
    },
  };

  return (
    <div className="w-full flex flex-col items-center stat_card mb-5">
      <h2 className="text-xl font-bold text-center mb-4">
        Total Deposits vs Withdrawals
      </h2>
      <div className="max-w-sm">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
};

export default PieChart;
