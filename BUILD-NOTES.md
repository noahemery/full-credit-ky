# Full Credit KY: Build Notes

Written November 12, 2026. The build was stopped early at the team's request, so this file records an unfinished job. Read "Where I Stopped" first. Updated later the same day, after the team's fix to the final average salary went into the page, and again after the save and open checks were written and run. Updated November 13 after the New and Open checks and the other-teacher loads, and again that day after the nine fixes from that report. Updated once more on November 13 from the git log, after Step 3 was cut short by a usage limit.

## Where I Stopped

Updated November 13, 2026, at the start of a new session. The session before this one ran out of usage partway through Step 3, part C, and wrote no notes. This section was rebuilt from the git log, so it lists only what a commit records. The working folder was clean: nothing was half-edited.

**Done**

- `full-credit-ky.html` is one self-contained file (about 213 KB). Line 1 is the copyright comment. `calc.js` is inlined unchanged between the `ENGINE START` and `ENGINE END` comments. A script search at the start of this session found the whole of `calc.js`, word for word, inside that block. `calc.js` and `test.js` have not changed since the nine fixes.
- `node test.js` passes: 105 passed, 0 failed.
- `node checks/verify.mjs` runs 269 checks in headless Chrome and all pass. Both were run again at the start of this session, on the last commit.
- The example still matches the wiring check, tested on every run: pension $3,342, income wanted $3,467, savings $187, $0 left at 55, $789 left at 85, $505 more a month covers it.

**Step 3, Finished**

- **Part A, two small fixes** (both were under "Seen, Not Changed" before):
  1. **Bought service** (`19973c0`). What The Page Simplifies said "No sick leave credit and no purchased service", which pulled against the service note. It now reads "Sick leave credit is not added. Service you bought counts only if it is in the service number you enter."
  2. **A typed 0% yearly return** (`bae8e3b`). Typing 0 read the same as an empty box. It now reads "You entered a 0% yearly return, so the page shows no growth.", the Save More row says "0% (your choice)", and the Step 2 rollover line says "At your 0% yearly return". An empty box keeps the none-entered wording in all three places.
- **Part B, the first screen** (`db77413`). The team's goal: with the example loaded, at 1366 by 650 and at 390 by 664, the name, the who-it-is-for line, a for-education-only line, the summary strip and the whole Step 1 result are on screen. Before, the result ended 301px below the bottom edge on the laptop and 625px below it on the phone. Now it ends 45px above the edge on the laptop and 35px above it on the phone. What moved, shrank and was cut is under "Choices I Made". `verify.mjs` checks the goal at both sizes, for the example and for a blank page.

**Step 3, Part C: What The Look-Through Fixed Before It Was Cut Short**

- **Line chart on a phone** (`a2716d4`), from the Step 1 phone screenshot. "Age 55" ran into "60" under After You Retire, and at 320 wide the note "What the first check buys" ran into the dollar labels. A later age is now left out when it would touch the first, and on a narrow plot the note reads "First check: $3,342". `verify.mjs` now fails when any two words inside a chart overlap on a narrow screen.
- **Save More card** (`9c021ff`), from the Step 3 screenshots. Space between the sentence, the table and the fine print. Styles only.
- **Social Security card** (`0b064b4`), from the Step 2 screenshots. Even space between the lines under each plan's name, and before the closing line. Styles and one wrapper class.
- **Printed plan** (`ee866b2`), from `plan.pdf` for the example. 13 pages in place of 16. Long pieces may run on to the next page between rows, a heading stays with what it heads, the printed summary names the plan it shows, the ages in the pension table print as plain numbers, and the credits bar prints in plain gray (also in high contrast mode).

**Screenshots On File**

- These eight were retaken right after the last change to the page (`ee866b2`, 12:32 on November 13) and are current: `first-desktop-after.png`, `first-phone-after.png`, `step1-desktop.png`, `step2-desktop.png`, `step3-desktop.png`, `step1-phone.png`, `step2-phone.png`, `step3-phone.png`. In this session I checked that they exist and are newer than the page. I did not read them.
- `rules.png`, `about.png`, `planb-unfinished.png`, `save-more-limits.png` and `plan.pdf` were taken in the same run. No commit says they were read after that last change.
- The `x-` files (tablet, 1024 wide, a blank page, the dialogs on a phone) are from 12:11, before the last four fixes. They are out of date.

**Still Unchecked**

The look-through is on hold on purpose: the team may change the look of the page next, so the full visual check waits until after that.

- **The eight current screenshots have not been read since the print fix.** That commit touched print styles, one printed label and the high contrast credits bar, so the screen should be the same, but no one has looked.
- **No commit records a look at:** a tablet width, 1024 wide, 320 wide as a full page, a blank page, Rules And Sources, About, Step 2 with Plan B unfinished, the Save More limits sentence, or the service note, since the first screen was rearranged.
- **Step 2 and Step 3 past the two cards fixed above.** Their screenshots were opened and gave those two fixes. No commit says whether the rest was read through: the TRS account card, Work After Teaching and the to-do list on screen.
- **Printing.** Only the example's plan was printed and read. An unfinished Plan B, a teacher with the service note, and the to-do list printed on its own have not been. Nothing in `verify.mjs` checks page breaks.
- **Keyboard reach and contrast** have not been checked for the service note, the unfinished Plan B line, the table view that scrolls, or the step buttons in their new place.
- **The test driver `checks/cdp.mjs` has no self-test of its own.** The 269 checks exercise it.
- **Input ranges are my own first choices,** and have not been checked against a sweep of `calc.js`.
- **This file is not the full record yet.** The exact prompts and replies still need to be added for the finalist requirement. The Step 3 entry under "What Was Asked" is written from commit messages, not from the prompt.

**Seen, Not Changed**

- **Work After Teaching can still run to 75 with Social Security claimed at 67** when the teacher enters such a plan. A line under What The Page Simplifies says how that is figured.
- **At 320 wide the six-column table view is cut at the right edge** until it is swiped. It needs 300px and has 272. Smaller type would make it fit, and I did not shrink it.
- **A plan saved with Plan B picked and no pay entered opens on Plan A** (checked) but keeps "B" in the file, so entering pay should show Plan B again without picking it (from reading the code).

**Next 3 steps**

1. The team decides whether the look of the page changes. If it does, make that change first.
2. Then the full visual check: read full-page screenshots of all three steps at 1280, a tablet width, 390 and 320, both dialogs, a blank page, an unfinished Plan B and the service note. Print the plan and the to-do list for the example, an unfinished Plan B and a teacher with the service note. Then keyboard reach and contrast.
3. Review the words and rules, then finish this file: headings and labels for the banned words, the Rules And Sources dialog against the brief line by line, and the full ask-and-answer record.

**Earlier: The Nine Fixes Of November 13**

Each is one commit. Both test commands were run after every item.

1. **Engine, stop now.** The team's exact edit to `lastYear` in `calc.js`, their two new lines in `test.js`, and the engine block copied again. Stopping now uses last year's salary. See "Things To Know About The Rules And Engine".
2. **Yearly return.** A new or cleared plan starts at 6%. One new plan went from $3,270 more a month to $2,046. Emptying the box still means no growth, with the same note.
3. **Plan B with no pay entered.** An empty New Work Pays is an unfinished plan, not 0. The card shows the pension or the account and the credits so far, then one line asking for the pay. Plan B cannot be picked until pay is in. 0 keeps the old math and says the plan treats the leaving age as the end of paid work.
4. **Work After Teaching.** The half-pay example is gone. With no pay entered the card shows its two boxes and one line.
5. **Save More past the limits.** One added sentence when the yearly total is more than a 403(b) and a 457(b) allow at the teacher's age now.
6. **Service years.** A soft note, not an error, when service is more than the time since the TRS start date plus one.
7. **Wording.** Milestones no longer name an age that has passed by the time the service is reached. The two long Plan B lead sentences are three short ones each.
8. **What The Page Simplifies.** Three more lines, as the team wrote them.
9. **Leftover checks.** Show The Example works from a blank page and asks first when numbers are not saved. Nothing scrolls sideways at 320 or 390 wide, after one fix: Step 2's table view with six columns was 4px too wide at 320 and now scrolls inside its own box.

## What Was Asked

1. Rebuild the Kentucky PFM Challenge entry as one HTML file, `full-credit-ky.html`. Keep `calc.js` and its 102 checks untouched. Change the tone: lead with what the teacher has earned, state what is left to plan for beside what is covered, and keep warning styling for things that cannot be undone. Three steps, a summary strip, a labeled example, save and open, and the competition's pass/fail rules. Show a preview first and wait.
2. "continue building" (taken as the OK for the preview, including the points listed under it).
3. "Wrap up now": finish the step in progress, run `node test.js`, add "Where I Stopped", then stop.
4. After the team replaced `calc.js` and `test.js` with a fix for the final average salary: copy the new `calc.js` into the engine block, update the wiring numbers in CLAUDE.md and in this file, and run `node test.js`. There was no CLAUDE.md in the project at that point, so only this file was updated.
5. Read CLAUDE.md and "Where I Stopped". Confirm the inlined engine matches `calc.js` and the example shows pension $3,342, $789 left at 85 and $505 more a month. Write `checks/verify.mjs` on top of `checks/cdp.mjs` and test only: save and reopen, a junk file, a file from another app, an out-of-range number (work unchanged each time), the unsaved-changes warning, and that Save still downloads with the Content-Security-Policy tag. Fix only what fails, commit, and update "Where I Stopped". No sub-agents. Result: both confirmations held, the 31 checks pass, and the page was not changed.
6. Read "Where I Stopped". Using `checks/verify.mjs`, test New, Clear Example, These Are Mine and the "not saved yet" question on New and Open. Then load TRS 1, 2, 3 and 4 start dates, leaving with 4 years, a cash refund, a spousal benefit and a blank page. Report NaN or wrong-looking numbers, fix them, commit to main, update "Where I Stopped". No sub-agents. Result: the New and Open checks passed with no page change. No NaN. Seven wrong-looking things were fixed in the page (listed under "Where I Stopped"), seven more were left for the team, and the checks grew from 31 to 182.
7. "Step 2: fixes from your last report", nine items in order, one commit each, no sub-agents, `calc.js` frozen except for item 1 as written: (1) engine, stop now uses last year's salary, with the exact code and test lines; (2) a new plan starts at a 6% yearly return; (3) Plan B with no pay entered is an unfinished plan; (4) no half-pay example in Work After Teaching; (5) a sentence when Save More is past the yearly limits; (6) a soft note when service is more than the time since joining TRS; (7) fix the milestone sentence that names an age already passed and the two long Step 2 sentences; (8) three lines under What The Page Simplifies; (9) run Show The Example on a blank page and check sideways scroll at 320. Run both test commands after each item, update `verify.mjs` where a rule changes what is expected, update this file, push. Result: all nine done, `test.js` at 105 and `verify.mjs` at 230, both passing after every item. Item 9 found one overflow at 320 and fixed it.
8. "Step 3", in three parts. This entry is written from the commit messages, because that session ended before it wrote notes. (A) Two small fixes from "Seen, Not Changed": the bought-service line and a typed 0% yearly return. (B) The first screen: with the example loaded, at 1366 by 650 and at 390 by 664, show the name, who it is for, a for-education-only line, the summary strip and the whole Step 1 result without scrolling. (C) Look at screenshots of everything and fix what looks off. Result: A and B done. C fixed four things (the line chart on a phone, spacing in the Save More and Social Security cards, the printed plan) and then ran out of usage. `verify.mjs` went from 230 to 269 checks.
9. New session, no sub-agents, `calc.js` frozen: check git for uncommitted work and finish or revert it; do not go on with the look-through, because the look of the page may change next; make sure eight named screenshots exist and are current; bring "Where I Stopped" up to date from the git log; commit and push. Result: nothing was uncommitted, both test commands pass, the eight screenshots were already newer than the page so none were retaken, and the page was not changed.

## What The Team Changed

- Replaced `calc.js` and `test.js` with the final average salary fix. The tests went from 102 to 104 checks.
- Put the project under git with a GitHub remote. The first commit holds the first build and the engine fix.
- Added `CLAUDE.md` with the hard rules, the engine rules, the new wiring numbers, the tone rules and the working steps.
- Added a Stop hook that runs `node test.js`, two reviewer agents and a `.gitignore` (`.claude/` and `.gitignore`).
- Decided the nine fixes of November 13 and wrote four of them word for word: the engine edit and its test lines, the Plan B line, the service note and the three lines under What The Page Simplifies.

## What I Built

- **Step 1, What You Have Earned:** result sentence, account type card, a bar chart of the pension at each retirement age (pick the age on the chart, with the buttons, or in the table view), how the pension is figured, full and early retirement rules, service milestones, and a line chart of the 1.5% yearly increase against inflation.
- **Step 2, If Your Plans Change:** Plan A beside Plan B with coverage bars, a heads-up when one more year crosses a milestone, the three TRS account choices (leave it, roll it over, cash), Social Security credits and claim ages, spousal benefit, and work after teaching.
- **Step 3, Cover The Rest:** income at each age checked against income wanted, three ways to cover it side by side (save more, teach longer, work after teaching), and a printable to-do list.
- **Around the steps:** a summary strip that stays visible, Save, Open and New, an example banner with Clear Example and These Are Mine, Rules And Sources with the ten links, About with the MIT text, and print styles.
- **The example lives in one constant,** `EXAMPLE`, at the top of the page script. The banner sentence is written from it.

## Choices I Made

- **Headline and sentences:** as shown in the preview. Headings, labels and buttons use Title Case as in the brief; sentences use sentence case.
- **Teach Longer:** measured against the largest amount left at any age checked (age 85 in the example), not only `primary.gap`, which is already 0 at 55 in the example. Save More and Work After Teaching use the same number.
- **Summary strip:** shows the three sources at the age every check is running, and Left To Plan For at the age where it is largest, with the other ages beside it.
- **Social Security comparison:** the page says the pension is "more than" Social Security only when that holds at 67 and still holds at 85.
- **Page colors:** from the taste skill's dealt palettes. Its first had a cobalt accent too close to the pension blue, so I took the second: off-white `#f8f8f8`, near-black `#0a0a0a`, deep green `#1f6b3a`. I darkened the gray text to `#5f5f5f` for small print on school laptops.
- **Chart colors:** pension `#2a78d6`, Social Security `#eb6834`, savings `#1baf7a`. A colorblind-safety script passed all three against each other. The teal is under 3:1 against white, so every value is also printed in words and in a table view. Print and high-contrast mode swap in stripe patterns.
- **Left To Plan For:** a hatched gray outline. The amber caution style appears only on milestone heads-ups and refund notes. Input errors are in black, not red.
- **Fonts:** system fonts only, so nothing is downloaded and no font license applies.
- **Taste skill:** the installed version is 2.5.1, a kit for marketing sites. I used its spacing, type sizes, corner sizes, button timing and copy rules. I did not use its hero screen, photographs, web fonts, sentence-case rule, "nothing sticky" rule or its finish gate, because the brief's rules win. For the November 13 fixes I loaded it again and kept to its "one system" rule: every new piece reuses a style the page already had, and the only new style is the service note. I did not run its dealer or its gate.
- **Network block:** a Content-Security-Policy tag in the file stops the page from loading or sending anything. The ten source links still open when clicked.
- **Blank page:** New and Clear Example leave personal numbers empty and keep starting assumptions: 2.5% raises, 2.5% inflation, 6% yearly return, 80% income wanted, 4% withdrawal, claim at 67.
- **Yearly return at 6%:** the team's rule. I put the box with the yearly withdrawal under a second "Assumptions You Can Change" heading in Step 3, to match raises and inflation in Step 1, and shortened its hint to "Starts at 6%, an assumption you can change." The Save More table marks the row "(used here)" in place of "(your choice)", because a starting value is not a choice. An emptied box still reads "0% (none entered)".
- **Plan B unfinished:** the team's rule and line. My choices inside it: the line sits in the same quiet box style as the sentence under the pension chart, not in the amber caution style, because nothing here is irreversible. When there is no pension the card adds a "TRS account" row with the amount. The Social Security row counts credits from other work only. The Step 2 lead ends with a short note that Plan B is not finished. The rollover choice drops "it could pay about $X a month", because that depends on when work stops. The table view shows Plan A only. Emptying the pay while Plan B is picked sets the picked plan back to A in the saved numbers too.
- **Plan B with 0 entered:** a "New work: None" row with "This plan treats leaving at 33 as the end of paid work." It also shows when pay is entered but Until Age is not past the leaving age, because the engine counts no new work then either.
- **New Work Pays hint:** "Enter 0 if you would stop working."
- **First screen:** the team set the goal and I chose how to meet it. The summary strip sits right under the headline, above the steps. The step buttons live inside the step being shown: above the result from 640px wide, after it on a phone. The example banner sits with Your Numbers. The headline went from 51px to 40px on a laptop and 32px to 28px on a phone, and the step title from 39px to 30px and 28px to 24px. The lede is the who-it-is-for line alone. The top notice is one line: the full sentence from 1280px wide, "For education only. Not advice." below that. The full text is unchanged in the footer, in About and in print. Body text, buttons and inputs keep their sizes.
- **Line chart labels on a phone:** a later age is left out when it would touch the first one, and not shrunk.
- **Printed plan:** long pieces may break between rows, small cards and single rows stay whole, and a paragraph never splits. The two entry boxes in Work After Teaching do not print.
- **Saved file:** JSON with an app name, version, date and the numbers. Open rejects a file unless every field is present, the right type and in range.
- **TRS 4 early retirement:** the page shows the engine's number and labels it an estimate, with "up to 18%" as TRS states it.
- **Work After Teaching:** the team removed the half-pay example. With no pay entered the card says "Add what you expect to earn after teaching, and the age you would work until, to see what it covers." ("what it changes" when nothing is left to plan for). If pay is in but Until Age is not past the stopping age, the line says that instead.
- **Save More past the limits:** the team's rule. The sentence reads "With what you save now, that comes to $68,100 a year, more than the $65,000 the yearly limits allow at 52, so teaching longer or working after teaching can cover part of it." It goes right under the amount. When the amount is also more than a month's pay, it takes the place of the line about the other two ways, which says the same thing.
- **Service note:** the team's sentence. The time since joining is counted in months from the start month and year to this month. With no start month it counts from January. The note sits under the row that holds the service box, full width, in plain black type, and is read out politely by a screen reader. The box is not marked as an error and the plan is still worked out.
- **Milestones past their age:** the sentences come from `calc.js`, which stays frozen, so the page swaps in a version without the age when the age has passed by the time the service is reached. This covers the 5 year line (60, or 65 for TRS 4), the 10 year lines (55 for TRS 3; 57, 60 and 65 for TRS 4) and the TRS 4 30 year line (57). The team asked about the 30 year line. The others are the same fault, so I fixed them with it.
- **Table views on a small phone:** a table wider than its box scrolls inside the box. I did not shrink the type to make six columns fit 320.
- **Save More above a month's pay:** the card still shows the full amount, says it is more than the teacher's pay, and points to the other two ways. It leaves out the wait-5 line and the return table, which would only repeat a number no one can save.
- **Stopping ages on the chart:** none past 80, the last age the page plans for.
- **Rules And Sources additions:** three lines I added under "What The Page Simplifies" (today's dollars, saving rises with inflation, level withdrawals) and one sentence on the TRS 4 estimate.
- **Check handle:** `window.fullCreditKY.snapshot()` returns a read-only copy of the current numbers so a script can confirm nothing changed.

## Things To Know About The Rules And Engine

- **Final average salary was fixed by the team.** The first engine averaged the salary for the year after the last one worked, so the example pension read $3,425. I reported that before building and left it alone. The replacement `calc.js` ends the average with the last year actually worked, and uses that same year for pay at leaving and for income wanted. The example now reads $3,342, with $789 left at 85 and $505 more a month to cover it.
- **"Stop now" was changed on November 13, 2026, on the team's written instruction.** The salary typed in is the school year in progress, so it has not been earned yet. `lastYear(t)` in `calc.js` went from `Math.max(0, t - 1)` to `t - 1`: stopping now ends the final average salary with last year's salary, and pay at leaving and income wanted use that year too. Before, stopping now and stopping in one year shared the same final salary, so the first step on the pension chart was small ($4,333, $4,379, $4,530 for one TRS 1 teacher). Now it reads $4,228, $4,379, $4,530. `test.js` went from 104 to 105 checks, with the team's two new lines. I made this one edit to `calc.js` exactly as given and copied the file into the engine block again. The example did not change: $3,342, $789 at 85, $505.
- **Sources I read myself:** the three TRS fact sheets, the TRS cost-of-living page, the TRS Social Security page, the Kentucky statutes chapter page, the Federal Register notice and the IRS page. Nothing I read contradicts `calc.js`.
- **Two Social Security pages refused my fetcher** (`ssa.gov`, error 403). The Federal Register notice confirms the $1,286 and $7,749 bend points, the 90/32/15 formula, $1,890 per credit and the $184,500 wage base. The TRS page confirms the January 5, 2025 signing and the end of WEP and GPO.
- **The IRS link is the catch-up page.** It confirms $24,500, $8,000, $11,250 and the $1,100 IRA catch-up. It does not show the $7,500 IRA limit or that the 457(b) limit is separate.
- **First-year increase:** TRS prorates the first 1.5% increase for a partial year. The engine applies the full 1.5% from the start. Since November 13 the page lists that under What The Page Simplifies.
- **Rules I did not find in the sources I opened:** TRS 1 to 3 multipliers, the per-year reduction tests, the 3-salary rule, refund interest rates, the 15-year health rule, the 3-year membership rule, the Medicare date, the contribution splits and the tax lines. They are on the page as the brief gave them.

## Files

- `full-credit-ky.html`: the entry. It is now the source of truth; edit it directly. If `calc.js` changes, replace the block between the `ENGINE START` and `ENGINE END` comments.
- `calc.js`, `test.js`: the team's replacements from November 12, 2026, with the final average salary fix, plus the one "stop now" edit of November 13 that the team wrote and I applied.
- `checks/cdp.mjs`: drives the installed Chrome with nothing to install. Not needed by the entry.
- `checks/verify.mjs`: the browser checks: save and open, New, Clear Example, These Are Mine, Show The Example, the "not saved yet" question, other teachers against `calc.js`, an unfinished Plan B, the service note, a typed 0% return, a blank page, the first screen at 1366 by 650 and 390 by 664, and sideways scroll and overlapping chart words at 320 and 390. Run `node checks/verify.mjs` from the project folder. It takes a few minutes.
- `CLAUDE.md`, `.claude/`: the team's instructions, test hook and reviewer agents.
- `screenshots/`: where screenshots go. Git ignores it.
- `BUILD-NOTES.md`: this file.
