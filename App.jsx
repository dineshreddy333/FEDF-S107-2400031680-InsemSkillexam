import React, { useState } from "react";
import "./App.css"; 

const events = [
  { date: "2025-10-10", title: "Hackathon", description: "College-wide hackathon event." },
  { date: "2025-10-15", title: "Seminar", description: "Guest lecture on AI trends." },
  { date: "2025-10-17", title: "Project Review", description: "Internal review for mini project." },
  { date: "2025-10-25", title: "Cultural Fest", description: "Annual cultural celebration." },
];

function App() {
  const [selectedDate, setSelectedDate] = useState(null);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleDateClick = (day) => {
    const clickedDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(clickedDate);
  };

  const selectedEvents = events.filter((event) => event.date === selectedDate);

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  return (
    <div className="calendar-container">
      <h2>
        {today.toLocaleString("default", { month: "long" })} {year}
      </h2>

      <div className="calendar-grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="day-name">{d}</div>
        ))}
        {days.map((day, index) =>
          day ? (
            <div
              key={index}
              className={`day-cell ${selectedDate === `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` ? "selected" : ""}`}
              onClick={() => handleDateClick(day)}
            >
              {day}
            </div>
          ) : (
            <div key={index} className="empty-cell"></div>
          )
        )}
      </div>

      <div className="event-section">
        <h3>Events on {selectedDate || "Select a date"}</h3>
        {selectedEvents.length > 0 ? (
          selectedEvents.map((event, index) => (
            <div key={index} className="event-card">
              <h4>{event.title}</h4>
              <p>{event.description}</p>
            </div>
          ))
        ) : (
          <p>No events for this date.</p>
        )}
      </div>
    </div>
  );
}

export default App;
