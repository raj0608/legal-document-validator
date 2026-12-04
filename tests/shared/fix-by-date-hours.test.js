// A deadline given in hours ends at a time of day: counted from the notice's time when it has one, and marked as not exact when it has none.
import test from "node:test";
import assert from "node:assert/strict";
import { findDeadline } from "../../shared/analysis/fix-by-date.js";
import { toISO } from "../../shared/dates/date-math.js";

test("72 hours from a notice sent at 2:15 p.m. ends at 2:15 p.m. three days later", () => {
  const d = findDeadline("Date: November 2, 2026 at 2:15 p.m. Your filing was returned. Correct it within 72 hours.");
  assert.deepEqual([d.unit, d.n, toISO(d.date), d.time], ["hours", 72, "2026-11-05", "14:15"]);
});

test("hours that run past midnight move the date, and a notice with no time gives a date with no time", () => {
  const late = findDeadline("Date: November 2, 2026 at 11:30 p.m. Correct it within 48 hours.");
  assert.deepEqual([toISO(late.date), late.time], ["2026-11-04", "23:30"]);
  const noTime = findDeadline("Date: November 2, 2026. Correct it within 72 hours.");
  assert.deepEqual([toISO(noTime.date), noTime.time], ["2026-11-05", ""]);
  assert.equal(findDeadline("Date: November 2, 2026. Correct it within 3 business days.").time, "");
});
