import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Subjects() {
  const { subjects, setSubjects } = useContext(AppContext);

  function markClass(id, present) {
    setSubjects(
      subjects.map((s) =>
        s.id === id
          ? {
              ...s,
              total: s.total + 1,
              attended: s.attended + (present ? 1 : 0),
            }
          : s
      )
    );
  }

  function deleteSubject(id) {
    setSubjects(subjects.filter((s) => s.id !== id));
  }

  return (
    <div className="page">
      <h1>Subjects</h1>
      <p style={{ color: "#6b7280", marginBottom: 16 }}>
        Manage attendance and subjects for your semester.
      </p>

      {subjects.length === 0 ? (
        <p>No subjects added yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "18px",
          }}
        >
          {subjects.map((s) => {
            const percentage =
              s.total === 0
                ? 0
                : Math.round((s.attended / s.total) * 100);

            return (
              <div key={s.id} className="card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 6,
                  }}
                >
                  <h3 style={{ margin: 0 }}>{s.name}</h3>
                  <span style={{ fontSize: 12, color: "#9ca3af" }}>
                    {s.code}
                  </span>
                </div>

                <p style={{ fontSize: 13, color: "#6b7280" }}>
                  {s.prof}
                </p>

                <p style={{ fontSize: 13, marginTop: 6 }}>
                  Attendance:{" "}
                  <strong>
                    {s.attended}/{s.total} ({percentage}
                    %)
                  </strong>
                </p>

                <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 8 }}>
                  Days:{" "}
                  {Array.isArray(s.days) && s.days.length > 0
                    ? s.days.join(", ")
                    : "Not set"}
                </div>

                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <button
                    onClick={() => markClass(s.id, true)}
                    style={{
                      flex: 1,
                      backgroundColor: "#bbf7d0",
                      border: "none",
                      padding: "6px 8px",
                      borderRadius: 8,
                      cursor: "pointer",
                    }}
                  >
                    Present
                  </button>
                  <button
                    onClick={() => markClass(s.id, false)}
                    style={{
                      flex: 1,
                      backgroundColor: "#fee2e2",
                      border: "none",
                      padding: "6px 8px",
                      borderRadius: 8,
                      cursor: "pointer",
                    }}
                  >
                    Absent
                  </button>
                  <button
                    onClick={() => deleteSubject(s.id)}
                    style={{
                      padding: "6px 8px",
                      borderRadius: 999,
                      border: "none",
                      cursor: "pointer",
                      backgroundColor: "#fecaca",
                      color: "#7f1d1d",
                      fontSize: 12,
                      whiteSpace: "nowrap",
                    }}
                    title="Delete subject"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

