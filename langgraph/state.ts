import { Annotation } from "@langchain/langgraph";

export const GraphStateAnnotation = Annotation.Root({
  customerMessage: Annotation<string>,
  sentiment: Annotation<"positive" | "neutral" | "negative">,
  assignedDepartment: Annotation<string>,
  aiResponse: Annotation<string>,
});

export type GraphState = typeof GraphStateAnnotation.State;
