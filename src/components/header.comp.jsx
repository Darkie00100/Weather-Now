import { MapPin,
    Moon,
    Sun,
    Bell,
    CloudSun
} from "lucide-react";

export default function Header(){
    return(
        <nav className="header">
            <div className="location-box">
                <MapPin size={15}/>
                <span> Benglore,India</span>
            </div>
            <div className="header-mid">
                <input
              type="text"
              placeholder="Search your city"
              className="searchbar"
            />
            </div>
            <div className="tables">
             <p>Daily</p>
             <p>Weekly</p>
            </div>
            <div className="toggle">
                    <span>Dark </span>
                <Moon 
                size={15}
                fill="#facc15" 
                />
                </div>
             <div className="corner-icons">
                <Bell
                fill="#ffffff"/>
                <CloudSun
                fill="#facc15" />
            </div> 
        </nav>
    )
}