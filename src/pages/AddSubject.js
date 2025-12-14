import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function AddSubject() {
  const { subjects, setSubjects } = useContext(AppContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [prof, setProf] = useState("");
  const [target, setTarget] = useState("");
  const [days, setDays] = useState([]);

  const dayOptions = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function handleDayChange(e) {
    const { value, checked } = e.target;
    if (checked) {
      setDays((prev) => [...prev, value]);
    } else {
      setDays((prev) => prev.filter((d) => d !== value));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !code.trim()) {
      alert("Please enter a subject name and code.");
      return;
    }

    const newSubject = {
      id: Date.now(),
      name: name.trim(),
      code: code.trim(),
      prof: prof.trim(),
      total: 0,
      attended: 0,
      target: target ? Number(target) : null,
      days,
    };

    setSubjects([...subjects, newSubject]);
    navigate("/subjects");
  }

  return (
    <div className="page">
      <h1>Add Subject</h1>
      <p style={{ color: "#6b7280", marginBottom: 16 }}>
        Add a new subject
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: 420,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div>
          <label style={{ display: "block", marginBottom: 6 }}>
            Subject name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label style={{ display: "block", marginBottom: 6 }}>
            Subject code
          </label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
        </div>

        <div>
          <label style={{ display: "block", marginBottom: 6 }}>
            Professor
          </label>
          <input
            type="text"
            value={prof}
            onChange={(e) => setProf(e.target.value)}
          />
        </div>

        <div>
          <label style={{ display: "block", marginBottom: 6 }}>
            Attendance target (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="e.g. 75"
          />
        </div>

        <div style={{ marginTop: 4, fontSize: 14 }}>
          <label
            style={{
              display: "block",
              marginBottom: 6,
            }}
          >
            Days of the week
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {dayOptions.map((d) => (
              <label key={d} style={{ fontSize: 13 }}>
                <input
                  type="checkbox"
                  value={d}
                  checked={days.includes(d)}
                  onChange={handleDayChange}
                  style={{ marginRight: 4 }}
                />
                {d}
              </label>
            ))}
          </div>
        </div>

        <button type="submit" style={{ marginTop: 12 }}>
          Save Subject
        </button>
      </form>
    </div>
  );
}

