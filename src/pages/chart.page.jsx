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
import { useContext, useState, useEffect } from "react";
import { CityContext } from "../components/context.comp";
import getweatherData from "../data/main.data.js";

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

  const { city } = useContext(CityContext);

    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function fetchWeather() {
            try {
                setLoading(true);
                setError("");

                const result = await getweatherData(city);

                if (!result) {
                    throw new Error("Weather data not available");
                }

                setWeather(result);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchWeather();

    }, [city]);

    if (loading) return <p>Loading weather...</p>;

    if (error) return <p>{error}</p>;

    if (!weather) return null;

    const { data, chartdata, hourlyData } = weather;


  const now = new Date();
  const hour = now.getHours();
  const currentHour = getFormattedHour(hour);
  const currentTemp = getTempByHour(hourlyData, currentHour);

  const maxtemp = Math.max(...hourlyData.map(item=>item.temp))
 const peakhourobj = hourlyData.find(item=>item.temp===maxtemp)
 const peakhour = peakhourobj.time;

  const mintemp = Math.min(...hourlyData.map(item=>item.temp))
 const lowhourobj = hourlyData.find(item=>item.temp===mintemp)
 const lowhour = lowhourobj.time;

  return (
    <div className="chart_Box">
      <div className="chart-header">
        <h1>
        {currentHour ?? "--"}: {currentTemp !== null ? `${currentTemp}°C` : "--"}
      </h1>
      
      </div>
        <div className="peak">
        <p>Peak hour:{peakhour}</p>
        <p>Temp:{maxtemp} </p>
      </div>
      <div className="low">
        <p>Low hour:{lowhour}</p>
        <p>Temp:{mintemp} </p>
      </div>
     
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