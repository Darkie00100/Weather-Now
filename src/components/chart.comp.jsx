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
import { CityContext } from "./context.comp";
import getweatherData from "../data/main.data.js";
import { useContext, useState, useEffect } from "react";

export default function HourlyTempChart() {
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

  return (
    <div className="weather-chart-card">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartdata}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
          <XAxis dataKey="time" 
            
          stroke="#cbd5e1" />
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