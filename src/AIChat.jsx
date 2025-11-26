import React, { useState, useEffect } from "react";

export default function AIChat({ tasks }) {
  const [messages, setMessages] = useState([
    { text: "Hello Lidiya! How was your day today?", fromAI: true },
  ]);
  const [input, setInput] = useState("");

  // Speak a message using Web Speech API
  const speak = (text) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    synth.speak(utterance);
  };

  // Speak AI messages automatically
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.fromAI) {
      speak(lastMessage.text);
    }
  }, [messages]);

  // Handle user message
  const sendMessage = () => {
    if (input.trim() === "") return;

    // Add user message
    setMessages([...messages, { text: input, fromAI: false }]);

    // Generate AI response
    const pendingTasks = tasks.filter((t) => !t.done).length;
    const aiResponse = input.toLowerCase().includes("done")
      ? pendingTasks === 0
        ? "Amazing Lidiya! All your tasks are completed 💜"
        : `Great! You still have ${pendingTasks} tasks pending. Keep going! 💜`
      : "Thanks for sharing! Keep focusing on your tasks and courses. 💜";

    // Add AI message after 1 second
    setTimeout(() => {
      setMessages((prev) => [...prev, { text: aiResponse, fromAI: true }]);
    }, 1000);

    setInput("");
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        width: "300px",
        background: "#f2e6ff",
        borderRadius: "10px",
        padding: "10px",
        boxShadow: "0px 0px 10px rgba(0,0,0,0.3)",
        zIndex: 1000,
      }}
    >
      <h3 style={{ textAlign: "center", color: "#a100a1" }}>
        Lidiya's AI Voice Assistant
      </h3>

      <div
        style={{
          height: "200px",
          overflowY: "auto",
          marginBottom: "10px",
          padding: "5px",
          background: "white",
          borderRadius: "5px",
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign: m.fromAI ? "left" : "right",
              margin: "5px 0",
              color: m.fromAI ? "#330066" : "#cc00ff",
            }}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div style={{ display: "flex" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{ flex: 1, padding: "5px", borderRadius: "5px" }}
        />
        <button
          onClick={sendMessage}
          style={{
            marginLeft: "5px",
            background: "#cc66ff",
            color: "white",
            borderRadius: "5px",
            padding: "5px 10px",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
