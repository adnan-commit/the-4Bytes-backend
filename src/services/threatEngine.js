import Mission from "../models/Mission.js";
import Threat from "../models/Threat.js";

export const startThreatEngine = (io) => {
  setInterval(async () => {
    const activeMissions = await Mission.find({ status: "ACTIVE" });

    for (const mission of activeMissions) {
      // 30% chance to generate a threat
      if (Math.random() > 0.7) {
        const threat = await Threat.create({
          missionCode: mission.missionCode,
          type: "DRONE",
          severity: ["LOW", "MEDIUM", "HIGH"][
            Math.floor(Math.random() * 3)
          ],
          lat: 28.61 + Math.random() / 100,
          lng: 77.22 + Math.random() / 100,
        });

        io.to(mission.missionCode).emit("threat-alert", threat);
      }
    }
  }, 8000); // every 8 seconds
};
