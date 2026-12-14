export const aqiLevels = [
    { level: "Good", range: "0–50", color: "#22C55E" },
    { level: "Moderate", range: "51–100", color: "#EAB308" },
    { level: "Poor", range: "101–150", color: "#F97316" },
    { level: "Unhealthy", range: "151–200", color: "#EF4444" },
    { level: "Severe", range: "201–300", color: "#A855F7" },
    { level: "Hazardous", range: "301–500", color: "#7F1D1D" }
];

export const aqiColorArray = aqiLevels.map(
    (item) => item.color
);


// Determine AQI status
export function getAQIStatus(aqi) {

    if (aqi == null || !Number.isFinite(Number(aqi))) {
        return "Unavailable";
    }

    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Poor";
    if (aqi <= 200) return "Unhealthy";
    if (aqi <= 300) return "Severe";

    return "Hazardous";
}


// Generate health advice
export function getAQIAdvice(aqi) {

    if (aqi == null || !Number.isFinite(Number(aqi))) {
        return "Air quality information is currently unavailable.";
    }

    if (aqi <= 50) {
        return "Air quality is good. Enjoy your outdoor activities.";
    }

    if (aqi <= 100) {
        return "Air quality is acceptable. Sensitive people should limit prolonged outdoor activities.";
    }

    if (aqi <= 150) {
        return "Sensitive groups may experience health effects. Reduce prolonged outdoor activities.";
    }

    if (aqi <= 200) {
        return "Everyone may begin to experience health effects. Limit outdoor activities.";
    }

    if (aqi <= 300) {
        return "Health alert! Avoid prolonged outdoor activities.";
    }

    return "Health emergency! Avoid outdoor exposure.";
}