/** Newline-delimited JSON events streamed from /api/assistant/chat to the browser. */
export type AssistantStreamEvent =
  | { type: "text"; text: string }
  | { type: "lots"; lots: Array<{ id: string; name: string }> }
  | { type: "error"; message: string }
  | { type: "done" };

export interface AssistantChatMessage {
  role: "user" | "assistant";
  content: string;
}
