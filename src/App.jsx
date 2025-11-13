import React from "react";
import SensorChart from "./components/SensorChart";
import SensorDataPanel from "./components/SensorDataPanel";
import useSensorData from "./hooks/useSensorData";
import "./index.css";

export default function App() {
  const { data, latest } = useSensorData();

  return (
    <div className="app">
      <h1>Панель даних робота:</h1>
      <SensorDataPanel latest={latest} />
      <SensorChart data={data} />
    </div>
  );
}
