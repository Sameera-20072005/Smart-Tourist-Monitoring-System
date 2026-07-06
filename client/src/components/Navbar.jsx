import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, theme, setTheme } = useAuth();

  return (
    <header className="glass px-4 py-3 flex items-center justify-between sticky top-0 z-30">
      <div>
        <p className="text-xs text-slate-400">Hi, {user?.name || "Tourist"}</p>
        <p className="font-semibold text-cyan-300 text-sm">Smart Safety</p>
      </div>
      <div className="flex items-center gap-2">
        <button className="px-2 py-1 text-xs rounded bg-indigo-600" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? "Light" : "Dark"}
        </button>
        {user?.role === "admin" ? <Link to="/admin" className="px-2 py-1 text-xs rounded bg-violet-600">Admin</Link> : null}
        <button className="px-2 py-1 text-xs rounded bg-rose-600" onClick={logout}>Logout</button>
      </div>
    </header>
  );
}
