export default function DashboardCard({ title, value, subtitle, tone = "cyan" }) {
  const toneClass =
    tone === "red"
      ? "text-red-300"
      : tone === "green"
        ? "text-emerald-300"
        : tone === "purple"
          ? "text-violet-300"
          : "text-cyan-300";

  return (
    <div className="glass rounded-2xl p-4 shadow-lg">
      <p className="text-xs text-slate-300">{title}</p>
      <p className={`text-2xl font-bold ${toneClass}`}>{value}</p>
      {subtitle ? <p className="text-xs text-slate-400 mt-1">{subtitle}</p> : null}
    </div>
  );
}
