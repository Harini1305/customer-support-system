import React from "react";
import { Trash2, Clock } from "lucide-react";
import { Ticket } from "@/types";
import SentimentBadge from "./SentimentBadge";
import DepartmentBadge from "./DepartmentBadge";

interface TicketHistoryProps {
  tickets: Ticket[];
  onClear: () => void;
}

export default function TicketHistory({ tickets, onClear }: TicketHistoryProps) {
  if (tickets.length === 0) {
    return (
      <div className="glass-panel rounded-2xl p-6 border border-white/5 text-center">
        <p className="text-xs text-slate-500">No support tickets triaged yet in this session.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">Ticket Ledger</h3>
          <p className="text-xs text-slate-400 mt-1">
            Real-time feed of routing decisions and AI generated agent drafts.
          </p>
        </div>
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 rounded-lg border border-red-500/20 bg-red-950/10 px-2.5 py-1.5 text-[10px] font-bold text-red-400 hover:bg-red-950/20 transition-all hover:border-red-500/30"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear Ledger</span>
        </button>
      </div>

      {/* Grid Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-white/5 text-slate-500 font-bold uppercase tracking-wider text-[9px]">
              <th className="pb-3 pr-4 font-semibold">Message & Response</th>
              <th className="pb-3 px-4 font-semibold">Sentiment</th>
              <th className="pb-3 px-4 font-semibold">Assigned Route</th>
              <th className="pb-3 pl-4 text-right font-semibold">Processed At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-slate-300">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="group hover:bg-white/[0.01] transition-all">
                <td className="py-3.5 pr-4 max-w-[280px]">
                  <p className="font-semibold text-slate-200 truncate" title={ticket.message}>
                    {ticket.message}
                  </p>
                  <p className="text-[10.5px] text-slate-500 truncate mt-1 group-hover:text-slate-400">
                    {ticket.response}
                  </p>
                </td>
                <td className="py-3.5 px-4">
                  <SentimentBadge sentiment={ticket.sentiment} />
                </td>
                <td className="py-3.5 px-4">
                  <DepartmentBadge department={ticket.assignedDepartment} />
                </td>
                <td className="py-3.5 pl-4 text-right text-[10px] text-slate-500">
                  <span className="flex items-center justify-end gap-1">
                    <Clock className="h-3 w-3 text-slate-600" />
                    {new Date(ticket.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
