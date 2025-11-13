export function getSensorData() {
  const now = new Date();
  return {
    time: now.toLocaleTimeString(),
    temperature: +(20 + Math.random() * 10).toFixed(2),
    pressure: +(100 + Math.random() * 5).toFixed(2),
    humidity: +(40 + Math.random() * 20).toFixed(2),
  };
}
