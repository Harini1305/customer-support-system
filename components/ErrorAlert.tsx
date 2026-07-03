import React from "react";
import { AlertTriangle } from "lucide-react";

interface ErrorAlertProps {
  message: string;
}

export default function ErrorAlert({ message }: ErrorAlertProps) {
  return (
    <div className="flex items-start space-x-3 rounded-xl border border-red-500/20 bg-red-950/20 p-4 text-red-200 shadow-lg shadow-red-950/10">
      <AlertTriangle className="h-5 w-5 shrink-0 text-red-400 mt-0.5" />
      <div className="text-sm">
        <p className="font-semibold text-red-200">Workflow Execution Error</p>
        <p className="mt-1 text-xs text-red-300/80 leading-relaxed">{message}</p>
      </div>
    </div>
  );
}
