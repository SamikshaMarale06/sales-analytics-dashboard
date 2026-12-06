import { useState } from "react";
import {
  ChartNoAxesCombined,
  CircleHelp,
  LayoutDashboard,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

const navigation = [
  { name: "Overview", path: "/overview", icon: LayoutDashboard },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "Orders", path: "/orders", icon: ShoppingCart },
  { name: "Products", path: "/products", icon: Package },
  { name: "Customers", path: "/customers", icon: Users },
  { name: "Settings", path: "/settings", icon: Settings },
];

const Sidebar = ({ pathname = "/overview", onNavigate = () => {} }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigation = (event, path) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;
    event.preventDefault();
    onNavigate(path);
    setMobileOpen(false);
  };

  const content = (
    <div className="sidebar-content flex flex-col h-full min-h-0">
      <a
        className="sidebar-brand flex items-center gap-3 px-6 pt-7 pb-8 shrink-0"
        href="/overview"
        onClick={(event) => handleNavigation(event, "/overview")}
      >
        <div className="brand-mark"><TrendingUp size={22} strokeWidth={3} /></div>
        <span className="text-xl font-bold tracking-tight text-slate-800">
          Sales<span className="text-blue-600">Flow</span>
        </span>
      </a>

      <div className="sidebar-menu px-5 shrink-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mb-3">
          Menu
        </p>
        <nav className="space-y-1" aria-label="Main navigation">
          {navigation.map(({ name, path, icon: Icon }) => {
            const active = pathname === path;
            return (
              <a
                key={path}
                href={path}
                aria-current={active ? "page" : undefined}
                onClick={(event) => handleNavigation(event, path)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                    : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"
                }`}
              >
                <Icon size={19} strokeWidth={1.8} />
                {name}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-support px-5 mt-8 shrink-0">
        <div className="border-t border-slate-100 pt-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mb-3">
            Support
          </p>
          <a
            href="#support"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-blue-600"
          >
            <CircleHelp size={19} strokeWidth={1.8} />
            Help
          </a>
        </div>
      </div>

    </div>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="mobile-menu-trigger lg:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-2.5 rounded-xl shadow-md"
        aria-label="Open sidebar"
        aria-expanded={mobileOpen}
      >
        <Menu size={20} />
      </button>

      <aside className="sidebar-desktop hidden lg:flex w-[212px] shrink-0 h-screen sticky top-0 bg-white border-r border-slate-100 flex-col overflow-y-auto">
        {content}
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] flex">
          <aside className="w-[280px] max-w-[85vw] h-screen bg-white flex flex-col overflow-y-auto shadow-xl">
            <div className="flex justify-end p-3 shrink-0">
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Close sidebar"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 min-h-0">{content}</div>
          </aside>
          <button
            onClick={() => setMobileOpen(false)}
            className="flex-1 bg-black/40"
            aria-label="Close sidebar"
          />
        </div>
      )}
    </>
  );
};

export default Sidebar;
