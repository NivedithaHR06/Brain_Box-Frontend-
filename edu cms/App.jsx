import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

export default function App() {
  const pageStyle = {
    marginLeft: "260px",
    padding: "20px",
    fontSize: "22px",
  };

  return (
    <Router>
      <Sidebar />

      <div style={pageStyle}>
        <Routes>
          <Route path="/attendance" element={<h2>Attendance Page</h2>} />
          <Route path="/certificate" element={<h2>Certificate Generator Page</h2>} />
          <Route path="/announcements" element={<h2>Announcement Board Page</h2>} />
          <Route path="/upload" element={<h2>File Upload UI Page</h2>} />
          <Route path="/quiz-create" element={<h2>Quiz Creation Page</h2>} />
          <Route path="/quiz-results" element={<h2>Quiz Result Sheet Page</h2>} />
          <Route path="/course-registration" element={<h2>Course Registration Page</h2>} />
          <Route path="/student-progress" element={<h2>Student Progress Report Page</h2>} />

          {/* Default Route */}
          <Route path="/" element={<h2 style={{color:"darkgreen"}}>Welcome to Edu College Management System</h2>} />
        </Routes>
      </div>
    </Router>
  );
}
