import {
  TrendingUp,
  IndianRupee,
  ShoppingBag,
  ShoppingCart,
  Users,
} from "lucide-react";

const StatCard = ({ title, value, type }) => {
  const icons = {
    sales: ShoppingBag,
    revenue: IndianRupee,
    orders: ShoppingCart,
    customers: Users,
  };

  const Icon = icons[type] || ShoppingBag;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">

      <div className="flex items-center justify-between mb-5">

        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
          <Icon size={22} />
        </div>

      </div>

      <h2 className="text-2xl font-bold text-slate-800">
        {value}
      </h2>

      <div className="flex items-center gap-2 mt-4">
        <TrendingUp size={16} className="text-blue-500" />

        <span className="text-xs text-slate-400">
          Based on selected period
        </span>
      </div>

    </div>
  );
};

export default StatCard;
