import {
  LayoutGrid,
  Map,
  ChartBar,
  Heart,
  Calendar,
  Wind,
  Settings
} from "lucide-react";
import { NavLink } from "react-router-dom";
function Sidebar() {
    const menu = [
        {name:"Dashboard",icon:LayoutGrid ,path:"/"},
        {name:"Map",icon:Map,path:"/maps"},
        {name:"Charts",icon:ChartBar,path:"/charts"},
        {name:"Saved Location",icon:Heart,path:"/saved"},
        {name:"Calendar",icon:Calendar,path:"/calendar"},
        {name:"Air Quality",icon:Wind,path:"/air-quality"},
        //{name:"Settings",icon:Settings,path:"/settings"}
    ]

  return (
    <div className="side_bar">
      <aside>
        <h4>WEATHER NOW</h4>
        {menu.map((item)=>{
            const Icon=item.icon;
         return(
             <NavLink
              key={item.name}
              to={item.path}
              className={({isActive})=> isActive? "iconsActive":"icons"}
             >
                <Icon/>
                <span>{ item.name}</span>
          </NavLink>
         );
        })}
      </aside>
      
    </div>
  );
}

export default Sidebar;
