import { NextRequest, NextResponse } from "next/server";
import { graph } from "@/langgraph/graph";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerMessage } = body;

    if (!customerMessage || typeof customerMessage !== "string" || customerMessage.trim() === "") {
      return NextResponse.json(
        { error: "customerMessage parameter is required and must be a non-empty string." },
        { status: 400 }
      );
    }

    // Invoke the compiled LangGraph workflow with the customer's input message
    const result = await graph.invoke({
      customerMessage: customerMessage.trim(),
    });

    // Return the response structured as requested
    return NextResponse.json({
      sentiment: result.sentiment,
      assignedDepartment: result.assignedDepartment,
      response: result.aiResponse,
    });
  } catch (error: any) {
    console.error("Error running LangGraph customer support workflow:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred during workflow execution." },
      { status: 500 }
    );
  }
}
