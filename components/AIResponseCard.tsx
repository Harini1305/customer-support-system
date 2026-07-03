import React, { useState } from "react";
import { ClipboardCheck, Clipboard, Bot, RefreshCw } from "lucide-react";
import SentimentBadge from "./SentimentBadge";
import DepartmentBadge from "./DepartmentBadge";
import { Sentiment } from "@/types";

interface AIResponseCardProps {
  response: string | null;
  sentiment: Sentiment | null;
  department: string | null;
  isLoading: boolean;
}

export default function AIResponseCard({
  response,
  sentiment,
  department,
  isLoading,
}: AIResponseCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (response) {
      await navigator.clipboard.writeText(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col items-center justify-center min-h-[260px] space-y-4">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-4 border-indigo-500/10"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-indigo-400 border-b-transparent border-l-transparent animate-spin"></div>
        </div>
        <p className="text-xs text-indigo-400 font-medium tracking-wide animate-pulse">
          Generating agent response...
        </p>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col items-center justify-center min-h-[260px] text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/60 border border-white/5 text-slate-500 mb-4">
          <Bot className="h-6 w-6" />
        </div>
        <h4 className="text-sm font-bold text-slate-300">Awaiting Triage</h4>
        <p className="text-xs text-slate-500 mt-1 max-w-[280px] leading-relaxed">
          Submit customer messages using the Ingestion form to execute the LangGraph pipeline.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between min-h-[260px] space-y-6">
      {/* Header Badges */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex flex-wrap gap-2 items-center">
          {sentiment && <SentimentBadge sentiment={sentiment} />}
          {department && <DepartmentBadge department={department} />}
        </div>
        <button
          onClick={handleCopy}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900/60 border border-white/5 text-slate-400 hover:text-slate-200 transition-all hover:bg-slate-900"
          title={copied ? "Copied!" : "Copy response"}
        >
          {copied ? (
            <ClipboardCheck className="h-4.5 w-4.5 text-emerald-400" />
          ) : (
            <Clipboard className="h-4.5 w-4.5" />
          )}
        </button>
      </div>

      {/* Response Box */}
      <div className="flex-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
          Agent Response Output
        </p>
        <p className="mt-2 text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
          {response}
        </p>
      </div>

      {/* Info Status footer */}
      <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <RefreshCw className="h-3 w-3 animate-spin-slow text-indigo-400/50" />
          <span>Execution Path Completed</span>
        </div>
        <span>OpenAI GPT-4o-Mini</span>
      </div>
    </div>
  );
}
