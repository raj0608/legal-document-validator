# Let's Get Ready for Court: Final Video Script

Last updated December 6, 2026.

## How to use this script

The video runs 5 minutes in seven scenes, about 700 spoken words at a calm pace. Speaker 1 to Speaker 4 are placeholders: swap in names and split lines however the team likes.

| Scene | Time | Speaker |
| --- | --- | --- |
| 1. The problem | 0:00 to 0:30 | Speaker 1 |
| 2. Tenant demo: My papers | 0:30 to 1:40 | Speaker 2 |
| 3. Check my form and clerk notice | 1:40 to 2:05 | Speaker 2 |
| 4. Court staff demo | 2:05 to 3:10 | Speaker 3 |
| 5. Safe and private | 3:10 to 3:40 | Speaker 4 |
| 6. Testing and feedback | 3:40 to 4:35 | Speaker 4 |
| 7. What's next and the ask | 4:35 to 5:00 | Speaker 1 |

Recording tips:

- Record the screen on the live demo, https://legal-document-validator.onrender.com. Open it a minute early: the free plan sleeps and the first load is slow.
- Use only the sample papers on screen, never a real person's paper.
- Lines in *italics* are what to show on screen. Everything else is spoken.
- Say "legal information, not legal advice" once near the start. The rest of the video shows it.
- The live link runs in demo mode: AI answers are fixed samples marked "Demo". To show real AI answers, record locally with `npm run dev` and a key in `.env`.

## Scene 1. The problem (0:00 to 0:30)

*On screen: the home page of the live demo.*

**Speaker 1:** Imagine opening your mail to a Notice of Eviction Claim. Legal words, a hearing date, rules you've never heard of, and no lawyer. That's where most Indiana tenants start. And missing the hearing can mean losing without being heard.

**Speaker 1:** We're Team 9 from Northeastern's AI for Impact program. For the Indiana Supreme Court's Office of Judicial Administration, we built Let's Get Ready for Court. It gives legal information, never legal advice, and it saves nothing about you.

## Scene 2. Tenant demo: My papers (0:30 to 1:40)

*On screen: click "I got a notice from the court", then "Try a sample paper". Show the privacy and safety check.*

**Speaker 2:** Meet Kimi, a tenant in Fort Wayne. She adds her notice, here a made-up sample. Before anything goes to the AI, the page hides her name, address, phone number and case number. Her paper is read in her own browser.

*On screen: step 2, "Explain this paper in plain words", then "Laws and cases mentioned".*

**Speaker 2:** Step 2 explains the paper in plain words, and every law it mentions links to the official source.

*On screen: step 3, then "My dates" with the hearing card.*

**Speaker 2:** Step 3 finds her hearing: November 24 at 9 a.m. One click puts it in her phone's calendar, with reminders. Nothing is saved on our side.

*On screen: ask "What is an initial status conference?", then "Should I stop paying rent?".*

**Speaker 2:** She can ask what a term means and get a plain answer. But "Should I stop paying rent?" asks what to do in her own case. That's legal advice, so the AI is never asked. She gets a fixed reply pointing to free help: Indiana Legal Help, Indiana Legal Services and 2-1-1.

*On screen: switch to Español, then click "Hide this page".*

**Speaker 2:** It works in 26 languages, and "Hide this page" clears everything at once.

## Scene 3. Check my form and the clerk notice (1:40 to 2:05)

*On screen: "Check my form" with the sample form's checklist, then "My filing came back" with the fix-by date.*

**Speaker 2:** Before she files a form, Kimi can see which parts look blank or missing. The page shows what the form asks for and never writes her answers. If the clerk sends a filing back, she gets the last day to fix it, with weekends and court holidays skipped. These checks use plain rules, not the AI, so they come out the same every time.

## Scene 4. Court staff demo (2:05 to 3:10)

*On screen: "For court staff", then "Hearing day". Point at the lanes and "Next in line".*

**Speaker 3:** Court staff get their own side. This is the hearing-day board for a made-up morning docket. Each case moves from not here yet, to talking with a mediator, to ready for the judge, to done. A check-in on one screen shows on every screen right away.

*On screen: the "Lawyer" tags, then type a name in "Find a case".*

**Speaker 3:** Real dockets can have a hundred cases at once, and many courts call lawyer cases first. So those go first, and "Find a case" finds any case by name or number. When the judge records an outcome, the clerk gets the docket entry drafted.

*On screen: "Filings" with the sample filing's citation report.*

**Speaker 3:** Indiana courts have already found AI-made citations to cases that don't exist. Our filing check looks up every case a filing cites and flags one that isn't found, or has the wrong name, court or year. It shows staff where to look. It never decides anything.

## Scene 5. Safe and private (3:10 to 3:40)

*On screen: "See exactly what is sent", then the Privacy page.*

**Speaker 4:** Two promises shaped the build. Nothing about a person is saved: no account, no database, no cookies. And legal information, never advice, kept by three layers:

1. Private details and tricks aimed at the AI are removed before it sees a paper.
2. Questions that ask what to do get the fixed reply, without the AI.
3. Any AI answer that sounds like advice gets a warning.

## Scene 6. Testing and feedback (3:40 to 4:35)

*On screen: a slide with the numbers below, one line at a time.*

**Speaker 4:** We tried hard to break it.

- With the real AI, all 220 English and Spanish requests for advice were stopped, and all 40 ordinary questions were answered.
- 130 made-up filings tested the citation check, and 382 hostile requests tested the server.
- 317 automatic tests and 21 browser tests run on every update.

**Speaker 4:** It's not perfect. On new phrasings, the question filter caught 14 of 23 requests for advice, and no real tenant or clerk has used it yet.

*On screen: the new home card, a case name, and the board's "Lawyer" tags.*

**Speaker 4:** Bob Rath, the court's Chief Innovation Officer, tried the demo and sent five suggestions. We made all five, from clearer wording to lawyer cases first on the board.

## Scene 7. What's next and the ask (4:35 to 5:00)

*On screen: the home page again, with the live link.*

**Speaker 1:** Next is a 4- to 6-week pilot with one court. For that we need a court contact, a few clerks, a legal-aid reviewer and a Spanish reviewer. Kimi still has to go to court, but she'll walk in knowing what her paper says, when to be there, and where to find free help. Thank you. Try it at legal-document-validator.onrender.com.

*On screen: team names, "Team 9, Northeastern University AI for Impact", and "A student prototype for the Indiana Judicial Branch, not an official court website."*
