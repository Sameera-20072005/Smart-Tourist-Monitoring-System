import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["tourist", "admin"], default: "tourist" },
    emergencyContacts: [{ name: String, phone: String }]
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
