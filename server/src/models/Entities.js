import mongoose from "mongoose";

const opts = { timestamps: true };

export const DigitalID = mongoose.model(
  "DigitalID",
  new mongoose.Schema(
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
      hash: { type: String, required: true },
      qrCode: { type: String, required: true }
    },
    opts
  )
);

export const SOS = mongoose.model(
  "SOS",
  new mongoose.Schema(
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
      userName: String,
      phone: String,
      location: { lat: Number, lng: Number },
      emergencyContacts: [{ name: String, phone: String }],
      time: { type: Date, default: Date.now },
      status: { type: String, enum: ["Active", "In Progress", "Resolved"], default: "Active" },
      priority: { type: String, enum: ["High", "Medium", "Low"], default: "High" }
    },
    opts
  )
);

export const Incident = mongoose.model(
  "Incident",
  new mongoose.Schema(
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
      type: { type: String, enum: ["accident", "crime", "medical"], default: "accident" },
      description: { type: String, required: true },
      location: { lat: Number, lng: Number },
      imageUrl: String,
      status: {
        type: String,
        enum: ["Pending", "Under Review", "Resolved", "Rejected"],
        default: "Pending"
      },
      priority: { type: String, enum: ["High", "Medium", "Low"], default: "Medium" },
      notes: String,
      assignedTo: { type: String, enum: ["Police", "Ambulance", "None"], default: "None" }
    },
    opts
  )
);

export const Notification = mongoose.model(
  "Notification",
  new mongoose.Schema(
    {
      type: String,
      message: String,
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    },
    opts
  )
);

export const Location = mongoose.model(
  "Location",
  new mongoose.Schema(
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
      lat: Number,
      lng: Number,
      timestamp: { type: Date, default: Date.now }
    },
    opts
  )
);

export const ActivityLog = mongoose.model(
  "ActivityLog",
  new mongoose.Schema(
    {
      action: { type: String, required: true },
      details: String,
      actorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    },
    opts
  )
);

export const HealthData = mongoose.model(
  "HealthData",
  new mongoose.Schema(
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
      heartRate: Number,
      stressLevel: Number
    },
    opts
  )
);
