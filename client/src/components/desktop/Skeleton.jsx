export function SkeletonLine({ className = "" }) {
  return <div className={`animate-pulse rounded bg-slate-200/30 dark:bg-slate-700/50 h-4 ${className}`} />;
}

export function SkeletonCard() {
  return (
    <div className="glass rounded-2xl p-4 space-y-3">
      <SkeletonLine className="w-1/3" />
      <SkeletonLine className="w-2/3 h-8" />
      <SkeletonLine className="w-full" />
    </div>
  );
}
