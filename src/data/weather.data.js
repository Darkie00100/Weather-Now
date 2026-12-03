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
