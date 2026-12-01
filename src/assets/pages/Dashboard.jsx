
import { useState, useEffect } from "react";

import {
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
  Bell,
  X,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import TaskBoard from "../components/TaskBoard";

const initialTasks = [
  {
    id: 1,
    title: "Design Homepage",
    description: "Create a modern and responsive homepage design.",
    priority: "High",
    dueDate: "Dec 05, 2026",
    category: "Design",
    status: "todo",
  },
  {
    id: 2,
    title: "Update User Profile",
    description: "Improve profile page and update user information.",
    priority: "Low",
    dueDate: "Dec 07, 2026",
    category: "Development",
    status: "todo",
  },
  {
    id: 3,
    title: "Build Dashboard",
    description: "Develop the main dashboard layout and components.",
    priority: "Medium",
    dueDate: "Dec 03, 2026",
    category: "Development",
    status: "progress",
  },
  {
    id: 4,
    title: "Create Login Page",
    description: "Build authentication interface with validation.",
    priority: "High",
    dueDate: "Dec 02, 2026",
    category: "Development",
    status: "progress",
  },
  {
    id: 5,
    title: "Setup React Project",
    description: "Initialize the project and install dependencies.",
    priority: "Low",
    dueDate: "Nov 28, 2026",
    category: "Development",
    status: "completed",
  },
];

function getInitialTasks() {
  try {
    const savedTasks = localStorage.getItem("taskflow-tasks");

    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);
      return Array.isArray(parsedTasks) ? parsedTasks : initialTasks;
    }

    return initialTasks;
  } catch {
    return initialTasks;
  }
}

function getInitialNotifications() {
  try {
    const savedNotifications = localStorage.getItem(
      "taskflow-notifications"
    );

    if (savedNotifications) {
      const parsedNotifications = JSON.parse(savedNotifications);

      return Array.isArray(parsedNotifications)
        ? parsedNotifications
        : [];
    }

    return [];
  } catch {
    return [];
  }
}

function isTaskOverdue(task) {
  if (
    !task.dueDate ||
    task.dueDate === "No date" ||
    task.status === "completed"
  ) {
    return false;
  }

  const dueDate = new Date(task.dueDate);
  const today = new Date();

  if (Number.isNaN(dueDate.getTime())) return false;

  dueDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return dueDate < today;
}

function Dashboard() {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [searchTerm, setSearchTerm] = useState("");
  const [notifications, setNotifications] = useState(
    getInitialNotifications
  );
  const [toast, setToast] = useState(null);
  const [openTaskForm, setOpenTaskForm] = useState(false);

  useEffect(() => {
    try {
      const savedSettings = JSON.parse(
        localStorage.getItem("taskflow-settings")
      );

      document.documentElement.classList.toggle(
        "dark",
        savedSettings?.theme === "dark"
      );
    } catch {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(
      "taskflow-notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  function showNotification(message) {
    const newNotification = {
      id: Date.now(),
      message,
      time: new Date().toISOString(),
      read: false,
    };

    setNotifications((prevNotifications) =>
      [newNotification, ...prevNotifications].slice(0, 10)
    );

    setToast({
      id: newNotification.id,
      message,
    });

    setTimeout(() => {
      setToast((current) =>
        current?.id === newNotification.id ? null : current
      );
    }, 3000);
  }

  function markNotificationAsRead(notificationId) {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  }

  function clearNotifications() {
    setNotifications([]);
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const totalTasks = tasks.length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const overdueTasks = tasks.filter(isTaskOverdue).length;

  const stats = [
    {
      title: "Total Tasks",
      value: String(totalTasks).padStart(2, "0"),
      change: "All tasks",
      description: "Total tasks in your workspace",
      changeColor: "text-violet-600",
      icon: ClipboardList,
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
    },
    {
      title: "In Progress",
      value: String(inProgressTasks).padStart(2, "0"),
      change: "Active now",
      description: "Tasks currently in progress",
      changeColor: "text-blue-600",
      icon: Clock,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Completed",
      value: String(completedTasks).padStart(2, "0"),
      change: "Finished",
      description: "Successfully completed tasks",
      changeColor: "text-emerald-600",
      icon: CheckCircle,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      title: "Overdue",
      value: String(overdueTasks).padStart(2, "0"),
      change: "Needs attention",
      description: "Uncompleted tasks past their due date",
      changeColor: "text-orange-600",
      icon: AlertCircle,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Header
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkRead={markNotificationAsRead}
          onClearNotifications={clearNotifications}
          onAddTask={() => setOpenTaskForm(true)}
        />

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Overview
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Track your team's progress and manage your tasks.
              </p>
            </div>

            <button className="flex items-center gap-2 text-violet-600 text-sm font-semibold hover:text-violet-700 self-start sm:self-auto">
              View Reports
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </div>

          <div className="mt-8 sm:mt-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  My Tasks
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Manage and track your daily activities.
                </p>
              </div>
            </div>

            <TaskBoard
              tasks={tasks}
              setTasks={setTasks}
              searchTerm={searchTerm}
              onNotify={showNotification}
              openTaskForm={openTaskForm}
              onTaskFormOpened={() => setOpenTaskForm(false)}
            />
          </div>
        </div>
      </main>

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[110] flex items-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl rounded-xl p-4 max-w-sm w-[calc(100%-40px)]"
        >
          <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
            <Bell size={18} className="text-emerald-600" />
          </div>

          <p className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-200">
            {toast.message}
          </p>

          <button
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
            aria-label="Close notification"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
export default Dashboard;
