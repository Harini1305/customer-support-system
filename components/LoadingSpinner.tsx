import React from "react";

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center space-y-3 py-6">
      <div className="relative h-10 w-10">
        {/* Track */}
        <div className="absolute inset-0 rounded-full border-4 border-indigo-500/10"></div>
        {/* Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-indigo-400 border-b-transparent border-l-transparent animate-spin"></div>
        {/* Glow */}
        <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent blur-[2px] animate-spin opacity-50"></div>
      </div>
      <p className="text-xs text-indigo-400 font-medium tracking-wide animate-pulse">
        LangGraph executing nodes...
      </p>
    </div>
  );
}
