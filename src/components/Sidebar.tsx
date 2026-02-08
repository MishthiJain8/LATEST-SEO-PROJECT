"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    BarChart2,
    Home,
    Settings,
    Search,
    Globe,
    Zap,
    Menu
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Analytics", href: "/analytics", icon: BarChart2 },
    { name: "Keywords", href: "/keywords", icon: Search },
    { name: "Site Health", href: "/health", icon: Zap },
    { name: "Backlinks", href: "/backlinks", icon: Globe },
    { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed top-4 right-4 z-50 p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg text-slate-800"
            >
                <Menu className="w-6 h-6" />
            </button>

            {/* Sidebar Container */}
            <AnimatePresence>
                <motion.aside
                    initial={{ x: -300 }}
                    animate={{ x: 0 }}
                    className={cn(
                        "fixed inset-y-0 left-0 z-40 w-64 glass-panel border-r border-white/40 transform transition-transform duration-300 lg:translate-x-0",
                        isOpen ? "translate-x-0" : "-translate-x-full"
                    )}
                >
                    <div className="flex flex-col h-full bg-linear-to-b from-white/40 to-white/10">
                        {/* Logo Area */}
                        <div className="flex items-center justify-center h-20 border-b border-white/20">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-linear-to-br from-indigo-500 to-pink-500 shadow-lg flex items-center justify-center">
                                    <Zap className="w-5 h-5 text-white" />
                                </div>
                                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-indigo-600 to-pink-600">
                                    SEO Pulse
                                </h1>
                            </div>
                        </div>

                        {/* Navigation */}
                        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                            isActive
                                                ? "text-white shadow-lg bg-linear-to-r from-indigo-500 to-purple-600"
                                                : "text-slate-600 hover:bg-white/50 hover:text-indigo-600"
                                        )}
                                    >
                                        <item.icon className={cn(
                                            "w-5 h-5 transition-transform group-hover:scale-110",
                                            isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-500"
                                        )} />
                                        <span className="font-medium relative z-10">{item.name}</span>

                                        {/* Active Indicator Glow */}
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeNav"
                                                className="absolute inset-0 rounded-xl bg-white/10"
                                                initial={false}
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* User Profile Snippet */}
                        <div className="p-4 border-t border-white/20">
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/40 backdrop-blur-sm border border-white/30 shadow-xs">
                                <div className="w-10 h-10 rounded-full bg-linear-to-tr from-cyan-400 to-blue-500 shadow-md" />
                                <div>
                                    <p className="text-sm font-semibold text-slate-700">Student Dev</p>
                                    <p className="text-xs text-slate-500">Pro Plan</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.aside>
            </AnimatePresence>
        </>
    );
}
