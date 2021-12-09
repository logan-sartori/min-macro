import React, { useEffect, useState } from "react";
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
import { useAuth } from "../services/authContext";
import { Line } from "react-chartjs-2";
import { getTotals } from "../services/database";

const View = () => {
  const { currentUser } = useAuth();
  ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

  const [labels, setLabels] = useState();
  const [dataset, setDataset] = useState();

  const getData = async () => {
    await getTotals(currentUser.username, currentUser.token).then((res) => {
      setLabels(res.map((i) => i.date));
      setDataset(res.map((i) => i.totalCals));
    });
  };

  useEffect(() => {
    getData();
  }, []);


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
        // max: Math.max(dataset) + 250
      },
    },
  };

  let data = {
    labels,
    datasets: [
      {
        label: "total calories",
        data: dataset,
        borderColor: "#aaaaaa",
        backgroundColor: "#212222",
      },
    ],
  };

  return <Line className="fade" options={options} data={data} />;
};

export default View;
