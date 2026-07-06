import { useEffect, useState } from "react";
import api from "../../services/api";
import { SkeletonLine } from "../../components/desktop/Skeleton";

export default function ProfileDesktop() {
  const [profile, setProfile] = useState(null);
  const [digital, setDigital] = useState(null);

  useEffect(() => {
    Promise.all([api.get("/users/profile"), api.get("/digital-id/me").catch(() => null)])
      .then(([p, d]) => {
        setProfile(p.data);
        if (d) setDigital(d.data);
      })
      .catch(() => {});
  }, []);

  if (!profile) {
    return (
      <div className="space-y-3 max-w-2xl">
        <SkeletonLine className="h-10 w-64" />
        <SkeletonLine className="h-32 w-full" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profile</h1>
        <div className="glass rounded-2xl border border-white/10 p-6 space-y-2">
          <p>
            <span className="text-slate-500">Name</span>{" "}
            <span className="font-medium text-slate-900 dark:text-white">{profile.name}</span>
          </p>
          <p>
            <span className="text-slate-500">Email</span>{" "}
            <span className="font-medium text-slate-900 dark:text-white">{profile.email}</span>
          </p>
          <p>
            <span className="text-slate-500">Phone</span>{" "}
            <span className="font-medium text-slate-900 dark:text-white">{profile.phone}</span>
          </p>
          <p>
            <span className="text-slate-500">Role</span>{" "}
            <span className="font-medium capitalize text-slate-900 dark:text-white">{profile.role}</span>
          </p>
          <div className="pt-4">
            <p className="text-sm text-slate-500 mb-2">Emergency contacts</p>
            <ul className="space-y-1">
              {(profile.emergencyContacts || []).map((c, i) => (
                <li key={i} className="text-sm text-slate-800 dark:text-slate-200">
                  {c.name} — {c.phone}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-4">
        <div className="glass rounded-2xl border border-white/10 p-6">
          <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Digital ID (simulated)</p>
          {digital ? (
            <>
              <p className="text-xs break-all text-slate-500">{digital.hash}</p>
              {digital.qrCode ? <img src={digital.qrCode} alt="QR" className="mt-4 w-40 rounded-lg border border-white/10" /> : null}
            </>
          ) : (
            <p className="text-sm text-slate-500">No digital ID</p>
          )}
        </div>
      </div>
    </div>
  );
}
