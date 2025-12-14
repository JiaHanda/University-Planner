import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function AddAssignment() {
  const { assignments, setAssignments, subjects } = useContext(AppContext);

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [subjectId, setSubjectId] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!subjectId) {
      alert("Please select a subject");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      dueDate,
      subjectId,
      completed: false,
    };

    setAssignments([...assignments, newAssignment]);

    setTitle("");
    setDueDate("");
    setSubjectId("");

    alert("Assignment added!");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Assignment</h2>

      {subjects.length === 0 ? (
        <p>Please add a subject first.</p>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", width: "300px" }}
        >
          <label>Title:</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />

          <label>Due Date:</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />

          <label>Subject:</label>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            required
          >
            <option value="">Select subject</option>
            {subjects.map((subj) => (
              <option key={subj.id} value={subj.id}>
                {subj.name}
              </option>
            ))}
          </select>

          <button type="submit" style={{ marginTop: "15px" }}>
            Add Assignment
          </button>
        </form>
      )}
    </div>
  );
}
