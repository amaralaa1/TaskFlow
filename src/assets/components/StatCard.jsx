
function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  iconBg,
  iconColor,
  changeColor,
}) {
  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {title}
        </p>

        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg}`}
        >
          <Icon size={21} className={iconColor} />
        </div>
      </div>

      <div className="mt-4">
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
          {String(value).padStart(2, "0")}
        </h3>

        <span className={`text-xs font-medium ${changeColor}`}>
          {change}
        </span>
      </div>

      <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
        {description}
      </p>
    </div>
  );
}

export default StatCard;
