import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import missionRoutes from "./src/routes/mission.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import incidentRoutes from "./src/routes/incident.routes.js"
import threatRoutes from "./src/routes/threats.routes.js";
import { protect } from "./src/middleware/auth.middleware.js";
import { getPlayback } from "./src/controllers/playback.controller.js";




dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/mission", missionRoutes);
app.use("/api/incident", incidentRoutes);
app.use("/api/threats", threatRoutes);
app.use("/api/incidents", incidentRoutes);
app.get("/api/playback", protect, getPlayback);







export default app;
