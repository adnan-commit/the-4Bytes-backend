import LiveTelemetry from "../models/LiveTelemetry.js";

export const getPlayback = async (req, res) => {
  const { missionCode, minutes = 5 } = req.query;
  const since = new Date(Date.now() - minutes * 60 * 1000);

  const data = await LiveTelemetry.find({
    missionCode,
    timestamp: { $gte: since }
  }).sort({ timestamp: 1 }); // old → new

  res.json({ missionCode, playback: data });
};
