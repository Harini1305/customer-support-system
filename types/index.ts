export type Sentiment = "positive" | "neutral" | "negative";

export interface Ticket {
  id: string;
  message: string;
  sentiment: Sentiment;
  assignedDepartment: string;
  response: string;
  timestamp: string;
}

export interface DashboardStats {
  total: number;
  positive: number;
  neutral: number;
  escalated: number;
}
