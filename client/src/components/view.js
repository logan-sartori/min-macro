import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
const View = () => {
  ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "calories visualized",
        color: "#212222",
        font: {
          family: "Roboto Mono",
        },
        padding: "20",
      },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(0, 0, 0, 0.2)",
        },
        ticks: {
          color: "#212222",
          font: {
            family: "Roboto Mono",
          },
        },
      },
      y: {
        grid: {
          color: "rgba(0, 0, 0, 0.2)",
        },
        ticks: {
          color: "#212222",
          font: {
            family: "Roboto Mono",
          },
        },
      },
    },
  };

  const labels = ["January", "February", "March", "April", "May", "June", "July"];

  const data = {
    labels,
    datasets: [
      {
        label: "macro log",
        data: [1, 2, 3, 4, 4, 4, 4],
        borderColor: "#aaaaaa",
        backgroundColor: "#212222",
      },
    ],
  };

  return <Line className="fade" options={options} data={data} />;
};

export default View;
