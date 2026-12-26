// Cloudflare Workers AI adapter, same shape as ollama.js:
//   chat({ messages, env, signal }) -> async iterable of text pieces, throws ProviderError.
// It uses the Worker's AI binding (env.AI), so there is no API key anywhere.
import { ProviderError, stripThinking } from "./shared.js";

export const DEFAULT_MODEL = "@cf/qwen/qwen3.8-27b";

// Friendly wording per Workers AI error code (developers.cloudflare.com/workers-ai/platform/errors/).
const BUSY = "The assistant is busy right now. Please try again in a minute.";
const DAILY_LIMIT = "The assistant has reached its limit for today. Please try again tomorrow, or use the contact form.";
const SETUP = "The assistant is not set up correctly right now. Please use the contact form.";
const KNOWN_ERRORS = {
  3040: ["unavailable", BUSY], // out of capacity (429)
  3036: ["unavailable", DAILY_LIMIT], // daily free allowance used up (429)
  5028: ["failed", SETUP], // model retired (410)
  5035: ["failed", SETUP], // model needs the Workers Paid plan (403)
  5007: ["failed", SETUP], // no such model (400)
  3042: ["failed", SETUP], // invalid model id (404)
};

// The docs do not say how a binding error looks, so look for a 4-digit code in the usual places.
export function errorCode(error) {
  const found = [error?.code, error?.internalCode, error?.message]
    .map((v) => String(v ?? "").match(/\b([35]\d{3})\b/)?.[1])
    .find(Boolean);
  return found ? Number(found) : null;
}

export function toProviderError(error) {
  const code = errorCode(error);
  const [kind, publicMessage] = KNOWN_ERRORS[code] ?? (/\b429\b/.test(error?.message) ? ["unavailable", BUSY] : null) ?? [];
  // Unknown errors count as "unavailable". Only the code is logged, never the provider's text.
  return new ProviderError(kind ?? "unavailable", `Workers AI error ${code ?? "unknown"}`, publicMessage);
}

// Answer text from one streamed event or a whole reply. Reasoning fields are never read.
function answerText(data) {
  if (typeof data?.response === "string") return data.response;
  const choice = data?.choices?.[0];
  return choice?.delta?.content ?? choice?.message?.content ?? "";
}

export async function* workersAiChat({ messages, env, signal }) {
  if (!env.AI?.run) throw new ProviderError("unavailable", "Workers AI binding env.AI is missing");
  const model = env.AI_MODEL || DEFAULT_MODEL;

  let result;
  try {
    result = await env.AI.run(model, {
      messages,
      stream: true,
      temperature: 0.2,
      max_completion_tokens: Number(env.AI_MAX_TOKENS) || 512,
      chat_template_kwargs: { enable_thinking: false }, // answer at once, no hidden reasoning first
    });
  } catch (error) {
    throw toProviderError(error);
  }

  const strip = stripThinking();
  let said = false;
  const say = (text) => {
    const clean = strip.push(text ?? "");
    if (clean) said = true;
    return clean;
  };

  if (result && typeof result.getReader !== "function") {
    // A whole reply instead of a stream.
    const text = say(answerText(result)) + strip.end();
    if (!text.trim()) throw new ProviderError("failed", "Workers AI sent an empty answer");
    yield text;
    return;
  }

  const reader = result.getReader();
  const stopReading = () => reader.cancel().catch(() => {});
  signal?.addEventListener("abort", stopReading, { once: true });
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    read: while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += typeof value === "string" ? value : decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop();
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (payload === "[DONE]") break read;
        let data;
        try {
          data = JSON.parse(payload);
        } catch {
          continue; // a broken event is skipped, not shown
        }
        if (data.error || data.errors?.length) throw toProviderError({ message: JSON.stringify(data.error ?? data.errors) });
        const text = say(answerText(data));
        if (text) yield text;
      }
    }
  } catch (error) {
    if (signal?.aborted || error instanceof ProviderError) throw error;
    throw toProviderError(error);
  } finally {
    signal?.removeEventListener("abort", stopReading);
    stopReading();
  }
  const rest = strip.end();
  if (rest) {
    said = true;
    yield rest;
  }
  if (!said) throw new ProviderError("failed", "Workers AI sent an empty answer");
}
