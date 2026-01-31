import express from "express";
import { logIncident } from "../controllers/incident.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", protect, logIncident);

export default router;
