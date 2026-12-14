import { getCoordinates } from "./weather.data.js";

async function getAirQualityData(city) {

    try {

        // Get city coordinates
        const coordinates = await getCoordinates(city);

        const url = new URL(
            "https://air-quality-api.open-meteo.com/v1/air-quality"
        );

        url.search = new URLSearchParams({

            latitude: coordinates.latitude,
            longitude: coordinates.longitude,

            current: "us_aqi,pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone",

            timezone: "auto"

        });

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Air Quality API error");
        }

        const result = await response.json();

        if (!result.current) {
            throw new Error("Air quality data unavailable");
        }

        return {
            airQuality: result,
            coordinates
        };

    } catch (error) {

        console.log("Air Quality Error:", error);

        throw error;
    }
}

export default getAirQualityData;