// src/services/geoFenceService.js

import Telemetry from "../models/Telemetry.js";
import Alert from "../models/Alert.js";
import { calculateDistance, DANGER_RADIUS } from "../utils/geoUtils.js";

export const checkGeoFence = async (io, threat) => {
  const { missionId, location } = threat;

  // 1️⃣ Get latest telemetry of all soldiers in mission
  const soldierTelemetry = await Telemetry.find({ missionId })
    .sort({ timestamp: -1 });

  for (const data of soldierTelemetry) {
    const dist = calculateDistance(
      data.location.lat,
      data.location.lng,
      location.lat,
      location.lng
    );

    // 2️⃣ Soldier inside danger zone
    if (dist <= DANGER_RADIUS) {

      // 3️⃣ Create alert in DB
      const alert = await Alert.create({
        missionId,
        soldierId: data.soldierId,
        message: "Threat detected nearby! Take immediate action.",
        level: "CRITICAL"
      });

      // 4️⃣ Emit alert in real-time
      io.to(data.missionCode).emit("geo-alert", {
        soldierId: data.soldierId,
        message: alert.message,
        level: alert.level
      });
    }
  }
};
