import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { TrendingUp } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const RevenueLineChart = ({ data = [] }) => {
  const chartData = {
    labels: data.map((item) => item.month),

    datasets: [
      {
        label: "Revenue",
        data: data.map((item) => item.revenue),
        borderColor: "#4385ed",
        backgroundColor: "rgba(67, 133, 237, 0.12)",
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: "#ffffff",
        pointBorderColor: "#4385ed",
        pointBorderWidth: 2,
        fill: true,
        tension: 0.4,
      },
      {
        label: "Estimated expenses",
        data: data.map((item) => Math.round(item.revenue * 0.68)),
        borderColor: "#a9c7ff",
        backgroundColor: "#a9c7ff",
        borderWidth: 2,
        pointRadius: 2,
        pointHoverRadius: 5,
        pointBackgroundColor: "#ffffff",
        pointBorderColor: "#a9c7ff",
        pointBorderWidth: 2,
        fill: false,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#172554",
        padding: 12,
        cornerRadius: 8,

        callbacks: {
          label: (context) =>
            ` Revenue: ${new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }).format(context.raw)}`,
        },
      },
    },

    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          color: "#94a3b8",
          font: {
            size: 11,
          },
        },
      },

      y: {
        beginAtZero: true,
        border: {
          display: false,
        },
        grid: {
          color: "#f1f5f9",
        },
        ticks: {
          color: "#94a3b8",
          font: {
            size: 10,
          },
          callback: (value) =>
            new Intl.NumberFormat("en-IN", {
              notation: "compact",
              maximumFractionDigits: 1,
            }).format(value),
        },
      },
    },
  };

  return (
    <div className="chart-card revenue-card">
      <div className="chart-card-header">
        <div className="chart-title-group">
          <span className="chart-title-icon"><TrendingUp size={19} /></span>
          <div>
          <h2 className="text-base font-bold text-slate-800">Revenue and Expenses Over Time</h2>
          <p className="text-xs text-slate-400 mt-1">
            Monthly revenue performance
          </p>
          </div>
        </div>
        <div className="chart-legend">
          <span><i className="legend-revenue" />Revenue</span>
          <span><i className="legend-expenses" />Est. expenses</span>
        </div>
      </div>
      <p className="expense-estimate-note">Expenses are estimated at 68% of revenue.</p>
      <div className="revenue-chart-canvas">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};

export default RevenueLineChart;
