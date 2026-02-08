"use client";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";
import { motion } from "framer-motion";

const data = [
    { name: "Mon", organic: 4000, paid: 2400 },
    { name: "Tue", organic: 3000, paid: 1398 },
    { name: "Wed", organic: 2000, paid: 9800 },
    { name: "Thu", organic: 2780, paid: 3908 },
    { name: "Fri", organic: 1890, paid: 4800 },
    { name: "Sat", organic: 2390, paid: 3800 },
    { name: "Sun", organic: 3490, paid: 4300 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass-panel p-3 rounded-lg border border-white/40 shadow-xl">
                <p className="text-sm font-semibold text-slate-700 mb-2">{label}</p>
                <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-indigo-500" />
                    <span className="text-slate-500">Organic:</span>
                    <span className="font-mono font-medium text-slate-700">{payload[0].value}</span>
                </div>
                <div className="flex items-center gap-2 text-xs mt-1">
                    <div className="w-2 h-2 rounded-full bg-pink-500" />
                    <span className="text-slate-500">Paid:</span>
                    <span className="font-mono font-medium text-slate-700">{payload[1].value}</span>
                </div>
            </div>
        );
    }
    return null;
};

export function TrafficChart() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="glass-panel p-6 rounded-2xl border border-white/40 shadow-sm col-span-1 lg:col-span-2"
        >
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Traffic Overview</h3>
                    <p className="text-sm text-slate-500">Organic vs Paid Traffic</p>
                </div>
                <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                    <option>This Year</option>
                </select>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey="organic"
                            stroke="#6366f1"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorOrganic)"
                        />
                        <Area
                            type="monotone"
                            dataKey="paid"
                            stroke="#ec4899"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorPaid)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
