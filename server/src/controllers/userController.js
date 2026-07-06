import User from "../models/User.js";

/** Full profile for dashboard (no password). */
export async function getProfile(req, res) {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (e) {
    res.status(500).json({ message: "Failed to load profile" });
  }
}

/** Admin: list all users without passwords. */
export async function listUsers(_req, res) {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 }).limit(500);
    res.json(users);
  } catch (e) {
    res.status(500).json({ message: "Failed to list users" });
  }
}
