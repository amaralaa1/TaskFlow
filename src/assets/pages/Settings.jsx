
import { useState, useEffect } from "react";

import {
  User,
  Palette,
  Bell,
  Save,
  Check,
  Sun,
  Moon,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

const defaultSettings = {
  name: "Ammar Alaa",
  email: "",
  theme: "light",
  taskUpdates: true,
  reminders: true,
  weeklySummary: false,
};

function getInitialSettings() {
  try {
    const savedSettings = localStorage.getItem("taskflow-settings");

    return savedSettings
      ? { ...defaultSettings, ...JSON.parse(savedSettings) }
      : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

function Settings() {
  const [settings, setSettings] = useState(getInitialSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      settings.theme === "dark"
    );
  }, [settings.theme]);

  useEffect(() => {
    setSaved(false);
  }, [settings]);

  function handleInputChange(e) {
    const { name, value } = e.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleToggle(name) {
    setSettings((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
  }

  function handleSave(e) {
    e.preventDefault();

    localStorage.setItem(
      "taskflow-settings",
      JSON.stringify(settings)
    );

    setSaved(true);
  }

  const sectionStyle =
    "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 sm:p-6 shadow-sm transition-colors";

  const inputStyle =
    "w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500 transition-colors";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Settings
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Manage your account and application preferences.
          </p>
        </div>

        <form onSubmit={handleSave} className="max-w-4xl space-y-6">
          <section className={sectionStyle}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center">
                <User size={20} className="text-violet-600 dark:text-violet-400" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">
                  Profile Settings
                </h2>

                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                  Update your personal information.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={settings.name}
                  onChange={handleInputChange}
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={settings.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  className={inputStyle}
                />
              </div>
            </div>
          </section>

          <section className={sectionStyle}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center">
                <Palette size={20} className="text-amber-600 dark:text-amber-400" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">
                  Appearance
                </h2>

                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                  Choose your preferred theme.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() =>
                  setSettings((previous) => ({
                    ...previous,
                    theme: "light",
                  }))
                }
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition ${
                  settings.theme === "light"
                    ? "border-violet-500 bg-violet-50 dark:bg-violet-500/10"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <Sun size={22} className="text-amber-500" />

                <div className="text-left">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    Light Mode
                  </p>

                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                    Bright appearance
                  </p>
                </div>

                {settings.theme === "light" && (
                  <Check size={18} className="ml-auto text-violet-600 dark:text-violet-400" />
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  setSettings((previous) => ({
                    ...previous,
                    theme: "dark",
                  }))
                }
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition ${
                  settings.theme === "dark"
                    ? "border-violet-500 bg-violet-50 dark:bg-violet-500/10"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <Moon size={22} className="text-indigo-500" />

                <div className="text-left">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    Dark Mode
                  </p>

                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                    Dark appearance
                  </p>
                </div>

                {settings.theme === "dark" && (
                  <Check size={18} className="ml-auto text-violet-600 dark:text-violet-400" />
                )}
              </button>
            </div>

            <p className="text-xs text-slate-400 dark:text-slate-500 mt-3">
              Theme changes are applied immediately. Save Changes to keep
              your preference after refreshing.
            </p>
          </section>

          <section className={sectionStyle}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                <Bell size={20} className="text-blue-600 dark:text-blue-400" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">
                  Notifications
                </h2>

                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                  Choose which updates you want to receive.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {[
                {
                  name: "taskUpdates",
                  title: "Task Updates",
                  description:
                    "Get notified when tasks are created or updated.",
                },
                {
                  name: "reminders",
                  title: "Task Reminders",
                  description:
                    "Receive reminders about upcoming deadlines.",
                },
                {
                  name: "weeklySummary",
                  title: "Weekly Summary",
                  description:
                    "Receive a summary of your weekly progress.",
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings[item.name]}
                    onClick={() => handleToggle(item.name)}
                    className={`relative w-11 h-6 rounded-full shrink-0 transition ${
                      settings[item.name]
                        ? "bg-violet-600"
                        : "bg-slate-300 dark:bg-slate-700"
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${
                        settings[item.name] ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-end gap-3">
            {saved && (
              <span className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                <Check size={17} />
                Settings saved successfully
              </span>
            )}

            <button
              type="submit"
              className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default Settings;
