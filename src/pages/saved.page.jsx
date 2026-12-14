import { Bookmark, MapPin, Plus } from "lucide-react";
import "../CSS/savedLocation.page.css";
import Savedcard from "../components/saved.cpm";
import { initialSavedLocations } from "../data/savedlocation.data";
import { useEffect, useState } from "react";
import getweatherData from "../data/main.data.js";

const STORAGE_KEY = "weather_app_saved_locations_v1";

export default function Saved() {
  const [savedLocations, setSavedLocations] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return initialSavedLocations;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : initialSavedLocations;
    } catch {
      return initialSavedLocations;
    }
  });

  const [newLocation, setNewLocation] = useState("");

    //const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    
 async function handleAddLocation(event) {
    event.preventDefault();
    const trimmed = newLocation.trim();
    if (!trimmed) return;

    const alreadyExists = savedLocations.some(
      (item) => item.city.toLowerCase() === trimmed.toLowerCase()
    );
    if (alreadyExists) {
    setError("Location already saved!");
    return;
}
    if (!alreadyExists) {
      const nextId =
        savedLocations.length > 0
          ? Math.max(...savedLocations.map((loc) => loc.id)) + 1
          : 1;

          try {
        setLoading(true);
        setError("");

        const result = await getweatherData(trimmed);

        if (!result) {
            throw new Error("Weather data not available");
        }
        
        const { data } = result;

      setSavedLocations((prev) => [
        ...prev,
        {
          id: nextId,
          city: data.city,
          country: data.country,
          temperature: data.temprature,
          condition: data.condition,
          //icon: "sun",
          humidity: data.humidity,
          windSpeed: data.windspeed,
          high: 28,
          low: 20,
        }
        
      ]);
      setNewLocation("")
    }
    catch (err) {
        setError(err.message);
    } finally {
        setLoading(false);
    }    
  }}
      function removeCity(id) {
    setSavedLocations((prev) =>
        prev.filter((city) => city.id !== id)
    );
}
useEffect(() => {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(savedLocations)
        );
    } catch (err) {
        console.error("Error saving locations:", err);
    }
}, [savedLocations]);
  return (
    <div className="saved-location">
      <div className="page-header">
        <div className="page-title-wrap">
          <div className="page-icon">
            <MapPin size={25} fill="blue" />
          </div>
          <p className="page-title">
            <u>Saved Location:</u>
          </p>
        </div>
      </div>

      <div className="add-location">
        <div className="add-title">
          <Plus size={20} />
          <p>Add Location</p>
        </div>

        <form className="input_add" onSubmit={handleAddLocation}>
          <input
            className="location-input"
            type="text"
            name="loc"
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            placeholder="Enter the location"
          />
          <button type="submit" className="add">
            Add
          </button>
          
        </form>

          {loading && <p>Loading weather...</p>}
          {error && <p>{error}</p>}

          {savedLocations.map((item) => (
            <Savedcard
                key={item.id}
                id={item.id}
                city={item.city}
                temperature={item.temperature}
                condition={item.condition}
                humidity={item.humidity}
                windSpeed={item.windSpeed}
                high={item.high}
                low = {item.low}
                onDelete={removeCity}

            />
          ))}
        
      </div>
    </div>
  );
}