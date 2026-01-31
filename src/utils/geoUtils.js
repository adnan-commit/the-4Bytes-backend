// src/utils/geoUtils.js

export const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const dx = lat1 - lat2;
  const dy = lng1 - lng2;

  return Math.sqrt(dx * dx + dy * dy);
};

export const DANGER_RADIUS = 0.002; 
// approx 150–200 meters (fake but realistic)
