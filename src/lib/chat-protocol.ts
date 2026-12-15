/**
 * Control markers inside the /api/chat text stream. They use the ASCII record separator,
 * which never appears in normal replies.
 *   CHAT_RESET: discard the partial reply shown so far; a fresh one follows (model fallback).
 *   CHAT_FAIL:  no model could answer; show the error message.
 */
export const CHAT_RESET = "\u001eRESET\u001e";
export const CHAT_FAIL = "\u001eFAIL\u001e";

/** The reply text a visitor should see, given everything received so far. */
export function visibleReply(received: string): { text: string; failed: boolean } {
  const failed = received.includes(CHAT_FAIL);
  const reset = received.lastIndexOf(CHAT_RESET);
  const latest = reset >= 0 ? received.slice(reset + CHAT_RESET.length) : received;
  // Hide a marker that is still arriving across chunk boundaries.
  return { text: latest.replace(CHAT_FAIL, "").replace(/\u001e[A-Z]*$/, ""), failed };
}
