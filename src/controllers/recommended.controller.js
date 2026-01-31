import RecommendedAction from "../models/RecommendedAction.js";
import LiveTelemetry from "../models/LiveTelemetry.js";
import Threat from "../models/Threat.js";

export const generateRecommendations = async (io) => {
  const activeMissions = await LiveTelemetry.distinct("missionCode");

  for (const missionCode of activeMissions) {
    const telemetryList = await LiveTelemetry.find({ missionCode }).sort({ timestamp: -1 });
    const threats = await Threat.find({ missionCode }).sort({ createdAt: -1 });

    for (const soldier of telemetryList) {
      // Health check
      if (soldier.HR > 120) {
        const action = await RecommendedAction.create({
          missionCode,
          soldierId: soldier.soldierId,
          message: "Check Soldier Health / Med Evac"
        });
        io.to(missionCode).emit("recommendation", action);
      }

      // Battery check
      if (soldier.battery < 20) {
        const action = await RecommendedAction.create({
          missionCode,
          soldierId: soldier.soldierId,
          message: "Replace Battery / Recall"
        });
        io.to(missionCode).emit("recommendation", action);
      }
    }

    // Threat-based recommendations
    for (const threat of threats) {
      if (threat.severity === "HIGH") {
        const action = await RecommendedAction.create({
          missionCode,
          threatId: threat._id,
          message: "Evade / Take Cover"
        });
        io.to(missionCode).emit("recommendation", action);
      }
      if (threat.severity === "MEDIUM") {
        const action = await RecommendedAction.create({
          missionCode,
          threatId: threat._id,
          message: "Stay Alert / Reduce Speed"
        });
        io.to(missionCode).emit("recommendation", action);
      }
    }
  }
};
