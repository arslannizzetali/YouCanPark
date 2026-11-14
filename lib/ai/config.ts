import Anthropic from "@anthropic-ai/sdk";

// Server-only: this module reads ANTHROPIC_API_KEY. Never import it from a client component.

export const ASSISTANT_FEATURE = "parking-assistant";
export const DAILY_REQUEST_LIMIT = 20;

export function getAssistantModel(): string {
  return process.env.ANTHROPIC_MODEL?.trim() || "claude-haiku-5-5";
}

export function isAssistantConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY?.trim());
}

let client: Anthropic | null = null;

export function getAnthropicClient(): Anthropic {
  client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  return client;
}

/** USD per million tokens. Prompts over `longContextThreshold` use the long-context rate. */
const PRICING: Record<
  string,
  {
    input: number;
    output: number;
    longContextThreshold?: number;
    longInput?: number;
    longOutput?: number;
  }
> = {
  "claude-haiku-5-5": {
    input: 0.1,
    output: 0.5,
    longContextThreshold: 100_000,
    longInput: 0.5,
    longOutput: 2.5
  },
  "claude-sonnet-5-5": { input: 2, output: 10 },
  "claude-opus-5-5": { input: 4, output: 20 }
};

export function estimateCostUsd(model: string, inputTokens: number, outputTokens: number): number {
  const price = PRICING[model];
  if (!price) {
    console.warn(`[assistant] no price table for model "${model}"; recording cost as 0`);
    return 0;
  }
  const isLong =
    price.longContextThreshold !== undefined && inputTokens > price.longContextThreshold;
  const inputRate = isLong ? (price.longInput ?? price.input) : price.input;
  const outputRate = isLong ? (price.longOutput ?? price.output) : price.output;
  return (inputTokens * inputRate + outputTokens * outputRate) / 1_000_000;
}
