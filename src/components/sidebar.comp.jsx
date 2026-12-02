import {
  LayoutGrid,
  Map,
  ChartBar,
  Heart,
  Calendar,
  Wind,
  Settings
} from "lucide-react";

function Sidebar() {
    const menu = [
        {name:"Dashboard",icon:LayoutGrid},
        {name:"Map",icon:Map},
        {name:"Charts",icon:ChartBar},
        {name:"Saved Location",icon:Heart},
        {name:"Calendar",icon:Calendar},
        {name:"Air Quality",icon:Wind},
        {name:"Settings",icon:Settings}
    ]

  return (
    <div className="side_bar">
      <aside>
        <h4>WEATHER NOW</h4>
        {menu.map((item)=>{
            const Icon=item.icon;
        return(
            <div className="icons" key={item.name}>
                <Icon/>
                <span>{ item.name}</span>
            </div>
        )
        })}
      </aside>
      
    </div>
  );
}

export default Sidebar;
