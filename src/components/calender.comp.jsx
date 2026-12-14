import "../CSS/calender.page.css";
import { useContext, useState, useEffect } from "react";
import { CityContext } from "./context.comp";
import getweatherData from "../data/main.data.js";
import weatherIcons from "../data/weatherIcon";

function CalendarGrid() {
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

    const { calendarData } = weather;

    function getWeatherIcon(condition) {
        return weatherIcons[condition] || "🌡️";
    }

    return (
        <div className="calendar-container">

            <div className="calendar-grid">

                {calendarData.map((item) => {

                    const date = new Date(item.date + "T00:00:00");

                    return (
                        <div className="day-card" key={item.date}>

                            <span>
                                {date.toLocaleDateString("en-US", {
                                    weekday: "short",
                                    day: "numeric"
                                })}
                            </span>

                            <h2>{getWeatherIcon(item.condition)}</h2>

                            <p>{item.maxTemp}°C</p>

                            <small>{item.condition}</small>

                            <p>Low: {item.minTemp}°C</p>

                            <p>Humidity: {item.humidity}%</p>

                            <p>Wind: {item.windSpeed} km/h</p>

                            <p>Rain: {item.rainChance ?? "N/A"}%</p>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default CalendarGrid;