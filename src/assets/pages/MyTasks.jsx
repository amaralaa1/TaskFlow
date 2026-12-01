
import { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import TaskBoard from "../components/TaskBoard";

function getInitialTasks() {
  try {
    const savedTasks = localStorage.getItem("taskflow-tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch {
    return [];
  }
}

function MyTasks() {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            My Tasks
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Manage all your tasks in one place.
          </p>
        </div>

        <div className="mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search your tasks..."
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-violet-500 transition-colors"
          />
        </div>

        <TaskBoard
          tasks={tasks}
          setTasks={setTasks}
          searchTerm={searchTerm}
        />
      </main>
    </div>
  );
}

export default MyTasks;
