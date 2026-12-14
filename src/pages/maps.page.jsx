import "../CSS/map.page.css";
import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import getweatherData from "../data/main.data.js";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// **** Leaflet marker configuration *****
L.Marker.prototype.options.icon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});


const API_KEY = import.meta.env.VITE_OWM_API_KEY;


const WEATHER_LAYERS = [
  { id: "clouds_new", label: "Clouds" },
  { id: "precipitation_new", label: "Precipitation" },
  { id: "temp_new", label: "Temperature" },
  { id: "wind_new", label: "Wind" },
];


const SAVED_CITIES = [
  { id: 1, city: "Bengaluru", lat: 12.9716, lng: 77.5946 },
  { id: 2, city: "Mysuru", lat: 12.2958, lng: 76.6394 },
  { id: 3, city: "Delhi", lat: 28.6139, lng: 77.209 },
];


function RecenterMap({ center, zoom }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);

  return null;
}

export default function Maps() {
  const [query, setQuery] = useState("");

  const [center, setCenter] = useState([12.9716, 77.5946]);

  const [zoom, setZoom] = useState(7);

  const [activeLayer, setActiveLayer] = useState("clouds_new");

  const [searchedPlace, setSearchedPlace] = useState(null);

  const [statusMsg, setStatusMsg] = useState("");

  const [loading, setLoading] = useState(false);

  
  const [cityWeather, setCityWeather] = useState({});


  const [weatherLoading, setWeatherLoading] = useState(true);

  const [error, setError] = useState("");

  
  useEffect(() => {
    let cancelled = false;

    async function fetchSavedCitiesWeather() {
      try {
        setWeatherLoading(true);
        setError("");

        const results = await Promise.all(
          SAVED_CITIES.map(async (loc) => {
            const result = await getweatherData(loc.city);

            if (!result || !result.data) {
              throw new Error(`Weather unavailable for ${loc.city}`);
            }

            return {
              id: loc.id,
              weather: result.data,
            };
          })
        );

        if (cancelled) return;

        const weatherObject = {};

        results.forEach((item) => {
          weatherObject[item.id] = item.weather;
        });

        setCityWeather(weatherObject);

      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to fetch weather data.");
        }
      } finally {
        if (!cancelled) {
          setWeatherLoading(false);
        }
      }
    }

    fetchSavedCitiesWeather();

    return () => {
      cancelled = true;
    };
  }, []);

  // Search city or place
  async function handleSearch(e) {
    e.preventDefault();

    const trimmed = query.trim();

    if (!trimmed) return;

    setStatusMsg("");

    
    const localMatch = SAVED_CITIES.find(
      (item) => item.city.toLowerCase() === trimmed.toLowerCase()
    );

    if (localMatch) {
      const coords = [localMatch.lat, localMatch.lng];

      setCenter(coords);
      setZoom(10);

      setSearchedPlace({
        name: localMatch.city,
        coords,
        weather: cityWeather[localMatch.id] || null,
      });

      return;
    }

  
    setLoading(true);

    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
        trimmed
      )}`;

      const res = await fetch(url, {
        headers: {
          Accept: "application/json",
        },
      });

      if (!res.ok) {
        throw new Error("Location search failed.");
      }

      const places = await res.json();

      if (!Array.isArray(places) || places.length === 0) {
        setStatusMsg(`No place found for "${trimmed}".`);
        return;
      }

      const place = places[0];

      const coords = [
        Number(place.lat),
        Number(place.lon),
      ];

      const placeName = place.display_name.split(",")[0];

      setCenter(coords);
      setZoom(10);

      
      const result = await getweatherData(placeName);

      if (!result || !result.data) {
        throw new Error("Weather data unavailable for this location.");
      }

      setSearchedPlace({
        name: placeName,
        fullName: place.display_name,
        coords,
        weather: result.data,
      });

    } catch (err) {
      setStatusMsg(
        err.message || "Could not search right now. Check your connection."
      );
    } finally {
      setLoading(false);
    }
  }

  
  const weatherTileUrl = `https://tile.openweathermap.org/map/${activeLayer}/{z}/{x}/{y}.png?appid=${API_KEY}`;

  return (
    <div className="weather-map-page">

      
      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "10px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city or place to view on map..."
          style={{
            padding: "8px 12px",
            minWidth: "240px",
          }}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "View on Map"}
        </button>
      </form>

      {statusMsg && (
        <p style={{ margin: "0 0 10px", color: "#f97316" }}>
          {statusMsg}
        </p>
      )}

  
      {weatherLoading && <p>Loading saved city weather...</p>}

      {error && (
        <p style={{ color: "#f97316" }}>
          {error}
        </p>
      )}

      {/* Layer controls */}
      <div
        className="layer-controls"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "12px",
        }}
      >
        {WEATHER_LAYERS.map((layer) => (
          <button
            key={layer.id}
            type="button"
            onClick={() => setActiveLayer(layer.id)}
            style={{
              fontWeight: activeLayer === layer.id ? "700" : "400",
            }}
          >
            {layer.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => {
            setCenter([20, 0]);
            setZoom(2);
            setSearchedPlace(null);
          }}
        >
          World View
        </button>
      </div>

      {/* Map */}
      <div
        style={{
          height: "100%",
          width: "100%",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <MapContainer
          center={center}
          zoom={zoom}
          style={{
            height: "100%",
            width: "100%",
          }}
        >

          <RecenterMap center={center} zoom={zoom} />

          {/* Base map */}
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />

          {/* Weather overlay */}
          <TileLayer
            key={activeLayer}
            attribution="&copy; OpenWeatherMap"
            url={weatherTileUrl}
            opacity={0.9}
            zIndex={10}
          />

          {/* Saved city markers */}
          {SAVED_CITIES.map((loc) => {
            const weather = cityWeather[loc.id];

            return (
              <Marker
                key={loc.id}
                position={[loc.lat, loc.lng]}
                eventHandlers={{
                  click: () => {
                    setCenter([loc.lat, loc.lng]);
                    setZoom(10);
                  },
                }}
              >
                <Popup>
                  <strong>{loc.city}</strong>

                  <br />

                  {weatherLoading
                    ? "Loading weather..."
                    : weather
                    ? `${weather.temprature}°C — ${weather.condition}`
                    : "Weather unavailable"}
                </Popup>
              </Marker>
            );
          })}

          {/* Searched location marker */}
          {searchedPlace && (
            <Marker position={searchedPlace.coords}>
              <Popup>
                <strong>{searchedPlace.name}</strong>

                <br />

                {searchedPlace.weather
                  ? `${searchedPlace.weather.temprature}°C — ${searchedPlace.weather.condition}`
                  : "Weather unavailable"}
              </Popup>
            </Marker>
          )}

        </MapContainer>
      </div>
    </div>
  );
}