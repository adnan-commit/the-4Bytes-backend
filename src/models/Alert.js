import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  missionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Mission",
  },
  soldierId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  message: String,
  level: {
    type: String,
    enum: ["INFO", "WARNING", "CRITICAL"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Alert", alertSchema);
