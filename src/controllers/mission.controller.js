import Mission from "../models/Mission.js";
import User from "../models/User.js";

const generateMissionCode = () => {
  return "MSN-" + Math.random().toString(36).substring(2, 8).toUpperCase();
};

export const createMission = async (req, res) => {
  const { missionName, startTime, endTime } = req.body;

  if (!startTime || !endTime) {
    return res.status(400).json({ message: "Start and end time required" });
  }

  if (new Date(endTime) <= new Date(startTime)) {
    return res
      .status(400)
      .json({ message: "End time must be after start time" });
  }

  const mission = await Mission.create({
    missionName,
    startTime,
    endTime,
    leader: req.user.id,
    missionCode: generateMissionCode(),
    
  });

  res.status(201).json(mission);
};

export const addSoldier = async (req, res) => {
  const { missionId, soldierId } = req.body;

  const mission = await Mission.findById(missionId);
  if (!mission) return res.status(404).json({ message: "Mission not found" });

  const soldier = await User.findById(soldierId);
  if (!soldier || soldier.role !== "SOLDIER") {
    return res.status(400).json({ message: "Invalid soldier" });
  }

if (!mission.soldiers.includes(soldierId)) {
  mission.soldiers.push(soldierId);
}
  mission.status = "ACTIVE";

  soldier.status = "ASSIGNED";
  await soldier.save();


  await mission.save();

  res.json({ message: "Soldier added" });
};

export const getMissionStatus = async (req, res) => {
  const { missionId } = req.params;

  const mission = await Mission.findById(missionId);
  if (!mission) return res.status(404).json({ message: "Mission not found" });

  res.json({
    status: mission.status,
    startTime: mission.startTime,
    endTime: mission.endTime,
  });
};
