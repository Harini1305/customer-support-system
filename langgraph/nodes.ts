import { ChatOpenAI } from "@langchain/openai";
import { z } from "zod";
import { GraphState } from "./state";

// Initialize the OpenAI chat model
const getModel = (temperature = 0) => {
  return new ChatOpenAI({
    model: "gpt-4o-mini",
    temperature,
    apiKey: process.env.OPENAI_API_KEY,
  });
};

// Define structured output schema for sentiment routing
const sentimentSchema = z.object({
  sentiment: z
    .enum(["positive", "neutral", "negative"])
    .describe("The analyzed sentiment of the customer support message."),
  assignedDepartment: z
    .enum([
      "Appreciation Team",
      "Customer Service Team",
      "Priority Escalation Team",
    ])
    .describe(
      "The assigned department: 'Appreciation Team' for positive, 'Customer Service Team' for neutral, or 'Priority Escalation Team' for negative."
    ),
  reason: z
    .string()
    .describe("Brief justification for the sentiment classification."),
});

/**
 * Node 1: Analyze customer message sentiment and route appropriately.
 */
export async function sentimentAnalyzer(state: GraphState) {
  const model = getModel(0);
  const structuredLlm = model.withStructuredOutput(sentimentSchema);

  const systemPrompt = `You are a Senior Customer Support Triaging Assistant.
Analyze the customer's message below to determine its sentiment and assign it to the correct department.

Rules:
- POSITIVE feedback should go to the "Appreciation Team".
- NEUTRAL inquiries/questions/invoices/FAQ checks should go to the "Customer Service Team".
- NEGATIVE issues/defects/complaints/refund requests should go to the "Priority Escalation Team".`;

  const result = await structuredLlm.invoke([
    { role: "system", content: systemPrompt },
    { role: "user", content: `Customer Message: "${state.customerMessage}"` },
  ]);

  return {
    sentiment: result.sentiment,
    assignedDepartment: result.assignedDepartment,
  };
}

/**
 * Node 2: Positive Customer Response Node
 */
export async function appreciationAgent(state: GraphState) {
  const model = getModel(0.7);

  const response = await model.invoke([
    {
      role: "system",
      content: `You are a Customer Appreciation Agent.
Your responsibilities:
- Thank the customer warmly for their kind words and loyalty.
- Maintain a cheerful and celebratory tone.
- Reiterate how valued they are.
- Recommend additional products, newsletter sign-ups, or a loyalty program if applicable.`,
    },
    {
      role: "user",
      content: `Customer Message: "${state.customerMessage}"`,
    },
  ]);

  return {
    aiResponse: response.content as string,
  };
}

/**
 * Node 3: Neutral Customer Response Node
 */
export async function informationAgent(state: GraphState) {
  const model = getModel(0.2);

  const response = await model.invoke([
    {
      role: "system",
      content: `You are an Information Agent / Customer Service Representative.
Your responsibilities:
- Answer the customer's question directly, clearly, and concisely.
- Explain company guidelines or FAQs in a professional, polite tone.
- If information is missing, ask them to provide further details or guide them to standard portals (e.g., portal reset password link, billing support).`,
    },
    {
      role: "user",
      content: `Customer Message: "${state.customerMessage}"`,
    },
  ]);

  return {
    aiResponse: response.content as string,
  };
}

/**
 * Node 4: Negative Customer Response Node (Escalation)
 */
export async function escalationAgent(state: GraphState) {
  const model = getModel(0.2);

  const response = await model.invoke([
    {
      role: "system",
      content: `You are a Priority Escalation Agent.
Your responsibilities:
- Respond with extreme empathy, validating the customer's frustration.
- Apologize professionally and sincerely for the issue.
- Reassure them that their issue is our top priority.
- Inform them that the ticket has been escalated to senior human support and they will receive a direct contact within 1-2 hours.
- Suggest a compensation pathway or intermediate steps if appropriate.`,
    },
    {
      role: "user",
      content: `Customer Message: "${state.customerMessage}"`,
    },
  ]);

  return {
    aiResponse: response.content as string,
  };
}
