import "../CSS/airquality.page.css";

import Card from "../components/pullutentsCard.comp";

import {
    getAQIStatus,
    getAQIAdvice
} from "../data/airquality.data.js";

import getAirQualityData from "../data/airquality.api.js";

import {
    Leaf,
    MapPin,
    ChartBar
} from "lucide-react";

import {
    useContext,
    useEffect,
    useState
} from "react";

import { CityContext } from "../components/context.comp";


export default function Airquality() {

    const { city } = useContext(CityContext);

    const [airData, setAirData] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    useEffect(() => {

        let cancelled = false;

        async function fetchAirQuality() {

            try {

                setLoading(true);
                setError("");

                const result = await getAirQualityData(city);

                if (!cancelled) {
                    setAirData(result);
                }

            } catch (err) {

                if (!cancelled) {
                    setError(err.message);
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchAirQuality();

        return () => {
            cancelled = true;
        };

    }, [city]);


    if (loading) {
        return <p>Loading air quality...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!airData) {
        return null;
    }


    const current = airData.airQuality.current;

    const aqi = current.us_aqi;

    const status = getAQIStatus(aqi);

    const advice = getAQIAdvice(aqi);


    // Dynamic pollutant data
    const pollutants = [

        {
            name: "PM2.5",
            value: current.pm2_5,
            unit: "µg/m³",
            description: "Fine particulate matter"
        },

        {
            name: "PM10",
            value: current.pm10,
            unit: "µg/m³",
            description: "Coarse particulate matter"
        },

        {
            name: "CO",
            value: current.carbon_monoxide == null
                ? null
                : (current.carbon_monoxide / 1000).toFixed(2),
            unit: "mg/m³",
            description: "Carbon monoxide"
        },

        {
            name: "NO₂",
            value: current.nitrogen_dioxide,
            unit: "µg/m³",
            description: "Nitrogen dioxide"
        },

        {
            name: "SO₂",
            value: current.sulphur_dioxide,
            unit: "µg/m³",
            description: "Sulfur dioxide"
        },

        {
            name: "O₃",
            value: current.ozone,
            unit: "µg/m³",
            description: "Ground-level ozone"
        }

    ];


    return (

        <div className="air-quality-mainCard">

            <div className="airQuality-page-header">

                <div className="page-title">

                    <Leaf size={20} fill="green" />

                    <span>
                        <h2>Air Quality</h2>
                    </span>

                </div>


                <p className="headnote">
                    Monitor Air Quality and Understand your Environment
                </p>


                <div className="location">

                    <MapPin size={20} fill="blue" />

                    <span>
                        {airData.coordinates.city},
                        {" "}
                        {airData.coordinates.country}
                    </span>

                </div>

            </div>


            <div className="Monitor">

                <div className="monitor_title">

                    <h3 className="monitor-title">
                        AQI OVERVIEW
                    </h3>

                </div>


                <div className="monitor_display">

                    <p className="display-data">
                        {aqi ?? "N/A"}
                    </p>

                    <p className="display-data">
                        {status}
                    </p>

                    <p className="display-data">
                        {airData.coordinates.city}
                    </p>

                    <p className="display-data">
                        {advice}
                    </p>

                </div>


                <div className="pollution-level">

                    <div className="level-title">

                        <ChartBar size={20} fill="blue" />

                        <h4>Pollutants Levels</h4>

                    </div>


                    <div className="pollutent_card">

                        {pollutants.map((item) => (

                            <Card
                                key={item.name}
                                name={item.name}
                                value={item.value ?? "N/A"}
                                unit={item.unit}
                                description={item.description}
                                status={status}
                            />

                        ))}

                    </div>

                </div>

            </div>

        </div>

    );
}