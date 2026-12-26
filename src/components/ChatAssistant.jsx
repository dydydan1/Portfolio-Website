import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { assistant } from "../data.js";
import { buildHistory, MAX_QUESTION } from "../chat/history.js";
import { streamAnswer } from "../chat/client.js";
import RichText from "../chat/RichText.jsx";
import { Chat, Close, Send, Stop } from "./Icons.jsx";

const API_URL = import.meta.env.VITE_CHAT_API_URL;
let nextId = 1;

// Floating AI assistant. Pages render it only when VITE_CHAT_API_URL is set.
export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]); // { id, role, content, stopped? }, in memory only
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const stickRef = useRef(true);
  const abortRef = useRef(null);
  const panelRef = useRef(null);
  const refocusRef = useRef(false);

  // Keeps the newest text in view, unless the visitor scrolled up to read.
  useLayoutEffect(() => {
    const log = logRef.current;
    if (log && stickRef.current) log.scrollTop = log.scrollHeight;
  }, [messages, busy, error, open]);

  // Focus moves into the window on open, and back to the round button after closing
  // (on phones the button is hidden while the window is open, so it waits for the close).
  useEffect(() => {
    if (open) inputRef.current?.focus();
    else if (refocusRef.current) launcherRef.current?.focus();
    refocusRef.current = false;
  }, [open]);

  // On phones, size the window to the visible area so the keyboard does not hide it.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return;
    const fit = () => {
      panelRef.current?.style.setProperty("--chat-visible", `${viewport.height}px`);
      panelRef.current?.style.setProperty("--chat-top", `${viewport.offsetTop}px`);
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
    };
  }, [open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  // Escape closes the window even when focus has left it (for example after a chip is used).
  useEffect(() => {
    if (!open) return;
    const onEscape = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  });

  const stop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
  };

  async function ask(conversation) {
    const answerId = nextId++;
    stickRef.current = true;
    setError("");
    setBusy(true);
    setMessages([...conversation, { id: answerId, role: "assistant", content: "" }]);
    const controller = new AbortController();
    abortRef.current = controller;
    const update = (change) =>
      setMessages((all) => all.map((m) => (m.id === answerId ? { ...m, ...change(m) } : m)));
    let text = "";
    try {
      await streamAnswer({
        url: API_URL,
        messages: buildHistory(conversation),
        signal: controller.signal,
        onText: (piece) => {
          text += piece;
          update(() => ({ content: text }));
        },
      });
      setAnnouncement(text); // read out once, when the whole answer is in
    } catch (problem) {
      if (controller.signal.aborted) {
        // Stopped by the visitor: keep what arrived, drop an empty bubble.
        setMessages((all) =>
          all.flatMap((m) => (m.id !== answerId ? [m] : m.content ? [{ ...m, stopped: true }] : []))
        );
      } else {
        setMessages((all) => all.filter((m) => m.id !== answerId));
        setError(problem.message || "The answer was interrupted. Please try again.");
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setBusy(false);
    }
  }

  const send = (text) => {
    const question = text.trim().slice(0, MAX_QUESTION);
    if (!question || busy) return;
    setInput("");
    inputRef.current?.focus(); // a used chip disappears, so focus would be lost
    ask([...messages, { id: nextId++, role: "user", content: question }]);
  };

  const retry = () => {
    if (messages.at(-1)?.role === "user") ask(messages);
  };

  const close = () => {
    stop();
    refocusRef.current = true;
    setOpen(false);
  };

  const clear = () => {
    stop();
    setMessages([]);
    setError("");
    setAnnouncement("");
    inputRef.current?.focus();
  };

  const onInputKey = (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send(input);
    }
  };

  const waiting = busy && messages.at(-1)?.content === "";
  const canRetry = error && messages.at(-1)?.role === "user";

  return (
    <div className="chat">
      {open && (
        <section
          ref={panelRef}
          id="chat-panel"
          className="chat__panel card"
          role="dialog"
          aria-labelledby="chat-title"
        >
          <header className="chat__header">
            <div>
              <h2 id="chat-title" className="chat__title">
                AI portfolio assistant
              </h2>
              <p className="chat__subtitle">Answers come from this portfolio and may contain mistakes.</p>
            </div>
            <div className="chat__actions">
              <button type="button" className="btn btn--light btn--sm" onClick={clear} disabled={!messages.length && !error}>
                Clear
              </button>
              <button type="button" className="chat__icon-btn" onClick={close} aria-label="Close the assistant">
                <Close size={18} />
              </button>
            </div>
          </header>

          <div
            ref={logRef}
            className="chat__log"
            role="log"
            aria-live="off"
            aria-label="Conversation"
            onScroll={(e) => {
              const log = e.currentTarget;
              stickRef.current = log.scrollHeight - log.scrollTop - log.clientHeight < 48;
            }}
          >
            <div className="chat__bubble chat__bubble--ai">
              <span className="chat__text">{assistant.welcome}</span>
            </div>

            {!messages.length && (
              <div className="chat__suggestions" aria-label="Suggested questions" role="group">
                {assistant.suggestions.map((question) => (
                  <button key={question} type="button" className="chip chat__chip" onClick={() => send(question)}>
                    {question}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) =>
              m.content ? (
                <div key={m.id} className={`chat__bubble chat__bubble--${m.role === "user" ? "user" : "ai"}`}>
                  <span className="sr-only">{m.role === "user" ? "You said:" : "Assistant:"}</span>
                  {m.role === "user" ? <span className="chat__text">{m.content}</span> : <RichText text={m.content} />}
                  {m.stopped && <span className="chat__note">Stopped</span>}
                </div>
              ) : null
            )}

            {waiting && (
              <div className="chat__bubble chat__bubble--ai chat__typing" aria-label="The assistant is typing">
                <span />
                <span />
                <span />
              </div>
            )}

            {error && (
              <div className="chat__error" role="alert">
                <p>{error}</p>
                {canRetry && (
                  <button type="button" className="btn btn--light btn--sm" onClick={retry}>
                    Try again
                  </button>
                )}
              </div>
            )}
          </div>

          <p className="sr-only" aria-live="polite">
            {announcement}
          </p>

          <form
            className="chat__form"
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
          >
            <label htmlFor="chat-input" className="sr-only">
              Your question
            </label>
            <textarea
              ref={inputRef}
              id="chat-input"
              className="chat__input"
              rows={1}
              maxLength={MAX_QUESTION}
              placeholder="Ask about projects, skills, or contact"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onInputKey}
            />
            {busy ? (
              <button type="button" className="chat__send" onClick={stop} aria-label="Stop the answer">
                <Stop />
              </button>
            ) : (
              <button type="submit" className="chat__send" disabled={!input.trim()} aria-label="Send">
                <Send />
              </button>
            )}
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="chat__launcher"
        aria-expanded={open}
        aria-controls={open ? "chat-panel" : undefined}
        aria-label={open ? "Close the AI portfolio assistant" : "Open the AI portfolio assistant"}
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? <Close size={22} /> : <Chat />}
      </button>
    </div>
  );
}
