import React from "react";
import { Smile, Meh, Frown } from "lucide-react";
import { Sentiment } from "@/types";

interface SentimentBadgeProps {
  sentiment: Sentiment;
}

export default function SentimentBadge({ sentiment }: SentimentBadgeProps) {
  switch (sentiment) {
    case "positive":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
          <Smile className="h-3.5 w-3.5" />
          Positive
        </span>
      );
    case "neutral":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400 border border-indigo-500/20 shadow-[0_0_10px_rgba(99,102,241,0.1)]">
          <Meh className="h-3.5 w-3.5" />
          Neutral
        </span>
      );
    case "negative":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-0.5 text-xs font-semibold text-rose-400 border border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.1)]">
          <Frown className="h-3.5 w-3.5" />
          Negative
        </span>
      );
    default:
      return null;
  }
}
