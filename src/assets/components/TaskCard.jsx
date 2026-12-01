
import {
  CalendarDays,
  Trash2,
  Pencil,
  Flag,
} from "lucide-react";

function TaskCard({
  id,
  title,
  description,
  priority,
  dueDate,
  category,
  status,
  onDelete,
  onEdit,
  onStatusChange,
}) {
  const priorityStyles = {
    High: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-100 dark:border-red-500/20",
    Medium: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-500/20",
    Low: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20",
  };

  const statusStyles = {
    todo: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    progress: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400",
    completed: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  };

  const statusNames = {
    todo: "To Do",
    progress: "In Progress",
    completed: "Completed",
  };

  return (
    <div className="group bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg hover:border-violet-200 dark:hover:border-violet-500/40 transition-all duration-300">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="text-xs font-semibold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10 border border-violet-100 dark:border-violet-500/20 px-3 py-1.5 rounded-lg">
          {category}
        </span>

        <div className="flex items-center gap-1 opacity-100 sm:opacity-60 sm:group-hover:opacity-100 transition">
          <button
            onClick={() => onEdit(id)}
            className="p-2 rounded-lg text-slate-400 dark:text-slate-500 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-500/10 transition"
            title="Edit task"
            aria-label="Edit task"
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() => onDelete(id)}
            className="p-2 rounded-lg text-slate-400 dark:text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition"
            title="Delete task"
            aria-label="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-bold text-slate-800 dark:text-white text-base mb-2 group-hover:text-violet-700 dark:group-hover:text-violet-400 transition-colors">
          {title}
        </h3>

        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 min-h-[60px]">
          {description || "No description provided."}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border ${
            priorityStyles[priority] || priorityStyles.Low
          }`}
        >
          <Flag size={13} />
          {priority}
        </span>

        <span
          className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg ${
            statusStyles[status] || statusStyles.todo
          }`}
        >
          {statusNames[status] || "To Do"}
        </span>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3 mb-4">
        <CalendarDays size={15} />
        <span>Due {dueDate}</span>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
          Update Status
        </label>

        <select
          value={status}
          onChange={(e) => onStatusChange(id, e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:focus:ring-violet-500/20 transition"
        >
          <option value="todo">To Do</option>
          <option value="progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );
}

export default TaskCard;
