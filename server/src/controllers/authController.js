import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import QRCode from "qrcode";
import User from "../models/User.js";
import { DigitalID } from "../models/Entities.js";

function sign(user) {
  const jwtSecret = process.env.JWT_SECRET || "dev_jwt_secret_change_me";
  return jwt.sign({ userId: user._id, role: user.role, name: user.name }, jwtSecret, {
    expiresIn: "7d"
  });
}

export async function registerTourist(req, res) {
  try {
    const { name, email, phone, password, emergencyContacts = [] } = req.body;
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (!Array.isArray(emergencyContacts) || emergencyContacts.length < 2) {
      return res.status(400).json({ message: "At least 2 emergency contacts are required" });
    }
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      phone,
      password: hashed,
      role: "tourist",
      emergencyContacts
    });
    const hash = crypto.createHash("sha256").update(`${user._id}-${email}-${phone}`).digest("hex");
    const qrCode = await QRCode.toDataURL(`tourist:${user._id}:${hash}`);
    await DigitalID.create({ userId: user._id, hash, qrCode });
    return res.json({ token: sign(user), user: { id: user._id, name: user.name, role: user.role } });
  } catch (err) {
    console.error("Register error:", err.message);
    return res.status(500).json({ message: "Registration failed. Please try again." });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "Invalid credentials" });
    return res.json({ token: sign(user), user: { id: user._id, name: user.name, role: user.role } });
  } catch (err) {
    console.error("Login error:", err.message);
    return res.status(500).json({ message: "Login failed. Please try again." });
  }
}

export async function seedAdmin() {
  const email = "admin@touristsafe.local";
  const exists = await User.findOne({ email });
  if (!exists) {
    const password = await bcrypt.hash("Admin@123", 10);
    await User.create({ name: "Authority Admin", email, phone: "0000000000", password, role: "admin" });
    console.log("Seeded default admin: admin@touristsafe.local / Admin@123");
  }
}
