import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiActivity, FiCheckCircle, FiAlertOctagon } from "react-icons/fi";
import api from "../../services/api";
import StatCard from "../../components/desktop/StatCard";
import { SkeletonCard } from "../../components/desktop/Skeleton";
import { useAuth } from "../../context/AuthContext";

export default function DashboardHome() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [risk, setRisk] = useState({ riskScore: 0, status: "Safe" });
  const [stats, setStats] = useState({ incidents: 0, sosActive: 0, resolved: 0, totalUsers: 0 });

  useEffect(() => {
    if (user?.role === "admin") {
      Promise.all([api.get("/admin/analytics"), api.get("/admin/snapshot")])
        .then(([an, sn]) => {
          setStats({
            incidents: an.data.totalIncidents,
            sosActive: an.data.sosTrends.active,
            resolved: an.data.resolvedVsPending.resolved,
            totalUsers: sn.data.users?.length ?? 0
          });
          setLoading(false);
        })
        .catch(() => setLoading(false));
      return;
    }

    const watch = navigator.geolocation.watchPosition(
      async (p) => {
        const payload = {
          lat: p.coords.latitude,
          lng: p.coords.longitude,
          speed: p.coords.speed ?? Math.random() * 12,
          noMovement: Math.random() > 0.85
        };
        try {
          const { data } = await api.post("/location", payload);
          setRisk(data);
        } catch {
          /* ignore */
        }
      },
      () => setLoading(false),
      { enableHighAccuracy: true }
    );

    Promise.all([api.get("/incidents"), api.get("/sos")])
      .then(([inc, sos]) => {
        const pending = inc.data.filter((i) => i.status === "Pending" || i.status === "Under Review").length;
        const resolved = inc.data.filter((i) => i.status === "Resolved").length;
        const activeSos = sos.data.filter((s) => ["Active", "In Progress", "active"].includes(s.status)).length;
        setStats({ incidents: pending, sosActive: activeSos, resolved, totalUsers: 0 });
        setLoading(false);
      })
      .catch(() => setLoading(false));

    return () => navigator.geolocation.clearWatch(watch);
  }, [user?.role]);

  if (loading) {
    return (
      <div className="grid grid-cols-12 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="col-span-12 md:col-span-6 xl:col-span-3">
            <SkeletonCard />
          </div>
        ))}
      </div>
    );
  }

  if (user?.role === "admin") {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Operations Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Real-time safety monitoring overview</p>
        </div>
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-6 xl:col-span-3">
            <StatCard title="Total Users" value={stats.totalUsers} icon={FiActivity} tone="cyan" trend="+ registered tourists" />
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-3">
            <StatCard title="Total Incidents" value={stats.incidents} icon={FiAlertOctagon} tone="rose" />
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-3">
            <StatCard title="Active SOS" value={stats.sosActive} icon={FiAlertOctagon} tone="rose" />
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-3">
            <StatCard title="Resolved Cases" value={stats.resolved} icon={FiCheckCircle} tone="emerald" />
          </div>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/incidents" className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-lg">
            Manage incidents
          </Link>
          <Link to="/admin/sos" className="rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-slate-800 dark:text-white">
            SOS alerts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, {user?.name}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Your safety overview</p>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <StatCard title="Safety Status" value={risk.status} icon={FiActivity} tone={risk.status === "Risk" ? "rose" : "emerald"} />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <StatCard title="Risk Score" value={risk.riskScore} subtitle="0–100 AI simulation" icon={FiActivity} tone="cyan" />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <StatCard title="Open Incidents" value={stats.incidents} icon={FiAlertOctagon} tone="violet" />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <StatCard title="Active SOS" value={stats.sosActive} icon={FiAlertOctagon} tone="rose" />
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6">
          <StatCard title="Resolved Cases" value={stats.resolved} icon={FiCheckCircle} tone="emerald" />
        </div>
      </div>
    </div>
  );
}
