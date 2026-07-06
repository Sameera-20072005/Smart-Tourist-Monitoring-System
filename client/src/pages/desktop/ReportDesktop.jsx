import { useState } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";

export default function ReportDesktop() {
  const [type, setType] = useState("accident");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const pos = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
          () => resolve({ lat: 28.61, lng: 77.2 })
        );
      });
      await api.post("/incidents", { type, description, imageUrl, ...pos });
      toast.success("Incident reported — status Pending");
      setDescription("");
      setImageUrl("");
    } catch {
      toast.error("Failed to submit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Report Incident</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Submit details; admins are notified in real time</p>
      </div>
      <form onSubmit={submit} className="glass space-y-4 rounded-2xl border border-white/10 p-6 shadow-xl">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">Type</label>
          <select
            className="w-full rounded-xl border border-white/10 bg-white/60 px-3 py-2 text-slate-900 dark:bg-slate-900/60 dark:text-white"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="accident">Accident</option>
            <option value="crime">Crime</option>
            <option value="medical">Medical</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">Description</label>
          <textarea
            required
            rows={5}
            className="w-full rounded-xl border border-white/10 bg-white/60 px-3 py-2 text-slate-900 dark:bg-slate-900/60 dark:text-white"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">Image URL (optional)</label>
          <input
            className="w-full rounded-xl border border-white/10 bg-white/60 px-3 py-2 text-slate-900 dark:bg-slate-900/60 dark:text-white"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 py-3 font-semibold text-white shadow-lg disabled:opacity-50"
        >
          {loading ? "Submitting…" : "Submit report"}
        </button>
      </form>
    </div>
  );
}
