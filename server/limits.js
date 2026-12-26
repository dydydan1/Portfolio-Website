// What the chat backend accepts. The chat window imports this file too, so keep it free of
// imports: anything it pulled in would end up in the site's JavaScript.
export const LIMITS = {
  bodyBytes: 10 * 1024,
  messages: 6,
  userChars: 500,
  assistantChars: 1000,
};
