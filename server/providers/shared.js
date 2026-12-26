export class ProviderError extends Error {
  // kind: "unavailable" (cannot reach it) or "failed" (reached it, but it could not answer)
  // publicMessage, when given, is shown to the visitor instead of the default wording.
  constructor(kind, message, publicMessage) {
    super(message);
    this.kind = kind;
    this.publicMessage = publicMessage;
  }
}

// Removes <think>...</think> blocks from streamed text, even when a tag is split
// across pieces, and drops the blank lines a removed block leaves at the start.
export function stripThinking() {
  const OPEN = "<think>";
  const CLOSE = "</think>";
  let pending = "";
  let inside = false;
  let started = false;

  const emit = (text) => {
    if (!started) {
      text = text.trimStart();
      if (text) started = true;
    }
    return text;
  };

  // Length of the longest end of `text` that could be the start of `tag`.
  const partial = (text, tag) => {
    for (let n = Math.min(tag.length - 1, text.length); n > 0; n--) {
      if (tag.startsWith(text.slice(-n))) return n;
    }
    return 0;
  };

  return {
    push(piece) {
      pending += piece;
      let out = "";
      for (;;) {
        if (inside) {
          const end = pending.indexOf(CLOSE);
          if (end === -1) {
            pending = pending.slice(pending.length - partial(pending, CLOSE));
            return emit(out);
          }
          pending = pending.slice(end + CLOSE.length);
          inside = false;
        } else {
          const start = pending.indexOf(OPEN);
          if (start === -1) {
            const keep = partial(pending, OPEN);
            out += pending.slice(0, pending.length - keep);
            pending = pending.slice(pending.length - keep);
            return emit(out);
          }
          out += pending.slice(0, start);
          pending = pending.slice(start + OPEN.length);
          inside = true;
        }
      }
    },
    end() {
      const rest = inside ? "" : pending;
      pending = "";
      return emit(rest);
    },
  };
}
