import { Server } from 'socket.io';

class SocketService {
  constructor(server) {
    this.io = new Server(server, {
      cors: {
        origin: "*",
        methods: ["GET", "POST"]
      }
    });
    
    this.soldiers = new Map(); // Store soldier locations
    this.initializeSocketEvents();
    this.startLocationUpdates();
  }

  initializeSocketEvents() {
    this.io.on('connection', (socket) => {
      console.log('User connected:', socket.id);
      
      // Join mission room
      socket.on('join-mission', (missionId) => {
        socket.join(`mission-${missionId}`);
        console.log(`Socket ${socket.id} joined mission ${missionId}`);
        
        // Send current soldier positions
        socket.emit('soldier-positions', Array.from(this.soldiers.values()));
      });

      // Handle soldier position updates
      socket.on('update-soldier-position', (data) => {
        const { soldierId, lat, lng, status } = data;
        
        // Update soldier position
        this.soldiers.set(soldierId, {
          id: soldierId,
          lat,
          lng,
          status: status || 'normal',
          lastUpdate: new Date().toISOString()
        });
        
        // Broadcast to all clients in the mission
        const missionId = data.missionId || 'default';
        socket.to(`mission-${missionId}`).emit('soldier-moved', {
          soldierId,
          lat,
          lng,
          status
        });
      });

      // Handle soldier status updates
      socket.on('update-soldier-status', (data) => {
        const { soldierId, status } = data;
        
        if (this.soldiers.has(soldierId)) {
          const soldier = this.soldiers.get(soldierId);
          soldier.status = status;
          soldier.lastUpdate = new Date().toISOString();
          
          this.soldiers.set(soldierId, soldier);
          
          // Broadcast status update
          const missionId = data.missionId || 'default';
          socket.to(`mission-${missionId}`).emit('soldier-status-changed', {
            soldierId,
            status
          });
        }
      });

      socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
      });
    });
  }

  // Simulate soldier movement for demo purposes
  startLocationUpdates() {
    // Initialize some demo soldiers
    const demoSoldiers = [
      { id: 'S-001', lat: 40.59, lng: -121.41, status: 'normal' },
      { id: 'S-002', lat: 40.595, lng: -121.405, status: 'injured' },
      { id: 'S-003', lat: 40.585, lng: -121.415, status: 'normal' },
      { id: 'S-004', lat: 40.60, lng: -121.40, status: 'critical' }
    ];

    demoSoldiers.forEach(soldier => {
      this.soldiers.set(soldier.id, {
        ...soldier,
        lastUpdate: new Date().toISOString()
      });
    });

    // Update soldier positions every 3 seconds
    setInterval(() => {
      this.soldiers.forEach((soldier, soldierId) => {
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
          
          this.soldiers.set(soldierId, updatedSoldier);
          
          // Broadcast movement to all clients
          this.io.to('mission-default').emit('soldier-moved', {
            soldierId,
            lat: newLat,
            lng: newLng,
            status: soldier.status
          });
        }
      });
    }, 3000); // Update every 3 seconds
  }

  // Get all soldier positions
  getAllSoldierPositions() {
    return Array.from(this.soldiers.values());
  }

  // Get specific soldier position
  getSoldierPosition(soldierId) {
    return this.soldiers.get(soldierId);
  }
}

export default SocketService;