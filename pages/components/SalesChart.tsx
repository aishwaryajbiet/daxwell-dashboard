import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function SalesChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Monthly Revenue ($)",
        data: [50000, 54000, 61000, 68000, 72000, 84500],
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.5)",
      },
    ],
  };

  return (
  <div className="bg-white p-6 rounded-xl shadow mt-10">
    <h2 className="text-2xl font-bold mb-4">Revenue Trend</h2>

    <div className="max-w-3xl mx-auto">
      <Line data={data} />
    </div>
  </div>
);

}
