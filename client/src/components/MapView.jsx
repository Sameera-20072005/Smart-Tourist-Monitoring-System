import { Circle, MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const unsafeZones = [
  { id: "z1", name: "High Theft Zone", lat: 28.6139, lng: 77.209, radius: 900 },
  { id: "z2", name: "Night Caution Zone", lat: 28.621, lng: 77.215, radius: 700 }
];

export default function MapView({ position, services = [], sosPoints = [], incidents = [] }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-700">
      <MapContainer center={[position.lat, position.lng]} zoom={13} style={{ height: "300px" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[position.lat, position.lng]}>
          <Popup>Your location</Popup>
        </Marker>
        {unsafeZones.map((z) => (
          <Circle key={z.id} center={[z.lat, z.lng]} radius={z.radius} pathOptions={{ color: "red", fillOpacity: 0.08 }}>
            <Popup>{z.name}</Popup>
          </Circle>
        ))}
        {services.map((s) => (
          <Circle key={s.id} center={[s.lat, s.lng]} radius={90} pathOptions={{ color: "#22d3ee", fillOpacity: 0.15 }}>
            <Popup>{s.name || s.type}</Popup>
          </Circle>
        ))}
        {sosPoints.map((s) => (
          <Circle key={s._id} center={[s.location?.lat || 0, s.location?.lng || 0]} radius={100} pathOptions={{ color: "#ef4444", fillOpacity: 0.2 }} />
        ))}
        {incidents.map((i) => (
          <Circle key={i._id} center={[i.location?.lat || 0, i.location?.lng || 0]} radius={80} pathOptions={{ color: "#eab308", fillOpacity: 0.2 }} />
        ))}
      </MapContainer>
    </div>
  );
}
