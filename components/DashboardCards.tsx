import React from "react";
import { MessageSquareCode, HeartHandshake, Info, ShieldAlert } from "lucide-react";
import { DashboardStats } from "@/types";

interface DashboardCardsProps {
  stats: DashboardStats;
}

export default function DashboardCards({ stats }: DashboardCardsProps) {
  const cards = [
    {
      name: "Total Requests",
      value: stats.total,
      icon: MessageSquareCode,
      glow: "group-hover:bg-indigo-500/10",
      border: "border-indigo-500/10",
      text: "text-indigo-400",
      bgGrad: "from-indigo-500/10 to-transparent",
    },
    {
      name: "Positive Requests",
      value: stats.positive,
      icon: HeartHandshake,
      glow: "group-hover:bg-emerald-500/10",
      border: "border-emerald-500/10",
      text: "text-emerald-400",
      bgGrad: "from-emerald-500/10 to-transparent",
    },
    {
      name: "Neutral Requests",
      value: stats.neutral,
      icon: Info,
      glow: "group-hover:bg-blue-500/10",
      border: "border-blue-500/10",
      text: "text-blue-400",
      bgGrad: "from-blue-500/10 to-transparent",
    },
    {
      name: "Escalated Requests",
      value: stats.escalated,
      icon: ShieldAlert,
      glow: "group-hover:bg-rose-500/10",
      border: "border-rose-500/10",
      text: "text-rose-400",
      bgGrad: "from-rose-500/10 to-transparent",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.name}
            className={`group glass-panel glass-panel-hover relative overflow-hidden rounded-2xl border ${card.border} p-5 transition-all duration-300`}
          >
            {/* Background Glow */}
            <div
              className={`absolute -right-5 -bottom-5 h-24 w-24 bg-gradient-to-tr ${card.bgGrad} rounded-full blur-xl transition-all duration-500 group-hover:scale-150`}
            />

            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {card.name}
              </span>
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900/60 border border-white/5 transition-all duration-300 ${card.glow}`}
              >
                <Icon className={`h-4.5 w-4.5 ${card.text}`} />
              </div>
            </div>

            <div className="mt-4 flex items-baseline space-x-1.5">
              <span className="text-3xl font-extrabold tracking-tight text-white">
                {card.value}
              </span>
              <span className="text-[10px] font-semibold text-slate-500">messages</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
