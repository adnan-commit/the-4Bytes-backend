import mongoose from "mongoose";

const liveTelemetrySchema = new mongoose.Schema({
  missionCode: String,
  soldierId: String,
  lat: Number,
  lng: Number,
  HR: Number,
  temp: Number,
  battery: Number,
  status: String,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("LiveTelemetry", liveTelemetrySchema);
