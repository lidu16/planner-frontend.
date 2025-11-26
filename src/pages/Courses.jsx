import React, { useState, useEffect } from "react";
import * as gapi from "gapi-script";


// Replace these with your Google Cloud credentials
const CLIENT_ID = "YOUR_CLIENT_ID_HERE";
const API_KEY = "YOUR_API_KEY_HERE"; // optional
const SCOPES = "https://www.googleapis.com/auth/calendar.events";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [courseName, setCourseName] = useState("");

  // Initialize Google API
  useEffect(() => {
    function start() {
      gapi.client.init({
        apiKey: API_KEY,
        clientId: CLIENT_ID,
        discoveryDocs: ["https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest"],
        scope: SCOPES,
      }).then(() => {
        const auth = gapi.auth2.getAuthInstance();
        if (!auth.isSignedIn.get()) {
          auth.signIn();
        }
      });
    }

    gapi.load("client:auth2", start);
  }, []);

  // Add course to Google Calendar
  async function addCourseToCalendar(courseName) {
    const event = {
      summary: courseName,
      description: "Course task for Lidiya 💜",
      start: { dateTime: new Date().toISOString() },
      end: { dateTime: new Date(new Date().getTime() + 2 * 60 * 60 * 1000).toISOString() },
    };

    try {
      await gapi.client.calendar.events.insert({
        calendarId: "primary",
        resource: event,
      });
      alert("Course task added to Google Calendar 💜");
    } catch (err) {
      console.error(err);
    }
  }

  // Add course locally and to Calendar
  function addCourse() {
    if (courseName.trim() === "") return;
    setCourses([...courses, courseName]);
    addCourseToCalendar(courseName); // Calendar integration
    setCourseName("");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "#a100a1" }}>📚 Your Courses</h1>

      <input
        type="text"
        placeholder="Course name"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
        style={{ padding: "8px", marginRight: "10px", borderRadius: "5px" }}
      />
      <button
        onClick={addCourse}
        style={{
          padding: "8px",
          borderRadius: "5px",
          background: "#cc66ff",
          color: "white",
        }}
      >
        Add Course
      </button>

      <ul style={{ marginTop: "20px" }}>
        {courses.map((c, i) => (
          <li key={i} style={{ padding: "5px 0" }}>{c}</li>
        ))}
      </ul>
    </div>
  );
}
