import React, { useMemo } from "react";

export default function Reports({ tasks, courses }) {
  // Derive reports from props instead of storing them in local state.
  const dailyReport = useMemo(() => tasks || [], [tasks]);

  const weeklyReport = useMemo(
    () =>
      (courses || []).map((c) => ({
        course: c,
        completed: c.completed ?? 0,
        total: c.total ?? 1,
      })),
    [courses]
  );

  // Generate AI feedback based on pending tasks
  const getAIFeedback = () => {
    const pending = dailyReport.filter((t) => !t.done).length;
    return pending === 0
      ? "Amazing job Lidiya! All tasks completed today 💜"
      : `You have ${pending} tasks pending. Focus on them tomorrow 💜`;
  };

  // Speak AI feedback using Web Speech API
  const speakFeedback = () => {
    const message = getAIFeedback();
    const synth = window.speechSynthesis;
    if (!synth) return alert("Your browser does not support speech synthesis!");
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1; // speed
    utterance.pitch = 1; // pitch
    synth.speak(utterance);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "#a100a1" }}>📊 Reports</h1>

      <button
        onClick={speakFeedback}
        style={{
          padding: "8px 12px",
          background: "#cc66ff",
          color: "white",
          borderRadius: "5px",
          marginBottom: "20px",
        }}
      >
        🎤 Speak AI Feedback
      </button>

      <h2 style={{ marginTop: "20px" }}>Daily Report</h2>
      <ul>
        {dailyReport.map((d, i) => (
          <li key={i}>
            {d.text} - <strong>{d.done ? "Done" : "Pending"}</strong>
          </li>
        ))}
      </ul>

      <h2 style={{ marginTop: "20px" }}>Weekly Summary</h2>
      <ul>
        {weeklyReport.map((w, i) => (
          <li key={i}>
            {w.course} - Completed: {w.completed}/{w.total}
          </li>
        ))}
      </ul>

      <div
        style={{
          marginTop: "30px",
          padding: "15px",
          background: "#ffe6ff",
          borderRadius: "8px",
        }}
      >
        <h3>AI Suggestions & Appreciation 💜</h3>
        <p>{getAIFeedback()}</p>
      </div>
    </div>
  );
}
