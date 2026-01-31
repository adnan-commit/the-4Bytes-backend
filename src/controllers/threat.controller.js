import Threat from "../models/Threat.js";

export const detectThreat = async (req, res) => {
  const { missionCode, type, lat, lng, severity } = req.body;

  if (!missionCode || !lat || !lng) {
    return res.status(400).json({ message: "Missing threat data" });
  }

  const threat = await Threat.create({
    missionCode,
    type,
    lat,
    lng,
    severity
  });

  // 🔴 Emit alert to mission room
  const io = req.app.get("io");
  io.to(missionCode).emit("threat-alert", threat);

  res.status(201).json({
    message: "Threat detected",
    threat
  });
};
