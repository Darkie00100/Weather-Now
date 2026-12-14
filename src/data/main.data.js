import main from "./weather.data";

function getWeatherCondition(code) {
    const conditions = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Rime Fog",
        51: "Light Drizzle",
        53: "Moderate Drizzle",
        55: "Dense Drizzle",
        61: "Light Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        71: "Light Snow",
        73: "Moderate Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Moderate Rain Showers",
        82: "Heavy Rain Showers",
        95: "Thunderstorm",
        96: "Thunderstorm with Hail",
        99: "Heavy Thunderstorm"
    };

    return conditions[code] || "Unknown";
}

async function  getweatherData(city) {
    const result = await main(city);
    const weather = result.weather;
    const cityinfo = result.coordinates;

    const now = new Date(weather.current.time);
const data = {
    city: cityinfo.city,
    country:cityinfo.country,
    temprature:weather.current.temperature_2m,
    condition: getWeatherCondition(weather.current.weather_code),
    feelsLike:weather.current.apparent_temperature,
    humidity:weather.current.relative_humidity_2m,
    windspeed:weather.current.wind_speed_10m,
    pressure:weather.current.surface_pressure,
    visibility:weather.current.visibility/ 1000,

    year:now.getFullYear(),
    month: now.getMonth()+1,
    day: now.getDate(),
    hour: now.getHours(),
    minutes: now.getMinutes(),
    second: now.getSeconds()

};

const selectedHours = [6, 11, 14, 19, 23];
const targetDate = (weather.current?.time || weather.hourly.time[0] || "").slice(0, 10);

const chartdata = weather.hourly.time
  .map((time, index) => {
    const date = new Date(time);
    const hour = date.getHours();

    return {
      dateStr: String(time).slice(0, 10),
      hour,
      time: `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`,
      temp: weather.hourly.temperature_2m[index],
    };
  })
  .filter((item) => item.dateStr === targetDate && selectedHours.includes(item.hour))
  .map(({ hour, time, temp }) => ({ hour, time, temp }));

        const today = weather.current.time.slice(0, 10);

const hourlyData = weather.hourly.time
  .map((timeStr, index) => {
    const date = new Date(timeStr);

    return {
      dateStr: timeStr.slice(0, 10),
      time: date
        .toLocaleTimeString("en-US", {
          hour: "numeric",
          hour12: true,
        })
        .replace(" ", ""),
      temp: weather.hourly.temperature_2m[index],
    };
  })
  .filter((item) => item.dateStr === today)
  .map(({ time, temp }) => ({ time, temp }));

  const calendarData = weather.daily.time.map((date, index) => {

    const condition = getWeatherCondition(
        weather.daily.weather_code[index]
    );

    return {
        date: date,
        day: new Date(date).toLocaleDateString("en-US", {
            weekday: "short"
        }),
        condition: condition,
        maxTemp: weather.daily.temperature_2m_max[index],
        minTemp: weather.daily.temperature_2m_min[index],
        humidity: weather.daily.relative_humidity_2m_mean[index],
        windSpeed: weather.daily.wind_speed_10m_max[index],
        rainChance: weather.daily.precipitation_probability_max[index]
    };
});

return {
    data,
    chartdata,
    hourlyData,
    calendarData
};
}
export default getweatherData;
































// const now = new Date();

// export const data = {
//     city:"Bengaluru",
//     country:"India",
//     temprature:24,
//     condition:"Partly Cloud",
//     feelsLike:26,
//     humidity:68,
//     windspeed:12,
//     pressure:1012,
//     visibility:10,

//     year:now.getFullYear(),
//     month: now.getMonth()+1,
//     day: now.getDate(),
//     hour: now.getHours(),
//     minutes: now.getMinutes(),
//     second: now.getSeconds()

// };
// export const chartdata=[
//     {time:"6AM",temp:21},
//     {time:"10AM",temp:26},
//     {time:"1PM",temp:30},
//     {time:"5PM",temp:24},
//     {time:"9PM",temp:19},
//     {time:"11PM",temp:16},
    
// ]

// export const hourlyData = [
//   { time: "12AM", temp: 15.5 },
//   { time: "1AM", temp: 14.9 },
//   { time: "2AM", temp: 14.6 },
//   { time: "3AM", temp: 14.5 },
//   { time: "4AM", temp: 14.5 },
//   { time: "5AM", temp: 17.3 },
//   { time: "6AM", temp: 21 },
//   { time: "7AM", temp: 22.6 },
//   { time: "8AM", temp: 23.8 },
//   { time: "9AM", temp: 24.8 },
//   { time: "10AM", temp: 26 },
//   { time: "11AM", temp: 27.6 },
//   { time: "12PM", temp: 29.3 },
//   { time: "1PM", temp: 30 },
//   { time: "2PM", temp: 29.3 },
//   { time: "3PM", temp: 27.7 },
//   { time: "4PM", temp: 25.7 },
//   { time: "5PM", temp: 24 },
//   { time: "6PM", temp: 22.7 },
//   { time: "7PM", temp: 21.5 },
//   { time: "8PM", temp: 20.3 },
//   { time: "9PM", temp: 19 },
//   { time: "10PM", temp: 17.3 },
//   { time: "11PM", temp: 16 },
// ];