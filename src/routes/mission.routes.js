import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { leaderOnly } from "../middleware/role.middleware.js";
import {
  createMission,
  addSoldier,
  getMissionStatus
} from "../controllers/mission.controller.js";
import {  getPlayback } from "../controllers/playback.controller.js";
import LiveTelemetry from "../models/LiveTelemetry.js";
import Threat from "../models/Threat.js";



const router = express.Router();

router.post("/create", protect, leaderOnly, createMission);
router.post("/add-soldier", protect, leaderOnly, addSoldier);
router.get("/:missionId/status", protect, getMissionStatus);
router.get("/:missionId/playback", protect, getPlayback);
router.get("/:missionCode/live", async (req, res) => {
  const { missionCode } = req.params;

  const data = await LiveTelemetry.find({ missionCode })
    .sort({ timestamp: -1 })
    .limit(20);

  res.json({
    missionCode,
    soldiers: data
  });
});

router.get("/:missionCode/threats", async (req, res) => {
  const { missionCode } = req.params;

  const threats = await Threat.find({ missionCode })
    .sort({ detectedAt: -1 })
    .limit(10);

  res.json(threats);
});



export default router;
