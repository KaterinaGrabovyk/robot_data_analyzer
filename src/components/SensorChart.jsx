import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function SensorChart({ data }) {
  return (
    <div className="chart">
      <h2>Дані з сенсорів</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="temperature" stroke="#ff7300" />
          <Line type="monotone" dataKey="pressure" stroke="#387908" />
          <Line type="monotone" dataKey="humidity" stroke="#0088FE" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
