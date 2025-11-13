import React from "react";

export default function SensorDataPanel({ latest }) {
  if (!latest) return <p>Waiting for data...</p>;

  return (
    <div className="panel">
      <h2>Актуальні дані</h2>
      <p>
        <strong>Температура:</strong> {latest.temperature} °C
      </p>
      <p>
        <strong>Тиск:</strong> {latest.pressure} kPa
      </p>
      <p>
        <strong>Вологість:</strong> {latest.humidity} %
      </p>
      <p>
        <em>{latest.time}</em>
      </p>
    </div>
  );
}
