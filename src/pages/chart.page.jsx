import "../CSS/chart.page.css";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { hourlyData } from "../data/weather.data";

function getFormattedHour(hour) {
  if (hour < 0 || hour > 23) return null;
  if (hour === 0) return "12AM";
  if (hour < 12) return `${hour}AM`;
  if (hour === 12) return "12PM";
  return `${hour - 12}PM`;
}

function getTempByHour(data, targetHour) {
  if (!targetHour) return null;
  const match = data.find((item) => item.time === targetHour);
  return match ? match.temp : null;
}

export default function Charts() {
  const now = new Date();
  const hour = now.getHours();
  const currentHour = getFormattedHour(hour);
  const currentTemp = getTempByHour(hourlyData, currentHour);

  return (
    <div className="chart_Box">
      <h1>
        {currentHour ?? "--"}: {currentTemp !== null ? `${currentTemp}°C` : "--"}
      </h1>

      <div className="chart-page">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={hourlyData}
            margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255, 255, 255, 0.2)"
            />
            <XAxis
              dataKey="time"
              interval={0}
              stroke="#cbd5e1"
              tick={{ fontSize: 11 }}
            />
            <YAxis
              unit="°C"
              ticks={[10, 17, 26, 35]}
              domain={[10, 35]}
              stroke="#cbd5e1"
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1c1f37",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                borderRadius: "8px",
                color: "#f8fafc",
              }}
              formatter={(value) => [`${value}°C`, "Temp"]}
            />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#f97316"
              strokeWidth={3}
              dot={{ r: 3, fill: "#f97316" }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}