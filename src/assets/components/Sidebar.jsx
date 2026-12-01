
import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  FolderKanban,
  Settings as SettingsIcon,
  Plus,
  Zap,
  Menu,
  X,
} from "lucide-react";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { label: "Dashboard", path: "/", icon: LayoutDashboard },
    { label: "My Tasks", path: "/tasks", icon: CheckSquare },
    { label: "Calendar", path: "/calendar", icon: CalendarDays },
    { label: "Projects", path: "/projects", icon: FolderKanban },
  ];

  const navLinkClass = ({ isActive }) =>
    `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition ${
      isActive
        ? "bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 font-medium"
        : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
    }`;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-5 left-4 z-50 p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm text-slate-700 dark:text-slate-200"
        aria-label="Open sidebar"
      >
        <Menu size={22} />
      </button>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/40 z-40"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 min-h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col p-5 transition-all duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center">
              <Zap className="text-white" size={23} />
            </div>

            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              TaskFlow
            </h1>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-slate-400 hover:text-slate-700 dark:hover:text-white"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="mb-8">
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase mb-4">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setIsOpen(false)}
                  className={navLinkClass}
                >
                  <Icon size={20} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase">
              My Projects
            </p>

            <Plus
              size={17}
              className="text-slate-400 dark:text-slate-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="mt-auto">
          <NavLink
            to="/settings"
            onClick={() => setIsOpen(false)}
            className={navLinkClass}
          >
            <SettingsIcon size={20} />
            Settings
          </NavLink>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
