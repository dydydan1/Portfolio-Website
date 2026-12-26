// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { createSSEParser } from "./sse.js";
import { buildHistory } from "./history.js";
import { streamAnswer, ChatError } from "./client.js";

const collect = () => {
  const events = [];
  return { events, parser: createSSEParser((name, data) => events.push([name, data])) };
};

test("the parser handles events split anywhere across network pieces", () => {
  const stream = 'event: chunk\ndata: {"text":"Dy ann "}\n\nevent: chunk\ndata: {"text":"builds"}\n\nevent: done\ndata: {}\n\n';
  for (let size = 1; size <= 12; size++) {
    const { events, parser } = collect();
    for (let i = 0; i < stream.length; i += size) parser.push(stream.slice(i, i + size));
    assert.deepEqual(events, [["chunk", { text: "Dy ann " }], ["chunk", { text: "builds" }], ["done", {}]], `piece size ${size}`);
  }
});

test("the parser accepts CRLF line ends and skips broken or empty events", () => {
  const { events, parser } = collect();
  parser.push('event: chunk\r\ndata: {"text":"a"}\r\n\r\n: comment\n\nevent: chunk\ndata: {oops\n\nevent: chunk\ndata: {"text":"b"}\n\n');
  assert.deepEqual(events, [["chunk", { text: "a" }], ["chunk", { text: "b" }]]);
});

test("history keeps the last 6 messages, starts with a visitor message, and cuts long ones", () => {
  const msg = (role, content) => ({ id: Math.random(), role, content });
  const chat = [msg("user", "q1"), msg("assistant", "a1"), msg("user", "q2"), msg("assistant", "a2"), msg("user", "q3"), msg("assistant", "x".repeat(1500)), msg("user", "q4")];
  const history = buildHistory(chat);
  assert.equal(history.length, 5); // the 6th from the end is an answer, so it is dropped too
  assert.equal(history[0].role, "user");
  assert.equal(history.at(-1).content, "q4");
  assert.equal(history[3].content.length, 1000);
  assert.ok(history.every((m) => Object.keys(m).join() === "role,content"));
  assert.deepEqual(buildHistory([msg("assistant", "hi"), msg("assistant", ""), msg("user", " y".repeat(400))])[0].content.length, 500);
});

async function withFetch(fake, run) {
  const real = globalThis.fetch;
  globalThis.fetch = fake;
  try {
    return await run();
  } finally {
    globalThis.fetch = real;
  }
}
const sse = (body, init = {}) => new Response(body, { headers: { "content-type": "text/event-stream" }, ...init });
const ask = () => {
  let text = "";
  return streamAnswer({ url: "http://x/api/chat", messages: [{ role: "user", content: "hi" }], onText: (t) => (text += t) }).then(() => text);
};

test("the client streams text and needs a done event", async () => {
  assert.equal(await withFetch(async () => sse('event: chunk\ndata: {"text":"Hello"}\n\nevent: done\ndata: {}\n\n'), ask), "Hello");
  await withFetch(async () => sse('event: chunk\ndata: {"text":"Hel"}\n\n'), () =>
    assert.rejects(ask(), (e) => e instanceof ChatError && /interrupted/.test(e.message))
  );
  await withFetch(async () => sse('event: chunk\ndata: {"text":"Hel"}\n\nevent: error\ndata: {"error":"x"}\n\n'), () =>
    assert.rejects(ask(), /interrupted/)
  );
});

test("the client turns statuses and lost connections into friendly wording", async () => {
  const json = (status, headers = {}) => async () => new Response('{"error":"raw detail"}', { status, headers: { "content-type": "application/json", ...headers } });
  await withFetch(json(429, { "retry-after": "42" }), () => assert.rejects(ask(), /wait 42 seconds/));
  await withFetch(json(503), () => assert.rejects(ask(), /offline/));
  await withFetch(json(504), () => assert.rejects(ask(), /too long/));
  await withFetch(json(413), () => assert.rejects(ask(), /shorter question/));
  await withFetch(json(500), () => assert.rejects(ask(), (e) => !/raw detail/.test(e.message)));
  await withFetch(async () => { throw new TypeError("Failed to fetch"); }, () => assert.rejects(ask(), /can't reach/));
});
