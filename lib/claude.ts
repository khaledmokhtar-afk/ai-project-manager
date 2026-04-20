import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompt";
import type { ProjectInput, ProjectPlan } from "./types";

const MODEL = process.env.CLAUDE_MODEL || "claude-opus-4-7";

function extractJson(text: string): string {
  const first = text.indexOf("{");
  const last = text.lastIndexOf("}");
  if (first === -1 || last === -1 || last < first) {
    throw new Error("No JSON object found in model output");
  }
  return text.slice(first, last + 1);
}

export async function generatePlan(input: ProjectInput): Promise<ProjectPlan> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not set");
  }

  const client = new Anthropic({ apiKey });

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 16384,
    thinking: { type: "adaptive" },
    system: [
      {
        type: "text",
        text: SYSTEM_PROMPT,
        cache_control: { type: "ephemeral" },
      },
    ],
    messages: [
      {
        role: "user",
        content: buildUserPrompt(input),
      },
    ],
  });

  const textBlock = message.content.find(
    (block): block is Anthropic.TextBlock => block.type === "text",
  );

  if (!textBlock) {
    const types = message.content.map((b) => b.type).join(", ");
    throw new Error(
      `No text block in response. Stop reason: ${message.stop_reason}. Block types: [${types || "none"}]`,
    );
  }

  const raw = extractJson(textBlock.text);

  let parsed: ProjectPlan;
  try {
    parsed = JSON.parse(raw) as ProjectPlan;
  } catch (err) {
    throw new Error(
      `Failed to parse plan JSON: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  return parsed;
}
