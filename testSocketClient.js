import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log(" Dummy client connected:", socket.id);

  socket.emit("join-mission", "TEST-MISSION");
});
