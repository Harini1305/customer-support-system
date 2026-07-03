import React, { useState } from "react";
import { Send, Sparkles, HelpCircle, Frown } from "lucide-react";

interface CustomerInputProps {
  onSubmit: (message: string) => void;
  isLoading: boolean;
}

export default function CustomerInput({ onSubmit, isLoading }: CustomerInputProps) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSubmit(message.trim());
    }
  };

  const templates = [
    {
      text: "Your service is amazing. Thank you for the quick delivery!",
      sentiment: "Positive",
      icon: Sparkles,
      color: "hover:border-emerald-500/30 hover:bg-emerald-500/5 text-emerald-400",
    },
    {
      text: "How can I reset my account password? I lost the recovery email.",
      sentiment: "Neutral",
      icon: HelpCircle,
      color: "hover:border-blue-500/30 hover:bg-blue-500/5 text-blue-400",
    },
    {
      text: "My product is defective. I want a full refund immediately.",
      sentiment: "Negative",
      icon: Frown,
      color: "hover:border-rose-500/30 hover:bg-rose-500/5 text-rose-400",
    },
  ];

  return (
    <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-6">
      <div>
        <h3 className="text-sm font-bold text-white">Customer Support Ingestion</h3>
        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
          Submit customer inquiries to invoke the LangGraph routing agent network, or click a template below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe the support request or customer message..."
            rows={3}
            disabled={isLoading}
            className="w-full rounded-xl bg-slate-900/60 border border-white/10 p-4 text-xs leading-relaxed text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/80 transition-all resize-none disabled:opacity-50"
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-slate-500">
            {message.length} characters
          </span>
          <button
            type="submit"
            disabled={isLoading || !message.trim()}
            className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 hover:shadow-indigo-500/40 transition-all disabled:opacity-50 disabled:pointer-events-none"
          >
            <span>{isLoading ? "Invoking Graph..." : "Triage Message"}</span>
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>

      <div className="space-y-2 pt-4 border-t border-white/5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Triage Templates
        </span>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {templates.map((tpl, i) => {
            const Icon = tpl.icon;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setMessage(tpl.text)}
                disabled={isLoading}
                className={`group flex flex-col items-start text-left p-3 rounded-xl border border-white/5 bg-slate-900/20 transition-all text-xs text-slate-300 disabled:opacity-50 ${tpl.color}`}
              >
                <div className="flex items-center gap-1.5 font-bold text-[9px] uppercase tracking-wider mb-1">
                  <Icon className="h-3.5 w-3.5" />
                  {tpl.sentiment}
                </div>
                <p className="line-clamp-2 text-[10.5px] text-slate-400 leading-normal group-hover:text-slate-300">
                  {tpl.text}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
