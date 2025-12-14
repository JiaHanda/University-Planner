import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const dayCodes = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Timetable() {
  const { subjects } = useContext(AppContext);

  return (
    <div className="page">
      <h1>Weekly Timetable</h1>

      <p style={{ color: "#6b7280", marginBottom: 16 }}>
        Subjects are shown on the days you selected when adding them.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "16px",
        }}
      >
        {dayCodes.map((day) => {
          const subjectsForDay = subjects.filter(
            (s) => Array.isArray(s.days) && s.days.includes(day)
          );

          return (
            <div key={day} className="card">
              <h3 style={{ fontSize: "1rem", marginBottom: 8 }}>{day}</h3>
              {subjectsForDay.length === 0 ? (
                <p style={{ fontSize: 14, color: "#9ca3af" }}>Free day</p>
              ) : (
                <ul style={{ fontSize: 14 }}>
                  {subjectsForDay.map((s) => (
                    <li key={s.id} style={{ marginBottom: 4 }}>
                      {s.name} ({s.code})
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

