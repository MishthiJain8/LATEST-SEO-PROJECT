"use client";

import { Bell, Search, User } from "lucide-react";

export function Header() {
    return (
        <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 lg:px-8 glass-panel border-b border-white/20 ml-0 lg:ml-64 transition-all duration-300">

            {/* Search Area */}
            <div className="flex items-center flex-1 gap-4">
                <div className="relative w-full max-w-md hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search keywords, pages, or insights..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-full bg-slate-100/50 border-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all text-sm font-medium text-slate-600 placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-full hover:bg-slate-100/50 transition-colors text-slate-500 hover:text-indigo-600">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full border-2 border-white shadow-xs animate-pulse" />
                </button>

                <div className="h-8 w-[1px] bg-slate-200/60 mx-1" />

                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-600 hidden sm:block">
                        Latest Project
                    </span>
                </div>
            </div>
        </header>
    );
}
