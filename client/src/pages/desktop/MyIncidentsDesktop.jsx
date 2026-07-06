import { useEffect, useState } from "react";
import api from "../../services/api";
import DataTable from "../../components/desktop/DataTable";
import { SkeletonLine } from "../../components/desktop/Skeleton";

export default function MyIncidentsDesktop() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/incidents")
      .then((r) => setRows(r.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-2">
        <SkeletonLine className="h-8 w-48" />
        <SkeletonLine className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Incidents</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Track status of your reports</p>
      </div>
      <DataTable
        columns={[
          { key: "type", label: "Type", sortable: true },
          { key: "status", label: "Status", sortable: true },
          { key: "priority", label: "Priority", sortable: true },
          { key: "description", label: "Description", sortable: false },
          {
            key: "createdAt",
            label: "Date",
            sortable: true,
            render: (r) => new Date(r.createdAt).toLocaleString()
          }
        ]}
        rows={rows}
        searchKeys={["type", "description", "status"]}
        statusKey="status"
      />
    </div>
  );
}
