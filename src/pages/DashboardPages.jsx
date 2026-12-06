import { useState } from "react";
import {
  ArrowUpRight,
  Box,
  Check,
  CircleDollarSign,
  Download,
  Package,
  Users,
} from "lucide-react";
import CategoryChart from "../components/CategoryChart";
import RecentOrders from "../components/RecentOrders";
import RevenueLineChart from "../components/RevenueLineChart";
import SalesBarChart from "../components/SalesBarChart";

const PageHeading = ({ title, description, action }) => (
  <div className="page-heading">
    <div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
    {action}
  </div>
);

const MetricCards = ({ metrics }) => (
  <section className="stats-grid page-metrics" aria-label="Summary metrics">
    {metrics.map((metric, index) => {
      const Icon = metric.icon;
      return (
        <article className={`stat-card stat-card-${index}`} key={metric.title}>
          <div className="stat-icon"><Icon size={22} strokeWidth={2.2} /></div>
          <div className="stat-copy">
            <div className="stat-heading"><p>{metric.title}</p></div>
            <h2>{metric.value}</h2>
            <p className="stat-note">{metric.note}</p>
          </div>
        </article>
      );
    })}
  </section>
);

export const OverviewPage = ({ metrics, monthlyData, categoryData, orders, onNavigate }) => (
  <div className="page-content">
    <PageHeading
      title="Overview"
      description="Your business at a glance."
    />
    <MetricCards metrics={metrics} />
    <section className="overview-page-charts">
      <SalesBarChart
        data={monthlyData}
        title="Monthly Sales"
        showControls={false}
      />
      <CategoryChart data={categoryData} />
    </section>
    <section className="overview-recent">
      <RecentOrders
        orders={orders}
        compact
        onViewAll={() => onNavigate("/orders")}
      />
    </section>
  </div>
);

export const AnalyticsPage = ({
  monthlyData,
  categoryData,
  selectedMonth,
  onMonthChange,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onExport,
}) => (
  <div className="page-content">
    <PageHeading
      title="Analytics"
      description="Explore sales performance, revenue trends, and category mix."
      action={
        <button className="export-button analytics-export" onClick={onExport}>
          <Download size={15} /> Export report
        </button>
      }
    />
    <section className="analytics-filter-card">
      <div>
        <strong>Reporting period</strong>
        <span>Adjust the date range to update all charts.</span>
      </div>
      <div className="chart-controls">
        <label className="filter-control month-filter">
          <select
            value={selectedMonth}
            onChange={(event) => onMonthChange(event.target.value)}
            aria-label="Filter analytics by month"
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
            onChange={(event) => onStartDateChange(event.target.value)}
            aria-label="Analytics start date"
          />
          <span>–</span>
          <input
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(event) => onEndDateChange(event.target.value)}
            aria-label="Analytics end date"
          />
        </label>
      </div>
    </section>
    <section className="analytics-main-chart">
      <SalesBarChart
        data={monthlyData}
        title="Monthly Sales Performance"
        showControls={false}
      />
    </section>
    <section className="charts-grid analytics-charts">
      <RevenueLineChart data={monthlyData} />
      <CategoryChart data={categoryData} />
    </section>
  </div>
);

export const OrdersPage = ({ orders, searchTerm = "" }) => {
  const query = searchTerm.trim().toLowerCase();
  const filteredOrders = query
    ? orders.filter((order) =>
      [String(order.id), order.customer, order.product, order.category, order.date, String(order.amount)]
          .some((value) => value.toLowerCase().includes(query))
      )
    : orders;

  return (
    <div className="page-content">
      <PageHeading
        title="Orders"
        description="Review every customer order and its current status."
      />
      <div className="page-summary-strip">
        <span><Package size={17} /> {filteredOrders.length} {query ? "matching" : "total"} orders</span>
        <span><CircleDollarSign size={17} /> All order amounts shown in INR</span>
      </div>
      <RecentOrders orders={filteredOrders} fullList />
    </div>
  );
};

const catalog = [
  { name: "Laptop", category: "Electronics", stock: 18, detail: "Computers & accessories" },
  { name: "T-Shirt", category: "Clothing", stock: 64, detail: "Apparel" },
  { name: "Headphones", category: "Electronics", stock: 27, detail: "Audio" },
  { name: "Shoes", category: "Fashion", stock: 32, detail: "Footwear" },
  { name: "Smartphone", category: "Electronics", stock: 21, detail: "Mobile devices" },
  { name: "Watch", category: "Accessories", stock: 43, detail: "Wearables" },
  { name: "Jeans", category: "Clothing", stock: 38, detail: "Apparel" },
  { name: "Backpack", category: "Accessories", stock: 29, detail: "Bags" },
];

export const ProductsPage = ({ orders, searchTerm = "" }) => {
  const query = searchTerm.trim().toLowerCase();
  const products = catalog.map((product) => {
    const productOrders = orders.filter((order) => order.product === product.name);
    const quantity = productOrders.reduce((total, order) => total + order.quantity, 0);
    const revenue = productOrders.reduce((total, order) => total + order.amount, 0);
    return {
      ...product,
      sold: quantity,
      price: quantity ? Math.round(revenue / quantity) : 0,
    };
  }).filter((product) =>
    !query || [product.name, product.category, product.detail]
      .some((value) => value.toLowerCase().includes(query))
  );

  return (
    <div className="page-content">
      <PageHeading
        title="Products"
        description="A quick view of your product catalog, pricing, and stock."
        action={<span className="page-count-badge"><Box size={15} /> {products.length} products</span>}
      />
      <section className="data-card">
        <div className="responsive-table">
          <table className="admin-table">
            <thead>
              <tr><th>Product</th><th>Category</th><th>Unit price</th><th>Units sold</th><th>Available stock</th><th>Product info</th></tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.name}>
                  <td><span className="table-primary">{product.name}</span></td>
                  <td><span className="table-chip">{product.category}</span></td>
                  <td>₹{product.price.toLocaleString("en-IN")}</td>
                  <td>{product.sold}</td>
                  <td><span className={`stock-label ${product.stock < 25 ? "stock-low" : ""}`}>{product.stock} in stock</span></td>
                  <td className="muted-cell">{product.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export const CustomersPage = ({ orders, searchTerm = "" }) => {
  const query = searchTerm.trim().toLowerCase();
  const customers = [...new Set(orders.map((order) => order.customer))]
    .map((name) => {
      const customerOrders = orders.filter((order) => order.customer === name);
      return {
        name,
        email: `${name.toLowerCase().replace(/\s+/g, ".")}@salesflow.example`,
        count: customerOrders.length,
        spending: customerOrders.reduce((total, order) => total + order.amount, 0),
      };
    })
    .filter((customer) =>
      !query || [customer.name, customer.email]
        .some((value) => value.toLowerCase().includes(query))
    )
    .sort((a, b) => b.spending - a.spending);

  return (
    <div className="page-content">
      <PageHeading
        title="Customers"
        description="Understand your customer relationships and purchase history."
        action={<span className="page-count-badge"><Users size={15} /> {customers.length} customers</span>}
      />
      <section className="data-card">
        <div className="responsive-table">
          <table className="admin-table">
            <thead>
              <tr><th>Customer</th><th>Email</th><th>Total orders</th><th>Total spending</th><th>Customer since</th></tr>
            </thead>
            <tbody>
              {customers.map((customer) => {
                const firstOrder = orders
                  .filter((order) => order.customer === customer.name)
                  .reduce((first, order) => order.date < first ? order.date : first, "9999-12-31");
                return (
                  <tr key={customer.name}>
                    <td><span className="customer-avatar">{customer.name.split(" ").map((part) => part[0]).join("")}</span><span className="table-primary">{customer.name}</span></td>
                    <td className="muted-cell">{customer.email}</td>
                    <td>{customer.count}</td>
                    <td className="table-primary">₹{customer.spending.toLocaleString("en-IN")}</td>
                    <td>{new Date(`${firstOrder}T00:00:00`).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export const SettingsPage = () => {
  const [name, setName] = useState(() => localStorage.getItem("salesflow.profileName") || "Admin");
  const [email, setEmail] = useState(() => localStorage.getItem("salesflow.profileEmail") || "admin@salesflow.example");
  const [preference, setPreference] = useState(() => localStorage.getItem("salesflow.dashboardPreference") || "monthly");
  const [saved, setSaved] = useState(false);

  const saveSettings = (event) => {
    event.preventDefault();
    localStorage.setItem("salesflow.profileName", name);
    localStorage.setItem("salesflow.profileEmail", email);
    localStorage.setItem("salesflow.dashboardPreference", preference);
    setSaved(true);
  };

  return (
    <div className="page-content">
      <PageHeading
        title="Settings"
        description="Manage your account details and dashboard preferences."
      />
      <form className="settings-layout" onSubmit={saveSettings}>
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon"><Users size={18} /></div>
            <div><h3>Profile settings</h3><p>Update the information associated with your account.</p></div>
          </div>
          <div className="settings-fields">
            <label>
              Display name
              <input value={name} onChange={(event) => { setName(event.target.value); setSaved(false); }} required />
            </label>
            <label>
              Email address
              <input type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSaved(false); }} required />
            </label>
            <div className="account-info">
              <span>Account role</span><strong>Sales Manager</strong>
              <span>Workspace</span><strong>SalesFlow</strong>
            </div>
          </div>
        </section>
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon"><Package size={18} /></div>
            <div><h3>Dashboard preferences</h3><p>Choose the default period used for sales summaries.</p></div>
          </div>
          <label className="settings-select">
            Default reporting period
            <select value={preference} onChange={(event) => { setPreference(event.target.value); setSaved(false); }}>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="yearly">Yearly</option>
            </select>
          </label>
          <div className="settings-note"><ArrowUpRight size={16} /> Preferences are saved in this browser.</div>
        </section>
        <div className="settings-actions">
          {saved && <span className="saved-message"><Check size={16} /> Settings saved</span>}
          <button type="submit" className="settings-save-button">Save changes</button>
        </div>
      </form>
    </div>
  );
};
