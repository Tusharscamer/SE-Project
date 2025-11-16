import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  lat: Number,
  lng: Number,
  address: String
}, { _id: false });

const requestSchema = new mongoose.Schema({
  citizen: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  serviceType: { type: String, required: true },
  description: { type: String },
  location: { type: locationSchema },
  attachmentUrl: { type: String },
  status: { type: String, enum: ["Submitted","Triage","Assigned","InProgress","Inspection","Resolved","Closed"], default: "Submitted" },
  priority: { type: String, enum: ["low","medium","high","critical"], default: "medium" },
  department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  history: [
    {
      status: String,
      by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      message: String,
      createdAt: { type: Date, default: Date.now }
    }
  ],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

requestSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model("Request", requestSchema);
