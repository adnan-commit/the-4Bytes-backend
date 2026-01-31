export const moveSoldier = (lat, lng) => {
  const delta = () => (Math.random() - 0.5) * 0.0005;

  return {
    lat: lat + delta(),
    lng: lng + delta()
  };
};

export const generateHealth = () => {
  return {
    heartRate: 60 + Math.floor(Math.random() * 60),
    temperature: 36 + Math.random() * 2,
    battery: 20 + Math.random() * 80
  };
};

