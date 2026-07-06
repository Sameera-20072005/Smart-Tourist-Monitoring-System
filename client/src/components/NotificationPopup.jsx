export default function NotificationPopup({ notifications = [] }) {
  if (!notifications.length) return null;
  return (
    <div className="glass rounded-2xl p-3 space-y-2 max-h-40 overflow-auto">
      <p className="text-xs text-slate-400">Notifications</p>
      {notifications.slice(0, 4).map((n) => (
        <div key={n._id || n.id} className="bg-slate-800/60 rounded-lg p-2">
          <p className="text-xs">{n.message}</p>
          <p className="text-[10px] text-slate-400">{new Date(n.createdAt || Date.now()).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
