export const Data = {
    aqi: 78,
    status: "Moderate",
    location: "Bengaluru",
    lastUpdated: "Today, 10:30 AM",
    advice: "Air quality is acceptable. Sensitive people should limit prolonged outdoor activities.",
};

export const pollutants = [
    {
        name: "PM2.5",
        value: 24,
        unit: "µg/m³",
        status: "Moderate",
        description: "Fine particulate matter"
    },
    {
        name: "PM10",
        value: 48,
        unit: "µg/m³",
        status: "Good",
        description: "Coarse particulate matter"
    },
    {
        name: "CO",
        value: 0.8,
        unit: "mg/m³",
        status: "Good",
        description: "Carbon monoxide"
    },
    {
        name: "NO₂",
        value: 18,
        unit: "µg/m³",
        status: "Good",
        description: "Nitrogen dioxide"
    },
    {
        name: "SO₂",
        value: 7,
        unit: "µg/m³",
        status: "Good",
        description: "Sulfur dioxide"
    },
    {
        name: "O₃",
        value: 65,
        unit: "µg/m³",
        status: "Moderate",
        description: "Ground-level ozone"
    }
];

export const aqiLevels = [
    { level: "Good", range: "0–50", color: "#22C55E" },
    { level: "Moderate", range: "51–100", color: "#EAB308" },
    { level: "Poor", range: "101–150", color: "#F97316" },
    { level: "Unhealthy", range: "151–200", color: "#EF4444" },
    { level: "Severe", range: "201–300", color: "#A855F7" },
    { level: "Hazardous", range: "301–500", color: "#7F1D1D" }
];
export const aqiColorArray = aqiLevels.map((item)=>item.color);
//export const aqiColors = aqiLevels.map((item) => item.color);
export const weeklyAQI = [
    { day: "Mon", aqi: 65 },
    { day: "Tue", aqi: 72 },
    { day: "Wed", aqi: 58 },
    { day: "Thu", aqi: 90 },
    { day: "Fri", aqi: 82 },
    { day: "Sat", aqi: 70 },
    { day: "Sun", aqi: 78 }
];