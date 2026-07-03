"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import DashboardCards from "@/components/DashboardCards";
import CustomerInput from "@/components/CustomerInput";
import WorkflowDiagram from "@/components/WorkflowDiagram";
import AIResponseCard from "@/components/AIResponseCard";
import TicketHistory from "@/components/TicketHistory";
import ErrorAlert from "@/components/ErrorAlert";
import Footer from "@/components/Footer";
import { Ticket, DashboardStats, Sentiment } from "@/types";

export default function DashboardPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // LangGraph step highlights
  const [activeNode, setActiveNode] = useState<
    | "idle"
    | "sentimentAnalyzer"
    | "appreciationAgent"
    | "informationAgent"
    | "escalationAgent"
    | "end"
  >("idle");
  const [currentSentiment, setCurrentSentiment] = useState<Sentiment | null>(null);
  const [currentResponse, setCurrentResponse] = useState<string | null>(null);
  const [currentDepartment, setCurrentDepartment] = useState<string | null>(null);

  // Client hydration check & load storage
  useEffect(() => {
    setMounted(true);
    const cached = localStorage.getItem("support_tickets");
    if (cached) {
      try {
        setTickets(JSON.parse(cached));
      } catch (e) {
        console.error("Failed to parse cached tickets:", e);
      }
    }
  }, []);

  // Compute statistics
  const stats: DashboardStats = {
    total: tickets.length,
    positive: tickets.filter((t) => t.sentiment === "positive").length,
    neutral: tickets.filter((t) => t.sentiment === "neutral").length,
    escalated: tickets.filter((t) => t.sentiment === "negative").length,
  };

  const handleTriage = async (message: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentResponse(null);
    setCurrentSentiment(null);
    setCurrentDepartment(null);

    // Step 1: Sentiment analysis start
    setActiveNode("sentimentAnalyzer");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerMessage: message }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Backend failed to process customer request.");
      }

      const data = (await response.json()) as {
        sentiment: Sentiment;
        assignedDepartment: string;
        response: string;
      };

      // Step 2: Route to branch agent (add subtle delay for visualization)
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setCurrentSentiment(data.sentiment);

      let nextAgentNode: "appreciationAgent" | "informationAgent" | "escalationAgent";
      if (data.sentiment === "positive") {
        nextAgentNode = "appreciationAgent";
      } else if (data.sentiment === "neutral") {
        nextAgentNode = "informationAgent";
      } else {
        nextAgentNode = "escalationAgent";
      }
      setActiveNode(nextAgentNode);

      // Step 3: Complete execution (add delay for response loadout)
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setCurrentResponse(data.response);
      setCurrentDepartment(data.assignedDepartment);
      setActiveNode("end");

      // Add to ticket state list
      const newTicket: Ticket = {
        id: Date.now().toString(),
        message,
        sentiment: data.sentiment,
        assignedDepartment: data.assignedDepartment,
        response: data.response,
        timestamp: new Date().toISOString(),
      };

      setTickets((prev) => {
        const updated = [newTicket, ...prev];
        localStorage.setItem("support_tickets", JSON.stringify(updated));
        return updated;
      });
    } catch (err: any) {
      console.error("Triage graph run error:", err);
      setError(err.message || "An unexpected error occurred during execution.");
      setActiveNode("idle");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setTickets([]);
    localStorage.removeItem("support_tickets");
  };

  // Prevent client hydration mismatch
  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#030712]">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#030712]">
      {/* Navbar header */}
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Dashboard Grid Shell */}
        <main className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Section title */}
          <div className="flex flex-col gap-1.5 border-b border-white/5 pb-4">
            <h2 className="text-xl font-bold text-white tracking-tight">Support Analytics</h2>
            <p className="text-xs text-slate-400">
              Overview of classified customer inquiries, queue routes, and agent performance.
            </p>
          </div>

          {/* Cards */}
          <DashboardCards stats={stats} />

          {/* Error Handler */}
          {error && <ErrorAlert message={error} />}

          {/* Core Layout Split */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Input & Output */}
            <div className="space-y-6 lg:col-span-7">
              <CustomerInput onSubmit={handleTriage} isLoading={isLoading} />
              <AIResponseCard
                response={currentResponse}
                sentiment={currentSentiment}
                department={currentDepartment}
                isLoading={isLoading && activeNode !== "sentimentAnalyzer"}
              />
            </div>

            {/* Workflow Diagram */}
            <div className="lg:col-span-5">
              <WorkflowDiagram activeNode={activeNode} sentiment={currentSentiment} />
            </div>
          </div>

          {/* Ticket History List */}
          <TicketHistory tickets={tickets} onClear={handleClearHistory} />
        </main>
      </div>

      {/* Footer credits */}
      <Footer />
    </div>
  );
}
