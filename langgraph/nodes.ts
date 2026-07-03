import { ChatOpenAI } from "@langchain/openai";
import { z } from "zod";
import { GraphState } from "./state";

// Check if OpenAI API key is configured
const hasApiKey = !!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "your-openai-api-key-here";

// Initialize the OpenAI chat model (safe initialize)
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
  if (!hasApiKey) {
    console.log("[LANGGRAPH SIMULATION] Running sentimentAnalyzer keyless...");
    const text = state.customerMessage.toLowerCase();
    
    let sentiment: "positive" | "neutral" | "negative" = "neutral";
    let assignedDepartment: "Appreciation Team" | "Customer Service Team" | "Priority Escalation Team" = "Customer Service Team";

    // Basic rule-based classification for simulation
    const positiveKeywords = ["amazing", "thank", "love", "great", "quick", "fast", "awesome", "perfect", "good"];
    const negativeKeywords = ["never", "refund", "defective", "broken", "worst", "bad", "terrible", "defect", "fail", "slow", "poor", "unhappy"];

    const isPositive = positiveKeywords.some(keyword => text.includes(keyword));
    const isNegative = negativeKeywords.some(keyword => text.includes(keyword));

    if (isPositive && !isNegative) {
      sentiment = "positive";
      assignedDepartment = "Appreciation Team";
    } else if (isNegative) {
      sentiment = "negative";
      assignedDepartment = "Priority Escalation Team";
    }

    return {
      sentiment,
      assignedDepartment,
    };
  }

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
  if (!hasApiKey) {
    console.log("[LANGGRAPH SIMULATION] Running appreciationAgent keyless...");
    return {
      aiResponse: `[SIMULATED APPRECIATION RESPONSE]
Thank you so much for your kind words! We are absolutely thrilled to hear that you had an amazing experience with our service. 

Your feedback has been routed to our Appreciation Team. We truly value your support, and we look forward to serving you again soon. As a token of our appreciation, please use the code LOYAL10 for 10% off your next order!

Have a fantastic day!`,
    };
  }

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
  if (!hasApiKey) {
    console.log("[LANGGRAPH SIMULATION] Running informationAgent keyless...");
    return {
      aiResponse: `[SIMULATED INFORMATION RESPONSE]
Thank you for reaching out to us with your inquiry. 

Your ticket has been routed to our Customer Service Team. Our support representatives are currently reviewing your request. For quick reference, our business hours are Monday through Friday, 9:00 AM to 5:00 PM EST. If you are looking to reset your password or view recent invoices, you can do so directly by logging into your Account settings portal.

Please let us know if there is anything else we can help you with!`,
    };
  }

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
  if (!hasApiKey) {
    console.log("[LANGGRAPH SIMULATION] Running escalationAgent keyless...");
    return {
      aiResponse: `[SIMULATED ESCALATION RESPONSE]
We are sincerely sorry to hear about your experience, and we apologize for any frustration this has caused.

Your inquiry has been marked as high-priority and routed to our Priority Escalation Team. A senior manager has been assigned to your case and will contact you directly via email or phone within 1-2 hours to coordinate a resolution, including refund status or replacement options. 

Thank you for your patience as we work to make this right.`,
    };
  }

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
