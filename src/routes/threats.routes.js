import express from "express";
import { detectThreat } from "../controllers/threat.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { leaderOnly } from "../middleware/role.middleware.js";

const router = express.Router();

router.post("/detect", protect, leaderOnly, detectThreat);

export default router;
