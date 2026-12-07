import "../CSS/airquality.page.css"
import Card from "../components/pullutentsCard.comp";
import {Data,
    pollutants,
    aqiLevels,
    weeklyAQI
}from "../data/airquality.data"

import { Leaf,
    MapPin,
    ChartBar,
} from "lucide-react"

import React, { useMemo } from "react";
import Chart from "react-apexcharts";

export default function Airquality(){
    
    return (
        <div className="air-quality-mainCard">
            <div className="airQuality-page-header">
                <div className="page-title">
                    <Leaf size={20} fill="green"/>
                <span><h2>Air Quality</h2></span>
                </div>
                <p className="headnote">
                    Monito Air Quality and Understand your Environment
                </p>
                <div className="location">
                    <MapPin size={20} fill="blue"/>
                <span>{Data.location}</span>
                </div>
            </div>
            <div className="Monitor">
                <div className="monitor_title">
                    <h3 className="monitor-title"> AQI OVERVIWE</h3>
                </div>
                <div className="monitor_display">
                    <p className="display-data">{Data.aqi} </p>
                    <p className="display-data">{Data.status} </p>
                    <p className="display-data">{Data.location} </p>
                    <p className="display-data">{Data.advice} </p>

                </div>
                <div className="pollution-level">
                    <div className="level-title">
                        <ChartBar size={20} fill="blue"/>
                        <h4>Pollutants Levels</h4>
                    </div>
                                           <div className="pollutent_card">
                    {pollutants.map((item)=>(

                            <Card
                               key = {item.name}
                               name = {item.name}
                               value = {item.value}
                               description = {item.description}
                               status = {item.status}
                               />
                        
                        
                    ))}
                   </div>
                </div>
            </div>
        </div>
    )
}