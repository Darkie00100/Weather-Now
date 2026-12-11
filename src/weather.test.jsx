
import { useState,useEffect } from "react";
import main from "./data/weather.data";

export default function Test(){
    const [weather,setWeather] = useState(null)
    const[load,setLoad] = useState(true)
    const city = 'Mysuru';
    useEffect(()=>{
        async function featchWeather(city) {
            try {
                const data = await main(city)
        
         setWeather(data);
            } catch (error) {
                console.log("Error:",error)
            }
            finally{
                setLoad(false)
            }
        }
        featchWeather(city)
        
    },[city])
    return(
        <div className="test">

            {load && <p>Loading data.....</p>}
            {weather &&
<div className="weather-data">
                                <h2> {weather.current.time} </h2>
                <h3>{weather.current.temperature_2m} </h3>

</div>
            }
        </div>
    )
}