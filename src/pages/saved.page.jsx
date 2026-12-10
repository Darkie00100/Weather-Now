import { Bookmark, MapPin, Plus } from "lucide-react";
import "../CSS/savedLocation.page.css";
import Savedcard from "../components/saved.cpm";
import { initialSavedLocations } from "../data/savedlocation.data";
import { useEffect, useState } from "react";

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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedLocations));
    } catch {
      // Ignore quota/storage errors
      return "Error while saving Location";
    }
  }, [savedLocations]);

  function handleAddLocation(event) {
    event.preventDefault();
    const trimmed = newLocation.trim();
    if (!trimmed) return;

    const alreadyExists = savedLocations.some(
      (item) => item.city.toLowerCase() === trimmed.toLowerCase()
    );

    if (!alreadyExists) {
      const nextId =
        savedLocations.length > 0
          ? Math.max(...savedLocations.map((loc) => loc.id)) + 1
          : 1;

      setSavedLocations((prev) => [
        ...prev,
        {
          id: nextId,
          city: trimmed,
          country: "India",
          temperature: 25,
          condition: "Clear",
          icon: "sun",
          humidity: 60,
          windSpeed: 10,
          high: 28,
          low: 20,
        },
      ]);
    }
    setNewLocation("");
  }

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
          {savedLocations.city}
        </form>

        
          {savedLocations.map((item) => (
            <Savedcard
                key={item.city}
                city={item.city}
                temperature={item.temperature}
                condition={item.condition}
                humidity={item.humidity}
                windSpeed={item.windSpeed}
                high={item.high}
                low = {item.low}
            />
          ))}
        
      </div>
    </div>
  );
}