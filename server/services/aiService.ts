import { invokeLLM } from "../_core/llm";

export type ExplanationRequest = {
  enabled: boolean;
  scenario: string;
  category: string;
  expectedOutcome: string;
  riskLevel: string;
  confidence: string;
  recommendations: string[];
};

export async function generateOptionalExplanation(request: ExplanationRequest): Promise<string | null> {
  if (!request.enabled) return null;
  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: "You are a careful explanation layer for a deterministic decision simulator. Explain the provided numbers in plain language. Never invent, alter, or recalculate numbers. Never promise an outcome. State that the projection is an estimate and not professional advice. Keep the response to three short paragraphs.",
      },
      {
        role: "user",
        content: JSON.stringify(request),
      },
    ],
  });
  const content = response.choices?.[0]?.message?.content;
  return typeof content === "string" ? content.trim() : null;
}
