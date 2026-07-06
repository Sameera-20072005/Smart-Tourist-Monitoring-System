import { useState } from "react";
import { Link } from "react-router-dom";
import { FiBell, FiMoon, FiSearch, FiSun, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

export default function TopNavbar({ notificationCount = 0, onOpenNotifications }) {
  const { user, theme, setTheme, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-white/10 bg-white/50 px-4 backdrop-blur-xl dark:bg-slate-950/70">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="hidden sm:block text-lg font-semibold text-slate-900 dark:text-white">Smart Tourist Safety</div>
        <div className="relative max-w-md flex-1">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Global search (filter tables on page)..."
            className="w-full rounded-xl border border-white/10 bg-white/60 py-2 pl-10 pr-3 text-sm text-slate-900 outline-none ring-cyan-500/0 transition-shadow focus:ring-2 dark:bg-slate-900/60 dark:text-white"
            aria-label="Global search"
            readOnly
            onFocus={(e) => e.target.blur()}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="relative rounded-xl p-2 text-slate-600 hover:bg-white/50 dark:text-slate-300 dark:hover:bg-white/10"
          onClick={onOpenNotifications}
          aria-label="Notifications"
        >
          <FiBell className="text-xl" />
          {notificationCount > 0 ? (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
              {notificationCount > 99 ? "99+" : notificationCount}
            </span>
          ) : null}
        </button>
        <button
          type="button"
          className="rounded-xl p-2 text-slate-600 hover:bg-white/50 dark:text-slate-300 dark:hover:bg-white/10"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
        </button>
        <div className="relative">
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/40 px-2 py-1.5 dark:bg-slate-900/60"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-haspopup="true"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 text-sm font-bold text-white">
              {(user?.name || "?")[0]}
            </div>
            <span className="hidden text-sm font-medium text-slate-800 dark:text-slate-100 md:inline max-w-[120px] truncate">
              {user?.name}
            </span>
            <FiUser className="text-slate-400" />
          </button>
          {open ? (
            <div className="absolute right-0 mt-2 w-48 rounded-xl border border-white/10 bg-white/95 py-1 shadow-xl backdrop-blur dark:bg-slate-900">
              <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => setOpen(false)}>
                Profile
              </Link>
              <button type="button" className="w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => { setOpen(false); logout(); }}>
                Log out
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
