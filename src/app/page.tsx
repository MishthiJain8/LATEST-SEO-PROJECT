import { DashboardCards } from "@/components/DashboardCards";
import { TrafficChart } from "@/components/TrafficChart";
import { Search, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 mt-1">
            Welcome back! Here's what's happening with your SEO projects today.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all hover:-translate-y-0.5 font-medium">
          Generate Report
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Metrics Grid */}
      <DashboardCards />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <TrafficChart />

        {/* Quick Actions / Recent Keywords Panel */}
        <div className="glass-panel p-6 rounded-2xl border border-white/40 shadow-sm h-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800">Top Keywords</h3>
            <button className="text-sm text-indigo-600 font-medium hover:underline">View All</button>
          </div>

          <div className="space-y-4">
            {[
              { term: "seo dashboard", vol: "12.4k", diff: "Easy", color: "text-emerald-500 bg-emerald-50" },
              { term: "nextjs analytics", vol: "8.2k", diff: "Med", color: "text-amber-500 bg-amber-50" },
              { term: "web vitals", vol: "4.1k", diff: "Hard", color: "text-rose-500 bg-rose-50" },
              { term: "react charts", vol: "15k", diff: "Easy", color: "text-emerald-500 bg-emerald-50" },
            ].map((keyword, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50/80 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-indigo-500 group-hover:bg-indigo-50 transition-colors">
                    <Search className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700 text-sm">{keyword.term}</p>
                    <p className="text-xs text-slate-400">{keyword.vol} searches</p>
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${keyword.color}`}>
                  {keyword.diff}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="relative p-4 rounded-xl bg-linear-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <Search className="w-24 h-24" />
              </div>
              <h4 className="relative z-10 text-lg font-bold mb-1">Weekly Insights</h4>
              <p className="relative z-10 text-slate-300 text-xs mb-3">Your site ranking improved by 12% this week!</p>
              <div className="relative z-10 w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 w-[85%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
