import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { ChartPie } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend);

const CategoryChart = ({ data = [] }) => {
  const totalRevenue = data.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const chartData = {
    labels: data.map((item) => item.category),

    datasets: [
      {
        data: data.map((item) => item.revenue),
        backgroundColor: [
          "#3478ed",
          "#8b5cf6",
          "#f59e0b",
          "#10b981",
          "#ec4899",
        ],
        hoverOffset: 7,
        borderWidth: 3,
        borderColor: "#ffffff",
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "72%",

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#172554",
        padding: 12,
        callbacks: {
          label: (context) =>
            ` ${context.label}: ${formatCurrency(context.raw)}`,
        },
      },
    },
  };

  return (
    <div className="chart-card category-card">
      <div className="chart-card-header">
        <div className="chart-title-group">
          <span className="chart-title-icon"><ChartPie size={18} /></span>
          <div>
          <h2 className="text-base font-bold text-slate-800">
            Sales Overview
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Revenue by category
          </p>
          </div>
        </div>
        <span className="card-more" aria-hidden="true">···</span>
      </div>

      <div className="category-content">
        <div className="category-doughnut">
          <Doughnut data={chartData} options={options} />
          <div className="category-total">
            <span>Total Revenue</span>
            <strong>
              {totalRevenue >= 100000
                ? `₹${(totalRevenue / 100000).toFixed(1)}L`
                : formatCurrency(totalRevenue)}
            </strong>
          </div>
        </div>
        <div className="category-legend">
          {data.map((item, index) => {
            const colors = ["#2463eb", "#8547e8", "#ffae32", "#16b879", "#ec4899"];
            const share = totalRevenue ? (item.revenue / totalRevenue) * 100 : 0;
            return (
              <div key={item.category} className="category-legend-item">
                <span className="category-dot" style={{ backgroundColor: colors[index % colors.length] }} />
                <span className="category-name">{item.category}</span>
                <strong>{share.toFixed(1)}%</strong>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryChart;
