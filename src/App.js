// App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppContext from "./context/AppContext"; // default export
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import AddSubject from "./pages/AddSubject";
import Assignments from "./pages/Assignments";
import AddAssignment from "./pages/AddAssignment";
import Timetable from "./pages/Timetable";

export default function App() {
  return (
    <AppContext>
      <Router>
        <div className="app-shell">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/timetable" element={<Timetable />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/add-subject" element={<AddSubject />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/add-assignment" element={<AddAssignment />} />
          </Routes>
        </div>
      </Router>
    </AppContext>
  );
}
