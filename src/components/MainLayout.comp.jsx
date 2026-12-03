
import Sidebar from "./sidebar.comp.jsx";
import Header from "./header.comp.jsx";
import { Outlet } from "react-router-dom";

function Mainlayout() {
    return (
        <div className="mainlayout">

            <div className="navside">
                <Sidebar />
            </div>

            <div className="hero">
                <Header />

                <Outlet />

            </div>

        </div>
    );
}

export default Mainlayout;