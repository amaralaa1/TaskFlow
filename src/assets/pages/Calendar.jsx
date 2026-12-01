
import { useState, useEffect } from "react";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  CheckCircle,
  Circle,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

function getInitialTasks() {
  try {
    const savedTasks = localStorage.getItem("taskflow-tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch {
    return [];
  }
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getTaskDate(task) {
  if (!task.dueDate || task.dueDate === "No date") return null;

  const date = new Date(task.dueDate);

  if (Number.isNaN(date.getTime())) return null;

  return formatDateKey(date);
}

function Calendar() {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(
    formatDateKey(new Date())
  );

  useEffect(() => {
    function syncTasks() {
      setTasks(getInitialTasks());
    }

    window.addEventListener("focus", syncTasks);

    return () => {
      window.removeEventListener("focus", syncTasks);
    };
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();

  const calendarDays = Array.from(
    { length: 42 },
    (_, index) => {
      const dayNumber = index - firstDay + 1;

      return new Date(year, month, dayNumber);
    }
  );

  const selectedTasks = tasks.filter(
    (task) => getTaskDate(task) === selectedDate
  );

  function changeMonth(direction) {
    setCurrentDate(
      new Date(year, month + direction, 1)
    );
  }

  function goToToday() {
    const today = new Date();

    setCurrentDate(today);
    setSelectedDate(formatDateKey(today));
  }

  function getTasksForDate(date) {
    const dateKey = formatDateKey(date);

    return tasks.filter(
      (task) => getTaskDate(task) === dateKey
    );
  }

  const selectedDateLabel = new Date(
    `${selectedDate}T00:00:00`
  ).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Calendar
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Keep track of your tasks and upcoming deadlines.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 sm:p-6 shadow-sm transition-colors">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {currentDate.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </h2>

                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                  {tasks.length} total tasks
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={goToToday}
                  className="px-3 py-2 text-xs font-semibold text-violet-600 bg-violet-50 dark:bg-violet-500/10 hover:bg-violet-100 dark:hover:bg-violet-500/20 rounded-lg"
                >
                  Today
                </button>

                <button
                  onClick={() => changeMonth(-1)}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  aria-label="Previous month"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  onClick={() => changeMonth(1)}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  aria-label="Next month"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 mb-3">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                (day) => (
                  <div
                    key={day}
                    className="text-center text-xs font-semibold text-slate-400 dark:text-slate-500 py-2"
                  >
                    {day}
                  </div>
                )
              )}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2">
              {calendarDays.map((date, index) => {
                const isCurrentMonth = date.getMonth() === month;
                const dateKey = formatDateKey(date);
                const isSelected = dateKey === selectedDate;
                const isToday =
                  dateKey === formatDateKey(new Date());

                const dayTasks = getTasksForDate(date);

                return (
                  <button
                    key={index}
                    onClick={() => setSelectedDate(dateKey)}
                    className={`min-h-16 sm:min-h-24 rounded-xl p-1 sm:p-2 flex flex-col items-center transition border ${
                      isSelected
                        ? "bg-violet-50 dark:bg-violet-500/10 border-violet-300 dark:border-violet-500"
                        : "bg-white dark:bg-slate-900 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800"
                    } ${
                      !isCurrentMonth ? "opacity-30" : ""
                    }`}
                  >
                    <span
                      className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-semibold ${
                        isToday
                          ? "bg-violet-600 text-white"
                          : isSelected
                          ? "text-violet-700 dark:text-violet-300"
                          : "text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {date.getDate()}
                    </span>

                    <div className="flex flex-wrap justify-center gap-1 mt-2">
                      {dayTasks.slice(0, 3).map((task) => (
                        <span
                          key={task.id}
                          className={`w-1.5 h-1.5 rounded-full ${
                            task.status === "completed"
                              ? "bg-emerald-500"
                              : task.status === "progress"
                              ? "bg-blue-500"
                              : "bg-violet-500"
                          }`}
                        />
                      ))}
                    </div>

                    {dayTasks.length > 0 && (
                      <span className="hidden sm:block text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                        {dayTasks.length} tasks
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 mt-6 pt-5 border-t border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full bg-violet-500" />
                To Do
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                In Progress
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Completed
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 sm:p-6 shadow-sm transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center">
                <CalendarDays
                  size={21}
                  className="text-violet-600 dark:text-violet-400"
                />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">
                  Tasks Schedule
                </h2>

                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                  {selectedDateLabel}
                </p>
              </div>
            </div>

            {selectedTasks.length > 0 ? (
              <div className="space-y-3">
                {selectedTasks.map((task) => (
                  <div
                    key={task.id}
                    className="border border-slate-100 dark:border-slate-700 rounded-xl p-4 hover:border-violet-200 dark:hover:border-violet-500/50 transition"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {task.title}
                        </h3>

                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                          {task.category}
                        </p>
                      </div>

                      {task.status === "completed" ? (
                        <CheckCircle
                          size={18}
                          className="text-emerald-500 shrink-0"
                        />
                      ) : task.status === "progress" ? (
                        <Clock
                          size={18}
                          className="text-blue-500 shrink-0"
                        />
                      ) : (
                        <Circle
                          size={18}
                          className="text-violet-500 shrink-0"
                        />
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-4">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {task.status === "completed"
                          ? "Completed"
                          : task.status === "progress"
                          ? "In Progress"
                          : "To Do"}
                      </span>

                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                          task.priority === "High"
                            ? "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400"
                            : task.priority === "Medium"
                            ? "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <CalendarDays
                  size={32}
                  className="mx-auto text-slate-300 dark:text-slate-600 mb-3"
                />

                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  No tasks scheduled
                </h3>

                <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                  There are no tasks due on this day.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default Calendar;
