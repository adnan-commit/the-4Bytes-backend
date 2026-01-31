import mongoose from "mongoose";

const recommendedActionSchema = new mongoose.Schema(
  {
    missionCode: String,
    soldierId: { type: String, default: null },
    threatId: { type: String, default: null },
    message: String,
    timestamp: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("RecommendedAction", recommendedActionSchema);
