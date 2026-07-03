import React from "react";
import { motion } from "framer-motion";
import { Cpu, Sparkles, HelpCircle, Frown, CheckCircle, Play } from "lucide-react";
import { Sentiment } from "@/types";

interface WorkflowDiagramProps {
  activeNode:
    | "idle"
    | "sentimentAnalyzer"
    | "appreciationAgent"
    | "informationAgent"
    | "escalationAgent"
    | "end";
  sentiment: Sentiment | null;
}

export default function WorkflowDiagram({ activeNode, sentiment }: WorkflowDiagramProps) {
  const isIdle = activeNode === "idle";

  return (
    <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-6 overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">LangGraph Runtime Trace</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Live execution visualization of the conditional branching workflow.
          </p>
        </div>
        {!isIdle && (
          <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 animate-pulse">
            <Play className="h-3 w-3 fill-indigo-400" />
            Executing
          </span>
        )}
      </div>

      <div className="relative flex flex-col items-center py-6 space-y-8">
        {/* START Node */}
        <div className="flex flex-col items-center">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold transition-all duration-500 ${
              isIdle
                ? "bg-slate-900 border-white/10 text-slate-500"
                : "bg-indigo-500/10 border-indigo-500/40 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.2)]"
            }`}
          >
            START
          </div>
          {/* Connector Line 1 */}
          <div
            className={`w-0.5 h-8 transition-colors duration-500 ${
              activeNode !== "idle" ? "bg-indigo-500/50" : "bg-white/10"
            }`}
          />
        </div>

        {/* Sentiment Analyzer Node */}
        <div className="flex flex-col items-center w-full">
          <div
            className={`relative flex items-center justify-between gap-4 rounded-xl border p-4 w-72 transition-all duration-500 ${
              activeNode === "sentimentAnalyzer"
                ? "bg-indigo-950/40 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)] ring-2 ring-indigo-500/20"
                : activeNode !== "idle"
                ? "bg-slate-900 border-indigo-500/30 opacity-75"
                : "bg-slate-950/80 border-white/5 opacity-50"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                <Cpu className="h-4.5 w-4.5" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-white leading-none">sentimentAnalyzer</p>
                <p className="text-[9px] text-slate-400 mt-1">Classifies & routes message</p>
              </div>
            </div>
            {activeNode === "sentimentAnalyzer" && (
              <span className="absolute -top-2.5 -right-2 bg-indigo-600 text-white font-bold text-[8px] px-1.5 py-0.5 rounded-full uppercase tracking-wider animate-bounce">
                Active
              </span>
            )}
          </div>

          {/* Branch Connector lines */}
          <div className="relative w-full max-w-lg h-10 mt-2 flex justify-between px-12">
            {/* Appreciation Line (Left) */}
            <div
              className={`absolute top-0 bottom-0 left-[20%] right-[50%] border-t-2 border-l-2 rounded-tl-xl transition-colors duration-500 ${
                sentiment === "positive" || activeNode === "appreciationAgent"
                  ? "border-emerald-500/50"
                  : "border-white/10"
              }`}
            />
            {/* Information Line (Middle) */}
            <div
              className={`absolute top-0 bottom-0 left-[50%] right-[50%] w-0.5 h-full transition-colors duration-500 ${
                sentiment === "neutral" || activeNode === "informationAgent"
                  ? "bg-blue-500/50"
                  : "bg-white/10"
              }`}
            />
            {/* Escalation Line (Right) */}
            <div
              className={`absolute top-0 bottom-0 left-[50%] right-[20%] border-t-2 border-r-2 rounded-tr-xl transition-colors duration-500 ${
                sentiment === "negative" || activeNode === "escalationAgent"
                  ? "border-rose-500/50"
                  : "border-white/10"
              }`}
            />
          </div>
        </div>

        {/* Dynamic Branch Agents */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-2xl pt-2">
          {/* Appreciation Agent */}
          <div
            className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-500 ${
              sentiment === "positive" || activeNode === "appreciationAgent"
                ? "bg-emerald-950/20 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)] ring-1 ring-emerald-500/30"
                : isIdle
                ? "bg-slate-950/80 border-white/5 opacity-40"
                : "bg-slate-950/80 border-white/5 opacity-20"
            }`}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 mb-2">
              <Sparkles className="h-4 w-4" />
            </div>
            <p className="text-[10px] font-bold text-white">appreciationAgent</p>
            <p className="text-[8px] text-slate-400 mt-1 text-center">Positive Route</p>
          </div>

          {/* Information Agent */}
          <div
            className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-500 ${
              sentiment === "neutral" || activeNode === "informationAgent"
                ? "bg-blue-950/20 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)] ring-1 ring-blue-500/30"
                : isIdle
                ? "bg-slate-950/80 border-white/5 opacity-40"
                : "bg-slate-950/80 border-white/5 opacity-20"
            }`}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 mb-2">
              <HelpCircle className="h-4 w-4" />
            </div>
            <p className="text-[10px] font-bold text-white">informationAgent</p>
            <p className="text-[8px] text-slate-400 mt-1 text-center">Neutral Route</p>
          </div>

          {/* Escalation Agent */}
          <div
            className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-500 ${
              sentiment === "negative" || activeNode === "escalationAgent"
                ? "bg-rose-950/20 border-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.2)] ring-1 ring-rose-500/30"
                : isIdle
                ? "bg-slate-950/80 border-white/5 opacity-40"
                : "bg-slate-950/80 border-white/5 opacity-20"
            }`}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 mb-2">
              <Frown className="h-4 w-4" />
            </div>
            <p className="text-[10px] font-bold text-white">escalationAgent</p>
            <p className="text-[8px] text-slate-400 mt-1 text-center">Negative Route</p>
          </div>
        </div>

        {/* Branch Merging Connector lines to END */}
        <div className="relative w-full max-w-lg h-8 flex justify-between px-12">
          {/* Appreciation End Line (Left) */}
          <div
            className={`absolute top-0 bottom-0 left-[20%] right-[50%] border-b-2 border-l-2 rounded-bl-xl transition-colors duration-500 ${
              sentiment === "positive" || activeNode === "end" ? "border-emerald-500/40" : "border-white/5"
            }`}
          />
          {/* Information End Line (Middle) */}
          <div
            className={`absolute top-0 bottom-0 left-[50%] right-[50%] w-0.5 h-full transition-colors duration-500 ${
              sentiment === "neutral" || activeNode === "end" ? "bg-blue-500/40" : "bg-white/5"
            }`}
          />
          {/* Escalation End Line (Right) */}
          <div
            className={`absolute top-0 bottom-0 left-[50%] right-[20%] border-b-2 border-r-2 rounded-br-xl transition-colors duration-500 ${
              sentiment === "negative" || activeNode === "end" ? "border-rose-500/40" : "border-white/5"
            }`}
          />
        </div>

        {/* END Node */}
        <div className="flex flex-col items-center">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold transition-all duration-500 ${
              activeNode === "end"
                ? "bg-indigo-600 border-indigo-400 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                : "bg-slate-950 border-white/5 text-slate-600"
            }`}
          >
            {activeNode === "end" ? <CheckCircle className="h-5.5 w-5.5" /> : "END"}
          </div>
        </div>
      </div>
    </div>
  );
}
