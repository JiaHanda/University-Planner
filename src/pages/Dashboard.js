import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Dashboard() {
  const { subjects, assignments } = useContext(AppContext);

  const totalSubjects = subjects.length;
  const totalAssignments = assignments.length;
  const pendingAssignments = assignments.filter((a) => !a.completed).length;

  const totalClasses = subjects.reduce((sum, s) => sum + s.total, 0);
  const totalAttended = subjects.reduce((sum, s) => sum + s.attended, 0);
  let overallPercent = 0;
  if (totalClasses > 0) {
    overallPercent = Math.round((totalAttended / totalClasses) * 100);
  }

  const dayCodes = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const todayIndex = new Date().getDay();
  const todayCode = dayCodes[todayIndex];

  const todaysSubjects = subjects.filter(
    (s) => Array.isArray(s.days) && s.days.includes(todayCode)
  );

  const subjectsWithTargets = subjects.map((s) => {
    const percentage =
      s.total === 0 ? 0 : Math.round((s.attended / s.total) * 100);
    const hasTarget = typeof s.target === "number";
    const belowTarget = hasTarget && percentage < s.target;

    return {
      id: s.id,
      name: s.name,
      code: s.code,
      percentage,
      target: hasTarget ? s.target : null,
      belowTarget,
    };
  });

  return (
    <div className="page">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: "2rem", marginBottom: 6 }}>
          University Planner
        </h1>
        <p style={{ color: "#6b7280" }}>
          A complete overview of your subjects, assignments, and attendance.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "18px",
          marginBottom: "28px",
        }}
      >
        <div className="card pink">
          <span style={{ fontSize: 12, textTransform: "uppercase", color: "#9ca3af", letterSpacing: 1 }}>
            Subjects
          </span>
          <h3 style={{ fontSize: "1.25rem", marginTop: 6 }}>{totalSubjects}</h3>
          <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 4 }}>
            Total this semester
          </p>
        </div>

        <div className="card blue">
          <span style={{ fontSize: 12, textTransform: "uppercase", color: "#9ca3af", letterSpacing: 1 }}>
            Assignments
          </span>
          <h3 style={{ fontSize: "1.25rem", marginTop: 6 }}>
            {totalAssignments}
          </h3>
          <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 4 }}>
            Created in planner
          </p>
        </div>

        <div className="card green">
          <span style={{ fontSize: 12, textTransform: "uppercase", color: "#9ca3af", letterSpacing: 1 }}>
            Pending
          </span>
          <h3 style={{ fontSize: "1.25rem", marginTop: 6 }}>
            {pendingAssignments}
          </h3>
          <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 4 }}>
            Yet to complete
          </p>
        </div>

        <div className="card">
          <span style={{ fontSize: 12, textTransform: "uppercase", color: "#9ca3af", letterSpacing: 1 }}>
            Overall attendance
          </span>
          <h3 style={{ fontSize: "1.25rem", marginTop: 6 }}>
            {overallPercent}%
          </h3>
          <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 4 }}>
            Across all subjects
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gap: "18px", gridTemplateColumns: "2fr 3fr" }}>
        <div className="card">
          <h2 style={{ fontSize: "1.1rem", marginBottom: 10 }}>
            Today&apos;s Classes <span style={{ color: "#9ca3af" }}>({todayCode})</span>
          </h2>
          {todaysSubjects.length === 0 ? (
            <p style={{ fontSize: 14, color: "#9ca3af" }}>
              No classes scheduled for today
            </p>
          ) : (
            <ul style={{ fontSize: 14 }}>
              {todaysSubjects.map((s) => (
                <li key={s.id} style={{ marginBottom: 6 }}>
                  <strong>{s.name}</strong> ({s.code}) – {s.prof}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <h2 style={{ fontSize: "1.1rem", marginBottom: 10 }}>
            Attendance Alerts
          </h2>
          {subjectsWithTargets.length === 0 ? (
            <p style={{ fontSize: 14, color: "#9ca3af" }}>
              Set targets for your subjects to see gentle reminders here.
            </p>
          ) : (
            <ul style={{ fontSize: 14 }}>
              {subjectsWithTargets.map((s) => (
                <li
                  key={s.id}
                  style={{
                    marginBottom: 6,
                    color: s.belowTarget ? "#b91c1c" : "#15803d",
                  }}
                >
                  {s.name} ({s.code}): {s.percentage}%{" "}
                  {s.target !== null && ` / target ${s.target}%`}{" "}
                  {s.belowTarget ? "– below target" : "– on track"}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}




