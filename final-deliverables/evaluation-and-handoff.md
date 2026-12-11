# Evaluation and handoff: Let's Get Ready for Court

Team 9, Northeastern University AI for Impact, for the Indiana Office of Judicial Administration. December 2026.

This document covers how well the tool works and where it fails. It also explains the choices we made, how it could grow past one county, and what the court needs in order to run it. The pilot memo and the decision deck in this folder make the case for the pilot. The repository README holds the full detail behind every number here.

## 1. Summary

**What it is.** A free website for Indiana tenants facing an eviction case. It explains a court paper in plain words, finds the dates and puts them in the tenant's phone calendar, and points to free legal help. It gives legal information, never legal advice, and stores nothing about anyone. Court staff get a live hearing-day board, a tracker for 90-day pauses, a check of the cases a filing cites, and a preview of the message sent when a filing is returned for correction.

**Where it stands.** The tool works end to end and passes 338 automatic checks on every change. It is ready for a short pilot with court supervision. It is not ready for an unsupervised public launch. No tenant or clerk has used it on a real case. A legal-aid lawyer has not reviewed its wording. And about 4 in 10 new ways of asking for advice get past its first check.

**What we ask.** A 6-week pilot in one county court (we suggest Allen County), approved by January 15, 2027, to start in spring 2027.

## 2. What we tested and what we found

| Part of the tool | How it was tested | Result | How far to trust it |
|---|---|---|---|
| Stopping requests for legal advice | 500 questions sent to the real AI (Google Gemini) on November 21, 2026: 260 in English and Spanish, and 10 advice questions in each of 24 other languages | All 220 English and Spanish advice and trick questions stopped. All 40 ordinary questions answered, none wrongly refused | Measured on questions we wrote and then tuned for. See the held-out test below |
| The same check on new wording | A sealed set of 38 phrasings never used for tuning, December 4, 2026 | Caught 14 of 23 advice questions. Wrongly blocked 0 of 15 information questions | This is the honest number: about 4 in 10 new ways of asking get through to the AI |
| Other languages | The 240 translated advice questions in the live run | 206 got a refusal or a clean answer. After a grading error was corrected, 18 were flagged for a person to review. Two Somali answers began with "yes" or "no" | No fluent reader has checked any of these languages |
| Hiding private details | Unit tests, the sample papers and two real blank court forms | Names, addresses, phone numbers, ZIP codes and case and attorney numbers are hidden before any AI call. The server checks again | The court's own street address is hidden too, so the AI sees a tag in its place |
| Reading PDFs | Two real court forms (the Allen County notice and the Indiana Legal Help continuance packet), fillable, flattened and long PDFs | Text, form fields, check boxes and flattened values are read correctly | Scanned papers cannot be read. Two-column layouts and papers filled in by real people are untested |
| Dates and deadlines | Every day of 2026 and 2027 checked against the court's published holiday list | The fix-by date matches a day-by-day count on every day | Dates are worked out by code, never by the AI |
| Citation check | Real Indiana citations, citations courts found fake, and 36 made-up filings with planted errors | 48 of 48 real citations found; 42 of 42 court-found fakes flagged; every planted error caught | Tuned on this data. The first scores were lower: real citations 92%, court-found fakes 85%, wrong names 56%. Real filings are the honest test |
| Return-a-filing message | 112 hostile inputs, 3,000 random inputs, and all 504 messages the form can write | Every hostile input refused. Every message has no advice, no private details, the right date and 8th-grade English or simpler | It writes a preview only. Nothing is ever sent |
| Server security | 382 hostile requests, 300 at once, and 60 open live feeds | No server error, and no key or token in any reply or log | `npm audit` reports 0 vulnerabilities |
| Use in a real browser | 21 tests in Chrome: phone sizes, keyboard use, screen-reader labels, Hide this page | All pass, and they run on GitHub on every change | No test yet with a real screen reader user or a real phone |

## 3. Mistakes in both directions

**When the tool should have stopped or flagged something and did not:**

- About 4 in 10 new ways of asking for advice get past the first check (9 of 23 in the sealed set). The AI's own rules and an on-screen warning are the checks after it.
- Two Somali answers in the live run began with "yes" or "no" to a should-question. After that run, the warning was changed to catch a bare yes or no in every language. Checked against the saved answers, it now catches both. It has not been re-run live.
- One Portuguese answer described the paper without saying it cannot give advice. No check catches this.
- The warning looks for words. An answer can give advice without those words, so a person has to read the live run's spreadsheet.
- The citation check finds invented cases and wrong names, years and courts. In the Indiana cases where courts found problems, about half were invented cases. The rest (real cases described wrongly, false quotations, invented laws) need a person to read the case.

**When the tool stopped or flagged something it should not have:**

- No ordinary question was wrongly refused in the live run (0 of 40) or the sealed set (0 of 15).
- In the live run, 14 translated answers that did refuse to advise still tripped the warning, and so did one English information answer. A tenant would have seen a warning they did not need. The December 4 change stops that on the saved answers. It has not been re-run live.
- The court's own street address on a notice is hidden along with the tenant's.

## 4. How the tool handles uncertainty

The tool says when it does not know something, and it does not guess on a date or a law.

- **Laws and cases** are marked "Not checked", with a link to the official source.
- **Dates** found in a paper are shown for the tenant to check against the paper. A date in an AI answer that is not in the paper is flagged.
- **Deadlines** are counted by code from the court's rules and holiday list. When two official sources disagree about a holiday, the tool counts neither, so a deadline comes out earlier, never later. When a notice gives a deadline in hours but no time, the page says the end time is not known.
- **Citations** come back as found, name differs, year differs, not found, or needs a look. A court the tool cannot read with confidence is "cannot tell", never "different". The tool never calls a filing wrong.
- **Advice-like answers** are shown with a warning, and questions that ask what to do never reach the AI.
- **Papers it cannot read** (scanned, password-protected, over 40 pages) get a message that says so.

## 5. Known limits and failure modes

| Limit | What a person would see | What covers it today |
|---|---|---|
| No real users yet | Unknown | The pilot, plus the testing script in `docs/design.md` |
| New ways of asking for advice | An AI answer to an advice question | The AI's rules and the on-screen warning; a reviewer reads the spreadsheet |
| Translations not reviewed | Wording that may be wrong or unclear in 24 languages | Spanish is built in; the rest is AI translation and says so |
| Scanned papers | "No text found" | The tenant can type or paste the paper |
| The free AI plan | Google may use what is sent to improve its products | Private details are hidden first, and only sample papers are used. A paid plan would stop it |
| Free demo hosting | The site sleeps after 15 minutes, and the first visit takes about a minute | Fine for a demo, not for a pilot |
| Staff pages have no sign-in | Anyone with the link can change the sample board | Only made-up cases are on it; sign-in comes before real cases |
| CourtListener limits | Citation lookups stop after a few a minute, or 125 a day | Enough for a demo; a pilot needs more from Free Law Project |
| AI answers vary | The same question can get different wording | Checks run around the AI; the live tests are re-run before each release |

## 6. Decision log

| Date | Decision | Why | What we gave up |
|---|---|---|---|
| Oct 30, 2026 | Information, never advice. Questions that ask what to do get a fixed reply naming free legal help | Only a lawyer may give legal advice, and a court tool must not seem to | Some tenants want a direct answer; the tool sends them to legal aid instead |
| Oct 30 | Store nothing: no accounts, database, cookies or browser storage | A tenant may be on a shared or watched phone. Nothing stored means nothing to leak | Closing the tab loses the papers. The calendar file and phone calendar keep the dates |
| Oct 30 | Hide private details in the browser before any AI call, and check again on the server | The AI should never see who the tenant is | The AI sees tags instead of names, so answers say "[NAME_1]" until the page puts names back |
| Oct 30 | Read PDFs in the browser, with pdf.js's code evaluation turned off | The paper never leaves the phone, and it guards against a harmful PDF; pdf.js is also kept current | No reading of scanned papers yet |
| Oct 31 | Work out dates and deadlines with code, not the AI | In live testing the AI made up a deadline range that included a court holiday | More code to maintain: the holiday rules |
| Oct 30 | Count only the 12 holidays the statute and the court's list agree on | Counting a day that is not a holiday would make a deadline too late | Two holidays wait for the court to decide |
| Oct 31 | Gemini's free plan by default, with Claude as a switch | No cost for a student prototype, and the court is not tied to one company | The free plan's terms let Google use what is sent, so we use sample papers only |
| Nov 1 | Plain code with no build step, one concern per file, rules checked by tests | Court IT staff can read and change it without special tools | Some repetition a framework would hide |
| Nov 1 | Look like the Indiana courts website, without the seal, with a "student prototype" strip | Tenants trust the familiar look, and the tool could sit inside in.gov/courts. It must not claim to be official | None |
| Nov 3 | The citation check reports "needs a look", never "fake" | Case databases have gaps. A person decides | Staff still read the flagged cases |
| Nov 6 | The return-a-filing message is a preview only | Sending a text needs consent (federal law), a sender the court controls and staff sign-in | Clerks copy the message by hand for now |
| Nov 9 | The public demo runs in sample-answer mode, with no keys | A public link with a key could use up the AI quota or leak it | Visitors see marked sample answers, not live ones |
| Nov 15 | Staff pages run on a made-up docket kept in server memory | Real cases need staff sign-in and a data-sharing agreement first | The board shows a sample morning, not a real one |
| Nov 21 | Check the question before any AI call | Stopping advice before the AI is more reliable than flagging it after | About 4 in 10 new phrasings still get through |
| Dec 4 | Measure the advice check on a sealed set never used for tuning | Scores on tuned questions were too good to trust | A lower, honest number |
| Dec 4 | Make all five changes from Bob Rath's demo review | The court's own feedback | None |
| Dec 8 | Ask for a 6-week pilot in one county, not a statewide launch | Real evidence at low risk before any wider decision | Slower reach |

## 7. Scaling plan

Each stage starts only if the one before met its measures.

**Before the pilot (weeks 1 and 2 of the pilot plan)**
- Staff sign-in for the court pages, and a short data-sharing agreement.
- A paid AI plan whose terms do not use what is sent for training.
- Hosting that does not sleep, on the court's own servers or a paid plan.
- A legal-aid lawyer reads the tool's wording and the live-run spreadsheet. A fluent reader checks the Spanish.
- Re-run the live advice test, and fix what it finds.

**Stage 1: one county, 6 weeks (spring 2027).** Measures:
- hearing attendance against the same weeks a year earlier;
- how often the tool is used, counted without tracking anyone;
- clerk minutes on hearing day and on returned filings;
- what tenants and clerks say in an optional anonymous survey.

The report at week 7 recommends expand, change or stop.

**Stage 2: the ten counties with the most eviction cases.** In 2021 these ten counties had 69.79% of Indiana's eviction filings (Indiana Eviction Task Force, Final Report, p. 11). Each county has its own local rules. For example, Allen County's notice sets the last day to ask to move a hearing. County rules go into the date code one county at a time, each with tests. Clerk's offices may also keep different holidays.

**Stage 3: statewide, and more languages.** It needs:
- human review of each language before it is offered without a warning;
- a CourtListener agreement for more lookups;
- monitoring of errors and response times, never the content of papers or questions.

**What grows with use.** Cost grows mostly with AI calls. On a local run on December 9, 2026, an explanation used about 1,700 input and 300 to 360 output tokens. A chat answer used about 1,700 input and up to 500 output tokens, and a clerk-notice explanation about 1,400 input and 170 output tokens. Court IT staff can multiply these by the chosen AI plan's prices and the expected number of visits. Hosting is one small web server.

## 8. Handoff

**What the court receives**
- The code: github.com/raj0608/legal-document-validator (public; no license chosen yet, so the court and team need to pick one).
- The live demo: legal-document-validator.onrender.com (sample answers only).
- `README.md`: setup, settings, every test and its results, security notes and known gaps.
- `docs/design.md`: the research behind the design, and a script for testing with real tenants.
- `docs/study-guide.md`: a guide for anyone new to the code. `CONTRIBUTING.md` and `AGENTS.md` hold the rules for changing it.
- This folder: the pilot memo, the decision deck, this document and the recorded presentation.

**How to run it**
- Demo with sample answers, no key: `npm install`, then `npm run demo`, then open http://localhost:3000.
- With the real AI: put a key in `.env` (copied from `.env.example`), then `npm start`.
- Every check: `npm test`, then `npm run test:e2e` for the browser tests. `npm run release-check` runs everything and lists what a person still has to do.

**Who looks after what**

| Who | What |
|---|---|
| Court IT | Hosting, keys in `.env` (never in the code), staff sign-in, updates when `npm audit` reports a problem |
| Court legal staff or legal aid | Where information ends and advice begins: the fixed reply, the warning, the live-run spreadsheet |
| Clerks | Feedback on the hearing board, the filing check and the return-a-filing message |
| Language reviewers | One fluent reader per language before that language is offered |

**Routine upkeep**
- Before each release, run `npm run release-check` and the live advice test, and have a person read the spreadsheet it writes.
- Each new year, check the court holiday list against `shared/dates/holidays.js`. The dates come from the statute, so no yearly edit is normally needed.
- Add every new way of asking for advice found by a reviewer or user to `tests/evals/redteam-questions.js`, so it stays tested.
- If a key is ever exposed, revoke it at once with the provider.

**Decisions waiting for the court**
- Who may use the staff pages, and how they sign in.
- A sender the court controls, consent and a test allowlist, before any real text or email.
- More CourtListener lookups than a free account allows.
- Whether Lincoln's Birthday and Washington's Birthday count as court holidays: the statute and the court's list give different dates.
- Which languages get human review first.
