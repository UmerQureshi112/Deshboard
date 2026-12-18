
const TicketDonut = ({ title, returned = false }) => {
  return (
    <div className="chart-card bg-[#171e34] rounded-xl p-4 sm:p-5">
      <h3 className="text-white text-xs font-semibold mb-6">
        {title}
      </h3>

      <div className="flex flex-wrap items-center justify-around gap-4">
        <div
          className={`donut w-28 h-28 sm:w-32 sm:h-32 rounded-full flex items-center justify-center shrink-0 ${
            returned
              ? ""
              : ""
          }`}
          style={{
            background: returned
              ? "conic-gradient(#dc0bca 0% 76%, #7500ce 76% 100%)"
              : "conic-gradient(#05d5d1 0% 24%, #0575f5 24% 48%, #008df2 48% 72%, #1260bc 72% 88%, #087b91 88% 100%)",
          }}
        >
          <div className="w-[70%] h-[70%] rounded-full bg-[#171e34] flex flex-col justify-center items-center">
            {returned && (
              <>
                <span className="text-slate-400 text-[8px]">
                  Returned Tickets
                </span>
                <span className="text-white text-xs">1,200</span>
              </>
            )}
          </div>
        </div>

        <div className="space-y-3 text-[10px] text-slate-300">
          {(returned
            ? [
                ["#7500ce", "New Tickets"],
                ["#dc0bca", "Returned Tickets"],
              ]
            : [
                ["#05d5d1", "Sales"],
                ["#0575f5", "Setup"],
                ["#008df2", "Bug"],
                ["#1260bc", "Features"],
              ]
          ).map(([color, label]) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full border-2"
                style={{ borderColor: color }}
              />
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TicketDonut;
