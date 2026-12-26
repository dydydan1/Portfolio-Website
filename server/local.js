// Runs the chat backend on this PC: node server/local.js (or npm run dev:ai).
// Listens on 127.0.0.1 only, so nobody else on the network can reach it.
import http from "node:http";
import { handleChat, LIMITS } from "./chat.js";
import { DEFAULT_MODEL } from "./providers/ollama.js";

const port = Number(process.env.PORT) || 8787;

http
  .createServer(async (req, res) => {
    const visitorLeft = new AbortController();
    res.on("close", () => {
      if (!res.writableFinished) visitorLeft.abort();
    });

    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > LIMITS.bodyBytes * 2) {
        res.writeHead(413, { "content-type": "application/json" }).end('{"error":"That message is too long."}');
        return;
      }
      chunks.push(chunk);
    }

    const headers = new Headers();
    for (const [name, value] of Object.entries(req.headers)) headers.set(name, [].concat(value).join(", "));
    headers.delete("cf-connecting-ip");
    headers.set("x-client-ip", req.socket.remoteAddress ?? "unknown");

    const request = new Request(`http://localhost:${port}${req.url}`, {
      method: req.method,
      headers,
      body: chunks.length ? Buffer.concat(chunks) : undefined,
      signal: visitorLeft.signal,
    });

    const response = await handleChat(request, process.env);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) {
      for await (const chunk of response.body) res.write(chunk);
    }
    res.end();
  })
  .listen(port, "127.0.0.1", () => {
    console.log(`AI backend on http://localhost:${port}/api/chat (model: ${process.env.OLLAMA_MODEL || DEFAULT_MODEL})`);
  });
