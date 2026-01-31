import Mission from "../models/Mission.js";
import LiveTelemetry from "../models/LiveTelemetry.js";

export const startLiveEngine = (io) => {
  setInterval(async () => {
    const activeMissions = await Mission.find({ status: "ACTIVE" });

    for (const mission of activeMissions) {
      for (const soldierId of mission.soldiers) {

        const data = {
          missionCode: mission.missionCode,
          soldierId,
          lat: 28.61 + Math.random() / 100,
          lng: 77.22 + Math.random() / 100,
          HR: 70 + Math.floor(Math.random() * 30),
          temp: 36 + Math.random(),
          battery: 50 + Math.floor(Math.random() * 50),
          status: "OK"
        };

        await LiveTelemetry.create(data);

        io.to(mission.missionCode).emit("live-update", data);
      }
    }
  }, 5000); // every 5 sec
};
