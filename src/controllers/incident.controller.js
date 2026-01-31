import Incident from "../models/Incident.js";

export const logIncident = async (req, res) => {
  const { missionCode, description, evidence = [], severity = "LOW" } = req.body;

  if (!missionCode || !description) {
    return res.status(400).json({ message: "Mission code and description required" });
  }

  const incident = await Incident.create({
    missionCode,
    reporterId: req.user.id,
    description,
    evidence,
    severity
  });

  // Emit to mission room
  const io = req.app.get("io");
  io.to(missionCode).emit("incident-alert", incident);

  res.status(201).json({ message: "Incident logged", incident });
};
