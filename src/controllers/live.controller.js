import Mission from "../models/Mission.js";
import LiveData from "../models/LiveData.js";

export const getLiveMissionData = async (req, res) => {
  const { missionCode } = req.params;

  // 1️⃣ Find mission
  const mission = await Mission.findOne({ missionCode });

  if (!mission) {
    return res.status(404).json({ message: "Mission not found" });
  }

  // 2️⃣ Mission must be ACTIVE
  if (mission.status !== "ACTIVE") {
    return res.json({
      missionCode,
      soldiers: []
    });
  }

  // 3️⃣ Fetch live data ONLY for assigned soldiers
  const liveData = await LiveData.find({
    missionCode,
    soldierId: { $in: mission.soldiers }
  }).sort({ timestamp: -1 });

  res.json({
    missionCode,
    soldiers: liveData
  });
};
