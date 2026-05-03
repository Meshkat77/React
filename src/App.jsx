import StudentCard from "./components/StudentCard";
import DashboardHeader from "./components/DashboardHeader";
import StatBadge from "./components/StatBadge";
import "./styles.css";

function App() {
  const students = [
    {
      name: "Firoz",
      id: "S101",
      gpa: 3.8,
      major: "CSE",
      courses: [
        { name: "React", color: "teal" },
        { name: "DBMS", color: "purple" },
      ],
    },
    {
      name: "Mahatir",
      id: "S102",
      gpa: 3.5,
      major: "EEE",
      courses: [
        { name: "Circuits", color: "orange" },
        { name: "Math", color: "blue" },
      ],
    },
    {
      name: "Anika",
      id: "S103",
      gpa: 3.9,
      major: "BBA",
      courses: [
        { name: "Finance", color: "green" },
        { name: "Marketing", color: "red" },
      ],
    },
    {
      name: "Anik",
      id: "S104",
      gpa: 3.7,
      major: "CSE",
      courses: [
        { name: "AI", color: "black" },
        { name: "OS", color: "gray" },
      ],
    },
  ];

  return (
    <>
      <DashboardHeader />

      <div className="summary">
        <StatBadge label="Total Students" value={students.length} />
        <StatBadge label="Avg GPA" value="3.7" />
      </div>

      <div className="grid">
        {students.map((s, i) => (
          <StudentCard key={i} {...s} />
        ))}
      </div>
    </>
  );
}

export default App;