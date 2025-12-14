import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  function isActive(path) {
    return location.pathname === path;
  }

  function linkStyle(path) {
    return {
      color: isActive(path) ? "#bfdbfe" : "#e5e7eb",
      textDecoration: "none",
      fontSize: 14,
    };
  }

  return (
    <aside
      style={{
        width: 220,
        background: "#111827",
        color: "white",
        padding: "20px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontWeight: 600,
          fontSize: "1.1rem",
        }}
      >
        University Planner
      </Link>

      <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Link to="/" style={linkStyle("/")}>
          Dashboard
        </Link>
        <Link to="/timetable" style={linkStyle("/timetable")}>
          Timetable
        </Link>
        <Link to="/subjects" style={linkStyle("/subjects")}>
          Subjects
        </Link>
        <Link to="/assignments" style={linkStyle("/assignments")}>
          Assignments
        </Link>
        <Link to="/add-subject" style={linkStyle("/add-subject")}>
          + Subject
        </Link>
        <Link to="/add-assignment" style={linkStyle("/add-assignment")}>
          + Assignment
        </Link>
      </nav>
    </aside>
  );
}

