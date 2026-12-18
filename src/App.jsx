
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import TicketLineChart from "./components/TicketLineChart";
import TicketDonut from "./components/TicketDonut";
import WeeklyChart from "./components/WeeklyChart";

gsap.registerPlugin(useGSAP);

const App = () => {
  const dashboardRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.from(".sidebar", {
        x: -60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(
          ".stat-card",
          {
            y: 35,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "back.out(1.5)",
          },
          "-=0.4"
        )
        .from(
          ".chart-card",
          {
            y: 35,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
          },
          "-=0.3"
        );

      gsap.from(".bar", {
        scaleY: 0,
        transformOrigin: "bottom",
        duration: 1,
        stagger: 0.12,
        ease: "power2.out",
        delay: 1,
      });

      gsap.from(".donut", {
        scale: 0,
        rotation: -90,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.5)",
        delay: 0.8,
      });
    },
    { scope: dashboardRef }
  );

  return (
    <div className="min-h-screen bg-[#292e40] p-3 sm:p-5 md:p-7 lg:p-10 flex items-center justify-center">

      <div
        ref={dashboardRef}
        className="w-full max-w-[1300px] min-h-[650px] bg-[#0d1224] rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/40 overflow-hidden flex flex-col md:flex-row"
      >

        {/* Sidebar */}
        <Sidebar />

        {/* Dashboard Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-5 md:p-6 lg:p-7">

          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.7fr)_minmax(230px,0.8fr)] gap-4 lg:gap-5">

            {/* Left Section */}
            <section className="min-w-0 space-y-4">

              {/* Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

                <StatCard
                  title="Avg First Reply Time"
                  first="30"
                  second="15"
                  color="from-[#d45be7] to-[#9760ee]"
                />

                <StatCard
                  title="Avg Full Resolve Time"
                  first="22"
                  second="40"
                  color="from-[#00ded1] to-[#438be8]"
                />

              </div>

              {/* Messages and Emails */}
              <div className="grid grid-cols-2 gap-3">

                <div className="bg-[#171e34] rounded-xl p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center">
                      ✉
                    </span>
                    <span className="text-white text-[10px] sm:text-xs">
                      Messages
                    </span>
                  </div>
                  <span className="text-pink-300 text-[9px]">70%</span>
                </div>

                <div className="bg-[#171e34] rounded-xl p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                      ✉
                    </span>
                    <span className="text-white text-[10px] sm:text-xs">
                      Emails
                    </span>
                  </div>
                  <span className="text-cyan-300 text-[9px]">+24%</span>
                </div>

              </div>

              {/* Line Chart */}
              <TicketLineChart />

              {/* Donut Charts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <TicketDonut title="Tickets By Type" />

                <TicketDonut
                  title="New Tickets vs Returned Tickets"
                  returned={true}
                />

              </div>
            </section>

            {/* Right Section */}
            <section className="space-y-4 min-w-0">

              {/* Reply Time */}
              <div className="chart-card bg-[#171e34] rounded-xl p-4 sm:p-5">

                <h3 className="text-white text-xs font-semibold mb-5">
                  First Reply and Full Resolve Time
                </h3>

                <svg viewBox="0 0 250 150" className="w-full">
                  <defs>
                    <linearGradient id="blueArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#14d4dc" stopOpacity=".7" />
                      <stop offset="100%" stopColor="#14d4dc" stopOpacity=".02" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M5 100 C25 80 35 110 55 95 S85 65 110 70 S145 110 170 85 S205 100 245 60 L245 135 L5 135 Z"
                    fill="url(#blueArea)"
                  />

                  <path
                    d="M5 100 C25 80 35 110 55 95 S85 65 110 70 S145 110 170 85 S205 100 245 60"
                    stroke="#20d4df"
                    strokeWidth="2"
                    fill="none"
                  />

                  <circle cx="110" cy="70" r="5" fill="#20d4df" />

                  <rect x="75" y="28" width="65" height="22" rx="4" fill="#00bfc9" />

                  <text
                    x="107"
                    y="43"
                    textAnchor="middle"
                    fill="white"
                    fontSize="9"
                  >
                    2.5 hours
                  </text>
                </svg>

                <button className="w-full bg-[#202b47] rounded-md text-left text-slate-300 text-[10px] p-3 mt-3">
                  View full statement
                  <span className="float-right text-cyan-400">•••</span>
                </button>

              </div>

              {/* Weekly Chart */}
              <WeeklyChart />

            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
