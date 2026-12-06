import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bell,
  ChevronDown,
  IndianRupee,
  Package,
  Search,
  ShoppingCart,
  UserCircle,
  Users,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import {
  AnalyticsPage,
  CustomersPage,
  OrdersPage,
  OverviewPage,
  ProductsPage,
  SettingsPage,
} from "./pages/DashboardPages";
import { salesData } from "./data/salesData";

const pageRoutes = {
  "/overview": "Overview",
  "/analytics": "Analytics",
  "/orders": "Orders",
  "/products": "Products",
  "/customers": "Customers",
  "/settings": "Settings",
};

const getRoute = () => pageRoutes[window.location.pathname] ? window.location.pathname : "/overview";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const App = () => {
  const [pathname, setPathname] = useState(getRoute);
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (!pageRoutes[window.location.pathname]) {
      window.history.replaceState({}, "", "/overview");
    }

    const handlePopState = () => setPathname(getRoute());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (mobileSearchOpen) searchInputRef.current?.focus();
  }, [mobileSearchOpen]);

  const navigate = (path) => {
    if (!pageRoutes[path] || path === pathname) return;
    window.history.pushState({}, "", path);
    setPathname(path);
  };

  const filteredSales = useMemo(
    () =>
      salesData.filter((item) => {
        const itemMonth = item.date.split("-")[1];
        const matchesMonth = selectedMonth === "all" || itemMonth === selectedMonth;
        const matchesStart = !startDate || item.date >= startDate;
        const matchesEnd = !endDate || item.date <= endDate;
        return matchesMonth && matchesStart && matchesEnd;
      }),
    [selectedMonth, startDate, endDate]
  );

  const monthlyData = useMemo(() => {
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    return months
      .map((month, index) => {
        const monthNumber = String(index + 1).padStart(2, "0");
        const monthSales = filteredSales.filter(
          (item) => item.date.split("-")[1] === monthNumber
        );
        return {
          month,
          sales: monthSales.reduce((sum, item) => sum + item.quantity, 0),
          revenue: monthSales.reduce((sum, item) => sum + item.amount, 0),
        };
      })
      .filter((item) => item.sales > 0 || item.revenue > 0);
  }, [filteredSales]);

  const allMonthlyData = useMemo(() => {
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    return months.map((month, index) => {
      const monthNumber = String(index + 1).padStart(2, "0");
      const monthSales = salesData.filter(
        (item) => item.date.split("-")[1] === monthNumber
      );
      return {
        month,
        sales: monthSales.reduce((sum, item) => sum + item.quantity, 0),
        revenue: monthSales.reduce((sum, item) => sum + item.amount, 0),
      };
    });
  }, []);

  const categoryData = useMemo(() => {
    const categories = {};
    filteredSales.forEach((item) => {
      categories[item.category] = (categories[item.category] || 0) + item.amount;
    });
    return Object.entries(categories).map(([category, revenue]) => ({
      category,
      revenue,
    }));
  }, [filteredSales]);

  const allCategoryData = useMemo(() => {
    const categories = {};
    salesData.forEach((item) => {
      categories[item.category] = (categories[item.category] || 0) + item.amount;
    });
    return Object.entries(categories).map(([category, revenue]) => ({
      category,
      revenue,
    }));
  }, []);

  const recentOrders = useMemo(
    () => [...salesData].sort((a, b) => new Date(b.date) - new Date(a.date)),
    []
  );

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const pages = Object.entries(pageRoutes).map(([path, name]) => ({
      label: name,
      detail: "Open page",
      path,
      type: "Page",
    }));

    if (!query) return pages.slice(0, 4);

    const pageResults = pages.filter(({ label }) => label.toLowerCase().includes(query));
    const customerResults = [...new Set(salesData.map((item) => item.customer))]
      .filter((name) =>
        [name, `${name.toLowerCase().replace(/\s+/g, ".")}@salesflow.example`]
          .some((value) => value.toLowerCase().includes(query))
      )
      .map((name) => ({
        label: name,
        detail: "Customer",
        path: "/customers",
        type: "Customer",
      }));
    const categories = [...new Set(salesData.map((item) => item.category))];
    const productResults = [...new Set(salesData.map((item) => item.product))]
      .filter((name) =>
        name.toLowerCase().includes(query) ||
        salesData.some((item) =>
          item.product === name && item.category.toLowerCase().includes(query)
        )
      )
      .map((name) => ({
        label: name,
        detail: "Product",
        path: "/products",
        type: "Product",
      }));
    const categoryResults = categories
      .filter((category) => category.toLowerCase().includes(query))
      .map((category) => ({
        label: category,
        detail: "Product category",
        path: "/products",
        type: "Category",
      }));
    const orderResults = salesData
      .filter((item) =>
        [String(item.id), item.customer, item.product, item.category, item.date, String(item.amount)]
          .some((value) => value.toLowerCase().includes(query))
      )
      .map((item) => ({
        label: `Order #${item.id}`,
        detail: `${item.customer} · ${item.product}`,
        path: "/orders",
        type: "Order",
      }));

    return [...pageResults, ...customerResults, ...productResults, ...categoryResults, ...orderResults].slice(0, 7);
  }, [searchTerm]);

  const selectSearchResult = (result) => {
    setSearchOpen(false);
    setMobileSearchOpen(false);
    navigate(result.path);
  };
  const totalRevenue = salesData.reduce((sum, item) => sum + item.amount, 0);
  const totalSales = salesData.reduce((sum, item) => sum + item.quantity, 0);
  const totalCustomers = new Set(salesData.map((item) => item.customer)).size;
  const metrics = [
    { title: "Total Sales", value: totalSales.toLocaleString("en-IN"), note: "Units sold", icon: ShoppingCart },
    { title: "Total Revenue", value: formatCurrency(totalRevenue), note: "Total earnings", icon: IndianRupee },
    { title: "Total Orders", value: salesData.length.toLocaleString("en-IN"), note: "Orders received", icon: Package },
    { title: "Total Customers", value: totalCustomers.toLocaleString("en-IN"), note: "Unique customers", icon: Users },
  ];

  const handleMonthChange = (value) => {
    setSelectedMonth(value);
    setStartDate("");
    setEndDate("");
  };

  const activePage = pageRoutes[pathname];

  return (
    <div className="app-shell">
      <Sidebar pathname={pathname} onNavigate={navigate} />
      <main className="app-main">
        <header className="dashboard-header">
          <div className="min-w-0">
            <h1 className="dashboard-title">Financial Dashboard</h1>
            <p className="dashboard-subtitle">
              Welcome back! Here's your sales performance.
            </p>
          </div>
          <div className="header-actions">
            <div className={`header-search-wrap ${mobileSearchOpen ? "mobile-search-open" : ""}`}>
              <button
                className="mobile-search-trigger"
                aria-label="Open dashboard search"
                onClick={() => setMobileSearchOpen(true)}
              >
                <Search size={17} />
              </button>
              <label className="header-search">
                <Search size={16} />
                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search here..."
                  aria-label="Search dashboard"
                  aria-controls="dashboard-search-results"
                  aria-expanded={searchOpen}
                  role="combobox"
                  value={searchTerm}
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setSearchOpen(false)}
                  onChange={(event) => {
                    setSearchTerm(event.target.value);
                    setSearchOpen(true);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setSearchOpen(false);
                      setMobileSearchOpen(false);
                    }
                    if (event.key === "Enter" && searchResults[0]) {
                      event.preventDefault();
                      selectSearchResult(searchResults[0]);
                    }
                  }}
                />
              </label>
              {searchOpen && (
                <div className="search-results" id="dashboard-search-results" role="listbox">
                  <p className="search-results-heading">
                    {searchTerm.trim() ? "Search results" : "Quick navigation"}
                  </p>
                  {searchResults.length ? searchResults.map((result, index) => (
                    <button
                      key={`${result.type}-${result.label}-${index}`}
                      className="search-result"
                      role="option"
                      aria-selected="false"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => selectSearchResult(result)}
                    >
                      <span className="search-result-icon"><Search size={14} /></span>
                      <span className="search-result-copy">
                        <strong>{result.label}</strong>
                        <small>{result.detail}</small>
                      </span>
                      <span className="search-result-type">{result.type}</span>
                    </button>
                  )) : (
                    <p className="search-empty">No matching pages, orders, customers, or products.</p>
                  )}
                </div>
              )}
            </div>
            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>
            <button className="profile-button" aria-label="Admin profile menu">
              <div className="profile-avatar"><UserCircle size={22} /></div>
              <div className="profile-copy">
                <p>Admin</p>
                <p>Sales Manager</p>
              </div>
              <ChevronDown size={14} className="profile-chevron" />
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          {activePage === "Overview" && (
            <OverviewPage
              metrics={metrics}
              monthlyData={allMonthlyData}
              categoryData={allCategoryData}
              orders={recentOrders}
              onNavigate={navigate}
            />
          )}
          {activePage === "Analytics" && (
            <AnalyticsPage
              monthlyData={monthlyData}
              categoryData={categoryData}
              selectedMonth={selectedMonth}
              onMonthChange={handleMonthChange}
              startDate={startDate}
              endDate={endDate}
              onStartDateChange={(value) => {
                setStartDate(value);
                if (endDate && value > endDate) setEndDate("");
              }}
              onEndDateChange={setEndDate}
              onExport={() => window.print()}
            />
          )}
          {activePage === "Orders" && <OrdersPage orders={recentOrders} searchTerm={searchTerm} />}
          {activePage === "Products" && <ProductsPage orders={salesData} searchTerm={searchTerm} />}
          {activePage === "Customers" && <CustomersPage orders={salesData} searchTerm={searchTerm} />}
          {activePage === "Settings" && <SettingsPage />}
          <footer className="dashboard-footer">
            © 2026 SalesFlow. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
