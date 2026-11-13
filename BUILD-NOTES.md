# Full Credit KY: Build Notes

Written November 12, 2026. The build was stopped early at the team's request, so this file records an unfinished job. Read "Where I Stopped" first. Updated later the same day, after the team's fix to the final average salary went into the page, and again after the save and open checks were written and run. Updated November 13 after the New and Open checks and the other-teacher loads.

## Where I Stopped

Updated November 13, 2026, after the New and Open checks and the other-teacher loads.

**Done**

- `full-credit-ky.html` is one self-contained file (about 202 KB). Line 1 is the copyright comment. `calc.js` is inlined unchanged between the `ENGINE START` and `ENGINE END` comments, and a script comparison on November 13 confirmed the block still equals the file.
- `node test.js` passes: 104 passed, 0 failed. I did not edit `calc.js` or `test.js`.
- `node checks/verify.mjs` runs 182 checks in headless Chrome and all pass. It covers:
  - Save, reopen, three kinds of rejected file, the browser's unsaved-changes warning and the Content-Security-Policy tag (the first 31 checks, from November 12).
  - **New, Clear Example and These Are Mine.** New and Clear Example leave a blank plan with the starting assumptions, return to Step 1 and close without a warning. These Are Mine keeps the numbers, removes the example marks and counts them as not saved.
  - **The "not saved yet" question on New and on Open.** Cancel and Escape keep the work. Continue Without Saving goes ahead. Save First downloads the numbers, then goes ahead. On Open the file chooser comes up only after the question is answered, and closing the chooser without a file changes nothing. The page needed no change for any of this.
  - **Other teachers, loaded as saved files:** TRS 1, 2, 3 and 4 start dates and the four boundary months (June 2002, July 2002, December 2021, January 2022), leaving with 4 years in TRS 3 and TRS 4, a cash refund before and after vesting, a spousal benefit at 67, at 62 and one smaller than the teacher's own, a TRS 4 early retirement, and a plan with only the five needed numbers. For each one the summary strip matches `calc.js` run separately in Node for Plan A and Plan B, and no step shows NaN, undefined, Infinity or a negative dollar amount.
  - **A blank page,** opened from a file and then typed in one box at a time. It shows no amounts until the fifth number is in.
- **No NaN turned up anywhere.** Reading every step for those teachers did turn up numbers that looked wrong. All were in the page's wording or wiring, none in the engine. Fixed:
  - Save More showed amounts no one could save: "$18,029 more a month, about 277% of your pay", and "if you wait 5 years to start, it becomes $47,853 a month". When the amount is more than a month's pay the card now says so and drops the wait line and the table. A wait amount above pay is described as more than pay.
  - Save More said "fewer than 5 working years are left" when exactly 5 were left. It now says "no more than 5".
  - With no yearly return entered, the Save More table said "0% (your choice)" under "two points lower and higher". It now says "0% (none entered)" and "other yearly returns".
  - Teach Longer could say a later last day "covers it" when the income wanted had changed with it ($4,133 became $3,200 in one Plan B, because new work no longer set the pay). The card now adds the new income wanted.
  - "Each one covers the $X by itself" sat above cards that said "does not cover all of it". It now reads "Each one is set against the $X".
  - A spousal benefit claimed at 62 showed $910 beside "half of your spouse's full benefit" ($1,400). The sentence now adds "then reduced for claiming before 67".
  - **A teacher aged 77 to 80 could save a file the page then rejected.** The pension chart offered stopping ages up to 84. The page worked with 80 but saved the age picked. The chart now stops at 80. I found this while loading older TRS 1 teachers. It was outside the list I was given, and I fixed it because it broke Save and Open.
- The example still matches the wiring check, and the checks now test it on every run: pension $3,342, income wanted $3,467, savings $187, $0 left at 55, $789 left at 85, $505 more a month covers it.
- Screenshots I looked at on November 13, at 1280 and 390 wide: the changed Step 3 cards for three teachers and Step 1 for the 79-year-old teacher. At 1280 only: full-page Step 1 for the TRS 4 early retirement and the blank page. Nothing broken and no sideways scroll at 390.

**Seen, Not Changed**

These looked odd but are choices for the team, or come from `calc.js`, so I left them.

- **Plan B with no new work counts work as stopping on the leaving day.** A 27-year-old leaving with 4 years and nothing in New Work Pays sees "At 27, when work stops" and a rollover that "could pay about $68 a month from age 27". The math follows the inputs. A line asking for the new pay would read better.
- **Stopping now and stopping in one year use the same final salary in `calc.js`.** So the first step on the pension chart is small. A TRS 1 teacher with 28 years goes $4,333, then $4,379, then $4,530. This is how the team's fix defines "stop now". I did not touch it.
- **Service years are not checked against age or start year.** The page takes 40 years of service for a 30-year-old, or a 2024 start with 20 years. Not run in a browser: this is from reading the range table.
- **Save More under a month's pay can still be past the yearly limits.** One teacher sees "$5,575 more a month, about 86% of your pay". The limits are listed in the next column but the card does not compare.
- **A milestone from `calc.js` can name an age already passed.** A TRS 4 teacher who reaches 30 years at 68 reads "you can retire at 57 with no reduction".
- **Work After Teaching examples can run to 70 or 75 with Social Security claimed at 67.** `calc.js` counts the later pay toward the benefit anyway.
- **Two Step 2 sentences chain three "and"s** (the rollover and cash versions of the Plan B lead). Wording only.

**Half-done**

- **The last round of style changes has only been seen in parts.** Step 1 has now been seen full length for three teachers and Step 3's cards for three. Step 2 has been read as text only, not looked at below the first screen.
- **The first screen shows no step content.** At 1280 by 800 the notice, header, headline, example banner, step buttons and summary fill the screen. The same is true at 390. Not changed.
- **Show The Example, on a blank page, has not been run.** It uses the same question as New and Open.
- **Sideways scroll is checked at 390 only, for four teachers.** There is no check at 320, and none inside `verify.mjs`.
- **The test driver `checks/cdp.mjs` has no self-test of its own.** The 182 checks exercise its clicking, typing, downloads, file input, file chooser, dialogs and page closing.
- **Input ranges are my own first choices,** and have not been checked against a sweep of `calc.js`.
- **This file is not the full record yet.** The exact prompts and replies still need to be added for the finalist requirement.

**Next 3 steps**

1. Decide on the "Seen, Not Changed" list, starting with Plan B with no new work and the service-year check.
2. Take and read full-page screenshots, then fix what looks off, starting with the first screen: all three steps at 1280 and 390, a tablet width, 320, the printed plan and printed to-do list, both dialogs, and Plan B in the summary.
3. Review the words and rules, then finish this file: headings and labels for the banned words, the Rules And Sources dialog against the brief line by line, keyboard reach and contrast, and the full ask-and-answer record.

## What Was Asked

1. Rebuild the Kentucky PFM Challenge entry as one HTML file, `full-credit-ky.html`. Keep `calc.js` and its 102 checks untouched. Change the tone: lead with what the teacher has earned, state what is left to plan for beside what is covered, and keep warning styling for things that cannot be undone. Three steps, a summary strip, a labeled example, save and open, and the competition's pass/fail rules. Show a preview first and wait.
2. "continue building" (taken as the OK for the preview, including the points listed under it).
3. "Wrap up now": finish the step in progress, run `node test.js`, add "Where I Stopped", then stop.
4. After the team replaced `calc.js` and `test.js` with a fix for the final average salary: copy the new `calc.js` into the engine block, update the wiring numbers in CLAUDE.md and in this file, and run `node test.js`. There was no CLAUDE.md in the project at that point, so only this file was updated.
5. Read CLAUDE.md and "Where I Stopped". Confirm the inlined engine matches `calc.js` and the example shows pension $3,342, $789 left at 85 and $505 more a month. Write `checks/verify.mjs` on top of `checks/cdp.mjs` and test only: save and reopen, a junk file, a file from another app, an out-of-range number (work unchanged each time), the unsaved-changes warning, and that Save still downloads with the Content-Security-Policy tag. Fix only what fails, commit, and update "Where I Stopped". No sub-agents. Result: both confirmations held, the 31 checks pass, and the page was not changed.
6. Read "Where I Stopped". Using `checks/verify.mjs`, test New, Clear Example, These Are Mine and the "not saved yet" question on New and Open. Then load TRS 1, 2, 3 and 4 start dates, leaving with 4 years, a cash refund, a spousal benefit and a blank page. Report NaN or wrong-looking numbers, fix them, commit to main, update "Where I Stopped". No sub-agents. Result: the New and Open checks passed with no page change. No NaN. Seven wrong-looking things were fixed in the page (listed under "Where I Stopped"), seven more were left for the team, and the checks grew from 31 to 182.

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
- **First-year increase:** TRS prorates the first 1.5% increase for a partial year. The engine applies the full 1.5% from the start, and the page does not list that as a simplification.
- **Rules I did not find in the sources I opened:** TRS 1 to 3 multipliers, the per-year reduction tests, the 3-salary rule, refund interest rates, the 15-year health rule, the 3-year membership rule, the Medicare date, the contribution splits and the tax lines. They are on the page as the brief gave them.

## Files

- `full-credit-ky.html`: the entry. It is now the source of truth; edit it directly. If `calc.js` changes, replace the block between the `ENGINE START` and `ENGINE END` comments.
- `calc.js`, `test.js`: the team's replacements from November 12, 2026, with the final average salary fix. I did not edit them.
- `checks/cdp.mjs`: drives the installed Chrome with nothing to install. Not needed by the entry.
- `checks/verify.mjs`: the browser checks: save and open, New, Clear Example, These Are Mine, the "not saved yet" question, other teachers against `calc.js`, and a blank page. Run `node checks/verify.mjs` from the project folder. It takes a few minutes.
- `CLAUDE.md`, `.claude/`: the team's instructions, test hook and reviewer agents.
- `screenshots/`: where screenshots go. Git ignores it.
- `BUILD-NOTES.md`: this file.
