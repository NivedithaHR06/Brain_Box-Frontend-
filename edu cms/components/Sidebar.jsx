import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const sidebarStyle = {
    width: "250px",
    height: "100vh",
    backgroundColor: "#7b2fff", // Light lavender
    color: "#4A287A",
    padding: "20px",
    position: "fixed",
    top: 0,
    left: 0,
    boxShadow: "3px 0 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  };

  const itemStyle = {
    padding: "10px 14px",
    backgroundColor: "#d4cef9ff", // soft light purple
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    textDecoration: "none",
    color: "#4A287A",
    transition: "0.2s",
  };

  const hoverStyle = {
    backgroundColor: "lightblue", // hover light purple
  };

  const menu = [
    { name: "Attendance", path: "/attendance" },
    { name: "Certificate Generator", path: "/certificate" },
    { name: "Announcement Board", path: "/announcements" },
    { name: "File Upload UI", path: "/upload" },
    { name: "Quiz Creation", path: "/quiz-create" },
    { name: "Quiz Result Sheet", path: "/quiz-results" },
    { name: "Course Registration", path: "/course-registration" },
    { name: "Student Progress Report", path: "/student-progress" },
  ];

  return (
    <div style={sidebarStyle}>
      <h2 style={{ marginBottom: "20px", fontSize: "22px", fontWeight: "bold", color: "#4A287A" }}>
        Edu CMS
      </h2>

      {menu.map((item, index) => (
        <Link
          key={index}
          to={item.path}
          style={itemStyle}
          onMouseOver={(e) =>
            (e.target.style.backgroundColor = hoverStyle.backgroundColor)
          }
          onMouseOut={(e) =>
            (e.target.style.backgroundColor = itemStyle.backgroundColor)
          }
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}
