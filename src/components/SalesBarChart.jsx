import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import {
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  Download,
} from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const SalesBarChart = ({
  data = [],
  selectedMonth = "all",
  onMonthChange,
  startDate = "",
  endDate = "",
  onStartDateChange,
  onEndDateChange,
  onExport,
  showControls = true,
  title = "Profit and Sales",
}) => {
  const lastActiveIndex = data.length - 1;

  const chartData = {
    labels: data.map((item) => item.month),

    datasets: [
      {
        label: "Total Sales",
        data: data.map((item) => item.sales),

        backgroundColor: data.map((_, index) =>
          index === lastActiveIndex ? "#2563eb" : "#dce7f8"
        ),

        hoverBackgroundColor: "#2563eb",
        borderRadius: 8,
        borderSkipped: false,
        barPercentage: 0.65,
        categoryPercentage: 0.75,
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

      title: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#172554",
        padding: 12,
        cornerRadius: 8,

        callbacks: {
          label: (context) => ` Sales: ${context.raw}`,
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
          dash: [4, 4],
        },
        grid: {
          color: "#f1f5f9",
        },
        ticks: {
          color: "#94a3b8",
          precision: 0,
          font: {
            size: 10,
          },
        },
      },
    },
  };

  return (
    <div className="chart-card sales-chart-card">
      <div className="sales-chart-header">
        <div className="chart-title-group">
          <span className="chart-title-icon"><ChartNoAxesCombined size={19} /></span>
          <div>
          <h2 className="text-base font-bold text-slate-800">{title}</h2>
          <p className="text-xs text-slate-400 mt-1">
            Monthly sales performance
          </p>
          </div>
        </div>
        {showControls && <div className="chart-controls">
          <label className="filter-control month-filter">
            <CalendarDays size={14} />
            <select
              value={selectedMonth}
              onChange={(event) => onMonthChange?.(event.target.value)}
              aria-label="Filter by month"
            >
              <option value="all">All Months</option>
              {Array.from({ length: 12 }, (_, index) => (
                <option key={index} value={String(index + 1).padStart(2, "0")}>
                  {new Date(2026, index).toLocaleString("en", { month: "long" })}
                </option>
              ))}
            </select>
          </label>
          <label className="filter-control date-filter">
            <input
              type="date"
              value={startDate}
              onChange={(event) => onStartDateChange?.(event.target.value)}
              aria-label="Start date"
            />
            <span>–</span>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => onEndDateChange?.(event.target.value)}
              aria-label="End date"
            />
          </label>
          <button className="export-button" onClick={onExport}>
            <Download size={14} />
            Export
          </button>
        </div>}
      </div>
      {showControls && <div className="chart-period">Monthly <ChevronDown size={13} /></div>}
      <div className="sales-chart-canvas">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default SalesBarChart;
