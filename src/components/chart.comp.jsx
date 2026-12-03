import "../CSS/temp.char.css";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { chartdata } from "../data/weather.data.js";

export default function HourlyTempChart() {
  return (
    <div className="weather-chart-card">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartdata}>
          <CartesianGrid strokeDasharray="4 4" stroke="rgba(255, 255, 255, 0.2)" />
          <XAxis dataKey="time" stroke="#cbd5e1" />
          <YAxis unit="°C" stroke="#cbd5e1" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#f97316"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}