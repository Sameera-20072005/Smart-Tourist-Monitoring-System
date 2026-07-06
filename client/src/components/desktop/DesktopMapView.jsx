import { useMemo, useState } from "react";
import { Circle, MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const zones = [
  { id: "z1", name: "Unsafe zone A", lat: 28.6139, lng: 77.209, radius: 900, color: "red" },
  { id: "z2", name: "Caution zone B", lat: 28.621, lng: 77.215, radius: 700, color: "orange" }
];

export default function DesktopMapView({ position, services = [], sosMarkers = [], incidentMarkers = [] }) {
  const [showSos, setShowSos] = useState(true);
  const [showInc, setShowInc] = useState(true);
  const [showZones, setShowZones] = useState(true);

  const center = useMemo(() => [position.lat, position.lng], [position.lat, position.lng]);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2 text-xs">
        <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5">
          <input type="checkbox" checked={showSos} onChange={(e) => setShowSos(e.target.checked)} /> SOS (red)
        </label>
        <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5">
          <input type="checkbox" checked={showInc} onChange={(e) => setShowInc(e.target.checked)} /> Incidents (yellow)
        </label>
        <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5">
          <input type="checkbox" checked={showZones} onChange={(e) => setShowZones(e.target.checked)} /> Geo-fences
        </label>
      </div>
      <div className="overflow-hidden rounded-2xl border border-white/10 shadow-xl">
        <MapContainer center={center} zoom={13} style={{ height: "420px" }} className="z-0">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap" />
          <Marker position={center}>
            <Popup>You</Popup>
          </Marker>
          {showZones &&
            zones.map((z) => (
              <Circle key={z.id} center={[z.lat, z.lng]} radius={z.radius} pathOptions={{ color: z.color, fillOpacity: 0.06 }}>
                <Popup>{z.name}</Popup>
              </Circle>
            ))}
          {services.map((s) => (
            <Circle key={s.id} center={[s.lat, s.lng]} radius={90} pathOptions={{ color: "#22d3ee", fillOpacity: 0.12 }}>
              <Popup>{s.name || s.type}</Popup>
            </Circle>
          ))}
          {showSos &&
            sosMarkers.map((s) => (
              <Circle
                key={s._id}
                center={[s.location?.lat ?? 0, s.location?.lng ?? 0]}
                radius={120}
                pathOptions={{ color: "#ef4444", fillOpacity: 0.25 }}
              >
                <Popup>
                  SOS · {s.userName || "User"} · {s.status}
                </Popup>
              </Circle>
            ))}
          {showInc &&
            incidentMarkers.map((i) => (
              <Circle
                key={i._id}
                center={[i.location?.lat ?? 0, i.location?.lng ?? 0]}
                radius={100}
                pathOptions={{ color: "#eab308", fillOpacity: 0.22 }}
              >
                <Popup>
                  {i.type} · {i.status}
                </Popup>
              </Circle>
            ))}
        </MapContainer>
      </div>
      <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-red-500" /> SOS
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-amber-400" /> Incident
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-cyan-400" /> Services
        </span>
      </div>
    </div>
  );
}
