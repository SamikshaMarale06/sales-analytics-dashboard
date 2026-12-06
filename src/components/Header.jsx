import { useState } from "react";
import { CalendarDays, Bell } from "lucide-react";

const Header = ({ onMonthChange, onDateChange }) => {
  const [month, setMonth] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleMonthChange = (value) => {
    setMonth(value);
    setStartDate("");
    setEndDate("");
    onMonthChange(value);
    onDateChange("", "");
  };

  const handleDateChange = (start, end) => {
    setStartDate(start);
    setEndDate(end);
    setMonth("all");
    onMonthChange("all");
    onDateChange(start, end);
  };

  return (
    <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-8">

      {/* Heading */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Sales Analytics
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back! Here's what's happening with your business.
        </p>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-wrap items-center gap-3">

        {/* Month Filter */}
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2">
          <CalendarDays size={18} className="text-slate-500" />

          <select
            value={month}
            onChange={(e) => handleMonthChange(e.target.value)}
            className="outline-none text-sm text-slate-700 bg-transparent"
          >
            <option value="all">All Months</option>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={String(i + 1).padStart(2, "0")}>
                {new Date(2026, i).toLocaleString("en", {
                  month: "long",
                })}
              </option>
            ))}
          </select>
        </div>

        {/* Start Date */}
        <input
          type="date"
          value={startDate}
          onChange={(e) => handleDateChange(e.target.value, endDate)}
          className="border border-slate-200 bg-white rounded-xl px-3 py-2 text-sm outline-none"
        />

        {/* End Date */}
        <input
          type="date"
          value={endDate}
          min={startDate || undefined}
          onChange={(e) => handleDateChange(startDate, e.target.value)}
          className="border border-slate-200 bg-white rounded-xl px-3 py-2 text-sm outline-none"
        />

        {/* Notification */}
        <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100">
          <Bell size={19} />
        </button>

      </div>
    </header>
  );
};

export default Header;
