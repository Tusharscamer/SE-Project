import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  contact: { type: String },
  slaHours: { type: Number, default: 72 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Department", departmentSchema);
