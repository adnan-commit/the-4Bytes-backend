import mongoose from "mongoose";

const threatSchema = new mongoose.Schema({
  missionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Mission"
  },
    missionCode: String,

  type: {
    type: String,
    enum: ["DRONE", "ENEMY_MOVEMENT", "EXPLOSION", "UNKNOWN"]
  },
   lat: Number,
  lng: Number,
  severity: {
    type: String,
    enum: ["LOW", "MEDIUM", "HIGH"]
  },
  detectedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Threat", threatSchema);
