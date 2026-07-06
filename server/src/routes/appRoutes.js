import { Router } from "express";
import {
  activityLogs,
  adminSnapshot,
  analytics,
  getMyDigitalId,
  listIncidents,
  listSos,
  myNotifications,
  nearbyServices,
  reportIncident,
  triggerSOS,
  updateIncident,
  updateLocation,
  updateSos,
  verifyDigitalId
} from "../controllers/appController.js";
import { getProfile, listUsers } from "../controllers/userController.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/users/profile", protect, getProfile);
router.get("/users", protect, requireRole("admin"), listUsers);

router.get("/map/nearby", protect, nearbyServices);
router.post("/location", protect, updateLocation);
router.post("/sos", protect, triggerSOS);
router.get("/sos", protect, listSos);
router.put("/sos/:id", protect, requireRole("admin"), updateSos);

router.post("/incidents", protect, reportIncident);
router.get("/incidents", protect, listIncidents);
router.put("/incidents/:id", protect, updateIncident);

router.get("/notifications", protect, myNotifications);
router.get("/digital-id/me", protect, getMyDigitalId);
router.post("/digital-id/verify", protect, verifyDigitalId);
router.get("/admin/snapshot", protect, requireRole("admin"), adminSnapshot);
router.get("/admin/analytics", protect, requireRole("admin"), analytics);
router.get("/admin/logs", protect, requireRole("admin"), activityLogs);

export default router;
