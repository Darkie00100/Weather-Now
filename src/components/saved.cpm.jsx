import "../CSS/savedcard.comp.css";
import { Bookmark } from "lucide-react";

export default function Savedcard({
  city,
  country,
  temperature,
  condition,
  humidity,
  windSpeed,
  high,
  low,
}) {
  return (
    <div className="saved-location-card">
      <div className="card-header">
        <div className="card-city">
          <Bookmark size={16} />
          <span>
            {city}
            {country ? `, ${country}` : ""}
          </span>
        </div>
        <span className="card-temp">{temperature}°C</span>
      </div>

      <div className="card-data">
        <p>Condition: {condition}</p>
        <p>Humidity: {humidity}%</p>
        <p>Wind Speed: {windSpeed} km/h</p>
        <p>
          High / Low: {high}° / {low}°
        </p>
      </div>
    </div>
  );
}