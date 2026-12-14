

async function fetchdata(latitude, longitude) {
    const url = new URL("https://api.open-meteo.com/v1/forecast");

    url.search = new URLSearchParams({
        latitude,
        longitude,
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure,visibility",
        hourly: "temperature_2m,precipitation_probability",
        daily: "weather_code,temperature_2m_max,temperature_2m_min,relative_humidity_2m_mean,wind_speed_10m_max,precipitation_probability_max",
        forecast_days: "7",
        timezone: "auto"
    });

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("HTTP code error");
        }

        return await response.json();

    } catch (error) {
        console.log("Error:", error);
        throw error;
    }
}

 let latitude, longitude;
 
 export async function getCoordinates(city) {
    try {
        const cordinateurl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=5&language=en&format=json`
    const response = await fetch(cordinateurl);
    if(!response.ok){
        throw new Error("http code Error");
    }
    const result = await response.json();
   // console.log("Geocoding response:", result);
    if (!result.results || result.results.length === 0) {
    throw new Error("City not found");
}
//console.log(result);
 return{    
latitude : result.results[0].latitude,
longitude : result.results[0].longitude,
city: result.results[0].name,
country: result.results[0].country
}
    } catch (error) {
        console.log("Error:",error);
        throw error;
    }
}
 
async function main(City) {
    const coordinates = await getCoordinates(City);

     const weather = await fetchdata(
        coordinates.latitude,
        coordinates.longitude
    );

    return{ weather,
        coordinates
    };
}
 


export default main;
