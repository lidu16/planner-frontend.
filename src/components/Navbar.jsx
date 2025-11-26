import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        background: "#cc66ff",
        color: "white",
        borderBottom: "3px solid #a100a1",
      }}
    >
      <h2>Lidiya's Planner 💜</h2>
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>
        <Link to="/courses" style={{ color: "white", textDecoration: "none" }}>
          Courses
        </Link>
        <Link to="/tasks" style={{ color: "white", textDecoration: "none" }}>
          Tasks
        </Link>
        <Link to="/reports" style={{ color: "white", textDecoration: "none" }}>
          Reports
        </Link>
        <Link to="/calendar" style={{ color: "white", textDecoration: "none" }}>
          Calendar
        </Link>
      </div>
    </nav>
  );
}
