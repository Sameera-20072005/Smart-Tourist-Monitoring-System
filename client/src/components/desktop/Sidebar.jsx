import { NavLink } from "react-router-dom";
import {
  FiAlertTriangle,
  FiBarChart2,
  FiBell,
  FiChevronLeft,
  FiChevronRight,
  FiLayout,
  FiMap,
  FiShield,
  FiUser
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { useUi } from "../../context/UiContext";

const touristLinks = [
  { to: "/dashboard", label: "Dashboard", icon: FiLayout },
  { to: "/map", label: "Live Map", icon: FiMap },
  { to: "/report", label: "Report Incident", icon: FiAlertTriangle },
  { to: "/incidents", label: "My Incidents", icon: FiShield },
  { to: "/notifications", label: "Notifications", icon: FiBell },
  { to: "/profile", label: "Profile", icon: FiUser }
];

const adminLinks = [
  { to: "/dashboard", label: "Dashboard", icon: FiLayout },
  { to: "/map", label: "Live Map", icon: FiMap },
  { to: "/admin/incidents", label: "Manage Incidents", icon: FiShield },
  { to: "/admin/sos", label: "SOS Alerts", icon: FiAlertTriangle },
  { to: "/admin/analytics", label: "Analytics", icon: FiBarChart2 },
  { to: "/notifications", label: "Notifications", icon: FiBell },
  { to: "/profile", label: "Profile", icon: FiUser }
];

export default function Sidebar() {
  const { user } = useAuth();
  const { sidebarCollapsed: collapsed, setSidebarCollapsed: setCollapsed } = useUi();

  const links = user?.role === "admin" ? adminLinks : touristLinks;

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-white/10 bg-white/40 backdrop-blur-xl transition-[width] duration-300 dark:bg-slate-950/80 ${
        collapsed ? "w-[72px]" : "w-64"
      }`}
    >
      <div className="flex items-center justify-between gap-2 p-4">
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-bold bg-gradient-to-r from-cyan-500 via-violet-500 to-emerald-400 bg-clip-text text-transparent">
              Tourist Safety
            </p>
            <p className="text-[10px] text-slate-500">Command Center</p>
          </div>
        )}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="rounded-lg p-2 text-slate-500 hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
        >
          {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
        </button>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-2 pb-4">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-cyan-700 dark:text-cyan-300 shadow-inner ring-1 ring-cyan-500/30"
                  : "text-slate-600 hover:bg-white/40 dark:text-slate-400 dark:hover:bg-white/5"
              }`
            }
          >
            <Icon className="shrink-0 text-lg opacity-90" aria-hidden />
            {!collapsed ? <span>{label}</span> : null}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
