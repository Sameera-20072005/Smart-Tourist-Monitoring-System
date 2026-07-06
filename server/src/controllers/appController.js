import axios from "axios";
import {
  ActivityLog,
  DigitalID,
  Incident,
  Location,
  Notification,
  SOS
} from "../models/Entities.js";
import User from "../models/User.js";
import { evaluateRisk } from "../utils/risk.js";

function aiPriority(riskScore) {
  if (riskScore > 75) return "High";
  if (riskScore > 45) return "Medium";
  return "Low";
}

export async function updateLocation(req, res) {
  const { lat, lng, speed = 0, noMovement = false, heartRate = 78, stressLevel = 30 } = req.body;
  await Location.create({ userId: req.user.userId, lat, lng });
  const risk = evaluateRisk({ lat, lng, speed, noMovement, hour: new Date().getHours() });
  await Notification.create({
    type: risk.riskScore > 70 ? "danger" : "info",
    message: `Risk score ${risk.riskScore} (${risk.reasons.join(", ") || "normal"})`,
    userId: req.user.userId
  });
  await Notification.create({
    type: "health",
    message: `HR ${heartRate}, stress ${stressLevel}`,
    userId: req.user.userId
  });
  await ActivityLog.create({
    action: "LOCATION_UPDATED",
    details: `lat:${lat}, lng:${lng}, risk:${risk.riskScore}`,
    actorId: req.user.userId
  });
  req.io.to("admin").emit("risk-alert", { userId: req.user.userId, ...risk, lat, lng, ts: Date.now() });
  res.json(risk);
}

export async function triggerSOS(req, res) {
  const { lat, lng } = req.body;
  const user = await User.findById(req.user.userId).select("name phone emergencyContacts");
  const risk = evaluateRisk({
    lat,
    lng,
    speed: Number(req.body.speed || 0),
    noMovement: Boolean(req.body.noMovement),
    hour: new Date().getHours()
  });
  const sos = await SOS.create({
    userId: req.user.userId,
    userName: user?.name,
    phone: user?.phone,
    location: { lat, lng },
    emergencyContacts: user?.emergencyContacts || [],
    status: "Active",
    priority: aiPriority(risk.riskScore)
  });
  await Notification.create({ type: "sos", message: "SOS triggered", userId: req.user.userId });
  await ActivityLog.create({
    action: "SOS_TRIGGERED",
    details: `priority:${sos.priority}, lat:${lat}, lng:${lng}`,
    actorId: req.user.userId
  });
  const sosPayload = {
    id: sos._id,
    userId: req.user.userId,
    userName: user?.name,
    phone: user?.phone,
    emergencyContacts: user?.emergencyContacts || [],
    lat,
    lng,
    status: sos.status,
    priority: sos.priority,
    time: sos.time
  };
  req.io.to("admin").emit("newSOS", { ...sosPayload, category: "SOS" });
  req.io.to("admin").emit("sos-alert", sosPayload);
  req.io.to("admin").emit("notification", {
    category: "SOS",
    type: "sos",
    message: `SOS from ${user?.name || "tourist"}`,
    userId: req.user.userId,
    data: sosPayload
  });
  res.json({ ok: true, sos });
}

export async function reportIncident(req, res) {
  const { type, description, lat, lng, imageUrl } = req.body;
  const risk = evaluateRisk({
    lat,
    lng,
    speed: Number(req.body.speed || 0),
    noMovement: Boolean(req.body.noMovement),
    hour: new Date().getHours()
  });
  const incident = await Incident.create({
    userId: req.user.userId,
    type,
    description,
    location: { lat, lng },
    imageUrl,
    status: "Pending",
    priority: aiPriority(risk.riskScore)
  });
  await ActivityLog.create({
    action: "INCIDENT_CREATED",
    details: `${type || "incident"} priority:${incident.priority}`,
    actorId: req.user.userId
  });
  const populated = await Incident.findById(incident._id).populate("userId", "name email phone");
  req.io.to("admin").emit("incident-alert", populated);
  req.io.to("admin").emit("incidentUpdate", { ...populated.toObject(), category: "Incident" });
  req.io.to("admin").emit("notification", {
    category: "Incident",
    type: "incident",
    message: `New ${incident.type} report`,
    userId: incident.userId,
    data: populated
  });
  res.json(incident);
}

export async function listIncidents(req, res) {
  const q = {};
  if (req.user.role !== "admin") q.userId = req.user.userId;
  if (req.query.status) q.status = req.query.status;
  if (req.query.type) q.type = req.query.type;
  let query = Incident.find(q).sort({ createdAt: -1 }).limit(200);
  if (req.user.role === "admin") query = query.populate("userId", "name email phone");
  const incidents = await query.exec();
  res.json(incidents);
}

export async function updateIncident(req, res) {
  const { status, notes, assignedTo } = req.body;
  const incident = await Incident.findById(req.params.id);
  if (!incident) return res.status(404).json({ message: "Incident not found" });
  if (req.user.role !== "admin" && String(incident.userId) !== req.user.userId) {
    return res.status(403).json({ message: "Forbidden" });
  }
  if (status) incident.status = status;
  if (notes !== undefined) incident.notes = notes;
  if (assignedTo) incident.assignedTo = assignedTo;
  await incident.save();
  const populated = await Incident.findById(incident._id).populate("userId", "name email phone");
  await ActivityLog.create({
    action: "INCIDENT_UPDATED",
    details: `status:${incident.status}, assigned:${incident.assignedTo}`,
    actorId: req.user.userId
  });
  await Notification.create({
    type: "incident",
    message: `Incident updated to ${incident.status}`,
    userId: incident.userId
  });
  req.io.to("admin").emit("incident-updated", populated);
  req.io.to("admin").emit("incidentUpdate", { ...populated.toObject(), category: "Incident" });
  req.io.to(`user-${incident.userId}`).emit("incidentUpdate", populated);
  req.io.to(`user-${incident.userId}`).emit("notification", {
    category: "Incident",
    type: "incident",
    message: `Your incident is now ${incident.status}`,
    userId: incident.userId,
    data: populated
  });
  res.json(populated);
}

export async function listSos(req, res) {
  const q = req.user.role === "admin" ? {} : { userId: req.user.userId };
  const sos = await SOS.find(q).sort({ createdAt: -1 }).limit(200);
  res.json(sos);
}

export async function updateSos(req, res) {
  const sos = await SOS.findById(req.params.id);
  if (!sos) return res.status(404).json({ message: "SOS not found" });
  if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });
  if (req.body.status) sos.status = req.body.status;
  await sos.save();
  await ActivityLog.create({
    action: "SOS_UPDATED",
    details: `status:${sos.status}`,
    actorId: req.user.userId
  });
  await Notification.create({
    type: "sos",
    message: `SOS status changed to ${sos.status}`,
    userId: sos.userId
  });
  req.io.to("admin").emit("sos-updated", sos);
  req.io.to("admin").emit("notification", {
    category: "SOS",
    type: "sos",
    message: `SOS ${sos.status}`,
    userId: sos.userId,
    data: sos
  });
  req.io.to(`user-${sos.userId}`).emit("notification", {
    category: "SOS",
    type: "sos",
    message: `Your SOS is ${sos.status}`,
    userId: sos.userId,
    data: sos
  });
  res.json(sos);
}

export async function myNotifications(req, res) {
  const q = req.user.role === "admin" ? {} : { userId: req.user.userId };
  const data = await Notification.find(q).sort({ createdAt: -1 }).limit(80);
  res.json(data);
}

export async function verifyDigitalId(req, res) {
  const { userId, hash } = req.body;
  const rec = await DigitalID.findOne({ userId });
  res.json({ valid: !!rec && rec.hash === hash });
}

export async function getMyDigitalId(req, res) {
  const rec = await DigitalID.findOne({ userId: req.user.userId });
  if (!rec) return res.status(404).json({ message: "Not found" });
  res.json(rec);
}

export async function nearbyServices(req, res) {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  const query = `[out:json][timeout:20];(node[amenity=police](around:2500,${lat},${lng});node[amenity=hospital](around:2500,${lat},${lng});node[amenity=fire_station](around:2500,${lat},${lng}););out body;`;
  try {
    const { data } = await axios.post("https://overpass-api.de/api/interpreter", query, {
      headers: { "Content-Type": "text/plain" },
      timeout: 6000
    });
    res.json((data.elements || []).map((e) => ({ id: e.id, lat: e.lat, lng: e.lon, type: e.tags?.amenity, name: e.tags?.name || e.tags?.amenity })));
  } catch {
    res.json([{ id: "fallback", lat: lat + 0.002, lng: lng - 0.002, type: "police", name: "Fallback Police" }]);
  }
}

export async function adminSnapshot(_req, res) {
  const [users, sos, incidents, locations, logs] = await Promise.all([
    User.find().select("name email role createdAt"),
    SOS.find().sort({ createdAt: -1 }).limit(50),
    Incident.find().sort({ createdAt: -1 }).limit(50),
    Location.find().sort({ createdAt: -1 }).limit(100),
    ActivityLog.find().sort({ createdAt: -1 }).limit(100)
  ]);
  res.json({ users, sos, incidents, locations, logs });
}

export async function analytics(_req, res) {
  const [totalIncidents, resolvedIncidents, pendingIncidents, totalSos, activeSos] = await Promise.all([
    Incident.countDocuments(),
    Incident.countDocuments({ status: "Resolved" }),
    Incident.countDocuments({ status: { $in: ["Pending", "Under Review"] } }),
    SOS.countDocuments(),
    SOS.countDocuments({ status: { $in: ["Active", "In Progress", "active"] } })
  ]);
  res.json({
    totalIncidents,
    resolvedVsPending: { resolved: resolvedIncidents, pending: pendingIncidents },
    sosTrends: { total: totalSos, active: activeSos }
  });
}

export async function activityLogs(_req, res) {
  const logs = await ActivityLog.find().sort({ createdAt: -1 }).limit(200);
  res.json(logs);
}
