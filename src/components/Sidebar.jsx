
const Sidebar = () => {
  const groups = [
    { title: "PROFILE", items: ["Profile"] },
    { title: "REPORT", items: ["Graphs", "Texts"] },
    {
      title: "CHANNELS",
      items: ["Email", "Phone Call", "Online Chat"],
    },
    {
      title: "TICKETS STATUS",
      items: ["Created", "Open", "Responded", "Solved", "Other", "Delayed"],
    },
  ];

  return (
    <aside className="sidebar w-full md:w-[190px] shrink-0 bg-[#151b30] p-5 md:min-h-full">
      <h2 className="text-white text-base font-semibold mb-6">
        CRM Dashboard
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
        {groups.map((group, index) => (
          <div key={group.title}>
            <h3 className="text-[10px] text-pink-400 font-bold mb-3">
              {group.title}
            </h3>

            <div className="space-y-1">
              {group.items.map((item, i) => (
                <button
                  key={item}
                  className={`w-full text-left text-xs px-3 py-2 rounded-md transition hover:bg-purple-500/20 ${
                    index === 1 && i === 0
                      ? "bg-purple-600/40 text-white"
                      : "text-slate-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 md:mt-12">
        <p className="text-white text-xs mb-2">Full Tickets Report</p>
        <p className="text-slate-500 text-[10px] mb-3">
          Download report
        </p>

        <button className="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-500 py-2 text-xs text-white">
          Download ↓
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
