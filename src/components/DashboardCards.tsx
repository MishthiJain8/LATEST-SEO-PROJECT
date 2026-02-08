"use client";

import { ArrowUpRight, ArrowDownRight, Activity, Users, Globe, Eye } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
    {
        name: "Total Traffic",
        value: "128,430",
        change: "+12.5%",
        trend: "up",
        icon: Users,
        color: "from-blue-500 to-cyan-400",
    },
    {
        name: "Avg. Duration",
        value: "2m 45s",
        change: "+5.2%",
        trend: "up",
        icon: Activity,
        color: "from-purple-500 to-pink-500",
    },
    {
        name: "Bounce Rate",
        value: "42.3%",
        change: "-2.1%", // Lower is better
        trend: "up", // Visual indicator for "good"
        icon: Eye,
        color: "from-amber-400 to-orange-500",
    },
    {
        name: "Global Reach",
        value: "42 Countries",
        change: "+4 New",
        trend: "up",
        icon: Globe,
        color: "from-emerald-400 to-teal-500",
    },
];

export function DashboardCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="glass-panel p-6 rounded-2xl border border-white/40 shadow-sm hover:shadow-lg transition-all duration-300 group"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-xl bg-linear-to-br ${stat.color} bg-opacity-10 shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                            <stat.icon className="w-6 h-6 text-white drop-shadow-sm" />
                        </div>
                        {stat.trend === "up" ? (
                            <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full text-xs font-semibold">
                                <ArrowUpRight className="w-3 h-3" />
                                {stat.change}
                            </div>
                        ) : (
                            <div className="flex items-center gap-1 text-rose-600 bg-rose-50 px-2 py-1 rounded-full text-xs font-semibold">
                                <ArrowDownRight className="w-3 h-3" />
                                {stat.change}
                            </div>
                        )}
                    </div>

                    <h3 className="text-slate-500 text-sm font-medium mb-1">{stat.name}</h3>
                    <p className="text-2xl font-bold text-slate-800 tracking-tight">{stat.value}</p>

                    {/* Mini Sparkline Decoration */}
                    <div className="mt-4 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "70%" }}
                            transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                            className={`h-full bg-linear-to-r ${stat.color}`}
                        />
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
