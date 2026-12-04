// The warnings under an AI answer: a date that is not in the paper, and words that sound like advice.
import { el } from "/app/shared/lib/dom.js";
import { t } from "/app/shared/lib/page-text.js";
import { looksLikeAdvice } from "/shared/safety/advice.js";
import { unsupportedDates, allowedDates } from "/shared/answer-dates.js";

// A date in an answer that is not in the paper was worked out by the AI, which it is told never to do. Say so.
export function addDateFlag(container, text, paperText) {
  const extra = unsupportedDates(text, allowedDates(paperText));
  if (extra.length) container.appendChild(el("p", "warn flag", t("date_flag", { x: extra.join(", ") })));
}

// Replies are shown as they are. A reply with should/must-style words gets a warning under it. A chat answer passes the language
// it was asked in, so a bare yes or no first is caught in the languages the question gate does not cover.
export function addAdviceFlag(container, text, lang) {
  if (looksLikeAdvice(text, lang)) container.appendChild(el("p", "warn flag", t("advice_flag")));
}
