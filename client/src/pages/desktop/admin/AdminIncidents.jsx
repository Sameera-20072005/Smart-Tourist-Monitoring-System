import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../../services/api";
import DataTable from "../../../components/desktop/DataTable";

export default function AdminIncidents() {
  const [rows, setRows] = useState([]);

  const load = () => api.get("/incidents").then((r) => setRows(r.data));

  useEffect(() => {
    load();
  }, []);

  const update = async (id, status) => {
    try {
      await api.put(`/incidents/${id}`, { status, notes: `Updated to ${status}` });
      toast.success("Incident updated");
      load();
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Manage incidents</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Filter, sort, and update workflow</p>
      </div>
      <DataTable
        columns={[
          {
            key: "userId",
            label: "User",
            sortable: false,
            render: (r) => (typeof r.userId === "object" && r.userId?.name ? r.userId.name : "—")
          },
          { key: "type", label: "Type", sortable: true },
          { key: "status", label: "Status", sortable: true },
          { key: "priority", label: "Priority", sortable: true },
          {
            key: "createdAt",
            label: "Date",
            sortable: true,
            render: (r) => new Date(r.createdAt).toLocaleString()
          },
          {
            key: "_id",
            label: "Actions",
            sortable: false,
            render: (r) => (
              <div className="flex flex-wrap gap-1">
                {["Pending", "Under Review", "Resolved", "Rejected"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className="rounded-lg bg-white/10 px-2 py-0.5 text-[10px] hover:bg-cyan-600/40"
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
        searchKeys={["type", "description", "status"]}
        pageSize={10}
      />
    </div>
  );
}
