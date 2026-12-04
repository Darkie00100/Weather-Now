const now = new Date();

export const data = {
    city:"Bengaluru",
    country:"India",
    temprature:24,
    condition:"Partly Cloud",
    feelsLike:26,
    humidity:68,
    windspeed:12,
    pressure:1012,
    visibility:10,

    year:now.getFullYear(),
    month: now.getMonth()+1,
    day: now.getDay(),
    hour: now.getHours(),
    minutes: now.getMinutes(),
    second: now.getSeconds()

};
export const chartdata=[
    {time:"6AM",temp:21},
    {time:"10AM",temp:26},
    {time:"1PM",temp:30},
    {time:"5PM",temp:24},
    {time:"9PM",temp:19},
    {time:"11PM",temp:16},
    
]

export const hourlyData = [
  { time: "12AM", temp: 15.5 },
  { time: "1AM", temp: 14.9 },
  { time: "2AM", temp: 14.6 },
  { time: "3AM", temp: 14.5 },
  { time: "4AM", temp: 14.5 },
  { time: "5AM", temp: 17.3 },
  { time: "6AM", temp: 21 },
  { time: "7AM", temp: 22.6 },
  { time: "8AM", temp: 23.8 },
  { time: "9AM", temp: 24.8 },
  { time: "10AM", temp: 26 },
  { time: "11AM", temp: 27.6 },
  { time: "12PM", temp: 29.3 },
  { time: "1PM", temp: 30 },
  { time: "2PM", temp: 29.3 },
  { time: "3PM", temp: 27.7 },
  { time: "4PM", temp: 25.7 },
  { time: "5PM", temp: 24 },
  { time: "6PM", temp: 22.7 },
  { time: "7PM", temp: 21.5 },
  { time: "8PM", temp: 20.3 },
  { time: "9PM", temp: 19 },
  { time: "10PM", temp: 17.3 },
  { time: "11PM", temp: 16 },
];