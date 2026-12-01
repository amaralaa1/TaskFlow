
import { useState, useEffect } from "react";

import {
  Plus,
  FolderKanban,
  Pencil,
  Trash2,
  X,
  CheckCircle,
  Clock,
  Circle,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

const initialProjects = [
  {
    id: 1,
    name: "Website Redesign",
    description: "Redesign the company website with a modern interface.",
    category: "Design",
  },
  {
    id: 2,
    name: "E-Commerce Platform",
    description: "Build an online store with product and order management.",
    category: "Development",
  },
  {
    id: 3,
    name: "Marketing Campaign",
    description: "Plan and organize the upcoming marketing campaign.",
    category: "Marketing",
  },
];

const emptyProject = {
  name: "",
  description: "",
  category: "Development",
};

function getInitialProjects() {
  try {
    const savedProjects = localStorage.getItem("taskflow-projects");

    if (savedProjects) {
      const parsedProjects = JSON.parse(savedProjects);

      return Array.isArray(parsedProjects)
        ? parsedProjects
        : initialProjects;
    }

    return initialProjects;
  } catch {
    return initialProjects;
  }
}

function Projects() {
  const [projects, setProjects] = useState(getInitialProjects);
  const [tasks, setTasks] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectForm, setProjectForm] = useState(emptyProject);

  useEffect(() => {
    localStorage.setItem(
      "taskflow-projects",
      JSON.stringify(projects)
    );
  }, [projects]);

  useEffect(() => {
    function loadTasks() {
      try {
        const savedTasks = localStorage.getItem("taskflow-tasks");
        const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];

        setTasks(Array.isArray(parsedTasks) ? parsedTasks : []);
      } catch {
        setTasks([]);
      }
    }

    loadTasks();

    window.addEventListener("focus", loadTasks);

    return () => {
      window.removeEventListener("focus", loadTasks);
    };
  }, []);

  function closeForm() {
    setShowForm(false);
    setEditingProjectId(null);
    setProjectForm(emptyProject);
  }

  function handleInputChange(e) {
    const { name, value } = e.target;

    setProjectForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!projectForm.name.trim()) return;

    if (editingProjectId) {
      setProjects((previous) =>
        previous.map((project) =>
          project.id === editingProjectId
            ? {
                ...project,
                ...projectForm,
                name: projectForm.name.trim(),
              }
            : project
        )
      );
    } else {
      const newProject = {
        ...projectForm,
        id: Date.now(),
        name: projectForm.name.trim(),
      };

      setProjects((previous) => [...previous, newProject]);
    }

    closeForm();
  }

  function handleEdit(project) {
    setEditingProjectId(project.id);

    setProjectForm({
      name: project.name,
      description: project.description,
      category: project.category,
    });

    setShowForm(true);
  }

  function handleDelete(projectId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    setProjects((previous) =>
      previous.filter((project) => project.id !== projectId)
    );
  }

  function getProjectStats(project) {
    const projectTasks = tasks.filter(
      (task) => task.category === project.category
    );

    const completedTasks = projectTasks.filter(
      (task) => task.status === "completed"
    ).length;

    const totalTasks = projectTasks.length;

    const progress =
      totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    return {
      totalTasks,
      completedTasks,
      progress,
    };
  }

  function getProjectStatus(progress, totalTasks) {
    if (totalTasks > 0 && progress === 100) {
      return {
        label: "Completed",
        color: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        icon: CheckCircle,
      };
    }

    if (totalTasks > 0) {
      return {
        label: "In Progress",
        color: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400",
        icon: Clock,
      };
    }

    return {
      label: "Planning",
      color: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
      icon: Circle,
    };
  }

  const inputStyle =
    "w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500 transition-colors";

  const cardStyle =
    "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              My Projects
            </h1>

            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Organize your work and track project progress.
            </p>
          </div>

          <button
            onClick={() => {
              closeForm();
              setShowForm(true);
            }}
            className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-3 rounded-xl text-sm font-medium transition"
          >
            <Plus size={18} />
            Add Project
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className={`${cardStyle} p-5`}>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Total Projects
            </p>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
              {projects.length}
            </h2>
          </div>

          <div className={`${cardStyle} p-5`}>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Active Projects
            </p>

            <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">
              {projects.filter((project) => {
                const stats = getProjectStats(project);
                return stats.totalTasks > 0 && stats.progress < 100;
              }).length}
            </h2>
          </div>

          <div className={`${cardStyle} p-5`}>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Completed Projects
            </p>

            <h2 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">
              {projects.filter((project) => {
                const stats = getProjectStats(project);
                return stats.totalTasks > 0 && stats.progress === 100;
              }).length}
            </h2>
          </div>
        </div>

        {showForm && (
          <div className={`${cardStyle} p-5 sm:p-6 mb-8 shadow-sm`}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingProjectId ? "Edit Project" : "Create New Project"}
              </h2>

              <button
                onClick={closeForm}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={projectForm.name}
                onChange={handleInputChange}
                placeholder="Project name"
                required
                className={inputStyle}
              />

              <textarea
                name="description"
                value={projectForm.description}
                onChange={handleInputChange}
                placeholder="Project description"
                rows="3"
                className={`${inputStyle} resize-none`}
              />

              <select
                name="category"
                value={projectForm.category}
                onChange={handleInputChange}
                className={inputStyle}
              >
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Planning">Planning</option>
              </select>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-sm font-medium bg-violet-600 hover:bg-violet-700 text-white"
                >
                  {editingProjectId ? "Save Changes" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        )}

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {projects.map((project) => {
              const stats = getProjectStats(project);

              const status = getProjectStatus(
                stats.progress,
                stats.totalTasks
              );

              const StatusIcon = status.icon;

              return (
                <div
                  key={project.id}
                  className={`${cardStyle} p-5 shadow-sm hover:shadow-md hover:border-violet-200 dark:hover:border-violet-500/50 transition`}
                >
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center">
                      <FolderKanban
                        size={23}
                        className="text-violet-600 dark:text-violet-400"
                      />
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEdit(project)}
                        className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-500/10 rounded-lg"
                        aria-label="Edit project"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg"
                        aria-label="Delete project"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {project.name}
                  </h3>

                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 min-h-10">
                    {project.description || "No description provided."}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 mt-5">
                    <span className="text-xs font-medium text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10 px-3 py-1.5 rounded-lg">
                      {project.category}
                    </span>

                    <span
                      className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg ${status.color}`}
                    >
                      <StatusIcon size={14} />
                      {status.label}
                    </span>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Progress
                      </span>

                      <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {stats.progress}%
                      </span>
                    </div>

                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-violet-600 rounded-full transition-all"
                        style={{ width: `${stats.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100 dark:border-slate-700">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {stats.completedTasks} of {stats.totalTasks} tasks completed
                    </p>

                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {stats.totalTasks} Tasks
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className={`${cardStyle} py-16 px-6 text-center`}>
            <FolderKanban
              size={36}
              className="mx-auto text-slate-300 dark:text-slate-600 mb-4"
            />

            <h2 className="text-lg font-bold text-slate-800 dark:text-white">
              No projects yet
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 mb-5">
              Create your first project to organize your work.
            </p>

            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium"
            >
              <Plus size={17} />
              Create Project
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Projects;
