
const StatCard = ({ title, first, second, color }) => {
  return (
    <div
      className={`stat-card rounded-xl p-4 sm:p-5 bg-gradient-to-br ${color} shadow-lg`}
    >
      <p className="text-white/80 text-[10px] sm:text-xs">
        {title}
      </p>

      <div className="flex items-baseline gap-1 mt-3 text-white">
        <span className="text-2xl sm:text-3xl font-bold">
          {first}
        </span>
        <span className="text-[10px]">h</span>

        <span className="text-2xl sm:text-3xl font-bold">
          {second}
        </span>
        <span className="text-[10px]">min</span>
      </div>
    </div>
  );
};

export default StatCard;
