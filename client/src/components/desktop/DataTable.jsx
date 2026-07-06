import { useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiSearch } from "react-icons/fi";

const statusColors = {
  Pending: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  "Under Review": "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Resolved: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  Rejected: "bg-red-500/20 text-red-300 border-red-500/30",
  Active: "bg-amber-500/20 text-amber-300",
  "In Progress": "bg-blue-500/20 text-blue-300",
  active: "bg-amber-500/20 text-amber-300"
};

export default function DataTable({
  columns,
  rows,
  pageSize = 8,
  searchKeys = [],
  statusKey = "status",
  emptyMessage = "No records"
}) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(0);
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    let list = rows || [];
    if (q.trim() && searchKeys.length) {
      const lower = q.toLowerCase();
      list = list.filter((r) =>
        searchKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(lower))
      );
    }
    if (sortKey) {
      list = [...list].sort((a, b) => {
        const va = a[sortKey];
        const vb = b[sortKey];
        if (va === vb) return 0;
        const cmp = va < vb ? -1 : 1;
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return list;
  }, [rows, q, sortKey, sortDir, searchKeys]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = filtered.slice(page * pageSize, page * pageSize + pageSize);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <div className="glass rounded-2xl border border-white/10 dark:border-slate-700 overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-4 py-3">
        <div className="relative flex-1 min-w-[200px]">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search..."
            className="w-full rounded-xl bg-white/5 dark:bg-slate-900/50 pl-10 pr-3 py-2 text-sm text-slate-900 dark:text-white outline-none ring-1 ring-white/10 focus:ring-cyan-500/50"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(0);
            }}
            aria-label="Search table"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase text-slate-500 dark:text-slate-400">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 font-medium">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 hover:text-cyan-400 transition-colors"
                    onClick={() => col.sortable !== false && toggleSort(col.key)}
                  >
                    {col.label}
                    {sortKey === col.key ? <span className="text-[10px]">{sortDir === "asc" ? "▲" : "▼"}</span> : null}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-slate-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              pageRows.map((row, i) => (
                <tr key={row._id || i} className="hover:bg-white/5 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3 text-slate-800 dark:text-slate-200">
                      {col.render
                        ? col.render(row)
                        : col.key === statusKey && statusColors[row[statusKey]] ? (
                            <span
                              className={`inline-flex rounded-full border px-2 py-0.5 text-xs ${statusColors[row[statusKey]] || "bg-slate-500/20"}`}
                            >
                              {String(row[col.key])}
                            </span>
                          ) : (
                            String(row[col.key] ?? "—")
                          )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-xs text-slate-500">
        <span>
          Page {page + 1} of {pages} · {filtered.length} rows
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            className="rounded-lg p-2 hover:bg-white/10 disabled:opacity-40"
            disabled={page <= 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            aria-label="Previous page"
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            className="rounded-lg p-2 hover:bg-white/10 disabled:opacity-40"
            disabled={page >= pages - 1}
            onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
            aria-label="Next page"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
