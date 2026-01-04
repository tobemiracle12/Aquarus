import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart: React.FC<{ deposits: number; withdrawals: number }> = ({
  deposits,
  withdrawals,
}) => {
  // Data for the donut chart
  const data = {
    labels: ["Deposits", "Withdrawals"],
    datasets: [
      {
        data: [deposits, withdrawals],
        backgroundColor: ["#28a745", "#f4e324"], // Colors: success and danger
        hoverBackgroundColor: ["#218838", "#c82333"], // Hover colors
        borderColor: ["#ffffff", "#ffffff"], // White borders
        borderWidth: 0,
        cutout: "70%", // Cutout for donut effect
      },
    ],
  };

  // Options for styling
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const, // Legend at the bottom
        labels: {
          font: {
            size: 14,
          },
        },
      },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#000",
        bodyColor: "#555",
        borderColor: "rgba(0, 0, 0, 0.1)",
        borderWidth: 1,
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
