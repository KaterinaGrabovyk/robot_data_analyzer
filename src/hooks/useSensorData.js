import { useEffect, useState } from "react";
import { getSensorData } from "../services/sensorService";

export default function useSensorData() {
  const [data, setData] = useState([]);
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newData = getSensorData(); // отримуємо нові дані
      setData((prev) => [...prev.slice(-20), newData]); // зберігаємо останні 20 точок
      setLatest(newData);
    }, 1000); // кожну секунду

    return () => clearInterval(interval);
  }, []);

  return { data, latest };
}
