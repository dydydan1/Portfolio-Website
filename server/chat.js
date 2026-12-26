// POST /api/chat. Written with the web-standard Request, Response, and fetch only, so the same
// handler runs in Node (server/local.js) and as a Cloudflare Worker (server/worker.js).
import { buildSystemPrompt, wrapVisitorText } from "./knowledge.js";
import { ollamaChat } from "./providers/ollama.js";
import { workersAiChat } from "./providers/workers-ai.js";
import { ProviderError } from "./providers/shared.js";
import { LIMITS } from "./limits.js";

const providers = { ollama: ollamaChat, "workers-ai": workersAiChat };

export { LIMITS };

const DEFAULT_ORIGINS = "https://dydydan1.github.io,http://localhost:5173,http://localhost:4173";

const systemPrompt = buildSystemPrompt(); // built once at start-up, not per request

// shortcut: memory only, so it resets on restart and each server copy counts on its own.
// Fine for one local server; online, server/worker.js puts Cloudflare's rate limiter in front.
export function createRateLimiter({ max = 10, windowMs = 60_000, now = Date.now } = {}) {
  const hits = new Map();
  return (key) => {
    const time = now();
    const recent = (hits.get(key) ?? []).filter((t) => time - t < windowMs);
    if (recent.length >= max) {
      hits.set(key, recent);
      return Math.ceil((recent[0] + windowMs - time) / 1000); // seconds to wait
    }
    recent.push(time);
    hits.set(key, recent);
    if (hits.size > 5000) {
      for (const [k, times] of hits) if (time - times.at(-1) >= windowMs) hits.delete(k);
    }
    return 0;
  };
}

const defaultLimiter = createRateLimiter();

// Rough token count: English is about 4 characters a token, while emoji and Chinese or
// Japanese characters can be a token each. Errs on the high side.
export function estimateTokens(text) {
  let tokens = 0;
  for (let i = 0; i < text.length; i++) tokens += text.charCodeAt(i) < 128 ? 0.25 : 1;
  return Math.ceil(tokens);
}

// Drops the oldest messages until everything fits the model's window, so the model never
// has to cut text itself (which could cut the rules). The latest question always stays.
export function fitToWindow(history, { contextTokens, answerTokens }) {
  const room = contextTokens - estimateTokens(systemPrompt) - answerTokens - 100; // 100: chat-format overhead
  const kept = [...history];
  const size = () => kept.reduce((sum, m) => sum + estimateTokens(m.content) + 8, 0);
  while (kept.length > 1 && size() > room) kept.shift();
  return kept;
}

export function validateMessages(body) {
  const messages = body?.messages;
  if (!Array.isArray(messages) || messages.length === 0) return "Send a list of messages.";
  if (messages.length > LIMITS.messages) return `Send at most ${LIMITS.messages} messages.`;
  for (const message of messages) {
    if (message?.role !== "user" && message?.role !== "assistant") return "Each message needs a role of user or assistant.";
    if (typeof message.content !== "string" || !message.content.trim()) return "Each message needs some text.";
    const max = message.role === "user" ? LIMITS.userChars : LIMITS.assistantChars;
    if (message.content.length > max) return `Each ${message.role} message can be at most ${max} characters.`;
  }
  if (messages.at(-1).role !== "user") return "The last message must be your question.";
  return null;
}

export async function handleChat(request, env = {}, deps = {}) {
  const { provider = providers[env.AI_PROVIDER || "ollama"], rateLimit = defaultLimiter, fetchImpl } = deps;
  const origin = request.headers.get("origin");
  const allowed = (env.ALLOWED_ORIGINS || DEFAULT_ORIGINS).split(",").map((o) => o.trim());
  // A browser always sends Origin on POST. Requests without one (curl, scripts) are not
  // limited by CORS anyway, so only the rate limit and the checks below apply to them.
  const originOk = !origin || allowed.includes(origin);
  const cors = origin && originOk ? { "access-control-allow-origin": origin, vary: "origin" } : {};
  const json = (status, error, extra = {}) =>
    new Response(JSON.stringify({ error }), {
      status,
      headers: { "content-type": "application/json", ...cors, ...extra },
    });

  if (new URL(request.url).pathname !== "/api/chat") return json(404, "Not found.");
  if (!originOk) return json(403, "This site is not allowed to use the assistant.");
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        ...cors,
        "access-control-allow-methods": "POST, OPTIONS",
        "access-control-allow-headers": "content-type",
        "access-control-max-age": "86400",
      },
    });
  }
  if (request.method !== "POST") return json(405, "Use POST.", { allow: "POST, OPTIONS" });
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) return json(415, "Send JSON.");
  if (Number(request.headers.get("content-length")) > LIMITS.bodyBytes) return json(413, "That message is too long.");

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > LIMITS.bodyBytes) return json(413, "That message is too long.");
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, "The request is not valid JSON.");
  }
  const invalid = validateMessages(body);
  if (invalid) return json(400, invalid);

  // cf-connecting-ip is set by Cloudflare; x-client-ip is set by server/local.js from the socket.
  const visitor = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-client-ip") ?? "unknown";
  const wait = await rateLimit(visitor); // seconds to wait, 0 when allowed
  if (wait) return json(429, `Too many questions. Please wait ${wait} seconds.`, { "retry-after": String(wait) });

  if (!provider) return json(500, "The assistant is not set up correctly.");

  // Stops the provider call when the visitor leaves or the time limit is reached.
  const timeoutMs = Number(env.AI_TIMEOUT_MS) || 30_000;
  const stop = new AbortController();
  const signal = AbortSignal.any([stop.signal, request.signal, AbortSignal.timeout(timeoutMs)]);
  const history = provider.contextTokens
    ? fitToWindow(body.messages, { contextTokens: provider.contextTokens, answerTokens: Number(env.AI_MAX_TOKENS) || 512 })
    : body.messages;
  const messages = [
    { role: "system", content: systemPrompt },
    ...history.map(({ role, content }) => ({
      role,
      content: role === "user" ? wrapVisitorText(content.trim()) : content.trim(),
    })),
  ];
  const answer = provider({ messages, env, signal, fetchImpl })[Symbol.asyncIterator]();

  // Wait for the first piece, so a provider that is down gets a proper status code.
  let first;
  try {
    first = await answer.next();
  } catch (error) {
    return providerFailure(error, signal, json);
  }

  const encoder = new TextEncoder();
  const event = (name, data) => encoder.encode(`event: ${name}\ndata: ${JSON.stringify(data)}\n\n`);
  const stream = new ReadableStream({
    async start(controller) {
      try {
        for (let step = first; !step.done; step = await answer.next()) {
          controller.enqueue(event("chunk", { text: step.value }));
        }
        controller.enqueue(event("done", {}));
      } catch (error) {
        if (!stop.signal.aborted && !request.signal.aborted) {
          logFailure(error, signal);
          controller.enqueue(event("error", { error: friendlyMessage(error, signal) }));
        }
      }
      try {
        controller.close();
      } catch {
        // the visitor already left
      }
    },
    cancel() {
      stop.abort();
    },
  });

  return new Response(stream, {
    headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache", ...cors },
  });
}

function friendlyMessage(error, signal) {
  if (signal.reason?.name === "TimeoutError") return "The assistant took too long to answer. Please try again.";
  if (error.publicMessage) return error.publicMessage;
  if (error instanceof ProviderError && error.kind === "unavailable") {
    return "The assistant is offline right now. Please try again later, or use the contact form.";
  }
  return "The assistant could not answer right now. Please try again.";
}

// Logs what went wrong, never what the visitor wrote.
function logFailure(error, signal) {
  console.error(`[chat] ${signal.reason?.name === "TimeoutError" ? "timed out" : error.message}`);
}

function providerFailure(error, signal, json) {
  logFailure(error, signal);
  if (signal.reason?.name === "TimeoutError") return json(504, friendlyMessage(error, signal));
  if (error instanceof ProviderError && error.kind === "unavailable") return json(503, friendlyMessage(error, signal));
  return json(502, friendlyMessage(error, signal));
}
