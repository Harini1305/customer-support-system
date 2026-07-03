import { StateGraph, END } from "@langchain/langgraph";
import { GraphStateAnnotation } from "./state";
import {
  sentimentAnalyzer,
  appreciationAgent,
  informationAgent,
  escalationAgent,
} from "./nodes";

// 1. Initialize the StateGraph with our state annotation schema
const builder = new StateGraph(GraphStateAnnotation)
  .addNode("sentimentAnalyzer", sentimentAnalyzer)
  .addNode("appreciationAgent", appreciationAgent)
  .addNode("informationAgent", informationAgent)
  .addNode("escalationAgent", escalationAgent);

// 2. Define the starting edge
builder.addEdge("__start__", "sentimentAnalyzer");

// 3. Define the conditional edge for routing based on sentiment
builder.addConditionalEdges(
  "sentimentAnalyzer",
  (state) => {
    if (state.sentiment === "positive") {
      return "appreciationAgent";
    } else if (state.sentiment === "neutral") {
      return "informationAgent";
    } else {
      return "escalationAgent";
    }
  },
  {
    appreciationAgent: "appreciationAgent",
    informationAgent: "informationAgent",
    escalationAgent: "escalationAgent",
  }
);

// 4. Define final transition edges to end the execution
builder.addEdge("appreciationAgent", END);
builder.addEdge("informationAgent", END);
builder.addEdge("escalationAgent", END);

// 5. Compile the graph
export const graph = builder.compile();
