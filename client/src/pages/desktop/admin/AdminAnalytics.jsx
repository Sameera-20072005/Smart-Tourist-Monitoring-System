import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import api from "../../../services/api";
import { SkeletonCard } from "../../../components/desktop/Skeleton";

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/analytics")
      .then((r) => setAnalytics(r.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !analytics) {
    return (
      <div className="grid grid-cols-12 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="col-span-12 md:col-span-4">
            <SkeletonCard />
          </div>
        ))}
      </div>
    );
  }

  const barData = [
    { name: "Resolved", value: analytics.resolvedVsPending.resolved },
    { name: "Pending", value: analytics.resolvedVsPending.pending }
  ];

  const pieData = [
    { name: "Active SOS", value: analytics.sosTrends.active },
    { name: "Other SOS", value: Math.max(0, analytics.sosTrends.total - analytics.sosTrends.active) }
  ];

  const COLORS = ["#22d3ee", "#a78bfa", "#34d399", "#fb7185"];

  const lineData = [
    { t: "W1", incidents: analytics.totalIncidents * 0.2, sos: analytics.sosTrends.total * 0.15 },
    { t: "W2", incidents: analytics.totalIncidents * 0.35, sos: analytics.sosTrends.total * 0.4 },
    { t: "W3", incidents: analytics.totalIncidents * 0.55, sos: analytics.sosTrends.total * 0.6 },
    { t: "W4", incidents: analytics.totalIncidents, sos: analytics.sosTrends.total }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Aggregated platform metrics (demo trend simulation)</p>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-4 glass rounded-2xl border border-white/10 p-4">
          <h3 className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">Incidents: resolved vs pending</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: 12 }} />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {barData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 glass rounded-2xl border border-white/10 p-4">
          <h3 className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">SOS distribution</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 glass rounded-2xl border border-white/10 p-4">
          <h3 className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">Activity trend (simulated)</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="t" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: 12 }} />
                <Legend />
                <Line type="monotone" dataKey="incidents" stroke="#22d3ee" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="sos" stroke="#a78bfa" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
