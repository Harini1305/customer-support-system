import React from "react";
import { GitBranch, Activity, Link2 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-slate-950/70 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Branding & Logo */}
        <div className="flex items-center space-x-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 shadow-md shadow-indigo-600/30">
            <GitBranch className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-sm font-bold tracking-tight text-transparent">
              OmniRoute
            </h1>
            <p className="text-[10px] text-slate-500 font-medium">LangGraph Orchestrator</p>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="text-xs font-medium text-slate-400">System Online</span>
          </div>

          <div className="h-4 w-px bg-white/10"></div>

          <a
            href="https://smith.langchain.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 rounded-md bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300 border border-indigo-500/20 transition-all hover:bg-indigo-500/20"
          >
            <Activity className="h-3.5 w-3.5 text-indigo-400" />
            <span>LangSmith Trace</span>
            <Link2 className="h-3 w-3 opacity-60" />
          </a>
        </div>
      </div>
    </header>
  );
}
