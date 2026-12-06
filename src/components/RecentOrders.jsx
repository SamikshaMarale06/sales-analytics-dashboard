import { useState } from "react";
import { ArrowRight, ShoppingCart } from "lucide-react";

const RecentOrders = ({ orders = [], compact = false, fullList = false, onViewAll }) => {
  const [showAllOrders, setShowAllOrders] = useState(false);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount || 0);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const categoryStyles = {
    Electronics: "bg-blue-50 text-blue-700",
    Clothing: "bg-purple-50 text-purple-700",
    Fashion: "bg-pink-50 text-pink-700",
    Accessories: "bg-amber-50 text-amber-700",
  };

  const getStatus = (id) => {
    if (id % 5 === 0) return "Processing";
    if (id % 3 === 0) return "Shipped";
    return "Delivered";
  };

  const visibleOrders = compact
    ? orders.slice(0, 4)
    : fullList || showAllOrders
      ? orders
      : orders.slice(0, 8);

  return (
    <div className="orders-card">
      <div className="orders-header">
        <div className="chart-title-group">
          <span className="chart-title-icon"><ShoppingCart size={19} fill="currentColor" /></span>
          <div>
          <h2 className="text-lg font-bold text-slate-800">
            Recent Orders
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Latest customer transactions
          </p>
          </div>
        </div>

        {compact ? (
          <button className="view-orders-button" onClick={onViewAll}>
            View All Orders <ArrowRight size={15} />
          </button>
        ) : !fullList ? (
          <button
            className="view-orders-button"
            onClick={() => setShowAllOrders((isShowing) => !isShowing)}
            aria-expanded={showAllOrders}
          >
            {showAllOrders ? "Show Recent" : "View All Orders"}
            <ArrowRight size={15} />
          </button>
        ) : <span className="orders-total">{orders.length} orders</span>}
      </div>

      {orders.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm text-slate-400">
            No orders found for the selected period.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="orders-table">
            <thead>
              <tr className="border-b border-slate-100">
                {[
                  "Order ID",
                  "Customer",
                  "Product",
                  "Category",
                  "Date",
                  "Qty",
                  "Amount",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="py-3 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wide whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {visibleOrders.map((order, index) => (
                <tr
                  key={order.id ?? index}
                  className="border-b border-slate-50 last:border-0 hover:bg-slate-50/70 transition-colors"
                >
                  <td className="py-4 px-3 text-sm font-semibold text-blue-600 whitespace-nowrap">
                    #{order.id}
                  </td>

                  <td className="py-4 px-3 text-sm font-medium text-slate-700 whitespace-nowrap">
                    {order.customer}
                  </td>

                  <td className="py-4 px-3 text-sm text-slate-600 whitespace-nowrap">
                    {order.product}
                  </td>

                  <td className="py-4 px-3 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                        categoryStyles[order.category] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {order.category}
                    </span>
                  </td>

                  <td className="py-4 px-3 text-sm text-slate-500 whitespace-nowrap">
                    {formatDate(order.date)}
                  </td>

                  <td className="py-4 px-3 text-sm text-slate-600">
                    {order.quantity}
                  </td>

                  <td className="py-4 px-3 text-sm font-semibold text-slate-800 whitespace-nowrap">
                    {formatCurrency(order.amount)}
                  </td>

                  <td className="order-status-cell">
                    <span className={`order-status status-${getStatus(order.id).toLowerCase()}`}>
                      {getStatus(order.id)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RecentOrders;
