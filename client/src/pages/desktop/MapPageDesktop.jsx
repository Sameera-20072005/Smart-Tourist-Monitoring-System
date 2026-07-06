import { useEffect, useState } from "react";
import api from "../../services/api";
import DesktopMapView from "../../components/desktop/DesktopMapView";

export default function MapPageDesktop() {
  const [pos, setPos] = useState({ lat: 28.6139, lng: 77.209 });
  const [services, setServices] = useState([]);
  const [sos, setSos] = useState([]);
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (p) => setPos({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => {}
    );
  }, []);

  useEffect(() => {
    api.get(`/map/nearby?lat=${pos.lat}&lng=${pos.lng}`).then((r) => setServices(r.data)).catch(() => {});
  }, [pos]);

  useEffect(() => {
    Promise.all([api.get("/sos"), api.get("/incidents")])
      .then(([s, i]) => {
        setSos(s.data);
        setIncidents(i.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Live Map</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Geo-fencing, services, SOS and incidents</p>
      </div>
      <DesktopMapView position={pos} services={services} sosMarkers={sos} incidentMarkers={incidents} />
    </div>
  );
}
