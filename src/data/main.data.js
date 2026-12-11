import main from "./weather.data";

async function  getweatherData(city) {
    const result = await main(city);
    const weather = result.weather;
    const cityinfo = result.coordinates;

    const now = new Date(weather.current.time);
const data = {
    city: cityinfo.name,
    country:cityinfo.country,
    temprature:weather.current.temperature_2m,
    condition:"Partly Cloud",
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

const selectedHours = [6, 10, 13, 17, 21, 23];

 const chartdata = weather.hourly.time
    .map((time,index)=>{
        const date = new Date(time)
        const hour = date.getHours()
        return{
            hour,
            time: date.toLocaleTimeString("en-US", {
                hour: "2-digit",
                hour12: true
            }),
            temp:weather.hourly.temperature_2m[index] 
            //weather.hourly.temperature_2m[index]
        }
    }).filter(item=>selectedHours.includes(item.hour))
    .filter(item=>item.hour>=0)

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

return { data, chartdata, hourlyData 
    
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