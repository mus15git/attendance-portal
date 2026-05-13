import { useState } from "react";
import axios from "axios";

function TeacherDashboard() {
  const [studentId, setStudentId] = useState("");
  const [status, setStatus] = useState("present");

  const markAttendance = async () => {
    try {
      await axios.post("http://localhost:5000/api/attendance/mark", {
        date: new Date().toISOString().split("T")[0],
        records: [
          { studentId, status }
        ]
      });

      alert("Attendance Marked");
    } catch (err) {
      alert("Error");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Teacher Dashboard</h2>

      <input
        placeholder="Student ID"
        onChange={(e) => setStudentId(e.target.value)}
      /><br /><br />

      <select onChange={(e) => setStatus(e.target.value)}>
        <option value="present">Present</option>
        <option value="absent">Absent</option>
      </select><br /><br />

      <button onClick={markAttendance}>Mark Attendance</button>
    </div>
  );
}

export default TeacherDashboard;