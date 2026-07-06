import { useEffect, useState } from "react";
import { FiAlertTriangle, FiInfo } from "react-icons/fi";
import api from "../../services/api";

const catIcon = (type) => {
  if (type === "sos" || type === "danger") return FiAlertTriangle;
  if (type === "incident") return FiAlertTriangle;
  return FiInfo;
};

export default function NotificationsPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    api.get("/notifications").then((r) => setItems(r.data));
  }, []);

  const filtered = items.filter((n) => {
    if (filter === "all") return true;
    if (filter === "sos") return n.type === "sos" || n.type === "danger";
    if (filter === "incident") return n.type === "incident";
    return n.type !== "sos" && n.type !== "danger" && n.type !== "incident";
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Notifications</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">SOS, incidents, and system messages</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {[
          { key: "all", label: "All" },
          { key: "sos", label: "SOS" },
          { key: "incident", label: "Incident" },
          { key: "system", label: "System" }
        ].map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              filter === key ? "bg-cyan-600 text-white" : "bg-white/10 text-slate-600 hover:bg-white/20 dark:text-slate-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <p className="text-slate-500">No notifications</p>
        ) : (
          filtered.map((n) => {
            const Icon = catIcon(n.type);
            return (
              <div
                key={n._id}
                className="flex gap-3 rounded-2xl border border-white/10 bg-white/40 p-4 backdrop-blur dark:bg-slate-900/40"
              >
                <div className="mt-0.5 text-cyan-500">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{n.message}</p>
                  <p className="text-xs text-slate-500">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
