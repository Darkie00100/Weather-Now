import CalendarGrid from "../components/calender.comp.jsx";
import "../CSS/calender.page.css";

export default function CalendarPage() {
    return (
        <div className="main_cal">
            <h1>Weather Calendar</h1>
            <CalendarGrid />
        </div>
    );
}