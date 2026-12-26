import { LIMITS } from "../../server/limits.js";

// Turns the conversation on screen into what the backend accepts: the last 6 messages,
// starting with a visitor message, each cut to its length limit.
export function buildHistory(messages) {
  let recent = messages
    .filter((m) => m.content.trim())
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, m.role === "user" ? LIMITS.userChars : LIMITS.assistantChars),
    }))
    .slice(-LIMITS.messages);
  while (recent.length && recent[0].role !== "user") recent = recent.slice(1);
  return recent;
}

export const MAX_QUESTION = LIMITS.userChars;
