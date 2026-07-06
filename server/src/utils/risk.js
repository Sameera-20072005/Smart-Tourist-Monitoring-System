export const UNSAFE_ZONES = [
  { name: "High Theft Zone", lat: 28.6139, lng: 77.209, radius: 900 },
  { name: "Night Caution Zone", lat: 28.621, lng: 77.215, radius: 700 }
];

function inRadius(aLat, aLng, bLat, bLng, radiusMeters) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371000;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  const d = 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  return d <= radiusMeters;
}

export function evaluateRisk({ speed = 0, hour = 12, noMovement = false, lat, lng }) {
  let riskScore = 15;
  const reasons = [];
  if (speed > 18) {
    riskScore += 35;
    reasons.push("abnormal_speed");
  }
  if (speed < 1 && noMovement) {
    riskScore += 25;
    reasons.push("no_movement");
  }
  if (hour >= 22 || hour <= 4) {
    riskScore += 20;
    reasons.push("night_time_risk");
  }
  const hitZone = UNSAFE_ZONES.find((z) => inRadius(lat, lng, z.lat, z.lng, z.radius));
  if (hitZone) {
    riskScore += 30;
    reasons.push(`inside_${hitZone.name.replaceAll(" ", "_").toLowerCase()}`);
  }
  riskScore = Math.max(0, Math.min(100, riskScore));
  return { riskScore, reasons, status: riskScore > 70 ? "Risk" : "Safe" };
}
