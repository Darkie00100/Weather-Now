
import { calendarData } from "../data/calender.data";
import "../CSS/calender.page.css"
function CalendarGrid() {

    const year = new Date().getFullYear();
    const month = new Date().getMonth();

    // Find the weekday of the first date
    const firstDay = new Date(year, month, 1).getDay();

    // Find total days in the month
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Generate all dates
    const days = Array.from(
        { length: totalDays },
        (_, index) => index + 1
    );
    //const days = [];
// for (let i = 0; i < totalDays; i++) {
//   days.push(i + 1);
// } used to create an arrays with total number of days 1 t0 28/29/30/31
    // Weekday names
    const weekdays = [
        "Sun", "Mon", "Tue",
        "Wed", "Thu", "Fri", "Sat"
    ];

    return (
        <div className="calendar-container">

            <div className="weekdays">
                {weekdays.map((day) => (
                    <div key={day}>{day}</div>
                ))}
            </div>

            <div className="calendar-grid">

                {/* Empty spaces */}
                {Array.from({ length: firstDay }).map((_, index) => (
                    <div key={`empty-${index}`}></div>
                ))}

                {/* Actual dates */}
                {days.map((day) => {

                    const weather = calendarData.find(
                        (item) => item.date === day
                    );

                    return (
                        <div className="day-card" key={day}>
                            <span>{day}</span>

                            {weather && (
                                <>
                                    <h2>{weather.icon}</h2>
                                    <p>{weather.maxTemp}°C</p>
                                    <small>{weather.condition}</small>
                                </>
                            )}
                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default CalendarGrid;
