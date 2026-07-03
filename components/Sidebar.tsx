import React from "react";
import { LayoutDashboard, MessageSquareText, Workflow, Cpu, Settings } from "lucide-react";

export default function Sidebar() {
  const navigation = [
    { name: "Analytics Dashboard", icon: LayoutDashboard, active: true },
    { name: "Tickets Queue", icon: MessageSquareText, active: false },
    { name: "LangGraph Visualizer", icon: Workflow, active: false },
    { name: "Model Settings", icon: Settings, active: false },
  ];

  return (
    <aside className="w-64 border-r border-white/5 bg-slate-950/40 p-4 hidden md:flex flex-col justify-between flex-shrink-0">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Workspaces
          </p>
          <nav className="mt-3 space-y-1">
            {navigation.map((item) => (
              <button
                key={item.name}
                className={`flex w-full items-center space-x-3 rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all ${
                  item.active
                    ? "bg-indigo-600/10 text-indigo-300 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.05)]"
                    : "text-slate-400 hover:bg-white/[0.02] hover:text-slate-200 border border-transparent"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span>{item.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/5">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Orchestrator Node
          </p>
          <div className="mt-3 space-y-2.5 px-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-slate-500" />
                LLM Core
              </span>
              <span className="font-semibold text-slate-300">gpt-4o-mini</span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Workflow className="h-3.5 w-3.5 text-slate-500" />
                Engine
              </span>
              <span className="font-semibold text-indigo-400">LangGraph JS</span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-white/5 bg-slate-900/40 p-3.5">
        <p className="text-[10px] text-slate-500 font-semibold uppercase">Workspace Mode</p>
        <p className="text-xs text-indigo-300 font-bold mt-1">Multi-Agent Sandbox</p>
      </div>
    </aside>
  );
}
