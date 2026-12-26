// Reads a server-sent event stream. Network pieces can end anywhere, even mid-event,
// so text is kept until a blank line closes the event.
export function createSSEParser(onEvent) {
  let buffer = "";
  return {
    push(text) {
      buffer += text;
      let end;
      while ((end = buffer.search(/\r?\n\r?\n/)) !== -1) {
        const raw = buffer.slice(0, end);
        buffer = buffer.slice(end).replace(/^\r?\n\r?\n/, "");
        let name = "message";
        const data = [];
        for (const line of raw.split(/\r?\n/)) {
          if (line.startsWith("event:")) name = line.slice(6).trim();
          else if (line.startsWith("data:")) data.push(line.slice(5).replace(/^ /, ""));
        }
        if (!data.length) continue;
        let payload;
        try {
          payload = JSON.parse(data.join("\n"));
        } catch {
          continue; // a broken event is skipped, not shown
        }
        onEvent(name, payload);
      }
    },
  };
}
