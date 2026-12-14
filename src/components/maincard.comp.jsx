import { useContext, useEffect, useState } from "react";
import { CityContext } from "./context.comp";
import getweatherData from "../data/main.data.js";

import "../CSS/maincard.css";

import {
    Wind,
    Calendar,
    Clock,
    Droplets,
    Gauge,
    Eye
} from "lucide-react";

import HourlyTempChart from "./chart.comp.jsx";

export default function Herocard() {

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

    const { data, chartdata } = weather;

    const now = new Date();
    const minutes = now.getMinutes();
    const second = now.getSeconds();
    return (
        <div className="maincard">

            <div className="leftcard">
                <h1 className="clody-sun">🌤️</h1>

                <h1 className="temp">{data.temprature} °C</h1>

                <h3 className="location">
                    {data.city}, {data.country}
                </h3>

                <div className="wind">
                    <Wind />
                    <span>RealFeel: {data.feelsLike}</span>
                </div>

                <br />
                <hr />

                <div className="dateTime">
                    <div className="date"> 
                        <Calendar />
                        <span>{data.day}/{data.month}/{data.year}</span>
                    </div>

                    <div className="time">
                        <Clock />
                        <span>{data.hour}:{minutes}:{second}</span>
                    </div>
                </div>
            </div>

            <div className="rightcard">
                <div className="chart">
                    <h2>Temperature Chart:</h2>
                    <HourlyTempChart data={chartdata} />
                </div>

                <br />

                <div className="weather-details">
                    <div className="humid">
                        <span>Humidity:</span>
                        <Droplets size={18} />
                        <span>{data.humidity} %</span>
                    </div>

                    <div className="windspeed">
                        <span>Windspeed:</span>
                        <Wind size={18} />
                        <span>{data.windspeed} km/h</span>
                    </div>

                    <div className="pressure">
                        <span>Pressure:</span>
                        <Gauge size={18} />
                        <span>{data.pressure} hPa</span>
                    </div>

                    <div className="visibility">
                        <span>Visibility:</span>
                        <Eye size={18} />
                        <span>{data.visibility} Km</span>
                    </div>
                </div>
            </div>

        </div>
    );
}