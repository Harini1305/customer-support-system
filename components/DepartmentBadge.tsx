import React from "react";
import { Sparkles, Info, ShieldAlert } from "lucide-react";

interface DepartmentBadgeProps {
  department: string;
}

export default function DepartmentBadge({ department }: DepartmentBadgeProps) {
  const deptLower = department.toLowerCase();
  const isAppreciation = deptLower.includes("appreciation");
  const isService = deptLower.includes("service") || deptLower.includes("info") || deptLower.includes("customer");

  if (isAppreciation) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 border border-emerald-500/20">
        <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
        {department}
      </span>
    );
  }

  if (isService) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-300 border border-blue-500/20">
        <Info className="h-3.5 w-3.5 text-blue-400" />
        {department}
      </span>
    );
  }

  // Escalation / Negative Case
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-300 border border-rose-500/20">
      <ShieldAlert className="h-3.5 w-3.5 text-rose-400" />
      {department}
    </span>
  );
}
