
import { useState, useEffect } from "react";

import {
  Plus,
  X,
  Filter,
  ArrowUpDown,
  ClipboardList,
  SearchX,
} from "lucide-react";

import TaskCard from "./TaskCard";

const emptyTask = {
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
  category: "Development",
  status: "todo",
};

function formatDate(date) {
  if (!date) return "No date";

  const parsedDate = new Date(`${date}T00:00:00`);

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function getDueTimestamp(date) {
  if (!date || date === "No date") return null;

  const timestamp = new Date(date).getTime();

  return Number.isNaN(timestamp) ? null : timestamp;
}

function TaskBoard({
  tasks,
  setTasks,
  searchTerm,
  onNotify,
  openTaskForm,
  onTaskFormOpened,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [newTask, setNewTask] = useState(emptyTask);

  const [selectedPriority, setSelectedPriority] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const [taskToDelete, setTaskToDelete] = useState(null);

  useEffect(() => {
    if (openTaskForm) {
      closeForm();
      setShowForm(true);
      onTaskFormOpened?.();
    }
  }, [openTaskForm]);

  const columns = [
    { id: "todo", title: "To Do", color: "bg-slate-400" },
    { id: "progress", title: "In Progress", color: "bg-blue-500" },
    { id: "completed", title: "Completed", color: "bg-emerald-500" },
  ];

  const filteredTasks = tasks.filter((task) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      !search ||
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search) ||
      task.category.toLowerCase().includes(search);

    const matchesPriority =
      selectedPriority === "All" ||
      task.priority === selectedPriority;

    const matchesStatus =
      selectedStatus === "All" ||
      task.status === selectedStatus;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "dateAsc" || sortBy === "dateDesc") {
      const dateA = getDueTimestamp(a.dueDate);
      const dateB = getDueTimestamp(b.dueDate);

      if (dateA === null && dateB === null) return 0;
      if (dateA === null) return 1;
      if (dateB === null) return -1;

      return sortBy === "dateAsc"
        ? dateA - dateB
        : dateB - dateA;
    }

    const priorityOrder = {
      High: 3,
      Medium: 2,
      Low: 1,
    };

    if (sortBy === "priorityHigh") {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }

    if (sortBy === "priorityLow") {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }

    return 0;
  });

  function handleInputChange(e) {
    const { name, value } = e.target;

    setNewTask((prevTask) => ({
      ...prevTask,
      [name]: value,
    }));
  }

  function closeForm() {
    setShowForm(false);
    setEditingTaskId(null);
    setNewTask(emptyTask);
  }

  function handleAddTask(e) {
    e.preventDefault();

    if (!newTask.title.trim()) return;

    const task = {
      ...newTask,
      id: Date.now(),
      dueDate: formatDate(newTask.dueDate),
    };

    setTasks((prevTasks) => [...prevTasks, task]);

    onNotify?.("Task created successfully");

    closeForm();
  }

  function handleDeleteTask(taskId) {
    setTaskToDelete(taskId);
  }

  function confirmDeleteTask() {
    const deletedTask = tasks.find(
      (task) => task.id === taskToDelete
    );

    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== taskToDelete)
    );

    setTaskToDelete(null);

    onNotify?.(
      `"${deletedTask?.title || "Task"}" deleted successfully`
    );
  }

  function handleStatusChange(taskId, newStatus) {
    const currentTask = tasks.find(
      (task) => task.id === taskId
    );

    if (!currentTask || currentTask.status === newStatus) return;

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );

    const statusNames = {
      todo: "To Do",
      progress: "In Progress",
      completed: "Completed",
    };

    onNotify?.(`Task moved to ${statusNames[newStatus]}`);
  }

  function handleEditTask(taskId) {
    const taskToEdit = tasks.find(
      (task) => task.id === taskId
    );

    if (!taskToEdit) return;

    setEditingTaskId(taskId);

    let dateValue = "";

    if (taskToEdit.dueDate !== "No date") {
      const date = new Date(taskToEdit.dueDate);

      if (!Number.isNaN(date.getTime())) {
        dateValue = [
          date.getFullYear(),
          String(date.getMonth() + 1).padStart(2, "0"),
          String(date.getDate()).padStart(2, "0"),
        ].join("-");
      }
    }

    setNewTask({
      ...taskToEdit,
      dueDate: dateValue,
    });

    setShowForm(true);
  }

  function handleUpdateTask(e) {
    e.preventDefault();

    if (!newTask.title.trim()) return;

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === editingTaskId
          ? {
              ...task,
              ...newTask,
              dueDate: formatDate(newTask.dueDate),
            }
          : task
      )
    );

    onNotify?.("Task updated successfully");

    closeForm();
  }

  function resetFilters() {
    setSelectedPriority("All");
    setSelectedStatus("All");
    setSortBy("default");
  }

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedPriority !== "All" ||
    selectedStatus !== "All";

  const selectStyle =
    "w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:focus:ring-violet-500/20 transition";

  const inputStyle =
    "w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:focus:ring-violet-500/20 transition";

  return (
    <div>
      {taskToDelete !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Delete Task?
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Are you sure you want to delete this task? This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setTaskToDelete(null)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Cancel
              </button>

              <button
                onClick={confirmDeleteTask}
                className="px-4 py-2.5 rounded-xl text-sm font-medium bg-red-600 hover:bg-red-700 text-white transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end mb-5">
        <button
          onClick={() => {
            closeForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition"
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 mb-6 shadow-sm transition-colors duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-violet-600 dark:text-violet-400" />

            <h3 className="font-semibold text-slate-800 dark:text-white">
              Filters
            </h3>
          </div>

          <button
            onClick={resetFilters}
            className="text-sm text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 font-medium"
          >
            Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Priority
            </label>

            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className={selectStyle}
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Status
            </label>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className={selectStyle}
            >
              <option value="All">All Statuses</option>
              <option value="todo">To Do</option>
              <option value="progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              <ArrowUpDown size={15} />
              Sort By
            </label>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={selectStyle}
            >
              <option value="default">Default Order</option>
              <option value="dateAsc">Earliest Due Date</option>
              <option value="dateDesc">Latest Due Date</option>
              <option value="priorityHigh">Highest Priority</option>
              <option value="priorityLow">Lowest Priority</option>
            </select>
          </div>
        </div>

        <p className="text-xs text-slate-400 dark:text-slate-500 mt-4">
          Showing {sortedTasks.length} of {tasks.length} tasks
        </p>
      </div>

      {showForm && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 mb-6 shadow-sm transition-colors duration-300">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {editingTaskId ? "Edit Task" : "Create New Task"}
            </h3>

            <button
              type="button"
              onClick={closeForm}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition"
            >
              <X size={20} />
            </button>
          </div>

          <form
            onSubmit={editingTaskId ? handleUpdateTask : handleAddTask}
            className="space-y-4"
          >
            <input
              type="text"
              name="title"
              value={newTask.title}
              onChange={handleInputChange}
              placeholder="Task title"
              required
              className={inputStyle}
            />

            <textarea
              name="description"
              value={newTask.description}
              onChange={handleInputChange}
              placeholder="Task description"
              rows="3"
              className={`${inputStyle} resize-none`}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                name="priority"
                value={newTask.priority}
                onChange={handleInputChange}
                className={selectStyle}
              >
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>

              <select
                name="category"
                value={newTask.category}
                onChange={handleInputChange}
                className={selectStyle}
              >
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Planning">Planning</option>
              </select>

              <input
                type="date"
                name="dueDate"
                value={newTask.dueDate}
                onChange={handleInputChange}
                className={inputStyle}
              />

              <select
                name="status"
                value={newTask.status}
                onChange={handleInputChange}
                className={selectStyle}
              >
                <option value="todo">To Do</option>
                <option value="progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={closeForm}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-sm font-medium bg-violet-600 hover:bg-violet-700 text-white transition"
              >
                {editingTaskId ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      )}

      {sortedTasks.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-14 text-center shadow-sm transition-colors duration-300">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center">
            {hasActiveFilters ? (
              <SearchX size={30} className="text-violet-500 dark:text-violet-400" />
            ) : (
              <ClipboardList size={30} className="text-violet-500 dark:text-violet-400" />
            )}
          </div>

          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
            {hasActiveFilters
              ? "No matching tasks"
              : "No tasks yet"}
          </h3>

          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6">
            {hasActiveFilters
              ? "Try changing your search or filters to find what you're looking for."
              : "Your workspace is ready. Create your first task and start organizing your work."}
          </p>

          {hasActiveFilters ? (
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              Reset Filters
            </button>
          ) : (
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-violet-600 hover:bg-violet-700 text-white transition"
            >
              <Plus size={17} />
              Create Your First Task
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto pb-4">
          <div className="grid grid-flow-col auto-cols-[85%] sm:auto-cols-[48%] xl:auto-cols-fr xl:grid-cols-3 gap-4 sm:gap-5">
            {columns.map((column) => {
              const columnTasks = sortedTasks.filter(
                (task) => task.status === column.id
              );

              return (
                <div
                  key={column.id}
                  className="min-w-0 bg-slate-100/70 dark:bg-slate-800/60 rounded-2xl p-4 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${column.color}`}
                      />

                      <h3 className="font-semibold text-slate-800 dark:text-slate-200">
                        {column.title}
                      </h3>

                      <span className="text-xs bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-300 px-2 py-1 rounded-lg">
                        {columnTasks.length}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {columnTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        {...task}
                        onDelete={handleDeleteTask}
                        onEdit={handleEditTask}
                        onStatusChange={handleStatusChange}
                      />
                    ))}

                    {columnTasks.length === 0 && (
                      <div className="bg-white/70 dark:bg-slate-900/50 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl py-8 px-3 text-center">
                        <p className="text-sm text-slate-400 dark:text-slate-500">
                          No tasks in this column
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskBoard;
