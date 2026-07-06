import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../../services/api";
import DataTable from "../../../components/desktop/DataTable";

export default function AdminSOS() {
  const [rows, setRows] = useState([]);

  const load = () => api.get("/sos").then((r) => setRows(r.data));

  useEffect(() => {
    load();
    const t = setInterval(load, 15000);
    return () => clearInterval(t);
  }, []);

  const update = async (id, status) => {
    try {
      await api.put(`/sos/${id}`, { status });
      toast.success(`SOS → ${status}`);
      load();
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">SOS alerts</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Real-time emergency queue</p>
      </div>
      <DataTable
        columns={[
          { key: "userName", label: "Name", sortable: true },
          { key: "phone", label: "Phone", sortable: false },
          {
            key: "location",
            label: "Location",
            sortable: false,
            render: (r) => `${r.location?.lat?.toFixed?.(4) ?? "—"}, ${r.location?.lng?.toFixed?.(4) ?? "—"}`
          },
          {
            key: "emergencyContacts",
            label: "Emergency contacts",
            sortable: false,
            render: (r) =>
              (r.emergencyContacts || [])
                .map((c) => (typeof c === "object" && c?.name ? `${c.name}: ${c.phone}` : String(c)))
                .join(" · ") || "—"
          },
          {
            key: "time",
            label: "Time",
            sortable: true,
            render: (r) => new Date(r.time || r.createdAt).toLocaleString()
          },
          { key: "status", label: "Status", sortable: true },
          { key: "priority", label: "Priority", sortable: true },
          {
            key: "_id",
            label: "Actions",
            sortable: false,
            render: (r) => (
              <div className="flex flex-wrap gap-1">
                {["Active", "In Progress", "Resolved"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className="rounded-lg bg-rose-600/30 px-2 py-0.5 text-[10px] hover:bg-rose-600/50"
                    onClick={() => update(r._id, st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            )
          }
        ]}
        rows={rows}
        searchKeys={["userName", "phone", "status"]}
        pageSize={8}
      />
    </div>
  );
}
