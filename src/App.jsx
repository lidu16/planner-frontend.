import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Tasks from "./pages/Tasks";
import Reports from "./pages/Reports";
import Calendar from "./pages/Calendar";
import AIChat from "./AIChat";
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [courses, setCourses] = useState([]);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home tasks={tasks} courses={courses} />} />
        <Route
          path="/courses"
          element={<Courses courses={courses} setCourses={setCourses} />}
        />
        <Route
          path="/tasks"
          element={<Tasks tasks={tasks} setTasks={setTasks} />}
        />
        <Route
          path="/reports"
          element={<Reports tasks={tasks} courses={courses} />}
        />
        <Route path="/calendar" element={<Calendar />} />
      </Routes>

      <AIChat tasks={tasks} courses={courses} />
    </BrowserRouter>
  );
}

export default App;
