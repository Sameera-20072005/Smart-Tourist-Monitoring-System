import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function StatCard({ title, value, subtitle, icon: Icon, trend, tone = "cyan" }) {
  const [display, setDisplay] = useState(0);
  const num = typeof value === "number" ? value : null;

  useEffect(() => {
    if (num === null) return;
    let raf;
    const duration = 600;
    const start = performance.now();
    const from = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(from + (num - from) * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [num]);

  const toneRing =
    tone === "emerald"
      ? "from-emerald-500/20 to-cyan-500/10"
      : tone === "violet"
        ? "from-violet-500/20 to-fuchsia-500/10"
        : tone === "rose"
          ? "from-rose-500/20 to-orange-500/10"
          : "from-cyan-500/20 to-blue-500/10";

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`relative overflow-hidden rounded-2xl border border-white/10 dark:border-slate-700 bg-gradient-to-br ${toneRing} p-5 shadow-lg backdrop-blur-md`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {num !== null ? display : value}
          </p>
          {subtitle ? <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p> : null}
          {trend ? <p className="mt-2 text-xs text-emerald-400">{trend}</p> : null}
        </div>
        {Icon ? (
          <div className="rounded-xl bg-white/10 p-2 text-cyan-400">
            <Icon size={22} />
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
