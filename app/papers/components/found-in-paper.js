// ---------- Dates and laws found in the paper (no AI) ----------
import { $, el } from "/app/shared/lib/dom.js";
import { t } from "/app/shared/lib/page-text.js";
import { state } from "/app/shared/state.js";
import { fmtDate, fmtTime } from "/app/shared/lib/date-format.js";
import { toast } from "/app/shared/ui/toast.js";
import { findDates } from "/shared/analysis/paper-dates.js";
import { findCites } from "/shared/analysis/citations.js";
import { findCaseCitations, caseLabel } from "/shared/analysis/case-citations.js";
import { toISO, dayDiff } from "/shared/dates/date-math.js";
import { renderDates } from "/app/dates/page.js";

export function autoDatesFromPapers() {
  const d = state.papers;
  if (!d) return;
  const hearings = findDates(d.raw).filter((x) => x.hearingLike);
  if (hearings.length === 1 && dayDiff(hearings[0].date) >= -1) {
    const h = hearings[0];
    state.dates.hearing = toISO(h.date);
    state.dates.time = h.time || state.dates.time;
    if (h.place) state.dates.place = h.place;
    state.dates.fromPaper = true;
    renderDates();
    toast(t("auto_added"));
  }
}

export function renderFound() {
  const d = state.papers;
  // With no paper there is nothing to show, and what was shown must not stay in the page: it holds snippets of the paper.
  if (!d) { $("foundDates").textContent = ""; $("foundCites").textContent = ""; return; }
  const ul = $("foundDates");
  ul.textContent = "";
  const dates = findDates(d.raw);
  if (!dates.length) ul.appendChild(el("li", null, t("dates_none")));
  dates.forEach((x) => {
    const li = el("li");
    li.append(el("mark", null, fmtDate(x.date) + (x.time ? " " + t("at_time", { t: fmtTime(x.time) }) : "")), el("span", "ctx", x.ctx));
    if (x.hearingLike || dates.length === 1) {
      const b = el("button", "link-btn", t("use_hearing")); b.type = "button";
      b.addEventListener("click", () => {
        state.dates.hearing = toISO(x.date);
        if (x.time) state.dates.time = x.time;
        if (x.place) state.dates.place = x.place;
        state.dates.fromPaper = true;
        renderDates();
        toast(t("added"));
      });
      li.appendChild(b);
    }
    ul.appendChild(li);
  });
  const cl = $("foundCites");
  cl.textContent = "";
  // Laws and rules come from findCites. Cases come from findCaseCitations, which reads the case name through PDF noise: a person
  // knows a case by its name ("Corr v. American Family Insurance"), not by its number.
  const laws = findCites(d.raw).filter((c) => c.kind !== "kind_case");
  const cases = findCaseCitations(d.raw);
  if (!laws.length && !cases.length) cl.appendChild(el("li", null, t("cites_none")));
  const row = (label, kind, linkText, url) => {
    const li = el("li");
    const a = el("a", null, linkText);
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    li.append(el("span", "cite-text", label), el("span", "badge", t("not_checked")), el("span", "ctx", t(kind)), a);
    cl.appendChild(li);
  };
  laws.forEach((c) => row(c.label, c.kind, t("open_source"), c.url));
  cases.forEach((c) => row(caseLabel(c), "kind_case", t("search_case"), "https://www.courtlistener.com/?q=" + encodeURIComponent('"' + c.cite + '"')));
}
