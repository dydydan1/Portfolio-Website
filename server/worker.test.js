// Tests for the Cloudflare Worker and the Workers AI provider, with a fake AI binding.
// The real hosted model is never called here.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "./worker.js";
import { errorCode } from "./providers/workers-ai.js";

const config = JSON.parse(
  readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8").replace(/^\s*\/\/.*$/gm, "")
);
const SITE = "https://dydydan1.github.io";

// A stream that delivers `text` in pieces of `size` bytes, like the network would.
function byteStream(text, size = 7) {
  const bytes = new TextEncoder().encode(text);
  return new ReadableStream({
    start(controller) {
      for (let i = 0; i < bytes.length; i += size) controller.enqueue(bytes.slice(i, i + size));
      controller.close();
    },
  });
}
const sse = (...events) => events.map((e) => `data: ${typeof e === "string" ? e : JSON.stringify(e)}\n\n`).join("");

function fakeAI(reply) {
  const calls = [];
  return {
    calls,
    async run(model, inputs) {
      calls.push({ model, inputs });
      if (reply instanceof Error) throw reply;
      return typeof reply === "string" ? byteStream(reply) : reply;
    },
  };
}

let ip = 0;
function ask(env, { origin = SITE, visitor = `10.0.0.${++ip}` } = {}) {
  const request = new Request("https://portfolio-chat.example.workers.dev/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", origin, "cf-connecting-ip": visitor },
    body: JSON.stringify({ messages: [{ role: "user", content: "Tell me about yourself." }] }),
  });
  return worker.fetch(request, env);
}
const onlineEnv = (AI, extra = {}) => ({ ...config.vars, AI, ...extra });

// Reads the SSE answer from handleChat and joins the chunk texts.
async function answerOf(response) {
  const body = await response.text();
  const texts = [...body.matchAll(/event: chunk\ndata: (.*)\n/g)].map((m) => JSON.parse(m[1]).text);
  return { text: texts.join(""), done: body.includes("event: done"), body };
}

test("wrangler.jsonc has the AI binding, the site origin only, and no secrets", () => {
  assert.equal(config.ai.binding, "AI");
  assert.equal(config.main, "server/worker.js");
  assert.equal(config.vars.ALLOWED_ORIGINS, SITE);
  assert.equal(config.vars.AI_PROVIDER, "workers-ai");
  assert.equal(config.ratelimits[0].name, "CHAT_RATE_LIMIT");
  assert.ok([10, 60].includes(config.ratelimits[0].simple.period));
  assert.doesNotMatch(JSON.stringify(config), /api.?key|bearer|secret|password|11434|ollama/i);
});

test("streams answers sent as { response } events, ignoring reasoning", async () => {
  const AI = fakeAI(sse({ response: "Dy ann is " }, { response: "a developer.", reasoning: "SECRET PLAN" }, "[DONE]"));
  const response = await ask(onlineEnv(AI));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("access-control-allow-origin"), SITE);
  const { text, done } = await answerOf(response);
  assert.equal(text, "Dy ann is a developer.");
  assert.ok(done);
  const { model, inputs } = AI.calls[0];
  assert.equal(model, "@cf/qwen/qwen3.8-27b");
  assert.equal(inputs.stream, true);
  assert.deepEqual(inputs.chat_template_kwargs, { enable_thinking: false });
  assert.equal(inputs.messages[0].role, "system");
});

test("streams OpenAI-style choices[].delta.content and hides reasoning_content", async () => {
  const AI = fakeAI(
    sse(
      { choices: [{ delta: { reasoning_content: "thinking about it" } }] },
      { choices: [{ delta: { content: "<think>hidden</think>Hello" } }] },
      { choices: [{ delta: { content: ", visitor." } }] },
      "[DONE]"
    )
  );
  const { text, body } = await answerOf(await ask(onlineEnv(AI)));
  assert.equal(text, "Hello, visitor.");
  assert.doesNotMatch(body, /thinking about it|hidden/);
});

test("a whole (non-streamed) reply also works", async () => {
  const { text } = await answerOf(await ask(onlineEnv(fakeAI({ response: "Short answer." }))));
  assert.equal(text, "Short answer.");
});

test("an empty answer is an error, not an empty bubble", async () => {
  for (const reply of [sse({ response: "" }, { response: "   " }, "[DONE]"), sse({ choices: [{ delta: { reasoning_content: "only reasoning" } }] }), { response: "" }]) {
    const response = await ask(onlineEnv(fakeAI(reply)));
    assert.equal(response.status, 502);
    const { error } = await response.json();
    assert.equal(error, "The assistant could not answer right now. Please try again.");
  }
});

test("each Workers AI error becomes friendly wording with no provider detail", async () => {
  const cases = [
    ["3040: Capacity temporarily exceeded, please try again.", 503, /busy right now/],
    ["AiError: 3036: You have used up your daily free allocation of 10,000 neurons.", 503, /limit for today/],
    ["5028: @cf/qwen/old was deprecated on 2026-11-20", 502, /not set up correctly/],
    ["5035: This model requires a Workers Paid plan.", 502, /not set up correctly/],
    ["Request failed with status 429", 503, /busy right now/],
    ["something nobody documented", 503, /offline right now/],
  ];
  const logged = [];
  const original = console.error;
  console.error = (line) => logged.push(line);
  try {
    for (const [message, status, wording] of cases) {
      const response = await ask(onlineEnv(fakeAI(new Error(message))));
      assert.equal(response.status, status, message);
      const body = await response.text();
      assert.match(body, wording);
      assert.doesNotMatch(body, /\d{4}|neuron|capacity|deprecated|workers|cloudflare|qwen|plan\b/i, message);
    }
  } finally {
    console.error = original;
  }
  // Logs carry the code only, never the provider's text.
  assert.deepEqual(logged.slice(0, 4), [
    "[chat] Workers AI error 3040",
    "[chat] Workers AI error 3036",
    "[chat] Workers AI error 5028",
    "[chat] Workers AI error 5035",
  ]);
  assert.ok(logged.every((line) => !/neuron|Capacity|Paid/.test(line)));
});

test("an error event in the middle of the stream ends the answer with an error event", async () => {
  const AI = fakeAI(sse({ response: "Half an " }, { error: "3040 Capacity temporarily exceeded" }));
  const { text, done, body } = await answerOf(await ask(onlineEnv(AI)));
  assert.equal(text, "Half an ");
  assert.ok(!done);
  assert.match(body, /event: error\ndata: .*busy right now/);
});

test("other websites are refused (CORS)", async () => {
  const AI = fakeAI(sse({ response: "hi" }, "[DONE]"));
  const response = await ask(onlineEnv(AI), { origin: "https://evil.example" });
  assert.equal(response.status, 403);
  assert.equal(response.headers.get("access-control-allow-origin"), null);
  assert.equal(AI.calls.length, 0);
  const local = await ask(onlineEnv(AI), { origin: "http://localhost:5173" });
  assert.equal(local.status, 403, "localhost is not allowed online");
});

test("Cloudflare's rate limiter returns 429 when it says no", async () => {
  const keys = [];
  const CHAT_RATE_LIMIT = { async limit({ key }) { keys.push(key); return { success: false }; } };
  const AI = fakeAI(sse({ response: "hi" }, "[DONE]"));
  const response = await ask(onlineEnv(AI, { CHAT_RATE_LIMIT }), { visitor: "203.0.113.9" });
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "60");
  assert.deepEqual(keys, ["203.0.113.9"]);
  assert.equal(AI.calls.length, 0);
});

test("without Cloudflare's limiter the memory limiter still stops the 11th question", async () => {
  const env = onlineEnv(fakeAI(sse({ response: "hi" }, "[DONE]")));
  const statuses = [];
  for (let i = 0; i < 11; i++) {
    const response = await ask(env, { visitor: "198.51.100.7" });
    statuses.push(response.status);
    await response.text();
  }
  assert.deepEqual(statuses.slice(0, 10), Array(10).fill(200));
  assert.equal(statuses[10], 429);
});

test("with no AI_PROVIDER set, the Worker uses Workers AI, never Ollama", async () => {
  const AI = fakeAI(sse({ response: "from Workers AI" }, "[DONE]"));
  const { AI_PROVIDER, ...vars } = config.vars;
  const { text } = await answerOf(await ask({ ...vars, AI }));
  assert.equal(text, "from Workers AI");
  assert.equal(AI.calls.length, 1);
});

test("a missing AI binding is reported as offline", async () => {
  const response = await ask({ ...config.vars });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /offline right now/);
});

test("errorCode finds the code in the usual places", () => {
  assert.equal(errorCode(new Error("3036: used up")), 3036);
  assert.equal(errorCode({ code: 5035 }), 5035);
  assert.equal(errorCode(new Error("no code here")), null);
});
