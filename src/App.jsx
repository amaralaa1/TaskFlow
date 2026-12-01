
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./assets/pages/Dashboard";
import MyTasks from "./assets/pages/MyTasks";
import Calendar from "./assets/pages/Calendar";
import Projects from "./assets/pages/Projects";
import Settings from "./assets/pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<MyTasks />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
