async function getCoordinates(city) {
  try {
    // 1. Use encodeURIComponent to safely handle cities with spaces (e.g., "New Delhi")
    const coordinateUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;
    
    const response = await fetch(coordinateUrl);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();
    console.log("result:->",result)

    if (!result.results || result.results.length === 0) {
      throw new Error(`City "${city}" not found`);
    }

    // 2. Uncommented the return block so the caller receives the data
    return {
      latitude: result.results[0].latitude,
      longitude: result.results[0].longitude
    };

  } catch (error) {
    console.error("Geocoding failed:", error.message);
    throw error;
  }
}

// 3. Handle the returned Promise when calling the function
const city = "Mysuru";

getCoordinates(city)
  .then(coords => console.log(`Coordinates for ${city}:`, coords))
  .catch(err => console.log("Handled error:", err.message));
