import { Server } from "socket.io";

// Store soldier locations
const soldiers = new Map();

// Initialize demo soldiers
const demoSoldiers = [
  { id: 'S-001', lat: 40.59, lng: -121.41, status: 'normal' },
  { id: 'S-002', lat: 40.595, lng: -121.405, status: 'injured' },
  { id: 'S-003', lat: 40.585, lng: -121.415, status: 'normal' },
  { id: 'S-004', lat: 40.60, lng: -121.40, status: 'critical' }
];

demoSoldiers.forEach(soldier => {
  soldiers.set(soldier.id, {
    ...soldier,
    lastUpdate: new Date().toISOString()
  });
});

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log("Client connected :", socket.id);

    socket.on("join-mission", (missionCode) => {
      socket.join(missionCode);
      console.log(`Joined mission ${missionCode}`);
      
      // Send current soldier positions
      socket.emit("soldier-positions", Array.from(soldiers.values()));
    });

    // Handle soldier position updates
    socket.on("update-soldier-position", (data) => {
      const { soldierId, lat, lng, status, missionCode } = data;
      
      // Update soldier position
      soldiers.set(soldierId, {
        id: soldierId,
        lat,
        lng,
        status: status || 'normal',
        lastUpdate: new Date().toISOString()
      });
      
      // Broadcast to all clients in the mission
      socket.to(missionCode).emit("soldier-moved", {
        soldierId,
        lat,
        lng,
        status
      });
    });

    // Handle soldier status updates
    socket.on("update-soldier-status", (data) => {
      const { soldierId, status, missionCode } = data;
      
      if (soldiers.has(soldierId)) {
        const soldier = soldiers.get(soldierId);
        soldier.status = status;
        soldier.lastUpdate = new Date().toISOString();
        
        soldiers.set(soldierId, soldier);
        
        // Broadcast status update
        socket.to(missionCode).emit("soldier-status-changed", {
          soldierId,
          status
        });
      }
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected");
    });
  });

  // Simulate soldier movement every 3 seconds
  setInterval(() => {
    soldiers.forEach((soldier, soldierId) => {
      // Only move soldiers with 'normal' status for demo
      if (soldier.status === 'normal') {
        // Small random movement
        const newLat = soldier.lat + (Math.random() - 0.5) * 0.0005;
        const newLng = soldier.lng + (Math.random() - 0.5) * 0.0005;
        
        const updatedSoldier = {
          ...soldier,
          lat: newLat,
          lng: newLng,
          lastUpdate: new Date().toISOString()
        };
        
        soldiers.set(soldierId, updatedSoldier);
        
        // Broadcast movement to all clients
        io.to('default').emit("soldier-moved", {
          soldierId,
          lat: newLat,
          lng: newLng,
          status: soldier.status
        });
      }
    });
  }, 3000);

  return io;
};
