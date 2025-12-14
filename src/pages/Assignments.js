import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function Assignments() {
  const { assignments, setAssignments, subjects } = useContext(AppContext);
  const [filter, setFilter] = useState("all");

  function toggleComplete(id) {
    setAssignments(
      assignments.map((a) =>
        a.id === id ? { ...a, completed: !a.completed } : a
      )
    );
  }

  function deleteAssignment(id) {
    setAssignments(assignments.filter((a) => a.id !== id));
  }

  const visibleAssignments = assignments.filter((a) => {
    if (filter === "completed") return a.completed;
    if (filter === "pending") return !a.completed;
    return true;
  });

  function getSubjectName(code) {
    const subj = subjects.find((s) => s.code === code);
    return subj ? subj.name : code;
  }

  return (
    <div className="page">
      <h1>Assignments</h1>
      <p style={{ color: "#6b7280", marginBottom: 16 }}>
        Track deadlines and tick things off as you complete them.
      </p>

      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 16,
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: 13, color: "#6b7280" }}>Filter:</span>
        <button
          onClick={() => setFilter("all")}
          style={{
            padding: "4px 10px",
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            fontSize: 12,
            backgroundColor: filter === "all" ? "#e0f2fe" : "#e5e7eb",
          }}
        >
          All
        </button>
        <button
          onClick={() => setFilter("pending")}
          style={{
            padding: "4px 10px",
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            fontSize: 12,
            backgroundColor: filter === "pending" ? "#fee2e2" : "#e5e7eb",
          }}
        >
          Pending
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{
            padding: "4px 10px",
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            fontSize: 12,
            backgroundColor: filter === "completed" ? "#dcfce7" : "#e5e7eb",
          }}
        >
          Completed
        </button>
      </div>

      {visibleAssignments.length === 0 ? (
        <p style={{ color: "#9ca3af" }}>
          No assignments match this filter yet.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "18px",
          }}
        >
          {visibleAssignments.map((a) => {
            const subjectName = getSubjectName(a.subjectCode);
            const dueText = a.dueDate ? `Due: ${a.dueDate}` : "No due date";
            return (
              <div
                key={a.id}
                className="card"
                style={{
                  opacity: a.completed ? 0.6 : 1,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 6,
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      textDecoration: a.completed ? "line-through" : "none",
                    }}
                  >
                    {a.title}
                  </h3>
                  <span
                    style={{
                      fontSize: 11,
                      padding: "2px 8px",
                      borderRadius: 999,
                      backgroundColor: a.completed ? "#dcfce7" : "#fee2e2",
                      color: a.completed ? "#166534" : "#b91c1c",
                    }}
                  >
                    {a.completed ? "Done" : "Pending"}
                  </span>
                </div>

                <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 6 }}>
                  {subjectName} ({a.subjectCode})
                </p>

                {a.description && (
                  <p
                    style={{
                      fontSize: 13,
                      color: "#4b5563",
                      marginBottom: 6,
                    }}
                  >
                    {a.description}
                  </p>
                )}

                <p style={{ fontSize: 12, color: "#9ca3af", marginBottom: 8 }}>
                  {dueText}
                </p>

                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <button
                    onClick={() => toggleComplete(a.id)}
                    style={{
                      flex: 1,
                      backgroundColor: a.completed ? "#fee2e2" : "#dcfce7",
                      border: "none",
                      padding: "6px 8px",
                      borderRadius: 8,
                      cursor: "pointer",
                      fontSize: 13,
                    }}
                  >
                    {a.completed ? "Mark as Pending" : "Mark as Done"}
                  </button>
                  <button
                    onClick={() => deleteAssignment(a.id)}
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
                    title="Delete assignment"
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

