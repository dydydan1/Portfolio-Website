// Asks the local AI backend questions one at a time and prints each answer with timings.
// Start the backend first (npm run dev:ai), then: node scripts/ask-ai.mjs "Question one" "Question two"
const url = process.env.CHAT_URL || "http://localhost:8787/api/chat";
const questions = process.argv.slice(2);
if (!questions.length) questions.push("Tell me about yourself.");

for (const question of questions) {
  const started = performance.now();
  let firstAt = null;
  let answer = "";
  let problem = "";
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", origin: process.env.CHAT_ORIGIN || "http://localhost:5173" },
    body: JSON.stringify({ messages: [{ role: "user", content: question }] }),
  });
  if (!response.headers.get("content-type")?.startsWith("text/event-stream")) {
    problem = `${response.status} ${(await response.json()).error}`;
  } else {
    const decoder = new TextDecoder();
    let buffer = "";
    for await (const chunk of response.body) {
      buffer += decoder.decode(chunk, { stream: true });
      const events = buffer.split("\n\n");
      buffer = events.pop();
      for (const raw of events) {
        const [, name] = raw.match(/^event: (\w+)/) ?? [];
        const data = JSON.parse(raw.slice(raw.indexOf("data: ") + 6));
        if (name === "chunk") {
          firstAt ??= performance.now();
          answer += data.text;
        }
        if (name === "error") problem = data.error;
      }
    }
  }
  const secs = (t) => (t == null ? "-" : `${((t - started) / 1000).toFixed(1)}s`);
  console.log(`\nQ: ${question}\nfirst words ${secs(firstAt)}, total ${secs(performance.now())}`);
  console.log(problem ? `ERROR: ${problem}` : `A: ${answer}`);
}
