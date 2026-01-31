import http from "http";
import app from "./app.js";
import { initSocket } from "./socket.js";
import connectDB from "./src/config/db.js";
import { missionWatcher } from "./src/services/missionScheduler.js";
import { startLiveEngine } from "./src/services/liveMissionEngine.js";
import { startThreatEngine } from "./src/services/threatEngine.js";
import { generateRecommendations } from "./src/controllers/recommended.controller.js";


import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 5000;

// 🔹 CREATE HTTP SERVER
const server = http.createServer(app);

// 🔹 INIT SOCKET WITH SERVER
const io = initSocket(server);
app.set("io", io);
startThreatEngine(io);


// 🔹 START LIVE ENGINE
startLiveEngine(io);

// 🔹 MISSION WATCHER
setInterval(missionWatcher, 60 * 1000);

setInterval(() => {
  const io = app.get("io");
  generateRecommendations(io);
}, 10000);

// 🔹 DB CONNECT
connectDB();

// 🔹 START SERVER
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
