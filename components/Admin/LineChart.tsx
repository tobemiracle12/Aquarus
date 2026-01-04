import { Currency } from "@/src/interface/team/interface";
import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useTheme } from "@/context/ThemeContext";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

interface CurrencyChartProps {
  currencies: Currency[];
}

const CurrencyBalanceChart: React.FC<CurrencyChartProps> = ({ currencies }) => {
  const { theme } = useTheme();

  const data = {
    labels: currencies.map((wallet) => wallet.name),
    datasets: [
      {
        label: "Currency Balance",
        data: currencies.map((wallet) => wallet.balance),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: theme === "light" ? "#000" : "#fff",
        },
      },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#333",
        bodyColor: "#555",
        borderColor: "rgba(0, 0, 0, 0.1)",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: theme === "light" ? "#000" : "#fff",
          font: {
            size: 15,
          },
        },
      },
      y: {
        grid: {
          color: "rgba(200, 200, 200, 0.2)",
        },
        ticks: {
          color: theme === "light" ? "#000" : "#fff",
        },
      },
    },
  };

  return (
    <div className="w-full max-w-[100%] stat_card mb-5 md:mb-0">
      <h2 className="text-2xl font-bold text-center mb-4">Wallet Balances</h2>
      <div
        className="relative text-white md:min-h-[350px] flex flex-1"
        style={{ width: "99%" }}
      >
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default CurrencyBalanceChart;
