import React, { useEffect, useState } from "react";

// Optional Google Calendar integration configuration.
// Replace these with your real values if you want to sync tasks to Google Calendar.
const API_KEY = "";
const CLIENT_ID = "";
const SCOPES = "https://www.googleapis.com/auth/calendar.events";

// Safe helper to load and initialize Google Calendar if configuration is provided.
function initGoogleCalendar() {
  if (typeof window === "undefined") return;
  const gapi = window.gapi;

  // If gapi or required keys are not available, just skip calendar integration.
  if (!gapi || !API_KEY || !CLIENT_ID) {
    console.warn("Google Calendar not configured; skipping calendar sync.");
    return;
  }

  function start() {
    gapi.client
      .init({
        apiKey: API_KEY,
        clientId: CLIENT_ID,
        discoveryDocs: [
          "https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest",
        ],
        scope: SCOPES,
      })
      .then(() => {
        const auth = gapi.auth2.getAuthInstance();
        if (auth && !auth.isSignedIn.get()) {
          auth.signIn();
        }
      })
      .catch((err) => {
        console.error("Error initializing Google Calendar", err);
      });
  }

  gapi.load("client:auth2", start);
}

// Safe helper to optionally add a task to Google Calendar.
async function addTaskToCalendar(taskName) {
  if (typeof window === "undefined") return;
  const gapi = window.gapi;

  if (!gapi || !API_KEY || !CLIENT_ID) {
    // Calendar not configured; silently ignore.
    return;
  }

  try {
    const event = {
      summary: taskName,
      start: {
        dateTime: new Date().toISOString(),
      },
      end: {
        dateTime: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // +30 mins
      },
    };

    await gapi.client.calendar.events.insert({
      calendarId: "primary",
      resource: event,
    });
  } catch (err) {
    console.error("Failed to add task to Google Calendar", err);
  }
}

export default function Tasks({ tasks, setTasks }) {
  const [task, setTask] = useState("");

  // Initialize optional Google Calendar integration once on mount.
  useEffect(() => {
    initGoogleCalendar();
  }, []);

  function addTask() {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, done: false }]);
    addTaskToCalendar(task);
    setTask("");
  }

  function toggleDone(i) {
    const updated = [...tasks];
    updated[i].done = !updated[i].done;
    setTasks(updated);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "#a100a1" }}>📝 Daily Tasks</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Task name"
        style={{ padding: "8px", marginRight: "10px", borderRadius: "5px" }}
      />
      <button
        onClick={addTask}
        style={{
          padding: "8px",
          borderRadius: "5px",
          background: "#cc66ff",
          color: "white",
        }}
      >
        Add Task
      </button>

      <ul style={{ marginTop: "20px" }}>
        {tasks.map((t, i) => (
          <li key={i}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleDone(i)}
            />{" "}
            {t.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
