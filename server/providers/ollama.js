// Ollama adapter. Every provider has the same shape:
//   chat({ messages, env, signal, fetchImpl }) -> async iterable of text pieces
// and throws a ProviderError when the provider cannot answer.
import { ProviderError, stripThinking } from "./shared.js";

// The non-thinking Qwen3 4B: it answers at once, where the thinking version ("qwen3:4b")
// reasons for 15 to 25 seconds first on a 4 GB GPU.
export const DEFAULT_MODEL = "qwen3:4b-instruct-2507-q4_K_M";

const CONTEXT_TOKENS = 4096; // fits the fact sheet; larger would push more of the model off a 4 GB GPU

export async function* ollamaChat({ messages, env, signal, fetchImpl = fetch }) {
  const baseUrl = (env.OLLAMA_URL || "http://localhost:11434").replace(/\/$/, "");
  const model = env.OLLAMA_MODEL || DEFAULT_MODEL;

  let response;
  try {
    response = await fetchImpl(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      signal,
      body: JSON.stringify({
        model,
        messages,
        stream: true,
        // No "think" field: thinking models (like qwen3:4b, the thinking version) then send
        // their reasoning in message.thinking, kept apart from the answer. "think: false" made
        // qwen3:4b mix its reasoning into the answer instead.
        keep_alive: "30m", // keeps the model loaded between questions, so only the first one waits
        options: {
          temperature: 0.2,
          num_predict: Number(env.AI_MAX_TOKENS) || 512, // answer length cap (a thinking model also spends it on hidden reasoning)
          num_ctx: CONTEXT_TOKENS,
        },
      }),
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ProviderError(
      "unavailable",
      `Ollama is not reachable at ${baseUrl} (${error.cause?.code ?? error.message})`,
      "Local AI is not running. Start Ollama, then try again."
    );
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    const kind = response.status === 404 ? "failed" : "unavailable";
    throw new ProviderError(kind, `Ollama answered ${response.status}: ${detail.slice(0, 200)}`);
  }

  const strip = stripThinking();
  const decoder = new TextDecoder();
  let buffer = "";
  for await (const chunk of response.body) {
    buffer += decoder.decode(chunk, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      if (!line.trim()) continue;
      const data = JSON.parse(line);
      if (data.error) throw new ProviderError("failed", `Ollama error: ${data.error}`);
      // message.thinking is the model's reasoning; only message.content is the answer.
      const text = strip.push(data.message?.content ?? "");
      if (text) yield text;
    }
  }
  const rest = strip.end();
  if (rest) yield rest;
}

// chat.js trims old messages so the prompt, history, and answer fit in this window.
ollamaChat.contextTokens = CONTEXT_TOKENS;
