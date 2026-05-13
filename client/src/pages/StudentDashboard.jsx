import { useEffect, useState } from "react";
import axios from "axios";

function StudentDashboard() {
  const [data, setData] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/attendance/${userId}`
      );
      setData(res.data);
    };

    fetchData();
  }, [userId]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Student Dashboard</h2>

      {data.map((item, index) => (
        <div key={index}>
          <p>Date: {item.date}</p>
          {item.records.map((r, i) => (
            <p key={i}>Status: {r.status}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default StudentDashboard;