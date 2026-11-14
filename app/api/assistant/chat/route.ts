import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { z } from "zod";

import {
  ASSISTANT_FEATURE,
  DAILY_REQUEST_LIMIT,
  estimateCostUsd,
  getAnthropicClient,
  getAssistantModel,
  isAssistantConfigured
} from "@/lib/ai/config";
import { ASSISTANT_SYSTEM_PROMPT } from "@/lib/ai/prompt";
import { redactPersonalData } from "@/lib/ai/redact";
import type { AssistantStreamEvent } from "@/lib/ai/stream-protocol";
import { assistantTools, normalizeText, runAssistantTool } from "@/lib/ai/tools";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_TOOL_ROUNDS = 5;

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2000)
      })
    )
    .min(1)
    .max(20)
    .refine((messages) => messages.at(-1)?.role === "user", {
      message: "The last message must come from the user."
    })
});

function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Giriş yapmanız gerekiyor." }, { status: 401 });
  }

  if (!isAssistantConfigured()) {
    return NextResponse.json({ error: "Asistan şu anda yapılandırılmamış." }, { status: 503 });
  }

  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  // Reserve today's slot up front (count + insert in one transaction) so parallel
  // requests cannot slip past the limit. Tokens and cost are filled in at the end.
  const usage = await prisma.$transaction(async (tx) => {
    const usedToday = await tx.aiUsage.count({
      where: { userId: user.id, feature: ASSISTANT_FEATURE, createdAt: { gte: startOfToday() } }
    });
    if (usedToday >= DAILY_REQUEST_LIMIT) {
      return null;
    }
    return tx.aiUsage.create({
      data: {
        userId: user.id,
        feature: ASSISTANT_FEATURE,
        inputTokens: 0,
        outputTokens: 0,
        costUsd: 0
      }
    });
  });

  if (!usage) {
    return NextResponse.json(
      { error: `Günlük ${DAILY_REQUEST_LIMIT} soru sınırına ulaştınız. Yarın tekrar deneyin.` },
      { status: 429 }
    );
  }

  // Only the conversation text goes to the model, with personal data stripped.
  // No user id, name, e-mail or phone number is ever included.
  const messages: Anthropic.MessageParam[] = parsed.data.messages.map((message) => ({
    role: message.role,
    content: redactPersonalData(message.content, [user.fullName])
  }));

  const model = getAssistantModel();
  const client = getAnthropicClient();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: AssistantStreamEvent) => {
        try {
          controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
        } catch {
          // client disconnected
        }
      };

      let inputTokens = 0;
      let outputTokens = 0;
      let costUsd = 0;
      let finalText = "";
      const touchedLots = new Map<string, string>(); // id -> name, from tool results
      const focusedLotIds = new Set<string>(); // lots the model priced or checked directly

      try {
        for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
          const response = client.messages.stream(
            {
              model,
              max_tokens: 4096,
              system: ASSISTANT_SYSTEM_PROMPT,
              tools: assistantTools,
              output_config: { effort: "low" },
              messages
            },
            { signal: request.signal }
          );

          let roundText = "";
          response.on("text", (delta) => {
            roundText += delta;
            send({ type: "text", text: delta });
          });

          const message = await response.finalMessage();
          inputTokens += message.usage.input_tokens;
          outputTokens += message.usage.output_tokens;
          costUsd += estimateCostUsd(
            model,
            message.usage.input_tokens,
            message.usage.output_tokens
          );
          finalText += roundText;

          if (message.stop_reason === "refusal") {
            send({
              type: "text",
              text: "\nBu isteğe yanıt veremiyorum. Otoparklarla ilgili başka bir soru sorabilirsiniz."
            });
            break;
          }

          const toolUses = message.content.filter(
            (block): block is Anthropic.ToolUseBlock => block.type === "tool_use"
          );

          if (message.stop_reason === "max_tokens") {
            send({ type: "text", text: "\n(Yanıt kısaltıldı.)" });
            break;
          }

          if (message.stop_reason !== "tool_use" || toolUses.length === 0) {
            break;
          }

          // Keep the full assistant content (including thinking blocks) for the next round.
          messages.push({ role: "assistant", content: message.content });

          const toolResults: Anthropic.ToolResultBlockParam[] = await Promise.all(
            toolUses.map(async (toolUse) => {
              const outcome = await runAssistantTool(toolUse.name, toolUse.input);
              const result = outcome.result as {
                lots?: Array<{ id: string; name: string }>;
                lotName?: string;
              };
              for (const lot of result.lots ?? []) {
                touchedLots.set(lot.id, lot.name);
              }
              if (toolUse.name !== "searchParkingLots" && !outcome.isError) {
                for (const id of outcome.lotIds) {
                  focusedLotIds.add(id);
                  if (result.lotName) touchedLots.set(id, result.lotName);
                }
              }
              return {
                type: "tool_result" as const,
                tool_use_id: toolUse.id,
                content: JSON.stringify(outcome.result),
                is_error: outcome.isError
              };
            })
          );

          messages.push({ role: "user", content: toolResults });

          if (round === MAX_TOOL_ROUNDS - 1) {
            send({
              type: "text",
              text: "\nŞu an bu soruyu tamamlayamadım, lütfen daha kısa sorun."
            });
          }
        }

        // Suggested lots = lots the tools returned that the answer actually names;
        // fall back to lots the model priced or checked directly.
        const answer = normalizeText(finalText);
        let suggested = [...touchedLots].filter(([, name]) => answer.includes(normalizeText(name)));
        if (suggested.length === 0) {
          suggested = [...touchedLots].filter(([id]) => focusedLotIds.has(id));
        }
        if (suggested.length > 0) {
          send({ type: "lots", lots: suggested.map(([id, name]) => ({ id, name })) });
        }
        send({ type: "done" });
      } catch (error) {
        if (error instanceof Anthropic.RateLimitError) {
          send({ type: "error", message: "Asistan şu an yoğun. Birazdan tekrar deneyin." });
        } else if (error instanceof Anthropic.APIUserAbortError) {
          // Client closed the connection; nothing to send.
        } else if (error instanceof Anthropic.APIError) {
          console.error("[assistant] API error", error.status, error.message);
          send({ type: "error", message: "Asistana şu an ulaşılamıyor." });
        } else {
          console.error("[assistant] unexpected error", error);
          send({ type: "error", message: "Beklenmeyen bir hata oluştu." });
        }
      } finally {
        await prisma.aiUsage
          .update({ where: { id: usage.id }, data: { inputTokens, outputTokens, costUsd } })
          .catch((error: unknown) => console.error("[assistant] failed to record usage", error));
        try {
          controller.close();
        } catch {
          // already closed by an aborted client
        }
      }
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
