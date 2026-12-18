
const TicketLineChart = () => {
  return (
    <div className="chart-card bg-[#171e34] rounded-xl p-4 sm:p-5">
      <div className="flex flex-wrap justify-between gap-3 mb-5">
        <h3 className="text-white text-xs font-semibold">
          Tickets Created vs Tickets Solved
        </h3>

        <div className="flex gap-3 text-[9px] text-slate-400">
          <span>━ Solved</span>
          <span className="text-purple-400">┄ Created</span>
        </div>
      </div>

      <div className="overflow-hidden">
        <svg viewBox="0 0 600 190" className="w-full">
          {[20, 50, 80, 110, 140, 170].map((y) => (
            <line
              key={y}
              x1="15"
              y1={y}
              x2="590"
              y2={y}
              stroke="#394157"
            />
          ))}

          {[15, 110, 205, 300, 395, 490, 590].map((x) => (
            <line
              key={x}
              x1={x}
              y1="15"
              x2={x}
              y2="170"
              stroke="#394157"
            />
          ))}

          <path
            d="M15 140 C45 130 55 150 80 125 S120 95 145 110 S180 145 205 130 S245 135 270 140 S310 120 330 85 S355 90 380 95 S420 65 445 100 S470 125 490 130 S545 120 590 75"
            stroke="#37c6e8"
            strokeWidth="2"
            fill="none"
          />

          <path
            d="M15 150 C45 145 65 130 85 140 S130 120 150 135 S195 150 220 140 S270 145 290 130 S335 105 360 115 S410 125 435 110 S475 140 500 145 S555 130 590 110"
            stroke="#bc65e9"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
          />

          <circle cx="360" cy="85" r="6" fill="#20d9df" />
        </svg>
      </div>

      <div className="flex justify-between text-[9px] text-slate-500 mt-2">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"].map(
          (month) => <span key={month}>{month}</span>
        )}
      </div>
    </div>
  );
};

export default TicketLineChart;
