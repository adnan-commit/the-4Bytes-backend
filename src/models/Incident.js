import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    missionCode: String,
    reporterId: String,
    description: String,
    evidence: [String], // Array of image URLs
    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "LOW"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Incident", incidentSchema);
