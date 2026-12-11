import { Routes, Route } from "react-router-dom";
import {CityProvider} from "./components/context.comp"

import "./App.css";
import MainLayout from "./components/MainLayout.comp";
import Dashboard from "./pages/dashboard.page";
import AirQuality from "./pages/airQuality.page";
import Calendar from "./pages/calender.page";
import Charts from "./pages/chart.page";
import Maps from "./pages/maps.page";
import SavedLocations from "./pages/saved.page";
import Settings from "./pages/settings.page";

function App() {
    return (
        <CityProvider>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/maps" element={<Maps />} />
                    <Route path="/charts" element={<Charts />} />
                    <Route path="/saved" element={<SavedLocations />} />
                    <Route path="/calendar" element={<Calendar />} />
                    <Route path="/air-quality" element={<AirQuality />} />
                    <Route path="/settings" element={<Settings />} />
                </Route>
            </Routes>
        </CityProvider>
    );
}

export default App;