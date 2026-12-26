// Shows an answer as React text: never as HTML. Fenced code becomes a scrollable block,
// line breaks stay, **bold** becomes bold, and web and email addresses become links.
const LINK = /(https?:\/\/[^\s<>()"]*[^\s<>()".,!?;:'])|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

function withLinks(text, keyBase = "") {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [value, url] = match;
    parts.push(
      url ? (
        <a key={keyBase + match.index} href={url} target="_blank" rel="noopener noreferrer">
          {url}
        </a>
      ) : (
        <a key={keyBase + match.index} href={`mailto:${value}`}>
          {value}
        </a>
      )
    );
    last = match.index + value.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

// The model sometimes uses **bold** even when asked for plain text.
function withFormatting(text) {
  return text
    .split(/\*\*([^*\n]+)\*\*/)
    .flatMap((part, i) => (i % 2 ? [<strong key={"b" + i}>{withLinks(part, "b" + i + "-")}</strong>] : withLinks(part, i + "-")));
}

export default function RichText({ text }) {
  // Odd parts are code. An unclosed fence (still streaming) runs to the end.
  const parts = text.split(/```[^\n`]*\n?([\s\S]*?)(?:```|$)/);
  return parts.map((part, i) =>
    i % 2 ? (
      <pre key={i} className="chat__code" tabIndex={0}>
        <code>{part.replace(/\n$/, "")}</code>
      </pre>
    ) : (
      part && (
        <span key={i} className="chat__text">
          {withFormatting(part.replace(/^\n+|\n+$/g, ""))}
        </span>
      )
    )
  );
}
