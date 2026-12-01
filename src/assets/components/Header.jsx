
import { useState, useEffect } from "react";

import {
  Search,
  Bell,
  ChevronDown,
  Plus,
  Check,
  Trash2,
  X,
} from "lucide-react";

function Header({
  searchTerm,
  onSearchChange,
  notifications = [],
  unreadCount = 0,
  onMarkRead,
  onClearNotifications,
  onAddTask,
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [userName, setUserName] = useState("Ammar Alaa");

  useEffect(() => {
    function loadUserName() {
      try {
        const savedSettings = JSON.parse(
          localStorage.getItem("taskflow-settings")
        );

        if (savedSettings?.name) {
          setUserName(savedSettings.name);
        }
      } catch {
        setUserName("Ammar Alaa");
      }
    }

    loadUserName();

    window.addEventListener("storage", loadUserName);

    return () => {
      window.removeEventListener("storage", loadUserName);
    };
  }, []);

  const initials = userName
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  function formatNotificationTime(time) {
    const date = new Date(time);

    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-5 transition-colors duration-300">
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4 pl-12 lg:pl-0">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Dashboard
            </h2>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Welcome back! Here's what's happening today.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center text-violet-700 dark:text-violet-300 font-bold">
              {initials || "AA"}
            </div>

            <div className="hidden md:block">
              <p className="text-sm font-semibold text-slate-800 dark:text-white">
                {userName}
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Admin
              </p>
            </div>

            <ChevronDown
              size={17}
              className="text-slate-400 dark:text-slate-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:border-violet-500"
            />
          </div>

          <button
            onClick={onAddTask}
            className="flex shrink-0 items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-3 sm:px-4 py-2.5 rounded-xl text-sm font-medium transition"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Add Task</span>
          </button>

          <div className="relative shrink-0">
            <button
              onClick={() =>
                setShowNotifications((prev) => !prev)
              }
              className="relative p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              aria-label="Notifications"
            >
              <Bell size={20} />

              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <>
                <button
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setShowNotifications(false)}
                  aria-label="Close notifications"
                />

                <div className="absolute right-0 top-14 z-50 w-[min(340px,calc(100vw-32px))] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">
                        Notifications
                      </h3>

                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                        {unreadCount} unread notifications
                      </p>
                    </div>

                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
                      aria-label="Close"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {notifications.length > 0 ? (
                    <>
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`flex gap-3 p-4 border-b border-slate-100 dark:border-slate-800 ${
                              notification.read
                                ? "bg-white dark:bg-slate-900"
                                : "bg-violet-50/50 dark:bg-violet-900/20"
                            }`}
                          >
                            <div className="w-9 h-9 rounded-full bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center shrink-0">
                              <Bell
                                size={17}
                                className="text-violet-600 dark:text-violet-300"
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-slate-700 dark:text-slate-200">
                                {notification.message}
                              </p>

                              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                                {formatNotificationTime(notification.time)}
                              </p>

                              {!notification.read && (
                                <button
                                  onClick={() =>
                                    onMarkRead?.(notification.id)
                                  }
                                  className="flex items-center gap-1 text-xs text-violet-600 dark:text-violet-400 font-medium mt-2 hover:text-violet-700"
                                >
                                  <Check size={14} />
                                  Mark as read
                                </button>
                              )}
                            </div>

                            {!notification.read && (
                              <span className="w-2 h-2 rounded-full bg-violet-500 mt-2 shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="p-3 flex justify-end">
                        <button
                          onClick={onClearNotifications}
                          className="flex items-center gap-2 text-xs font-medium text-red-500 hover:text-red-600"
                        >
                          <Trash2 size={14} />
                          Clear all
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="py-10 px-4 text-center">
                      <Bell
                        size={28}
                        className="mx-auto text-slate-300 dark:text-slate-600 mb-3"
                      />

                      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                        No notifications yet
                      </p>

                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                        Your updates will appear here.
                      </p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
