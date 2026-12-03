import "../CSS/maincard.css";
import { data } from "../data/weather.data.js";
import {
     Wind,
     Calendar,
     Clock,
     Droplets,
     Gauge,
     Eye
} from "lucide-react";
import HourlyTempChart from "./chart.comp.jsx";

export default function Herocard(){
    return(
        <div className="maincard">
            <div className="leftcard">
            <h1 className="clody-sun">🌤️</h1>
           <h1 className="temp">{data.temprature} °C</h1>
           <h3 className="location">{data.city}, {data.country} </h3>
           <div className="wind">
            <Wind/>
            <span>  RealFeel : {data.feelsLike} </span>
           </div>
           <br />
           <hr />
           <div className="dateTime">
            <div className="date">
                <Calendar/>
                <span>{data.day}/{data.month}/{data.year}</span>
            </div>
            <div className="time">
                <Clock/>
                <span>{data.hour}:{data.minutes}:{data.second} </span>
            </div>
           </div>
            </div>
            <div className="rightcard">
                 <div className="chart">
                    <h2 >Temperature Chart :</h2>
                    <HourlyTempChart/>
                 </div>
                 <br />
                 <div className="weather-details">
                    <div className="humid">
                     <span>Humidity :</span>
                     <Droplets size={18} />
                     <span>{data.humidity} %</span>
                    </div>

                    <div className="windspeed">
                     <span>Windspeed :</span>
                     <Wind size={18} />
                     <span>{data.windspeed} km/h</span>
                    </div>

                    <div className="pressure">
                      <span>Pressure :</span>
                     <Gauge size={18} />
                     <span>{data.pressure} hPa</span>
                    </div>

                    <div className="visibility">
                     <span>Visibility :</span>
                     <Eye size={18} />
                     <span>{data.visibility} Km</span>
                    </div>
                 </div>

            </div>
        </div>
    )
}