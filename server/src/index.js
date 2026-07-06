import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import http from "http";
import { Server } from "socket.io";
import { connectDB } from "./config/db.js";
import { seedAdmin } from "./controllers/authController.js";
import authRoutes from "./routes/authRoutes.js";
import appRoutes from "./routes/appRoutes.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

/* =========================
   ✅ ALLOWED ORIGINS (FIXED)
========================= */
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174"
];

/* =========================
   ✅ CORS MIDDLEWARE (FIXED)
========================= */
app.use(cors({
  origin: function (origin, callback) {
    // Allow Postman / mobile apps (no origin)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    } else {
      console.error("❌ Blocked by CORS:", origin);
      return callback(new Error("CORS not allowed: " + origin));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

/* =========================
   ✅ SOCKET.IO (FIXED)
========================= */
const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true
  }
});

/* =========================
   ✅ ATTACH SOCKET TO REQUEST
========================= */
app.use((req, _res, next) => {
  req.io = io;
  next();
});

/* =========================
   ✅ ROUTES
========================= */
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api", appRoutes);

/* =========================
   ✅ SOCKET EVENTS
========================= */
io.on("connection", (socket) => {
  console.log("✅ Client connected:", socket.id);

  socket.on("join-admin", () => {
    socket.join("admin");
  });

  socket.on("join-user", (userId) => {
    if (userId) socket.join(`user-${userId}`);
  });

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});

/* =========================
   ✅ SERVER START
========================= */
const port = Number(process.env.PORT || 5000);
const mongoUri =
  process.env.MONGO_URI ||
  "mongodb://127.0.0.1:27017/smart_tourist_system";

server.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});

/* =========================
   ✅ DATABASE CONNECT
========================= */
connectDB(mongoUri)
  .then(() => {
    console.log("✅ MongoDB connected");
    return seedAdmin();
  })
  .catch((e) => {
    console.error("⚠️ MongoDB unavailable, running without DB");
    console.error("Reason:", e.message);
  });