import { useContext, useState } from "react";
import { CityContext } from "./context.comp";

import {
    MapPin,
    Moon,
    Bell,
    CloudSun
} from "lucide-react";

export default function Header() {

    const { city, setCity } = useContext(CityContext);
    const [input, setInput] = useState("");

    function handleSearch(e) {
        e.preventDefault();

        if (input.trim()) {
            setCity(input.trim());
            setInput("");
        }
    }

    return (
        <nav className="header">

            <div className="location-box">
                <MapPin size={15} />
                <span>{city}, India</span>
            </div>

            <div className="header-mid">
                <form onSubmit={handleSearch}>
                    <input
                        type="text"
                        placeholder="Search your city"
                        className="searchbar"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                </form>
            </div>

            {/* Keep your remaining header elements here */}

        </nav>
    );
}