# Full Credit KY: Build Notes

Written November 12, 2026. The build was stopped early at the team's request, so this file records an unfinished job. Read "Where I Stopped" first. Updated later the same day, after the team's fix to the final average salary went into the page, and again after the save and open checks were written and run.

## Where I Stopped

**Done**

- `full-credit-ky.html` exists as one self-contained file (about 197 KB). Line 1 is the copyright comment. `calc.js` is inlined unchanged between the `ENGINE START` and `ENGINE END` comments. That block now holds the team's fixed `calc.js`, and a script comparison confirmed it equals the file.
- `node test.js` passes: 104 passed, 0 failed, on the team's replacement `calc.js` and `test.js`. I did not edit either file.
- All three steps render with the example: What You Have Earned, If Your Plans Change, Cover The Rest, plus the summary strip, the Rules And Sources dialog, the About dialog with the full MIT text, and the disclaimers at top and bottom.
- Checked in headless Chrome on the final build, opened from its file path, at 1440 and 390 wide: no console errors, no network requests (only the file itself and its inline icon), no NaN or undefined text in any step, and no sideways scroll at 390. I ran this again after the engine fix went in.
- The example matches the wiring check, both from the engine and on the page: pension $3,342, income wanted $3,467, savings $187, $0 left at 55, $789 left at 85, $505 more a month covers it.
- **Save, Open and the unsaved-changes warning now pass in a browser.** `node checks/verify.mjs` runs 31 checks in headless Chrome and all pass:
  - Save downloads a `.json` file holding the numbers on the page, and opening that file brings them back, in the same page and in a newly opened one.
  - A junk file, a file from another app and a file with an out-of-range number are each rejected with a message, and the numbers, the unsaved mark and the summary stay as they were.
  - The browser warns before closing when there are unsaved changes. It does not warn on a page with no changes, or after Save.
  - Save still downloads with the Content-Security-Policy tag in force. The same run shows the browser refusing a request made from the page.
- No change to the page was needed. The first run had two failures, both in the script: it read the summary before the page redraws, which happens on the next animation frame. The script now waits for that.
- Screenshots I looked at and fixed during the first build: all three steps on desktop with the example, step 1 and the top of step 2 on phone, and the blank page on desktop for steps 1 and 2. Those predate the engine fix.
- After the checks I took the first screen of each step at 1280 and 390 wide and looked at four of the six (all three at 1280, step 1 at 390). They show the new numbers and nothing broken. They show only the top of the page: see the first-screen note under Half-done.

**Half-done**

- **New, Clear Example, These Are Mine and the "not saved yet" prompt have not been run.** The checks hand files straight to the page's Open input, so the prompt that appears when you press New or Open with unsaved numbers is still untested.
- **The last round of style changes has only been seen at the top of the page.** I changed heading sizes, page gutters, card corners and button timing to match the taste skill's numbers. The first screens look right, but nothing below them has been looked at since.
- **The first screen shows no step content.** At 1280 by 800 the notice, header, headline, example banner, step buttons and summary fill the screen, so the first result sentence starts below it. The same is true at 390. I saw this in the new screenshots and did not change it.
- **The test driver `checks/cdp.mjs` has no self-test of its own.** A sub-agent wrote it and was stopped before finishing one. The 31 checks do exercise its clicking, typing, downloads, file input, dialogs and page closing.
- **Input ranges are my own first choices.** A sub-agent was sweeping `calc.js` for inputs that produce odd results. I stopped it before it reported, so the ranges in the `FIELD` table have not been checked against a sweep.
- **Only TRS 3 has been seen on the page.** TRS 1, 2 and 4 start dates, Plan B shown in the summary, a cash refund, a spousal benefit and leaving before 5 years are all written but not loaded.
- **This file is not the full record yet.** The exact prompts and replies still need to be added for the finalist requirement.

**Next 3 steps**

1. Extend `checks/verify.mjs` with the rest of the "When You Are Done" list: TRS 1 to 4 start dates and a blank page with no NaN, no sideways scroll at 390 and 320, and New, Clear Example and the "not saved yet" prompt.
2. Take and read full-page screenshots, then fix what looks off, starting with the first screen: all three steps at 1280 and 390, a tablet width, the printed plan and printed to-do list, both dialogs, Plan B in the summary, and a TRS 4 early-retirement case.
3. Review the words and rules, then finish this file: headings and labels for the banned words, the Rules And Sources dialog against the brief line by line, keyboard reach and contrast, and the full ask-and-answer record.

## What Was Asked

1. Rebuild the Kentucky PFM Challenge entry as one HTML file, `full-credit-ky.html`. Keep `calc.js` and its 102 checks untouched. Change the tone: lead with what the teacher has earned, state what is left to plan for beside what is covered, and keep warning styling for things that cannot be undone. Three steps, a summary strip, a labeled example, save and open, and the competition's pass/fail rules. Show a preview first and wait.
2. "continue building" (taken as the OK for the preview, including the points listed under it).
3. "Wrap up now": finish the step in progress, run `node test.js`, add "Where I Stopped", then stop.
4. After the team replaced `calc.js` and `test.js` with a fix for the final average salary: copy the new `calc.js` into the engine block, update the wiring numbers in CLAUDE.md and in this file, and run `node test.js`. There was no CLAUDE.md in the project at that point, so only this file was updated.
5. Read CLAUDE.md and "Where I Stopped". Confirm the inlined engine matches `calc.js` and the example shows pension $3,342, $789 left at 85 and $505 more a month. Write `checks/verify.mjs` on top of `checks/cdp.mjs` and test only: save and reopen, a junk file, a file from another app, an out-of-range number (work unchanged each time), the unsaved-changes warning, and that Save still downloads with the Content-Security-Policy tag. Fix only what fails, commit, and update "Where I Stopped". No sub-agents. Result: both confirmations held, the 31 checks pass, and the page was not changed.

## What The Team Changed

- Replaced `calc.js` and `test.js` with the final average salary fix. The tests went from 102 to 104 checks.
- Put the project under git with a GitHub remote. The first commit holds the first build and the engine fix.
- Added `CLAUDE.md` with the hard rules, the engine rules, the new wiring numbers, the tone rules and the working steps.
- Added a Stop hook that runs `node test.js`, two reviewer agents and a `.gitignore` (`.claude/` and `.gitignore`).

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
- **Taste skill:** the installed version is 2.5.1, a kit for marketing sites. I used its spacing, type sizes, corner sizes, button timing and copy rules. I did not use its hero screen, photographs, web fonts, sentence-case rule, "nothing sticky" rule or its finish gate, because the brief's rules win.
- **Network block:** a Content-Security-Policy tag in the file stops the page from loading or sending anything. The ten source links still open when clicked.
- **Blank page:** New and Clear Example leave personal numbers empty and keep starting assumptions: 2.5% raises, 2.5% inflation, 80% income wanted, 4% withdrawal, claim at 67. Yearly return starts empty and counts as no growth until the teacher chooses one.
- **Saved file:** JSON with an app name, version, date and the numbers. Open rejects a file unless every field is present, the right type and in range.
- **TRS 4 early retirement:** the page shows the engine's number and labels it an estimate, with "up to 18%" as TRS states it.
- **Work After Teaching:** when no pay is entered, the card shows one example at half the teaching pay.
- **Rules And Sources additions:** three lines I added under "What The Page Simplifies" (today's dollars, saving rises with inflation, level withdrawals) and one sentence on the TRS 4 estimate.
- **Check handle:** `window.fullCreditKY.snapshot()` returns a read-only copy of the current numbers so a script can confirm nothing changed.

## Things To Know About The Rules And Engine

- **Final average salary was fixed by the team.** The first engine averaged the salary for the year after the last one worked, so the example pension read $3,425. I reported that before building and left it alone. The replacement `calc.js` ends the average with the last year actually worked, and uses that same year for pay at leaving and for income wanted. The example now reads $3,342, with $789 left at 85 and $505 more a month to cover it.
- **Sources I read myself:** the three TRS fact sheets, the TRS cost-of-living page, the TRS Social Security page, the Kentucky statutes chapter page, the Federal Register notice and the IRS page. Nothing I read contradicts `calc.js`.
- **Two Social Security pages refused my fetcher** (`ssa.gov`, error 403). The Federal Register notice confirms the $1,286 and $7,749 bend points, the 90/32/15 formula, $1,890 per credit and the $184,500 wage base. The TRS page confirms the January 5, 2025 signing and the end of WEP and GPO.
- **The IRS link is the catch-up page.** It confirms $24,500, $8,000, $11,250 and the $1,100 IRA catch-up. It does not show the $7,500 IRA limit or that the 457(b) limit is separate.
- **First-year increase:** TRS prorates the first 1.5% increase for a partial year. The engine applies the full 1.5% from the start, and the page does not list that as a simplification.
- **Rules I did not find in the sources I opened:** TRS 1 to 3 multipliers, the per-year reduction tests, the 3-salary rule, refund interest rates, the 15-year health rule, the 3-year membership rule, the Medicare date, the contribution splits and the tax lines. They are on the page as the brief gave them.

## Files

- `full-credit-ky.html`: the entry. It is now the source of truth; edit it directly. If `calc.js` changes, replace the block between the `ENGINE START` and `ENGINE END` comments.
- `calc.js`, `test.js`: the team's replacements from November 12, 2026, with the final average salary fix. I did not edit them.
- `checks/cdp.mjs`: drives the installed Chrome with nothing to install. Not needed by the entry.
- `checks/verify.mjs`: the save and open checks. Run `node checks/verify.mjs` from the project folder.
- `CLAUDE.md`, `.claude/`: the team's instructions, test hook and reviewer agents.
- `screenshots/`: where screenshots go. Git ignores it.
- `BUILD-NOTES.md`: this file.
