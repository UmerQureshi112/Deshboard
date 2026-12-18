
const WeeklyChart = () => {
  const data = [
    { day: "Mon", value: 55 },
    { day: "Tue", value: 15 },
    { day: "Wed", value: 70 },
    { day: "Thu", value: 40 },
    { day: "Fri", value: 90 },
    { day: "Sat", value: 55 },
  ];

  return (
    <div className="chart-card bg-[#171e34] rounded-xl p-4 sm:p-5">
      <h3 className="text-white text-xs font-semibold mb-6">
        Number of Tickets / Week Day
      </h3>

      <div className="relative h-52 flex items-end justify-around border-l border-b border-[#394157] px-2">
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="border-t border-[#303950] w-full" />
          ))}
        </div>

        {data.map((item) => (
          <div
            key={item.day}
            className="h-full flex flex-col justify-end items-center gap-2 z-10"
          >
            <div
              className="bar w-4 sm:w-6 rounded-t-sm bg-gradient-to-t from-blue-600 to-cyan-400"
              style={{ height: `${item.value}%` }}
            />

            <span className="text-[9px] text-slate-400 absolute -bottom-5">
              {item.day}
            </span>
          </div>
        ))}
      </div>

      <div className="h-5" />
    </div>
  );
};

export default WeeklyChart;
