// Cloudflare Worker entry: the same handler as server/local.js, with Workers AI as the default.
// Deployed with wrangler.jsonc; see "Put the assistant online" in the README.
import { handleChat, createRateLimiter } from "./chat.js";

const memoryLimiter = createRateLimiter(); // per Worker copy, so a backup only

export default {
  async fetch(request, env) {
    // Ollama only runs on a PC, so online it is used only when chosen on purpose.
    const settings = { ...env, AI_PROVIDER: env.AI_PROVIDER || "workers-ai" };
    const rateLimit = async (visitor) => {
      if (env.CHAT_RATE_LIMIT) {
        // Cloudflare's limiter counts per location and is approximate, so the memory one stays too.
        const { success } = await env.CHAT_RATE_LIMIT.limit({ key: visitor });
        if (!success) return 60;
      }
      return memoryLimiter(visitor);
    };
    return handleChat(request, settings, { rateLimit });
  },
};
