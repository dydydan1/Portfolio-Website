import { createSSEParser } from "./sse.js";

const WORDING = {
  network: "I can't reach the assistant right now. Check your connection, then try again.",
  busy: (seconds) => `Too many questions in a short time. Please wait ${seconds} seconds, then try again.`,
  offline: "The assistant is offline right now. Please try again later, or use the contact form.",
  slow: "The assistant took too long to answer. Please try again.",
  rejected: "That message couldn't be sent. Try a shorter question.",
  cut: "The answer was interrupted. Please try again.",
};

export class ChatError extends Error {}

// Sends the conversation and calls onText with each piece of the answer as it arrives.
// Throws a ChatError with friendly wording; an abort is rethrown as it is.
export async function streamAnswer({ url, messages, signal, onText }) {
  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages }),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ChatError(WORDING.network);
  }

  if (!response.ok || !response.headers.get("content-type")?.startsWith("text/event-stream")) {
    if (response.status === 429) throw new ChatError(WORDING.busy(Number(response.headers.get("retry-after")) || 60));
    if (response.status === 503) throw new ChatError(WORDING.offline);
    if (response.status === 504) throw new ChatError(WORDING.slow);
    if (response.status === 400 || response.status === 413) throw new ChatError(WORDING.rejected);
    throw new ChatError(WORDING.cut);
  }

  let finished = false;
  let failed = false;
  const parser = createSSEParser((name, data) => {
    if (name === "chunk" && typeof data.text === "string") onText(data.text);
    if (name === "done") finished = true;
    if (name === "error") failed = true;
  });
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parser.push(decoder.decode(value, { stream: true }));
    }
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ChatError(WORDING.cut);
  }
  // A stream that ends without "done" lost its connection partway.
  if (failed || !finished) throw new ChatError(WORDING.cut);
}
