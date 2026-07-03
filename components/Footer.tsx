import React from "react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-slate-950/30 py-4 flex-shrink-0 mt-auto">
      <div className="flex flex-col items-center justify-between gap-3 px-6 md:flex-row text-[11px] text-slate-500">
        <p>
          &copy; {new Date().getFullYear()} OmniRoute AI. Lab 2: Conditional Branching for Dynamic Decisions.
        </p>
        <div className="flex items-center space-x-3">
          <span>Next.js 15 App Router</span>
          <span className="text-slate-700">&bull;</span>
          <span>TypeScript</span>
          <span className="text-slate-700">&bull;</span>
          <span className="text-indigo-400 font-medium">LangGraph Tracing Enabled</span>
        </div>
      </div>
    </footer>
  );
}
