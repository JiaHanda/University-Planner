import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export default function AppProvider({ children }) {
  const [subjects, setSubjects] = useState([]);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const savedSubjects = localStorage.getItem("subjects");
    const savedAssignments = localStorage.getItem("assignments");

    if (savedSubjects) setSubjects(JSON.parse(savedSubjects));
    if (savedAssignments) setAssignments(JSON.parse(savedAssignments));
  }, []);

  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  return (
    <AppContext.Provider
      value={{
        subjects,
        setSubjects,
        assignments,
        setAssignments,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
