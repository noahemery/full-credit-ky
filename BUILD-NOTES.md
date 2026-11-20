# Full Credit KY: Build Notes

Written November 12, 2026. The build was stopped early at the team's request, so this file records an unfinished job. Read "Where I Stopped" first. Updated later the same day, after the team's fix to the final average salary went into the page, and again after the save and open checks were written and run. Updated November 13 after the New and Open checks and the other-teacher loads, and again that day after the nine fixes from that report. Updated once more on November 13 from the git log, after Step 3 was cut short by a usage limit. Updated that evening after Step 4, the notebook top, which is on the branch `notebook-top`. Updated again after Step 5, the team's decisions and the rest of the visual check, on the same branch. Updated November 18 after the high pass on a reviewer's notes, on the branch `feedback/high-pass`, and again that day after three follow-ups on the same branch. Updated November 19 after the break-even comparison, pass 2 of 3, on the branch `feedback/break-even`, and again that day after the same-age comparison, pass 2b, on the branch `feedback/same-age`. Updated that evening after the rework of the comparison on the same branch. Updated November 19 after the copy pass, pass 3 of 3, on the branch `claude/zealous-rubin-2ces4v`. Updated November 20 after the Stay and Leave names, on the branch `claude/keen-ptolemy-es3cm8`. Updated again November 20 after the message when scripts are off, on the branch `claude/sleepy-mayer-954h61`, and once more that day after the final review and its eight fixes on the same branch.

## Where I Stopped

Updated November 20, 2026, after the final review and its fixes. The work is on the branch `claude/sleepy-mayer-954h61` (the cloud session's required branch name), cut from `main` at `ae2bf7d`, the merge of pull request #4. It is pushed and not merged, in pull request #5 into `main`, titled "Message when scripts are off". That pull request now holds the scripts-off message and the review fixes below. No tag was made.

**The Motion Layer, November 20 (In Progress)**

The newest work. It is on the branch `claude/friendly-ritchie-054eli` (the cloud session's required branch name, standing in for `motion`), cut from `main` at `4311aa2`, the merge of pull request #5. It is pushed after every commit and not merged. The pull request is titled "Motion layer". No tag was made or moved.

What was asked: an optional motion layer for `full-credit-ky.html` in three phases, as one long unattended run with one commit for each numbered item. Phase A is the core (items 0 to 9), Phase B the extended effects (10 to 17), Phase C the checks and reviews (18 to 30). The rules: one file, no network, no libraries, no storage; `calc.js` frozen and every number in motion taken from engine output; no layout size may change, with transform and opacity the only things animated; one switch, `html[data-motion="off"]`, set by the device's reduced-motion setting, by `?motion=off` or by Pause Motion, and kept in memory only; every effect plays once, can be interrupted, never blocks input and ends in the state the page shows with motion off; no loops; calm tone; no change to the save format, existing wording, copyright, license or disclaimers; print and scripts-off show everything finished; screen readers get final values only.

The design skill: `design-taste-frontend` is not installed in this session, so the layer follows the page's own visual language (ink, paper, the yellow ruler, the three source colors and the hatched pattern) and adds no new colors or type.

Before any edit: `main` was clean at `4311aa2`, `node test.js` passed 123 and `node checks/verify.mjs` passed 582. `checks/pixels.mjs` then took baseline pictures of that commit (first screen and each step at 1366 by 650, 1280 by 800, 390 by 664 and 320 by 568) into `screenshots/baseline/`. It can rebuild them from git on any machine. Two pictures of the same page first differed by a few pixels because a step button's border takes 120ms to change, so the tool now waits 450ms before each picture.

What was built, item by item, with the choices made:

- **Item 0, foundation.** Timing tokens `--m-fast` 120ms, `--m-mid` 220ms and `--m-slow` 420ms, and `--m-ease`, which is the page's existing `--ease` curve, so there is one curve. A four-line script in the head sets `data-motion` to `on` or `off` before the page is drawn. The old `prefers-reduced-motion` style block became the switch: `html[data-motion="off"]` removes every transition and animation, old and new. The media query is kept for when scripts are off. Choices: (1) Play Motion can turn motion on even when the device asks for less, because picking it is the reader's own choice; (2) if the device starts asking for less while the page is open, motion turns off; (3) the control is a button whose label flips between Pause Motion and Play Motion, the last button in the top line from 861 wide, the last item in More on a phone, and a link in the footer; (4) the top-line and footer copies keep the width of the longer label, so nothing beside them moves or wraps when the label changes (the footer copy wrapped to a second line at 390 wide before this); (5) inside More the menu stays open after the control is pressed, so the new label can be read; (6) effects are started by the script over the finished page, never by a style that hides something first, so with scripts off nothing is hidden; (7) `window.fullCreditKY.motion()` reports whether motion is on and how many effects are in flight, read-only, for the checks. `checks/verify.mjs` now loads the page with `?motion=off` for sections 1 to 24, and section 25 checks the switch: on by default, the tokens, off and on from the top line, More and the footer, `?motion=off`, reduced motion at load and while open, nothing stored, a reload forgets the choice, the top line still 45px tall from 861 to 1366 wide, and 42 first-screen pieces in the same place with motion on and off at the four sizes. Two existing checks that list the top-line buttons now expect the control too.

**Final Review And Its Fixes, November 20**

What was asked, first: a read-only final review. Run the two reviewer agents (a judge and a Kentucky teacher) on the page as it stood at `740d223`, and report the pass/fail gate rule by rule, the judge's scores beside the first review's 24 of 30, ranked findings, anything that looks factually wrong, and what could not be checked. Nothing was edited in that step.

What the review found:

- The gate: all 12 rules passed (one file, no network requests with traffic observed, save and reopen, the unsaved warning, invalid files rejected, copyright on line 1, MIT text in About, no third-party code, the for-education line top and bottom with scripts on and off, no logins, nothing sent, no fund or security named).
- Scores: 23 of 30 (clarity 8, value 7, differentiation 8), against 24 (8, 8, 8) the first time. Value lost a point to H1 below.
- H1: picking Take It As Cash or Roll It Over also cashed out or rolled over the Stay path wherever its pension waits. H2: on a phone the summary showed Target and Left To Plan For with no line to say the amount is at one age. H3: the Leave card read further from its target only because the target is higher with a better-paid new job. Medium: the first-screen "by then" figure with no reason, the comparison opening on an age nobody chose, two lines that read as a verdict on leaving, "narrows it" when nothing changed, and defaults called "your" on the account cards.
- Rules to settle with a source (both reviewers worked from memory, the rule sites were blocked): TRS 1 service before July 1, 1983 earns 2.0%, not 2.5% (KRS 161.620); whether the 10-year multiplier step needs a full eleventh year or only part of one; Kentucky Deferred Comp is open only where the district takes part; a cash refund also owes Kentucky income tax. The first two are engine rules and were not touched.

What was asked, second: fix eight things on this branch, one commit each, with both test commands after each and no engine edit.

What I produced, in eight commits and this file:

1. `8460df9`, H1. The TRS account choice applies to Leave only. A small helper in the page, `planInput`, hands the engine the Stay path with `acctChoice: 'leave'` everywhere Stay is worked out: the plans in `derive()` (so the first-screen number and Stay card, the summary with Stay selected, the Stay plan card and Step 3), the Step 2 comparison, and Step 3's teach-longer, work-longer and save-more. The engine is not edited. Section 23 of `checks/verify.mjs` picks each of the three choices on the page, at the ruler's 55 and at 49, and checks that every Stay figure is the same, that the Leave figures do change, that the headline is the one calc.js gives with Stay's account left in TRS, and that picking cash never tips the headline toward leaving. Those checks fail on the page as it was. The check file's own calc.js reference for Stay uses the same input.
2. `df43190`, H2. On a phone the line under Left To Plan For shows ("$0 at 55" for the example). The other tiles keep their lines off, and Target and Left To Plan For sit level under their labels. The strip is below the cards on a phone's first screen, so the first-screen fit did not move.
3. `99cf3cd`, H3. Under the Leave card's Target: "The target is higher here because the new job pays more: $4,133, not $3,467." It shows only when the new job's pay is what sets the Leave target and that target is higher than Stay's.
4. `d25cf11`, M3. An empty box in the comparison now reads "After work stops, no monthly amount is higher on this path." In Step 3 with Leave picked, Teach Longer starts "If you stayed until 55 instead" and ends "That is a different plan. The other two ways keep your leaving date."
5. `472a2f2`, M4. In Step 3's Work After Teaching, when no later age lowers the amount by a whole dollar, the card says "Working longer at the same pay does not change it." in place of "Working until 68 narrows it".
6. `7708abd`, M5. The account cards say "At a 6% yearly return, a starting guess from Your Numbers," and "income tax at a 12% bracket, a starting guess from Your Numbers". The rollover income line ends "Not guaranteed." The cash card adds "State income tax may also apply." Both heads-ups read "A refund owes income tax, plus a 10% federal penalty unless you leave in or after the year you turn 55."
7. `42dd8df`, M1. The first-screen cards read "Pension $2,971 a month by then, in today's dollars."
8. `1bb4f89`. Kentucky Deferred Comp is "open to public school employees where the district takes part. Ask your district.", in Rules And Sources and in Step 3's Room To Save card.

Choices I made inside those, for the team to check:

- Item 4: the words went on the case the review quoted, where a later leaving date covers the target. Where no later date covers it, Teach Longer for Leave still reads "Leaving at {age} narrows it".
- Item 5: the new sentence is a plain line, not the card's big line, and the "To $1,723 a month" under it is gone, since the line above the cards already gives that amount.
- Item 6: a bracket or return the teacher has changed is still called "your 22% bracket" or "your 5% yearly return", since it is no longer a guess. One the teacher leaves at the starting value reads as a starting guess even if it is right for them. Rules And Sources got the same reordering, and keeps "before age 59 and a half".
- Item 7: both first-screen fit checks pass, but the laptop one is now close. At 1366 by 650 the longer Leave line takes one more row, and the link under the cards ends 2px above the bottom edge. It was 21px.
- Item 8: the to-do line "Kentucky Deferred Comp is the state program." does not say who it is open to, so it did not change.

The comparison headline for the example, with each account choice picked (as the box opens, then at stop age 49):

| Picked | As it opens | At stop age 49 |
|---|---|---|
| Leave It In TRS | Box on 47: "After work stops at 47, the two paths bring in about the same through age 85. Until then, leaving pays about $140,000 more in paychecks." | "staying brings in about $58,800 more" |
| Roll It Over | Box on 48: "After work stops at 48, the two paths bring in about the same through age 85. Until then, leaving pays about $150,000 more in paychecks." | "staying brings in about $37,600 more" |
| Take It As Cash | Box on 55: "After work stops at 55, staying brings in about $660,800 more through age 85. Until then, leaving pays about $220,000 more in paychecks." | "staying brings in about $156,100 more" |

The Stay total at each stop age is the same in all three. The headline moves only with what leaving brings in. Before the fix, cash at 49 read "leaving brings in about $351,700 more".

Results after the last commit: `node test.js` 123 passed; `node checks/verify.mjs` 582 passed, 0 failed, run with the project fonts (`bash checks/fonts.sh`, then `FONTCONFIG_FILE=$PWD/checks/fonts.conf`). Both ran after each of the eight commits. The engine in the page is still `calc.js` byte for byte, and the page still makes no network requests.

Not done from the review, by the team's choice of the eight: the comparison still opens on the age before the lead switches, not the ruler's age; the paycheck line is gross pay and does not say so; See Every Number can show the same savings as $115 and $116 in one row; the cover's "The example teacher has finished 7 school years." stays after opening your own file; the ruler flag reads "10 years" where Step 1 says "Past 10 years"; some phone tap targets are under 30px tall; the scripts-off notice does not say how to open the file in a browser on a phone; and there is no place for a new employer's match.

What a human changed: nothing on this branch. The team chose which findings to fix and wrote the words for items 3 to 8.

**Message When Scripts Are Off, November 20**

What was asked: a `<noscript>` block near the top of the body with a clear, styled notice, in these words: "This page needs a web browser to work. On a phone, a file preview will not run it. Open the file in Safari, Chrome or Edge, or on a computer by double-clicking it." Keep the "For education only" line visible too. Add a check that the notice is in the HTML and hidden when scripts run. One small change, no engine change.

What I produced, in two commits:

1. In `full-credit-ky.html`, a `<noscript>` block right after the top bar (`#notice-top`), so the "For education only" line stays above it. The first sentence is a serif heading line and the rest sits under it, in a white box with a 2px ink border on the desk gray, using the page's own tokens. No warning color: nothing here is irreversible. The old one-line `<noscript>` near the end of the body ("This page needs JavaScript to do its math...") is removed, since a preview would show it far below the fold and two notices would repeat each other. Section 22 of `checks/verify.mjs` checks that the HTML has exactly one `<noscript>` with those exact words, placed after the top for-education line and before `<main>`; that with scripts on the notice is not on the page; and that with scripts off (Chrome's script execution turned off) at 1280 and 390 wide it shows in full on the first screen, under the top for-education line, with the footer's for-education notice still there and no sideways scroll.
2. This file.

Screenshots with scripts off at 1280 and 390 wide were looked at: the notice sits under the top line, above the notebook cover, and fits the first screen at both widths. The design-taste-frontend skill named in CLAUDE.md was not available in this session, so the notice follows the page's existing tokens and card style.

Results: `node test.js` 123 passed; `node checks/verify.mjs` 558 passed, 0 failed, run with the project fonts (`bash checks/fonts.sh`, then `FONTCONFIG_FILE=$PWD/checks/fonts.conf`).

What a human changed: nothing yet on this branch.

**Earlier: Stay And Leave Names, Where It Stopped**

Updated November 20, 2026, after the Stay and Leave names. The work is on the branch `claude/keen-ptolemy-es3cm8` (the cloud session's required branch name), cut from `main` at `c3572bf`, the merge of pull request #3. It was merged into `main` as pull request #4 (`ae2bf7d`). No tag was made.

**Stay And Leave Names, November 20**

What was asked: replace every visible "Plan A" and "Plan B" with plain names, display only. The pickers read "Stay" and "Leave"; headings and labels read "Stay Teaching" and "Leave Teaching"; sentences say "if you stay" and "if you leave" or use the two names. Keep the saved-file format and every internal key, with a check that an older file still opens. Keep the phone first screen (390 by 664: the ruler and both card amounts) and the laptop fit. Update the checks and this file. Small commits, both test commands after each, no engine change.

What I produced, in three commits:

1. `checks/saved-before-rename.json`, saved by the page before the rename (Leave picked as "Plan B", salary $61,000), and section 21 of `checks/verify.mjs`: it opens that file on a fresh page and checks every number comes back, that its saved choice `"plan": "B"` is picked, and that saving it again writes the same format, version and keys.
2. The rename in `full-credit-ky.html`. Where the name changed: the summary picker (Stay, Leave) and its print-only line (Stay Teaching, Leave Teaching); Step 2's two field groups (Leave Teaching; Stay Teaching: Work After You Retire From Teaching) and the note under the second ("If you stay, you teach until 55."); the leaving hint ("Add a number of years to see what happens if you leave."); the two plan cards and the waiting card; the Social Security card's two blocks; the comparison chart title (Stay Teaching Beside Leave Teaching) and its table view heads; the heads-up title (Heads-Up If You Stay / If You Leave); the lead's two notes for a missing or unfinished leave plan; the same-age box's two "not available" lines; Step 3's picker (Stay, Leave), its note ("Leave opens once..."), the income chart title (Stay Teaching: Income Against Your Target), the to-do item ("If you leave instead, ask TRS...") and the printed to-do head; and the two field names in a rejected file's message (Stay Teaching: Work Until Age, Leave Teaching: Work Until Age). Code comments outside the engine use the new names too. Rules And Sources and About never named Plan A or Plan B, so they did not change.
3. This file.

The checks that matched the old words now match the new ones, and two new ones: no text, label or attribute anywhere on the page (all three steps, hidden parts, the dialogs, table views and print lines) says "Plan A" or "Plan B", in seven states and in print; and a rejected file names the two stop ages by the new names. The saved file still writes `"plan": "A"` or `"B"`, and the keys `nextPayA`, `workUntilA`, `nextPayB` and `workUntilB` are unchanged; element ids such as `plan-B-title` are unchanged too. The engine is untouched and still matches `calc.js` byte for byte. With the shorter picker words, Step 3's picker now has room to spare at 320 wide.

Results: `node test.js` 123 passed; `node checks/verify.mjs` 554 passed, 0 failed, run with the project fonts (`bash checks/fonts.sh`, then `FONTCONFIG_FILE=$PWD/checks/fonts.conf`). Without those fonts, three layout checks fail on this machine before and after the change alike, because the fallback fonts are wider.

What a human changed: nothing yet on this branch.

**Earlier: Copy Pass, Where It Stopped**

Updated November 19, 2026, at the end of the copy pass, pass 3 of 3. The work is on the branch `claude/zealous-rubin-2ces4v` (the cloud session's required branch name, in place of `feedback/copy-pass`), cut from `main` at `81bb2ac`, the merge of the same-age pull request. It is pushed and not merged, with pull request #3 into `main` titled "Medium and low copy, pass 3 of 3". It was done in a cloud session. No tag was made.

**Every Pass, Its Branch And Its Pull Request**

| Pass | Branch | Pull request | Merged into `main` |
|---|---|---|---|
| Step 4 and Step 5, the notebook top | `notebook-top` | none | yes, by the team, before the high pass (`868851f`) |
| High pass, nine edits and three follow-ups, November 18 | `feedback/high-pass` | none; merged by the team as `2ada141` ("Merge branch 'feedback/high-pass'"). `v1.0-pre-feedback` marks `main` before it, and the team tagged the merge `v1.1-high-pass` | yes, `2ada141` |
| Break-even comparison, pass 2 of 3, November 19 | `feedback/break-even` | #1 | yes, `c4aca87` |
| Same-age comparison, pass 2b, and the rework of the comparison, November 19 | `feedback/same-age` | #2, "Same-age comparison, pass 2b" | yes, `81bb2ac` |
| Medium and low copy, pass 3 of 3, November 19 | `claude/zealous-rubin-2ces4v` | #3, "Medium and low copy, pass 3 of 3" | yes, `c3572bf` |
| Stay and Leave names, November 20 | `claude/keen-ptolemy-es3cm8` | #4, "Stay and Leave names" | yes, `ae2bf7d` |
| Message when scripts are off, then the final review and its eight fixes, November 20 | `claude/sleepy-mayer-954h61` | #5, "Message when scripts are off" | no, open |

Earlier sections of this file were written while each pass was open and say "not merged" for it. The table above is the current state.

**Copy Pass, Pass 3 Of 3, November 19**

26 numbered items, one commit each, message "Copy pass: item N, ...". `node test.js` and `node checks/verify.mjs` were run after every item and passed before each commit. None was reverted or skipped. Copy and display only: no engine rule changed, and `calc.js` changed only in its header comment (item 2), with the inlined engine still byte for byte the same.

1. Account cards: Leave It In TRS reads "$351 a month for life" with "Pension starts at 60"; Roll It Over has "Income starts at 67".
2. "Rules last reviewed November 12, 2026, and KRS 161.470 rules on November 18, 2026. Some come from Kentucky statute rather than a TRS fact sheet." in the footer; the Rules And Sources stamp and the engine comment match.
3. About: what TRS and Social Security estimate and what this page adds, and "Built with help from Claude by Anthropic."
4. Final average salary defined at first use in How This Pension Is Figured, with "In today's dollars, so it can read lower than your current pay."
5. These Are Mine: "Keeps these numbers as your own starting point." as a tooltip and a screen-reader description. A visible line would have pushed the phone's first screen down.
6. Milestones: "on all your years, including ones already worked". The page rewrites the engine's "on every year"; `calc.js` is unchanged.
7. Take It As Cash: "The page counts it as spent, so it is not in your retirement income."
8. This file.
9. Cover: "Built for a Kentucky public school teacher deciding whether to stay in the classroom. The example teacher has finished 7 school years." The cover padding below 861 wide drops 5px top and bottom to keep the ruler on the phone's first screen.
10. Ruler flags for a step "past" 10, 20 or 30 years stand a year later, where the multiplier rises: 34 and 44 for the example.
11. Blank Steps 2 and 3: "This step needs four numbers from Step 1."
12. Save More: "Starting 5 years from now, it becomes ..."
13. Rules, Social Security: "Teaching pay is not covered pay, so teaching years add nothing to that average. The pension covers those years."
14. Save More's share of pay uses the new job's pay when Plan B is shown.
15. "Taxes and health costs are not subtracted." under the comparison, Plan A Beside Plan B and Income Against Your Target.
16. "Leave early" is gone from the page description, About and the blank Step 2 line.
17. "Income Wanted" is "Target" everywhere, the summary strip included.
18. High contrast: the first-screen cards already keep a solid edge in the system's text color. No CSS change; a check was added.
19. Phone first screen at 390 by 664: below 480 wide each card opens on its title alone (the card tags drop out there; the example banner just above says the same), the amount under it, and the spacing from the top line to the cards is trimmed; the ruler is 48px tall instead of 56. No text got smaller. The ruler's tab ends at 603 and both amounts end at 663. The 1366 by 650 layout measured the same before and after this item.
20. The team is now Noah Emery and Noah Crider. A former member's name is out of line 1, the footer, About's credits, the MIT text, `CLAUDE.md` and the license check.
21. The comparison headline is two lines: "After work stops at 47, the two paths bring in about the same through age 85. Until then, leaving pays about $140,000 more in paychecks." The pay line left the two boxes.
22. An empty box: "At this stop age, these numbers do not favor leaving. Reasons outside the numbers are yours to weigh."
23. "Brings in more" in place of "is ahead": "From 37, leaving brings in more."
24. "About the same means within 5%." once, wherever the comparison says about the same.
25. Step 2's lead: "If you leave, you work your new job until 67, the pension starts at 60 and the rest at 67."
26. First-screen cards: "The pension has been paying since 60, the rest from 67." On the example's Stay card the pension and savings both start at 55, so it reads "The pension and savings have been paying since 55."

The example's headline at three stop ages, with Social Security at 67:

| Stop age | Headline |
|---|---|
| 36 | After work stops at 36, staying brings in about $62,900 more through age 85. Until then, leaving pays about $30,000 more in paychecks. |
| 49 | After work stops at 49, staying brings in about $58,800 more through age 85. Until then, leaving pays about $160,000 more in paychecks. |
| 60 | After work stops at 60, staying brings in about $528,600 more through age 85. Until then, leaving pays about $270,000 more in paychecks. |

Tests: `test.js` stays at 123. `verify.mjs` went from 542 to 548, all passing in the cloud session with Chromium and the fonts from `checks/fonts.sh`.

**Earlier: The Comparison Rework, Pass 2b**

**Done**

- `full-credit-ky.html` is one self-contained file (about 290 KB). Line 1 is the copyright comment. `calc.js` is inlined unchanged between the `ENGINE START` and `ENGINE END` comments. `verify.mjs` compares the two byte for byte on every run. `calc.js` was not touched.
- `node test.js` passes: 123 passed, 0 failed. Nine checks are new in pass 2b and nine were new in pass 2. The rework added none, because it changed no engine rule.
- `node checks/verify.mjs` runs 548 checks in headless Chrome and all pass. It takes about a minute. 17 were new in pass 2b, 29 in the rework and 6 in the copy pass.
- Both commands also run on GitHub for every pull request and every push to a `feedback/**` branch (`.github/workflows/tests.yml`), and both pass there.
- The example still matches the wiring check, tested on every run: pension $3,342, target (once called income wanted) $3,467, savings $187, $0 left at 55, $789 left at 85, $505 more a month covers it.
- No network requests, no browser storage, and the Content-Security-Policy tag is unchanged. The marbled texture is an SVG filter inside the file.

**Comparison Rework, November 19: Totals Through 85**

The team read pass 2b and the teacher reviewer's notes and asked for the comparison to be reworked on the same pull request. The goal: no tilt toward staying or leaving, and far less to read. Seven commits on `feedback/same-age`, with both test commands passing before each. (The quotes in this section are as the page read before the copy pass changed the headline, the boxes and "is ahead".) None was reverted. `calc.js` is untouched.

1. **The measure and the three sentences** (`2f621e2`). Each path is measured by everything it brings in from the stop age through 85, in today's dollars, summing each year. The lead-switch rule and the 5% rule are kept, on this measure. A new row before Target holds the two totals.
2. **The picker leaves the stop age alone** (`ff7be03`).
3. **The two boxes** (`7a641f8`).
4. **See Every Number** (`0ac8a0f`). The table moves into a closed disclosure and prints open.
5. **"Paid since 55." and a shorter lead** (`f318b61`).
6. **This file** (`ce669a9`).
7. **Three changes after the teacher review.** See "What The Teacher Reviewer Said About The Rework" below. The quotes in this section are as they read after it.

What a reader now sees in the card, top to bottom:

- **The two what-ifs**, as before: Stop Working At and Social Security Starts At.
- **One sentence for the age in the box.** "Stopping at 49, staying brings in about $58,800 more through age 85." It names leaving when leaving is ahead. Within 5% it reads "Stopping at 47, the two paths bring in about the same through age 85." The amount is the difference between the two totals as the table shows them.
- **A smaller line on where the lead changes**, in age order. For the example: "Staying is ahead at stop ages 34 to 36. From 37, leaving is ahead. From 45, the two are about the same. From 48, staying is ahead." With one range: "Staying is ahead at every stop age from 34 to 70."
- **A third line**, the team's words: "Through 85 only. A longer life adds more to the path that pays more later."
- **Two boxes**, the same size and style, side by side on a laptop and stacked on a phone: "What Staying Gives You" and "What Leaving Gives You". Each lists only what that path has more of, at most three lines. A pair of amounts within 5% goes in neither. An empty box reads "Nothing in these numbers at this stop age."
- **See Every Number**, closed. Inside it: the table with every row it had, a new row "Total from 49 through 85", the caption, a new line "The pension reads lower at later ages because it rises 1.5% a year while prices rise 2.5% a year, the Yearly Inflation in Your Numbers.", and the Table View.

The example at three stop ages, with Social Security at 67:

| Stop age | Sentence | What Staying Gives You | What Leaving Gives You | Total, staying | Total, leaving |
|---|---|---|---|---|---|
| 36 | Stopping at 36, staying brings in about $62,900 more through age 85. | $228 more a month from 60. $178 more a month at 85. | $10,000 more a year in pay until 36. | $185,900 | $123,000 |
| 49 | Stopping at 49, staying brings in about $58,800 more through age 85. | $1,966 a month from 60 to 67, against $483. | $157 more a month from 67. $381 more a month at 85. $10,000 more a year in pay until 49. | $566,200 | $507,400 |
| 60 | Stopping at 60, staying brings in about $528,600 more through age 85. | $4,204 a month from 60 to 67, against $595. $1,307 more a month from 67. $762 more a month at 85. | $10,000 more a year in pay until 60. | $1,172,000 | $643,400 |

Where the box opens:

- **The example opens on 47.** It was 49. The lead switches at 37 and at 48, and 45 to 47 are within 5%. The ruler is at 55, so the switch at 48 is the nearer and the box opens the year before it, on "about the same": $500,100 beside $481,400.
- **The teacher reviewer's plan opens on 46.** It was 48. Its ranges: staying 32 to 36, leaving 37 to 43, about the same 44 to 46, staying from 47.
- **With the picker on 62 the example would open on 45, and on 70 on 48.** The picker no longer moves the box, so those are where "Back to break-even" goes.

What changed outside the card:

- **First-screen cards.** "Stay Until 55": "Paid since 55." It was "Starts at 55." "Leave At 33": "Pension paid since 60, the rest from 67." It was "Pension from 60, the rest from 67." The fit on a 1366 by 650 laptop is as it was: the link ends 40px above the bottom edge.
- **Step 2's lead.** "At 67, staying until 55 brings in about $3,158 a month and leaving at 33 about $3,026. Staying pays from 55. If you leave, the pension starts at 60 and the rest at 67." It was six sentences. The sentence about the TRS account still follows when Plan B draws no pension from TRS.

What the new checks hold (section 20 of `verify.mjs`, 542 checks in all): the total row equals the sum of the yearly figures for the example and for the reviewer's plan. Each box line at 36, 49 and 60 is read back against the table on the page: its figures are the table's and its path has more by over 5%. An item within 5% is in neither box, with equal amounts and with amounts $56 apart. The empty-box line. The picker leaves the stop age alone at 62, 67 and 70, and the link back then goes to 45, 48 and 47. The lead's two totals are the ones in the same-age row. The table is closed at first, opens without changing anything else, and prints with all nine rows while closed on screen.

I also broke the page seven ways on a copy and ran the checks on each copy, to see that they notice: the total one year short, a box figure $1 off, the picker moving the box, 8% in place of 5%, the page not opening the table for print, the print rule removed, and the wrong Leave total in the lead. Every copy failed, by 48, 9, 3, 31, 1, 1 and 7 checks in that order. The third stopped the run early, which counts as a failure.

What I chose inside the rework is under "Choices I Made", each marked Rework.

**What The Teacher Reviewer Said About The Rework**

I ran the team's teacher-reviewer agent on the reworked card, with screenshots of the example and of its own numbers (year 9, hired August 2017, $54,000, leaving now for $65,000). It also ran the page itself. It checked every box line against its table row and found each one right to the dollar. It said the two boxes look alike, and that it mostly trusts the card. It found no tilt in the boxes' form, the picker, the wording of the cards or the table.

Three things it raised were lines or styling I chose, so I changed them:

- **"Opens on 46, the year before staying moves ahead."** "Moves ahead" read as a race, and at 46 the sentence says the two are about the same. The line now gives the reason in the card's own words: "Opens on 46, the last stop age where the two are about the same." When the opening age is not in a close stretch it reads "the last stop age before leaving is ahead."
- **The same line with the picker moved.** With Social Security on 62 the box stayed on 46, as asked, but the line read "Opens on 43", which is not what the page had done. While the box is on another age the line now reads "Break-even is 43, the last stop age where the two are about the same.", and the link beside it still reads "Back to break-even".
- **Bold figures in the boxes.** I had put the first figure of each line in semibold. One kind of line gives a whole amount ("$1,733 a month from 60 to 67, against $413") and the others give a difference ("$283 more a month from 67"), so the Staying box carried a large bold number and the Leaving box small ones, and "$11,000" a year stood beside monthly figures. No figure is in bold now.
- **"Prices here"** in the pension line read as prices in Kentucky. It now reads "while prices rise 2.5% a year, the Yearly Inflation in Your Numbers."

The rest is about words or rules the team wrote. I left it as it is, for the team to decide:

- **Pay is outside the headline.** This is its largest point, and the one thing it wanted to know. "Stopping at 67, staying brings in about $448,400 more through age 85." The total starts at 67, so 36 years of $11,000 more a year in pay sit outside it, $396,000 by its own sum. That pay is lower down, in a box, in a yearly unit. It read "brings in" as counting paychecks. It suggested "From 67 through 85, staying pays about $448,400 more. Until 67, leaving pays $11,000 more a year."
- **"Nothing in these numbers at this stop age."** With a $56,000 new job it sits under What Leaving Gives You at 55, 60 and 67, and read as leaving giving nothing. It suggested "No larger amount on this side at this stop age. Only money is counted here."
- **"Is ahead"** implies someone is behind. It suggested a list: "Which brings in more, by stop age: staying 32 to 36, leaving 37 to 43, about the same 44 to 46, staying 47 to 70."
- **The lead.** "Staying pays from 55. If you leave, the pension starts at 60 and the rest at 67." read as a 12-year wait, when the Leave plan is on a paycheck until 67. It suggested "Staying pays a pension from 55. Leaving pays from new work until 67, a pension from 60 and Social Security from 67."
- **"About the same" at 46** covers $500,100 against $480,200, a $19,900 lead for staying, and nothing says how close counts. It suggested putting both totals in the sentence.
- **The jump from 48 to 49.** "About $59,800 more" becomes "about $590,000 more" and no sentence says why. At 49 its plan reaches 27 years, so the pension starts at once.
- **"The path that pays more later."** It assumed staying. At 47 it is leaving. It suggested naming it: "After 85, leaving still pays about $462 more a month."
- **"$271 more a month from 67."** The row is at 67, and by 85 it is $462. It suggested "at 67".
- **"Paid since 55."** under "$3,158 a month at 67" read as the $3,158 being paid since 55. It suggested "Pension paid since 55."
- **A whole amount beside differences.** "$1,733 a month from 60 to 67, against $413" is $1,320 more. The other lines give the difference.
- **Terms:** "stop ages", "Back to break-even", "against $413", "the rest" and "the Leave pension".
- **The line on where the lead changes cannot be checked** against the table, which shows one stop age.

**Same-Age Comparison, November 19: Pass 2b**

This is the card as pass 2b left it. The rework above changed its measure, its sentence, where it opens, what the picker does to the box, the start lines on the first-screen cards and Step 2's lead, and moved the table into See Every Number. The rows described here are still in that table.

The page set the two paths side by side at different ages: staying "from 60" beside leaving "from 67". A reader could not tell which path was ahead, and nothing said why 67. Now every place that sets the two side by side uses one age for both. Five commits on `feedback/same-age`, with both test commands passing before each. None was reverted.

1. **Engine check** (`40dc682`). The engine already takes the Social Security claim age as a plain input: `evalPlan` reads `claimAge` and applies its own amounts, 70% at 62, the full amount at 67 and 124% at 70. Nine hand-worked checks in `test.js` now hold that. `calc.js` is untouched.
2. **The comparison** (`42eba39`). The same-age row, the rows for the years before, the "since" lines, the Social Security picker, the caption, and the starting age and sentence on the new measure.
3. **First-screen cards and Step 2's lead** (`3f39979`). Both amounts at one age, and when each income starts.
4. **This file** (`4f8237b`).
5. **Four lines from the teacher review.** See "What The Teacher Reviewer Said About Pass 2b" below. The quotes in this section are as they read after it.

The shared age is the later of the two ages at which each path's last check has started. It is never earlier than the stop age.

What changed in the comparison card:

- **The same-age row.** "Each month once every check starts" is now one age for both columns, with the reason in its label: "Each month at 67, when Social Security starts". When neither path has Social Security it gives the real reason, "Each month at 60, when the pension starts", and when everything has started by the stop age it reads "when work stops". For the example at 49 it shows $1,845 staying beside $2,002 leaving. Before, it showed $1,966 from 60 beside $2,002 from 67.
- **When each check began.** Under each column's parts in that row: "Pension since 60." and "Pension since 60, Social Security since 67."
- **The years before.** "Each month right after you stop" is now one row for each step, named by its span: "Each month from 49 until the pension starts at 60", then "Each month from 60 until Social Security starts at 67". Both columns are shown at the age the span starts. When both show the same savings-only amount a line under the label says "The same on both paths. Only savings pay until the pension starts at 60."
- **Social Security Starts At.** A second what-if beside Stop Working At, with 62, 67 and 70. It starts on the age in Your Numbers. Under it: "67 pays the full amount. 62 pays less and 70 pays more." It runs the engine with that claim age, so the amounts are the engine's own. It changes nothing else on the page and is not saved.
- **The measure.** The starting age and the sentence use the same-age amounts. The lead-switch rule and the 5% rule are as they were. Both are worked out with the age in Your Numbers, and again when the picker moves. The rework replaced this measure with the total through 85.
- **The example.** It still opens on 49. The sentence is now "Stop between 34 and 36 and staying brings in more. From 37, leaving moves ahead. At 50, staying moves ahead with a full pension." The words "Around 49 the two are about the same" are gone, because at one age they are not: $1,845 beside $2,002 is 8% apart. With the picker on 62 the example opens on 44, and on 70 it opens on 53.
- **The teacher reviewer's plan** still opens on 48.
- **The caption** follows the picker: "Social Security starts at 67, the age in Your Numbers." or "Social Security starts at 62 here.", with the age the plans below use.

What changed outside the card:

- **First-screen cards.** "Stay Until 55": "$3,158 a month at 67", "Starts at 55.", "Pension $2,971 a month by then.", "The pension starts at $3,342 a month at 55." "Leave At 33": "$3,026 a month at 67", "Pension from 60, the rest from 67.", then its pension lines as before. The link under the cards ends 40px above the bottom of a 1366 by 650 laptop screen. It was 62px. The phone is as it was: the cards start at 666 on a 664 screen.
- **Step 2's lead.** "Stay until 55 and your pension and savings bring in about $3,158 a month at age 67. Leave at 33 and your pension, Social Security and savings bring in about $3,026 a month at age 67. That is a pension worth about $328 by then, $2,359 of Social Security and $339 from savings. If you stay, the income starts at 55, at about $3,529 a month. If you leave, Social Security and savings start at 67. The pension itself starts at about $351 a month at 60."

What I chose inside it is under "Choices I Made", each marked Same-Age.

**What The Teacher Reviewer Said About Pass 2b**

I ran the team's teacher-reviewer agent on the three changed pieces. It read the screenshots and the source and tried its own numbers (year 9, hired August 2017, $54,000, leaving now for $65,000). It found the arithmetic sound, the parts adding up, both columns at one age, and the span labels clear on a first read. It trusted the numbers and not yet the wording.

Four of its points were about lines I wrote in this pass, so I changed them:

- **"All of it starts at 67."** on the Leave card and in the lead. The page printed it exactly when one check had started earlier, so it read as the opposite of what was true. The card now reads "Pension from 60, the rest from 67." The lead reads "If you leave, Social Security and savings start at 67.", and the team's sentence after it gives the pension at 60.
- **"until the pension starts at 60 if you leave"** sat over both columns, with the Stay amount under it. It now reads "until the Leave pension starts at 60".
- **"Starts at 49, the year before staying moves ahead."** beside the box. On the first screen "Starts at 55." means income starts, and here it meant the box. It now reads "Opens on 49, the year before staying moves ahead."

The rest is about words or rules the team wrote. I left it as it is, for the team to decide:

- **Which path brings in more over all the years, not in one month.** This is the largest point. The lead is judged only at the shared age. For the example stopping at 49, staying brings in $1,966 a month from 60 to 67 against $483, about $125,000 more over those seven years. After 67 leaving is ahead by $157 a month, and by $381 at 85. The sentence gives 49 to leaving. The rows show all of this, and the sentence does not.
- **The picker moves the stop age.** Tapping 62 moved Stop Working At from 49 to 44, so the reader could not see what the Social Security age alone did. That is the rule as written: the starting age is worked out again when the picker moves. A typed stop age is kept.
- **Where the box opens for a teacher who leaves now.** It opens on 49, an age the reviewer never typed, with $0 on both paths for 11 years. At 67, the Until Age it did type, staying is far ahead. It would open on the reader's own Until Age, or name it.
- **"Starts at 55." beside "$3,158 a month at 67"** read at first as the $3,158 starting at 55. It suggested "Income starts at 55."
- **The lead is too long**: six sentences and 14 figures, 10 lines on a phone. It took in two sentences. It would move the Leave parts to the Leave card.
- **"Moves ahead"** still reads as a race, and "Stop between 33 and 41" read as an order at first.
- **"Full pension"** read as the most there is, but the table pays more at 55 and 60 than at 50. What changes at 50 is that the pension starts at once.
- **The falling pension is not explained.** $1,835 at 60, $1,713 at 67 and $1,436 at 85 read as TRS cutting it. "Today's dollars." is the only clue. "By then" and "worth about" on the cards and in the lead have the same trouble.
- **No label says why 60.** Step 1 says a reduced pension can start at 55 with 10 years, and the card shows $0 until 60. That is the engine's rule: a pension that cannot start when teaching stops waits for the first age with no reduction. Rules And Sources lists it under What The Page Simplifies.
- **The cards and the lead never say the Leave plan works until 67**, which is why one starts at 55 and the other at 67.
- **The picker's line has no sizes.** It suggested "67 pays the full amount. 62 pays 70% of it and 70 pays 124%."
- **"Back to break-even"** and **"No Social Security is owed"** use words the card uses nowhere else.
- **A card's total cannot be rebuilt from the card**: $3,158 lists only "Pension $2,971", with savings unnamed.
- **Dollar flickers.** Savings reads $131 and $132 in different rows, and with no savings Social Security takes the dollar.

**Break-Even Comparison, November 19: Pass 2 Of 3**

This is the card as pass 2 left it. Pass 2b, above, changed its money rows, its caption and the amounts the sentence is worked out from.

A new card at the top of Step 2, above the plan cards: "Stay Or Leave, Stopping Work At The Same Age". Seven commits on `feedback/break-even`, with both test commands passing before each. None was reverted.

1. **CI** (`d4fb25a`). `.github/workflows/tests.yml` runs `node test.js`, `node checks/verify.mjs` with the runner's own Chrome, then `node checks/shots.mjs`, and uploads the `screenshots` folder. The first run on GitHub passed: 105 and 447, as on the laptop. The page was not changed.
2. **Engine check** (`609e380`). The engine already takes both stop ages as plain inputs: `evalPlan(s, 'A')` reads `retireAge` and `evalPlan(s, 'B')` reads `workUntilB`. Nine hand-worked checks in `test.js` now hold that. The commit message says eight checks and 113. That is a miscount: it is nine and 114. History was not rewritten to fix it. `calc.js` is untouched.
3. **The comparison** (`6e2112f`). The card, its box, its sentence, its table, the table view, print, and section 20 of `verify.mjs`.
4. **Screenshots** (`2150d65`). `checks/shots.mjs` takes a close-up of the card at both widths.
5. **This file** (`e050c1a`).
6. **Two lines from the teacher review.** A line under a small "right after you stop" amount saying when the pension and Social Security start, and a line beside the box saying why it starts where it does. See "What The Teacher Reviewer Said" below.
7. **The lead-switch rule.** The team changed where the box starts and how the sentence reads, after seeing the first version. The two bullets below describe it as it is now.

What the card does:

- **The box.** "Stop Working At", whole years from the year after Plan B leaves teaching to 70. For the example that is 34 to 70. A minus and a plus button move it a year.
- **Where it starts.** For every age in range the engine runs twice. Stay: Plan A with `retireAge` set to that age. Leave: Plan B with `workUntilB` set to that age. The measure is monthly income once every check is running, in today's dollars. At each age one path brings in more, or the two are "about the same", which means within 5% of the larger amount. The lead switches where one path starts to bring in more after the other had. The box starts at the age just before a switch. With several switches it is the one nearest the ruler's age. If the lead never switches it starts at the ruler's age. The first version started at the smallest difference in dollars, with "about the same" as within $50.
- **The example.** The box starts at 49: staying brings in $1,966 a month from 60, leaving $2,002 a month from 67. That is $36 apart, under 2% of the larger. The lead switches twice. From 34 to 36 staying brings in more. At 37 leaving moves ahead, when the new job has earned the 40 Social Security credits. At 50 staying moves ahead by about $800 a month, with 27 years and a full pension. The ruler is at 55, so the switch at 50 is the nearer and the box starts the year before it. The sentence walks every range in age order: "Stop between 34 and 36 and staying brings in more. From 37, leaving moves ahead. Around 49 the two are about the same, and at 50 staying moves ahead with a full pension." The line beside the box reads "Starts at 49, the year before staying moves ahead. Any age from 34 to 70."
- **The table.** Columns Stay Teaching and Leave For New Work. Rows: your working years ("26 teaching" beside "10 teaching + 16 new job"), pay until then, each month right after you stop, each month once every check starts (with its start age), each month at 85, and the target (80% of pay). A total shows its parts at the same age, and they add up to it.
- **The caption.** "Today's dollars. Social Security starts at 67. The plans below use the ages you set in Your Numbers and Step 2."
- **A what-if.** The age in the box is not one of Your Numbers. It does not move the ruler, the plan cards or the summary. It does not mark the plan as changed or end the example. It is not in the saved file. "Back to break-even" shows while the box differs from where it started.
- **Hidden.** While Step 1, the leaving date or the new-job pay is not there, the card is hidden and one line says what it needs.
- **Phone, table view, print.** At 390 and 320 wide each label takes its own line with the two amounts side by side under it, and nothing scrolls sideways. A Table View holds the same rows. On paper the box and the Table View do not print, and the column heads carry the stop age. The printed plan is 14 pages, one more than before.

What I chose inside it is under "Choices I Made", each marked Break-Even.

**What The Teacher Reviewer Said**

I ran the team's teacher-reviewer agent on the card once it was built. It read the screenshots and the source and tried its own numbers. It found the table readable and the arithmetic sound, and it took three reads of the sentence. Two of its points were about lines I wrote, so I changed them:

- "Each month right after you stop" showed "$131" with nothing to say more was coming. Each cell now says what has not started and when: "The pension starts at 60." and "The pension starts at 60 and Social Security at 67."
- The box opened on 49 with no reason given, which read as advice. The line beside it now gives one. Since the lead-switch rule it reads "Starts at 49, the year before staying moves ahead. Any age from 34 to 70.", or "the age on the ruler" when the lead never switches.

The rest are about words or rules the team wrote. I left them as they are, for the team to decide:

- **The starting age for a teacher who leaves now. Settled by the team's new rule.** With the reviewer's numbers (born 1995, 9 years, $54,000, leaving now for $65,000) the first version opened on 32: $374 beside $330, $44 apart, which is 12% and did not read as "about the same". With the lead-switch rule and the 5% line it opens on 48, the year before staying moves ahead with a full pension, and 32 reads as staying bringing in more. A check holds that.
- **The sentence. Partly settled.** In the first version the ages came out of order (49, then 37, then 50) and "From 37" had no end. The team's new form walks every range in age order. Still as the team wrote it: "moves ahead" read like a race to the reviewer, and only staying's change gives a reason. The change at 37 has one too: the new job reaches 40 Social Security credits.
- **"The two plans".** Plan A and Plan B are just above, at $3,529 and $3,026, so "about the same" looked untrue at first. The card's own line says "each path".
- **"Target (80% of pay)".** The rest of the page says "Income Wanted". Both columns sit at about half of it, which read as behind either way.
- **"Each month once every check starts".** Savings is not a check, and Leave's pension starts at 60 while the row says "from 67".
- **"Each month at 85".** Nothing says why the pension is lower there. The page's own line about 1.5% a year against inflation would.
- **"Back to break-even"** uses a word the card uses nowhere else.
- **The caption's "Your Numbers and Step 2".** The reader is in Step 2, and Plan A's age is set in Step 1.
- **The one thing it wanted to know:** whether the Leave column counts a retirement plan and an employer match at the new job. It does not. Savings are the same in both columns, because the engine saves the same amount each month whichever job it is.

**Still Not Checked After The Break-Even Pass**

- **Two checks fail on Linux fonts, with no change to the page.** The layout checks were tuned on the Windows laptop, where the page's font lists resolve to Segoe UI and Palatino Linotype. On Linux with its usual wider fonts the summary caption wraps to two lines at 390 wide, and "Plan B: Leave Teaching" runs 10px past its box at 320 wide in Step 3. CI and the cloud session use two free fonts with the same widths as the Windows ones (see "Files"), so all checks pass there, and no check was loosened. The two layouts are still tighter than they look on a device with wider fonts. The team may want to give them more room.
- **The taste skill.** CLAUDE.md asks for the design-taste-frontend skill on any layout change. It is not installed in the cloud session. The card reuses styles the page already had: the chart card, the age stepper, the table view, the swatches and the serif amounts. The only new styles are the grid's own.
- **A person on a real phone.** The card was read in screenshots at 1280, 390 and 320 wide and as a PDF, in Chrome only.
- **The workflow's actions** (`checkout`, `setup-node`, `upload-artifact` at v4) run with a notice that GitHub now runs them on Node 24. They work.

**High Pass, Finished: A Reviewer's Notes**

Nine items, one commit each, copy and display only. Both test commands passed before and after every commit. No item was skipped or reverted.

1. **First-screen cards** (`fc89472`). Two small cards under the big number. "Stay Until 55": "$3,529 a month from 55", then "Pension $3,342 a month." "Leave At 33": "$3,026 a month from 67", then "Pension $351 a month from 60, plus Social Security from your new work.", then "Staying to 34 makes the pension $466." when one more year crosses a milestone. With no pay entered for Plan B the Leave card shows the pension and "Pension only. Add your new job in Step 2 to see the full picture." "Compare in Step 2" sits under both. Hidden while Step 1 is missing numbers. Side by side from 360 wide, stacked below.
2. **Step 2 lead** (`4bd30f7`). The Leave half gives the total first, then the pension and Social Security inside it.
3. **Plan cards name the target** (`f451b6d`). "At 85 this plan brings in $2,677 a month. The target is $3,467, which is 80% of the $52,000 teaching pay, so $789 is left to plan for." "You want" is gone wherever it meant the target.
4. **Finished school years** (`c484c6e`). A new hint on Years Of Service Credit, a check line under it worked out from the TRS start date, and a new hint on Leave Teaching In.
5. **Returning to teaching** (`64e1aaa`). Three rules from KRS 161.470 on the account cards, in What Leaving Changes, in Rules And Sources and in the to-do list.
6. **A waiting pension's start age** (`fcc89c8`). One line under What The Page Simplifies.
7. **Inflation row** (`2ac42ee`). When the pension waits, How This Pension Is Figured has a row for what inflation takes over the wait, so the rows add up.
8. **Typing ends the example** (`49eded7`). The ruler does not.
9. **Plan B: Leave Teaching** (`ba67e11`). In all six places, print included.

What I chose inside those items is under "Choices I Made", each marked High Pass.

**Follow-Ups To The High Pass, November 18**

Three more items from the team, one commit each, on the same branch. Both test commands passed before and after every commit.

- **A. The ruler above the cards.** The first page now reads: the big number, its sentence, the ruler, then the two cards and "Compare in Step 2". The cards start 10px under the marker's age tab.
- **B. Parts that add up at one age.** Step 2's lead: "Leave at 33 and your pension, Social Security and savings bring in about $3,026 a month by age 67. That is a pension worth about $328 by then, $2,359 of Social Security and $339 from savings. The pension itself starts at about $351 a month at 60." The Leave card: "$3,026 a month from 67", "Pension $328 a month by then, plus Social Security from your new work.", "The pension starts at $351 a month at 60." Before, both gave the $351 beside the total at 67, so the parts did not add up.
- **C. Roll It Over says what a rollover does to the years.** A second paragraph in the card, the team's words: "A rollover also ends your TRS years, the same as cash. If you come back, you return as a new member. After a year back you can repay the amount with interest to restore these years." It shows whether or not the teacher has 5 years, because a rollover is a withdrawal either way. The source is KRS 161.470, subsections (2) and (3), already linked under Returning To Teaching in Rules And Sources, where the third rule covers any refund. Nothing was added there.

**What The High Pass Changed About The First Screen**

The two cards take about 165px on a laptop and 230px on a phone, so the first screen holds less than the team's Step 3 and Step 4 goal. Follow-up A put the ruler above the cards, which gives the phone its ruler back.

| The example | Before the high pass | Cards above the ruler (item 1) | Ruler above the cards (follow-up A, now) |
|---|---|---|---|
| 1366 by 650 laptop | Everything down to the step buttons, 47px to spare | Everything through the ruler, 82px to spare. Summary strip starts at the bottom edge | The number, sentence, ruler, both cards and the link, 62px to spare (83px before follow-up B gave the Leave card one more line). Summary strip starts at 624, so its caption shows and its amounts are below |
| 390 by 664 phone | Everything through the ruler, 9px to spare | The number, sentence and both cards as far as their amounts, 70px to spare. Ruler below | Everything through the ruler, 9px to spare, as before the high pass. The cards start at 666, 2px under the bottom edge |

- **A blank plan** has no cards and no ruler, so it is as it was.
- The two first-screen checks were rewritten twice, each time to hold the page to what is true. They now also check the order: sentence, ruler, cards.

**Step 5, Part A, Finished: The Team's Decisions**

Ten items. Items 1 to 4 keep the page as it was, in one commit that only records them (`0cf22e9`). Items 5 to 10 are one commit each, with both test commands passing and screenshots at desktop and phone width read before each commit.

5. **The name** (`0ff0bcd`). People read "Full Credit" on the label, in About's heading and first sentence, and in the three file messages that named the page. The browser tab reads "Full Credit: Kentucky Teacher Pension Planner". File names, the saved file's app id and the code comments keep `full-credit-ky` and "Full Credit KY".
6. **The About line** (`56d14bb`). "The math runs through more than 100 automated checks against the published TRS and Social Security rules, and the page through more than 300 browser checks." `verify.mjs` now counts both at the end of a run, so the sentence fails a check if it stops being true.
7. **Heads-ups** (`ae12764`). No amber anywhere. A heads-up or refund note is a pale gray box (`#f4f6f3`) with a 3px ink left edge, a hairline round the rest, a 20px outline warning sign and a bold first line that opens with "Heads-Up". Ink on that gray is 16 to 1.
8. **The marker's age** (`0d9cb89`). An ink tab with the age in white hangs from the marker's foot, under the ruler. It is as wide as the marker, so it stays on the ruler at both ends, and it moves in the same turn as the marker.
9. **Milestones at every width** (`6ea4e46`). The flag that opens a full pension always reads "27 years, full pension". The hint is "Slide the marker to the age you stop teaching. The flags mark your years of service."
10. **The strip caption** (`561811e`). "Monthly income at 58, in today's dollars", for every age.

What I chose inside those items is under "Choices I Made", each marked Step 5.

**Step 5, Part B, Finished: The Rest Of The Visual Check**

Taken and read: Steps 1, 2 and 3 whole at 390 wide; Rules And Sources and About at 390 and 1366, as opened, scrolled to the end, and the whole text; the unfinished Plan B card at both sizes; the Save More over-the-limits sentence at both sizes; a blank plan, all three steps, at both sizes; the printed plan (13 pages), the printed to-do list (1 page) and a printed plan with Plan B unfinished (13 pages), every page. Then the keyboard, contrast and high contrast mode. Five commits, each with both test commands passing.

1. **Summary strip on a narrow phone** (`31c9d5c`). Before: at 320 and 360 wide "Social Security" did not fit its third of the strip and ran over the Savings swatch. After: on a phone a label may take two lines and the amounts stay level. One line at 390, as before.
2. **Printed plan** (`023d993`). Before: the top notice, the example line and the summary had no right border in the PDF, because they ended exactly at the paper's margin. After: the printed page keeps 1px clear and every box closes. Before: an unfinished Plan B stretched to Plan A's height, broke across two pages, and left its one line alone in a tall empty box. After: it keeps its own height and stays whole.
3. **Save More table** (`dc7e326`). Before: in a card about 250px wide the header read "Extra A / Month", the picked row "6% (used / here)" and the amount "$5,575 more a / month". Between 1080 and 1240 wide the cards were under 200px. After: the cards stack between 1080 and 1239 wide; three across they have 20px of padding; the header and amounts stay on one line; "(used here)" moves under the rate in one piece; the amount balances its two lines.
4. **Phone look-through** (`a650832`). Before: Step 1's Next button kept half the row beside an empty half and wrapped to two lines. After: it takes the row on one line. Before: on a blank plan "Show The Example" sat 8px right of "Go To Step 1" once it wrapped under it. After: they share a left edge. Before: on a phone the MIT text in About broke into lines of one word, because its line ends were fixed. After: each paragraph wraps at the box's width. Not a word of it changed, and a check now compares it with the license.
5. **Keyboard and high contrast** (`709328c`). Before: the marker's focus ring ran into the flag words above it and across the age tab. After: the words sit 15px above the ruler and the tab is on top. Before: with a dark high contrast theme the flags, the ends of the marker, every word and axis inside the charts, the pick-list arrows and the unsaved dot were ink on a black page, and the picked plan, step and age looked like the others. After: they use the system's text and highlight colors. The ruler keeps its yellow, ticks and numbers.

**Checked In Part B And Found Sound**

- **Rules And Sources** at both sizes: headings, lists and the ten links wrap cleanly and nothing touches an edge. **About** at 1366.
- **The over-the-limits sentence** reads as the team wrote it at both sizes.
- **A blank plan** at both sizes: the prompt, the dashes in the summary, the empty boxes and the forms.
- **Green or amber the restyle missed:** none. Every color value in the file is listed by a script and all belong to the notebook palette. The only green is the pension's.
- **Contrast:** a script measured every piece of text against what is behind it, in all three steps, example and blank, at 1366 and 390. Nothing is under 4.5 to 1. Gray text on the desk is 5.5, on paper 6.5, ink on the desk 15. The focus ring is 4.4 on the desk and 5.3 on paper. The ruler's ink on its yellow is 7 to 8.
- **Keyboard reach:** Tab reaches the skip link, the five file buttons, the two example buttons, the ruler, the plan buttons, the three step buttons and then the step's own boxes and charts, in that order, each with a ring. On a phone More opens with Enter or Space, Tab walks its two items, and Escape goes back to More. Enter and Space on a step button go to that step.

**Step 4, Finished: The Notebook Top**

The target was `design/first-screen-mock.html` with its two screenshots. Five commits on the branch, each with both test commands passing, then a sixth for this file.

1. **The mock** (`f88acfc`). `design/` was in the folder but not in git. It is committed so the branch carries its own target.
2. **Colors and type** (`2e8b751`). The mock's ink, paper, desk gray and serif stack carried through every step, dialog and chart. New data colors everywhere.
3. **The new top** (`a102245`). The slim bar, the cover with its label, the first page with the big number, sentence and ruler, the summary strip and the step buttons. `verify.mjs` went from 269 to 308 checks.
4. **Ctrl+S, Cmd+S and the About line** (`ed5a46e`). 316 checks.
5. **Look-through fixes** (`a50fdae`). Styles only, from reading the screenshots.

**What Matches The Mock**

- The top line: notice on the left, file buttons on the right, one bar. On a phone the notice wraps above the buttons and Rules And Sources and About sit under More.
- The cover: the mock's SVG filter word for word, the black spine strip, the white label with its double border, the name, the two sentences and the Built For line.
- The page: example line with its two buttons, big number with its unit, one sentence, the line that points to Step 2 when the pension waits.
- The ruler: yellow, a tick for every year, a number every five, three milestones for the example at 33, 43 and 50, the mock's marker.
- The strip and step buttons: bordered cells with serif amounts and color swatches, numbered step buttons with the current one in ink.
- Sizes, spacing, corners and breakpoints come from the mock's CSS.

**What Differs From The Mock, And Why**

- **The sentence beside the number** is the page's own: "Teaching until 55 earns you 32 years of service credit and a pension of about $3,342 a month for life." The brief said the mock's sentences were examples.
- **The strip keeps the page's words:** "Pension", "Savings", "from age 55", "80% of pay", "$789 at 85" with "$0 at 55" under it, and the caption, which since Step 5 reads "Monthly income at 55, in today's dollars". The mock's words were examples and several checks read these.
- **The marker carries an ink tab with its age (Step 5),** which the mock does not have. The team asked for it.
- **The strip's caption row also holds Plan A and Plan B and the Example tag,** which the mock does not show and the brief said to keep.
- **On a phone the strip leaves out the small line under each amount,** as it did before. With them the strip is about 200px tall and it stays at the top of the screen while the page scrolls.
- **The serif on this machine is Palatino Linotype,** the first face in the mock's stack that this Windows laptop has. The mock's own screenshots were made where Century Schoolbook is installed. The stack is the mock's, unchanged.
- **Milestone words sit 4px higher** than in the mock, so the marker does not touch them when it stands on that age.
- **The step buttons are a nav with the current step marked,** not the mock's tab list. They looked the same and the page's buttons already worked that way with a screen reader.

**Screenshots On File**

All taken from the page as it is at the end of Step 5 (`709328c`), in `screenshots/`, which git ignores.

- The first screen: `notebook-first-desktop.png` (1366 by 650) and `notebook-first-phone.png` (390 by 664).
- Each step, whole page: `notebook-step1-desktop.png`, `-step2-`, `-step3-` (1366 wide) and `notebook-step1-phone.png`, `-step2-`, `-step3-` (390 wide).
- A blank plan, each step, whole page: `notebook-blank-step1-desktop.png` through `-step3-`, and the same with `-phone`.
- The dialogs as they open: `notebook-rules-desktop.png`, `notebook-rules-phone.png`, `notebook-about-desktop.png`, `notebook-about-phone.png`.
- Print: `plan.pdf` (13 pages), `todo.pdf` (1 page) and `plan-unfinished-b.pdf` (13 pages).
- Older files in the folder without `notebook-` in the name show the old look.

**Looked At, Not Saved As Files**

- Step 5: the ruler at 1366, 1024, 768, 390 and 320 wide with the marker at both ends; three other teachers' rulers; the heads-up boxes before and after; the summary strip at five widths; the three ways at nine widths; the whole text of both dialogs; focus rings on the ruler, More and the step buttons; high contrast mode, light and dark, at 1366 and 390.
- Step 4: the first screen at 1024, 768 and 320 wide, a pension that waits, a reduced TRS 4 pension.

**Still Unchecked**

- **Real high contrast themes.** I read Chrome's own emulation of the mode, with a light and a dark theme. Windows' named themes use other colors and no one has turned one on. In the dark emulation the round "reached" mark beside a milestone loses its circle and keeps its check mark.
- **Safari and Firefox.** The ruler has styles for both, including the new high contrast rules, and only Chrome was run.
- **The ruler under a real finger.** The checks move it with arrow keys and with a mouse press. Its marker is 44px wide on touch screens, 30px with a mouse.
- **A screen reader.** The names, roles and spoken values are checked as text. No one has listened to the page.
- **Paper.** The PDFs were read page by page. No one has printed one.
- **Whole steps at 320 and at tablet widths.** At 320, 360, 768, 1024, 1100 and 1240 wide the checks and pictures cover the ruler, the strip and the three ways, not every card of every step.
- **A teacher with the service note, printed.**
- **The first screen for teachers other than the example.** The checks cover the example and a blank plan. A longer sentence (a reduced pension has two more) or a pension that waits (one more line) pushes the cards and the ruler further down.
- **The high pass on real devices.** Chrome only, as before. The new cards, the check line under the service box and the account cards were read in screenshots at 1280, 1366, 390 and 320 wide, and the printed plan as a PDF (13 pages, as before). No one has used them on a phone, with a screen reader or in a real high contrast theme. The cards have a border rule for high contrast mode that was written and not looked at.
- **The two reviewer agents** (teacher and judge) were not run on the high pass.
- **KRS 161.470 was read once,** on November 18, 2026, as the PDF the legislature serves (effective March 31, 2025). TRS's own pages on returning to work were not read. The three rules say what the statute says. Which account type a returning teacher lands in is not in that section, which is why the to-do list sends the teacher to TRS.
- **The test driver `checks/cdp.mjs` has no self-test of its own.** The 375 checks exercise it.
- **Input ranges are my own first choices,** and have not been checked against a sweep of `calc.js`.
- **This file is not the full record yet.** The exact prompts and replies still need to be added for the finalist requirement.

**For The Team To Decide**

Open after the high pass:

- **Merge `feedback/high-pass` into `main`, or not.** Done by the team: `2ada141`.
- **The first screen now holds less** (see the table above). Since follow-up A the ruler is above the cards. On a 390 by 664 phone the cards were wholly below the first screen. Since copy pass item 19 their titles and amounts are on it.
- **The Stay half of Step 2's lead was not changed by follow-up B.** It names its sources and its total, not each part. The Stay card gives the pension at the total's age in the same way the Leave card does.
- **Savings can read $1 apart between the lead and the bar under the plan card.** See "Parts that add up" under "Choices I Made".
- **"Leave early" is still in three sentences:** the page's description for search engines, About's first paragraph, and Step 2's line on a blank plan ("compares staying with leaving early"). The request renamed the two labels. Done in the copy pass.
- **"Built for a Kentucky public school teacher in year 7."** By the new hint the example teacher has finished 7 school years and is in the eighth. Done in the copy pass.
- **"Income Wanted" is still the label** on the summary, the Step 3 box and the chart keys, while the sentences now say "the target". Done in the copy pass.
- **When the pension waits, two links to Step 2 sit close together:** "Leaving for other work? Step 2 adds your new job and its Social Security." above the cards and "Compare in Step 2" below them.
- **The footer and the top of Rules And Sources still say "checked November 12, 2026".** Only the three returning rules were read on November 18, and they say so. Done in the copy pass.

From Step 5:

1. **Merge `notebook-top` into `main`, or not.** Done by the team before the high pass: `main` is at `868851f`.
2. **"More than 300 browser checks."** True today at 375, and a check fails if it stops being true. If checks are ever removed, the sentence in About has to move with them.
3. **Between 1080 and 1239 wide Step 3's three cards stack.** Side by side they were under 200px each. If the team would sooner keep three across there, the Your Numbers column has to give up width.

**The Team Decided (Step 5)**

The eight points Step 4 left open, as the team answered them on November 13.

1. **Merge `notebook-top` into `main`:** not yet. The branch stays pushed and unmerged.
2. **The Social Security comparison** stays at the top of the Step 1 panel. No change.
3. **The strip on a phone** keeps the small lines hidden. No change.
4. **The strip's words** stay the page's own. No change, apart from the caption in Step 5, item 10.
5. **Savings gold beside the heads-up amber:** heads-ups and refund notes stop using amber. Step 5, item 7.
6. **The Built For line** keeps showing for every teacher. No change.
7. **The name** people read is "Full Credit" everywhere. Step 5, item 5.
8. **"More than 100 hand-worked cases"** is replaced by a line about automated checks. Step 5, item 6.

**Seen, Not Changed**

- **Work After Teaching can still run to 75 with Social Security claimed at 67** when the teacher enters such a plan. A line under What The Page Simplifies says how that is figured.
- **At 320 wide the six-column table view is cut at the right edge** until it is swiped.
- **Under about 375 wide the summary strip is 21px taller than at 390** (170px), because its caption and one label take two lines. It still rests at the top of the window while the page scrolls.
- **The printed to-do list card runs on to a second page** in the whole plan, between two of its lines. Printed on its own it is one page.
- **At 320 wide a teacher close to a full pension sees one flag, not two.** Since Step 5 the example shows all three of its milestones at 320. For a teacher with 26 years, "27 years, full pension" takes the room and "30 years" beside it is left out. Both are in Step 1's list.
- **A plan saved with Plan B picked and no pay entered opens on Plan A** (checked) but keeps "B" in the file.
- **Page 1 of a printed plan is half empty,** because the pension chart does not split across pages. The same as before this step.

**Next 3 steps**

1. The team looks at pull request #3 and decides whether to merge it.
2. Hands and eyes on real devices: a phone for the ruler, Safari and Firefox, a Windows high contrast theme, a screen reader, and one plan on paper.
3. Review the words and rules, then finish this file: headings and labels for the banned words, the Rules And Sources dialog against the brief line by line, and the full ask-and-answer record.

**Earlier: Step 3, Before The Look Changed**

- **Part A, two small fixes:** the bought-service line (`19973c0`) and a typed 0% yearly return (`bae8e3b`).
- **Part B, the first screen** (`db77413`). The team's goal then: the name, the who-it-is-for line, a for-education-only line, the summary strip and the whole Step 1 result on screen at 1366 by 650 and 390 by 664. Step 4 replaced that layout and its checks.
- **Part C, the look-through, cut short by a usage limit:** the line chart on a phone (`a2716d4`), spacing in the Save More card (`9c021ff`) and the Social Security card (`0b064b4`), and the printed plan at 13 pages in place of 16 (`ee866b2`). All four still hold in the new look. `verify.mjs` still fails when two words inside a chart overlap on a narrow screen.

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
10. "Step 4: rebuild the top of the page to match a design mock." New session, no sub-agents, `calc.js` frozen, the mock in place of the taste skill, on a new branch `notebook-top` that is pushed and not merged. The target: `design/first-screen-mock.html` and its two screenshots, matched in structure, type, colors and objects, not pixel for pixel, with the page keeping its own logic and wording. Five parts: (1) one slim top line with the for-education notice and the file buttons, More on a phone; (2) a composition notebook cover with the marbled texture, a spine and a label holding the name, two sentences and a Built For line kept in one constant; (3) the page beside it with the example line, Step 1's result as one big number, its unit and one sentence, and the duplicate removed from the Step 1 panel; (4) a real range input styled as a yellow ruler that sets the stopping age, in step with the chart, with ticks, numbers, up to three milestones, arrow keys, a focus ring and a spoken value; (5) the summary strip and step buttons styled as in the mock, keeping Plan A and Plan B. Carry the type and colors through the page, with new data colors (pension `#1F7A4D`, Social Security `#2F6DB5`, savings `#B98300`) and a colorblind check. Also Ctrl+S and Cmd+S, one line in About, no marble in print, and no break of the hard rules. Update the first-screen checks, add checks for the ruler and Ctrl+S, compare screenshots with the mock, save six named screenshots, update this file, commit and push. Result: all of it done in five commits. `verify.mjs` went from 269 to 316 checks, all passing, with `test.js` at 105. The colorblind check passed on the colors as given, so none was adjusted. What differs from the mock, and eight points for the team to decide, are under "Where I Stopped".

11. "Step 5: decisions from your Step 4 report, then finish checking the new look." New session, same branch, no sub-agents, `calc.js` frozen, no taste skill. Part A, ten items, one commit each: (1 to 4) keep the Social Security comparison where it is, keep the strip's small lines hidden on a phone, keep the strip's words, keep the Built For line for every teacher; (5) people read "Full Credit" everywhere and the browser tab becomes "Full Credit: Kentucky Teacher Pension Planner", with file names and the app id unchanged; (6) replace the About line about hand-worked cases with one about automated checks, word for word; (7) heads-ups and refund notes stop using amber: a 3px ink left border, a pale gray background, a small warning icon and a bold lead-in, still standing out from ordinary notes, with contrast checked; (8) a small ink tab with the chosen age, attached to the marker and hanging under the ruler, readable at every position, not covering tick numbers or milestone words; (9) the milestone that opens a full pension always shows its reason, never colliding with other flags or running past the ruler, and a new hint; (10) the strip caption becomes "Monthly income at 58, in today's dollars". Part B: take and read a list of screenshots (Steps 1 to 3 at 390, both dialogs at 390 and 1366, the unfinished Plan B card, the Save More over-the-limits sentence, a blank plan at both sizes, the printed plan as a PDF), fix what looks off, and check keyboard reach, focus rings, contrast on the desk gray and the ruler in high contrast mode. Both test commands after each part, update this file, commit, push, do not merge. Result: Part A, all ten done in seven commits. Part B, every picture on the list taken and read, and five commits of fixes: the strip's labels on a narrow phone, the printed plan's right borders and its unfinished Plan B, the Save More table, three things on a phone (the step buttons, the blank-plan buttons, the license text) and the keyboard and high contrast pass. `verify.mjs` went from 316 to 375 checks, all passing, with `test.js` still at 105. What is still unchecked is under "Where I Stopped".

12. "Safety setup, then nine edits" from a reviewer's notes, November 18. Before any edit: confirm a clean tree on `main`, tag the commit `v1.0-pre-feedback`, and work on a new branch `feedback/high-pass`. Never commit to `main`, merge, force-push, move a tag or rewrite history. One commit per item, both test commands after each, and after two failed tries revert that item and go on. Copy and display only, with `calc.js` and the inlined engine untouched. The items: (1) two compact cards under the big number, Stay Until and Leave At, with the words for each line, a one-more-year line on the same test as Step 2's heads-up, a pension-only state, a link to Step 2, hidden while Step 1 is missing numbers; (2) Step 2's lead with the total first and then its parts, word for word; (3) the plan card sentence at 85, word for word, and no "you want" for the target; (4) a new hint for Years Of Service Credit, a computed check line under it, and a hint for Leave Teaching In; (5) returning to teaching from KRS 161.470, in five places; (6) one line under What The Page Simplifies; (7) an inflation row in How This Pension Is Figured when the pension waits; (8) typing in any Your Numbers box clears the example, the ruler does not; (9) rename Plan B to "Plan B: Leave Teaching". Add tests for the cards and the check line, update any check that matches old text, run everything once more, report, and do not merge. Result: all nine done in nine commits, none skipped or reverted. `verify.mjs` went from 375 to 443 checks, all passing, with `test.js` at 105. Three older checks changed: the two first-screen fit checks (the cards take the room), the two Step 2 lead checks (the new word order) and the "Clear Example asks first" check (typing now ends the example, so it uses the ruler). A tenth commit holds this file.

13. "Three follow-ups on feedback/high-pass", November 18, same rules: one commit each, both test commands after each, no merge. (A) Change the first screen's order to the big number, its sentence, the ruler, then the two cards, still side by side and stacked under 360 wide; report what fits on the 390 by 664 phone and the 1366 by 650 laptop and update the fit checks. (B) Make the parts in Step 2's lead add up to the total at the same age, with the sentences given word for word, leaving the savings clause out when savings are $0, and apply the same rule to the Leave card if it shows a total with parts. (C) Add a paragraph to the Roll It Over card on what a rollover does to the years, word for word, from KRS 161.470. Result: all three done in three commits, none reverted. `verify.mjs` went from 443 to 447 checks, all passing, with `test.js` at 105. The fit checks, the cards checks and the lead checks were rewritten for the new order and the new sentences. Each commit carries its own lines in this file.

14. "Cloud setup, engine check, build, tests, finish", November 19, pass 2 of 3. Before any edit: confirm `main` is clean and its latest commit merges `feedback/high-pass`, create `feedback/break-even`, no tags, never commit to `main`, merge, force-push or rewrite history. First commit, CI only: a workflow on `pull_request` and on pushes to `feedback/**`, on ubuntu-latest with Node, running both test commands with the runner's Chrome and uploading the screenshots folder, passing before the feature starts. Confirm the engine takes a Plan A stop-teaching age and a Plan B new-job end age as plain inputs, with no engine change. Then build a comparison at the top of Step 2: a "Stop Working At" box from the year after leaving to 70, a what-if that does not change the ruler, the plan cards or the saved file; a starting value at the break-even age (smallest difference, else where the order flips, else the ruler's age); a computed sentence in three forms, word for word; a "Back to break-even" link; a table with two named columns and six named rows, with parts at the same age as their total; a caption, word for word; 390 wide with no sideways scroll, a Table View, clean print, and a line saying what it needs while it cannot be shown. Tests for the example's default, the no-flip case, the range limits and the what-if not being saved. Update this file, push, open a pull request, do not merge. Partway through, the team added: work out staying less leaving at every age and look for more than one change of sign, since the 27-year full pension at 50 may cause a jump; if the order changes more than once, do not use "stop earlier" and "stop later" but name each change, as in "At 50, staying moves ahead with a full pension. From {age}, leaving moves ahead."; add a test for that case; and put the full age-by-age table in the pull request. Result: all of it done in six commits, none reverted. The example is that case: its order changes at 37 and at 50. `test.js` went from 105 to 114 and `verify.mjs` from 447 to 493, all passing here and on GitHub. The sixth commit holds two lines from the teacher-reviewer agent's read of the card.

15. "One change first, on this same PR", November 19, after the team read the first version and the teacher reviewer's notes. (1) The starting age: the age just before a lead switch; with several, the switch nearest the ruler age; "about the same" means within 5% of the larger amount, not $50; if the lead never switches, the ruler age. (2) The sentence: describe every range in age order, as in "Stop between 34 and 36 and staying brings in more. From 37, leaving moves ahead. Around 49 the two are about the same, and at 50 staying moves ahead with a full pension." (3) Tests: the example still opens on 49, the teacher reviewer's plan (year 9, hired 2017, $54,000) no longer opens on 32, and a no-switch plan opens on the ruler age. Update the pull request with the new rule and the reviewer plan's opening age. Also: watch the pull request for CI results and the team's review comments only, and ask before acting on a comment from any other bot or app. Result: done in one commit. The example opens on 49 with the team's sentence word for word. The reviewer's plan opens on 48. `verify.mjs` went from 493 to 496, all passing.

16. "Extra fix for step 2, this is not step 3 yet", November 19. A new branch `feedback/same-age` from the updated `main`, with the same rules as before, and a pull request titled "Same-age comparison, pass 2b", not merged. First confirm the engine takes the Social Security claim age as a plain input. The problem: "Each month once every check starts" compares different ages, Stay from 60 and Leave from 67, so a reader cannot tell which path is ahead, and nothing says why 67. Ten items: (1) replace that row with one age for both columns, the later of the two ages at which each path's last check has started and never earlier than the stop age, labelled with the reason; (2) a "Social Security Starts At" picker beside Stop Working At with 62, 67 and 70, starting on the age in Your Numbers, a what-if that uses the engine's own claim-age amounts, with one line under it, word for word; (3) one small line under each column's parts saying when each check began; (4) rename "Each month right after you stop" to show the span, show a second gap as its own line or row, and add a line when both columns show the same savings-only amount, word for word; (5) use the same-age amount for the starting age and the sentence, keeping the lead-switch rule and the 5% rule; (6) a caption that follows the picker; (7) the first-screen cards at the same age, with one line each saying when the income starts, keeping the pension lines and the laptop fit; (8) Step 2's lead with both totals at the same age, then when each path's income starts; (9) 390 wide, the Table View and print; (10) tests for the same-age row at 62, 67 and 70, a plan with no Social Security on either path, the picker not being saved, and the gap rows, and a report of the example's new opening age and sentence, the reviewer plan's opening age and the new age-by-age table. Result: all ten done in five commits, none reverted. The fifth holds four lines from the teacher-reviewer agent's read. The engine check held. The example still opens on 49, with a shorter sentence. `test.js` went from 114 to 123 and `verify.mjs` from 496 to 513, all passing.

17. "Rework the comparison on this same PR", November 19, after the team read pass 2b. The goal: no tilt toward staying or leaving, and far less to read. Small commits, tests after each, no engine rule changes, and it overrides any earlier follow-up on the pull request. Eight items: (1) the measure for the opening age, the sentences and "about the same" becomes total income from the stop age through 85, in today's dollars, summing each year, keeping the lead-switch rule and the 5% rule; (2) a computed headline for the age in the box with no verdict, word for word, with a smaller line on where the lead changes in age order and a third line, word for word; (3) two boxes of equal size and style, "What Staying Gives You" and "What Leaving Gives You", each listing only what that path wins, at most three, from a fixed list of five in a fixed order, with the words for each, nothing within 5%, and a line for an empty box; (4) the full table inside a closed disclosure titled "See Every Number", with a new row "Total from {stop age} through 85" before Target, keeping the same-age row, the gap rows and the Table View; (5) the Social Security picker must not move the stop age, and only "Back to break-even" picks a new age; (6) wording: "Paid since 55." on the first-screen Stay card and wherever a start age sits beside an amount at a later age, a two-part lead with the example to follow, and one caption line on why the pension reads lower at later ages; (7) 390 wide with no sideways scroll, and print with the table open; (8) tests for each of these. In the pull request: the headline, both boxes and both totals for the example at 36, 49 and 60, and the new opening age for the example and the reviewer's plan. Also: keep watching the pull request for CI results and the team's review comments only. Result: all eight done in seven commits, none reverted. The seventh holds three changes from the teacher-reviewer agent's read. The example opens on 47 and the reviewer's plan on 46. `test.js` stays at 123 and `verify.mjs` went from 513 to 542, all passing.

18. "Medium and low copy, pass 3 of 3", November 19. Cloud setup first: confirm `main` is clean and holds the merged same-age pull request, a new branch (the session's own `claude/` branch was allowed), no tags, no merge, one commit per item, both test commands after each, revert any item that fails twice. 26 items, copy and display only, the engine byte for byte: card start ages and "for life", the review dates, About, final average salary, a hint on These Are Mine, "all your years", the cash card, this file, the cover line, ruler flags where the multiplier rises, blank Steps 2 and 3, "Starting 5 years from now", the Social Security rule, Save More's share of pay, the taxes note, "leave teaching", "Target", high contrast cards, both amounts on the phone's first screen, the team change, the two-line headline with pay, the empty box line, "brings in more", the 5% line, the Leave path's paycheck in Step 2's lead, and "has been paying since". Then the full suite, a push and a pull request. Result: all 26 done in 26 commits, none reverted or skipped. `verify.mjs` went from 542 to 548.

19. "Stay and Leave names", November 20. Display-only rename on a new branch from `main`: never commit to `main`, never merge, no engine change, the inlined engine byte for byte `calc.js`, small commits with both test commands after each, and a pull request titled "Stay and Leave names", not merged. The five items are under "Where I Stopped".

## What The Team Changed

- Wrote the 26 items of the copy pass, pass 3 of 3, most of them word for word, and told me the team is now Noah Emery and Noah Crider.

- Read pass 2b and wrote the rework of November 19: the total through 85 as the measure, the headline and its two lines, the two boxes with their five kinds of line and the rule of three, See Every Number and its total row, the picker that does not move the stop age, "Paid since 55." and the shape of the shorter lead, most of it word for word.
- Merged the break-even pull request into `main` (`c4aca87`). Then wrote pass 2b: the problem with comparing at two ages, the rule for the shared age, the picker and its line, the "since" lines, the span labels, the line for equal savings-only amounts, and where else the shared age was to go.
- Merged `feedback/high-pass` into `main` (`2ada141`). Wrote the break-even comparison of November 19: the box and its range, the three rules for where it starts, the three sentences, the link, the columns, the six rows and the caption, most of it word for word. Partway through they asked for each change of order to be named when there is more than one, with the full-pension reason, and wrote the sentence to follow. After reading the first version they replaced the starting rule (the age just before the lead switch nearest the ruler, and 5% in place of $50) and the sentence's form (every range in age order), again with the sentence to follow.
- Replaced `calc.js` and `test.js` with the final average salary fix. The tests went from 102 to 104 checks.
- Put the project under git with a GitHub remote. The first commit holds the first build and the engine fix.
- Added `CLAUDE.md` with the hard rules, the engine rules, the new wiring numbers, the tone rules and the working steps.
- Added a Stop hook that runs `node test.js`, two reviewer agents and a `.gitignore` (`.claude/` and `.gitignore`).
- Decided the nine fixes of November 13 and wrote four of them word for word: the engine edit and its test lines, the Plan B line, the service note and the three lines under What The Page Simplifies.
- Chose the order of the first screen (ruler above the cards), and wrote the three sentences of Step 2's lead for follow-up B and the Roll It Over paragraph for follow-up C word for word.
- Wrote the nine items of the high pass from a reviewer's notes, most of them word for word: the lines on the two cards, Step 2's lead, the plan card sentence, the three hints, the returning-to-teaching sentences with their source, the simplification line, the inflation row's label, and Plan B's new name.
- Answered the eight open points from Step 4 (listed under "The Team Decided") and wrote four things word for word for Step 5: the browser tab title, the About line about automated checks, the ruler's hint and the strip caption.

## What I Built

- **The top of the page (Step 4):** a slim bar with the for-education line and Open, Save, New, Rules And Sources and About; a composition notebook cover with the name on its label; and the first page beside it, with Step 1's result as one big number and a yellow ruler that sets the age you stop teaching.
- **Step 1, What You Have Earned:** the Social Security comparison, account type card, a bar chart of the pension at each retirement age (pick the age on the chart, with the buttons, or in the table view), how the pension is figured, full and early retirement rules, service milestones, and a line chart of the 1.5% yearly increase against inflation.
- **Step 2, If Your Plans Change:** since November 19 it opens with staying beside leaving at one stop age, a what-if with its own age box that starts at the break-even age and a picker for the age Social Security starts. One sentence says which path brings in more through 85 and by how much, two boxes list what each path gives, and the full table is one tap away under See Every Number, where every row sets the two paths side by side at one age. Then Plan A beside Plan B with coverage bars, a heads-up when one more year crosses a milestone, the three TRS account choices (leave it, roll it over, cash), Social Security credits and claim ages, spousal benefit, and work after teaching.
- **Step 3, Cover The Rest:** income at each age checked against income wanted, three ways to cover it side by side (save more, teach longer, work after teaching), and a printable to-do list.
- **Around the steps:** a summary strip that stays visible, Save (also Ctrl+S and Cmd+S), Open and New, an example line with Clear Example and These Are Mine, Rules And Sources with the ten links, About with the MIT text, and print styles.
- **The example lives in one constant,** `EXAMPLE`, at the top of the page script, with the Built For line in `BUILT_FOR` right under it. The printed example sentence is written from `EXAMPLE`. `BUILT_FOR` is plain text, so change the two together.

## Choices I Made

- **The total (Rework):** twelve months at each age from the stop age through 85, added up, in today's dollars. 85 is counted. The page shows it to the nearest $100, as it shows other large amounts. The sentence's amount is the difference between the two totals as shown, so a reader can subtract the row and get the sentence. "About the same" is measured on those shown totals, and exactly 5% counts as the same.
- **What the total leaves out (Rework):** income before the stop age. Pay is not in it. Nor is a Leave pension that starts at 60 while the new job runs to 65: the total starts at 65. The team's rule is "from the stop age", so I kept to it. The pay line in the boxes is where pay shows.
- **The smaller line (Rework):** the team gave the one-range form. For more ranges I wrote: the first as "Staying is ahead at stop ages 34 to 36.", then one short sentence for each change, "From 37, leaving is ahead." A single age in the middle reads "At 49, the two are about the same." I spelled out "leaving is ahead" each time, because "leaving at 37 to 44" reads as leaving teaching at those ages.
- **The row the sentence is about (Rework):** the heavier rule and the larger amounts moved from the same-age row to the total row, since the sentence is now about the totals.
- **"Income starts sooner" (Rework):** the first age a path pays anything at all, savings included, because the table shows savings as income from the stop age. So with savings on both paths this line does not appear, and the stretch line carries the difference ("$3,529 a month from 55 to 60, against $187"). With no savings it reads "Income 5 years sooner, from 55". It is left out when one path pays nothing through 85.
- **The stretch lines (Rework):** one for each row of the years before, so a path can have two. Each gives both amounts at the age the stretch starts, as its row does.
- **The pay line (Rework):** new-job pay against teaching pay over the years the two paths differ, from the year Plan B leaves to the stop age. When raises keep pace with prices teaching pay is one figure. When they do not, the line uses the average of those years and ends ", on average".
- **Three lines to a box (Rework):** the first three in the team's order. So with two stretch lines and the line at the shared age, the line at 85 and the pay line do not show for that path.
- **The boxes (Rework):** a hairline box inside the card, the heading in the page's serif, each line in plain type. No color, tick, badge or bold figure marks either box as the better one. The first figure of each line was in semibold until the teacher review, which pointed out that a whole amount in bold in one box weighs more than a difference in bold in the other. On a laptop they are the same height whatever they hold.
- **See Every Number (Rework):** styled like Table View, a little larger and 48px tall. It stays open once opened while the box and the picker move. The Table View is inside it.
- **Printing the table (Rework):** two ways, so it is on paper in any browser. The page opens the disclosure before printing and closes it after, as it does for the table views. A print rule also shows a closed box's contents where the browser lets a style sheet do that.
- **The pension line (Rework):** "The pension reads lower at later ages because it rises 1.5% a year while prices rise 2.5% a year, the Yearly Inflation in Your Numbers." The 1.5% is the engine's own figure. It said "prices here" until the teacher review. With inflation under 1.5% it reads "higher", and at 1.5% "the same at every age". It is left out when neither path has a pension at that stop age. It is in the Table View's caption too.
- **The picker and the box (Rework):** picking a Social Security age pins the stop age shown, as if it had been typed. "Back to break-even" then goes to the age the page would open on for that Social Security age.
- **The line beside the box (Rework, from the teacher review):** "Opens on 47, the last stop age where the two are about the same. Any age from 34 to 70." When the opening age is not in a close stretch: "the last stop age before leaving is ahead". While the box is on another age and the lead switches somewhere, it reads "Break-even is 47, ...", so it names the age the link goes to and does not say the page opened somewhere it did not. With no switch it is as before: "Opens on 55, the age on the ruler."
- **"Paid since" (Rework):** a start before the age of the card's amount reads "Paid since 55." A start at that age still reads "Starts at 67.", since nothing is being set beside a later age. With two start ages the first is named: "Pension paid since 60, the rest from 67."
- **Step 2's lead (Rework):** the team's example, word for word for the example. For other plans: "leaving now" when Plan B leaves this year, "Leaving pays from 60." when the Leave plan's income starts together, and "If you stay, the pension starts at 55 and the rest at 62." when the Stay plan's does not. With three start ages each is named. The parts of each total and the pension's starting amount are no longer in the lead. They are on the plan cards under it.
- **What the screen reader hears (Rework):** moving the box or the picker announces the age Social Security starts and the sentence.
- **The reason in the same-age label (Same-Age):** the team's two examples. I added "when work stops" for a stop age at which every check has already started, and "when the pension and Social Security start" when both begin at that age.
- **A step that is one path's alone (Same-Age):** stopping at 55, the stay pension starts at once and the leave pension at 60. A label reading "until the pension starts at 60" would be untrue of the Stay column, so it reads "until the Leave pension starts at 60". It read "…if you leave" until the teacher review. The path is named only when a pension starts on one path while the other path's pension is already running. Social Security is never given a path: it starts at the picker's age on any path that has it.
- **The amount in a years-before row (Same-Age):** each column at the age the span starts, in today's dollars. A pension buys a little less each year after that, and the next row shows it.
- **The line for equal savings (Same-Age):** the team's words, under the row's label, where it is true of both columns. It shows only when both columns are savings only and the same to the dollar. It ends with whatever comes next: "until the pension starts at 60" or "until Social Security starts at 67".
- **The "since" lines (Same-Age):** pension and Social Security only, as in the team's examples. Savings start when work stops, which the column head already says. The lines the last pass added under "right after you stop" ("The pension starts at 60 and Social Security at 67.") are gone, because the rows now say it.
- **The picker (Same-Age):** the page's own segmented control, 44px tall. The choices are 62, 67 and 70, as asked. Your Numbers allows any age from 62 to 70, so when it holds 65 the picker offers 62, 65, 67 and 70, or it could not start on the age in Your Numbers. While the picker is off that age, its line adds "Your Numbers has 67." Picking that age again goes back to following Your Numbers. Open, New and Show The Example drop the choice.
- **The caption (Same-Age):** "Social Security starts at 67, the age in Your Numbers." while the picker follows Your Numbers, and "Social Security starts at 62 here." with ", with Social Security at 67." after the plans sentence while it does not. When neither path has Social Security at the stop age it says "No Social Security is owed on either path at this stop age."
- **A typed stop age and the picker (Same-Age):** moving the picker works the starting age out again. A stop age the reader typed is kept, and "Back to break-even" then goes to the new starting age. The rework changed this: the picker no longer moves the box at all. See "The picker and the box" above.
- **The first-screen cards (Same-Age):** "Starts at 55." when every check starts together, as the team wrote. When one check starts first, as the Leave pension does at 60, the line names it and its age: "Pension from 60, the rest from 67." With three different ages each is named. It read "All of it starts at 67." until the teacher review, which pointed out that those words say the opposite. The age is where the checks start, not the plan's last stop age, so a plan with a pension from 60 and nothing after it reads "Starts at 60." The pension lines follow the rule they already had: the pension as it is worth at the card's age, then what it starts at. That gives the Stay card two pension lines where it had one. With no whole Leave plan there is nothing to set beside, so the Stay card keeps its own age and reads as before. Since the rework a start before the card's age reads "Paid since 55." and "Pension paid since 60, the rest from 67."
- **Step 2's lead (Same-Age):** the team asked for both totals at one age, then when each income starts. I kept their two total sentences with "at age 67" in each, their parts sentence and their last sentence about the pension. The two new sentences are mine: "If you stay, the income starts at 55, at about $3,529 a month. If you leave, Social Security and savings start at 67." A plan whose income starts together, before the shared age, also says what it starts at, so the $3,529 on the summary strip is still in the lead. When the Leave pension comes first, the team's last sentence already says so, so mine names what starts after it. Any other plan whose checks start at different ages names each: "the pension starts at 55, and savings at 62". With no Leave plan, or an unfinished one, the lead is as it was. The rework replaced this lead with a shorter one. See "Step 2's lead (Rework)" above.
- **Parts that add up (Same-Age):** the same rule as before, on more rows. Savings takes the dollar of rounding, so it reads $131 in some rows and $132 in others.
- **Where the comparison sits and what it is called (Break-Even):** the first thing in Step 2's body, above "Plan A Beside Plan B". On a phone that is under Your Numbers, as every step's body is. The title is mine: "Stay Or Leave, Stopping Work At The Same Age". The line under it is mine too: "What each path brings in when work stops at the same age. This is a what-if. It does not change your plans or the file you save."
- **Where the box starts (Break-Even):** the team's rule. My choices inside it: "nearest the ruler" is measured from the age the box would start at, and on a tie the later switch wins. A stretch where the two are about the same has no leader, so a switch can run across it: leaving, about the same at 49, staying at 50 is one switch, and the box starts at 49. A close stretch at the very start is not a switch when a path first brings in more after it. Nor is a close stretch after which the same path brings in more again. With no switch the box follows the ruler until an age is typed, and a ruler age outside the range starts it at the nearest end.
- **"About the same" (Break-Even):** the team's rule, within 5% of the larger amount. I measure it on the whole dollars the table shows, and exactly 5% counts as the same. Since the rework it is measured on the two totals through 85.
- **The sentence (Break-Even):** the team's form, every range in age order. Words for the shapes their example does not cover: one age reads "Stop at 32 and staying brings in more." A close stretch of several ages reads "Between 48 and 49 the two are about the same". After a close stretch the next range joins the same sentence: ", and from 45 staying moves ahead." or, when the same path carries on, ", and from 52 staying brings in more again." One path all the way reads "Staying brings in more at every stop age from 34 to 70.", the team's earlier sentence. "At" and "with a full pension" are used only when staying moves ahead at the first age with a full pension. Any other switch is "From {age}". The earlier forms ("Stopping around 49, the two plans bring in about the same", "Stop earlier" and "Stop later", "Between 36 and 37") are gone, since the new form covers what they said. The rework replaced this sentence with the headline for the age in the box and the smaller line on where the lead changes.
- **The link back (Break-Even):** "Back to break-even" while the lead switches somewhere. With no switch it reads "Back to 55", with the age, because there is no break-even to go back to.
- **Staying means no work after teaching (Break-Even):** the Stay column runs Plan A with its work after teaching set to none, so both columns stop work in the same year. Plan A's own card below still shows that work.
- **The account choice reaches the Stay column (Break-Even):** the engine applies Leave It, Roll It Over or Take It As Cash to any plan that stops teaching before a pension can start. So with cash chosen, staying until 45 shows no pension, and the cell says "The account is taken as cash, so no pension is drawn." That is the engine's rule, used as it is.
- **The box (Break-Even):** the page's own age stepper. The table follows a whole age in range as it is typed. Anything else waits, and on leaving the box it goes back to the age shown, with "Enter a whole number from 34 to 70." A typed age equal to the starting age goes back to following it. The what-if is dropped by Open, New and Show The Example, and when a new leaving date puts it outside the range.
- **What starts later (Break-Even, from the teacher review):** under "Each month right after you stop", a cell whose pension or Social Security has not started says when it does. A cell where everything has started says nothing more.
- **Why the box starts there (Break-Even, from the teacher review):** the line beside the box gives the starting age and the reason before the range: "the year before staying moves ahead", "the age on the ruler" or "the age nearest the ruler". Since pass 2b it begins "Opens on 49", not "Starts at 49", so it is not read as income starting. It stays the same while the box is moved, so "Back to break-even" has something to point at. Since the rework the reason is "the last stop age where the two are about the same" or "the last stop age before leaving is ahead".
- **Rows (Break-Even):** "Pay until then" is teaching pay in today's dollars, as one figure when raises keep pace with prices and as "$52,000 to $60,200 a year" when they do not (3.5% raises against 2.5% inflation, stopping at 46), then the new pay. The target row adds "80% of $52,000 a year", because the two columns have different targets. A total of $0 says "No check has started yet." The row the sentence is about has larger amounts and an ink rule above and below. No amount is marked as the better one.
- **Parts that add up (Break-Even):** the same rule as Step 2's lead. Savings takes the difference, so it can read $132 in one row and $131 in the next.
- **The caption (Break-Even):** the team's words. The age in "Social Security starts at 67" is the claim age in Your Numbers, and that sentence is left out when neither column has Social Security.
- **What it needs (Break-Even):** one line in a slim card, with the comparison hidden. Five cases: Step 1 not filled in, no leaving date, no new-job pay, $0 entered for new work, and a leaving age of 70 or more. The $0 case is mine: with no new job there is nothing to set beside staying.
- **Left to plan for (Break-Even):** the table gives the target beside the totals, as asked, and no "left to plan for" amounts of its own. The plan cards under it still do.
- **Screen readers (Break-Even):** the grid carries table roles, so it reads as a table at every width. The Table View under it is a plain table with each cell as one line of words. Moving the box announces the two amounts. Since the rework, moving the box announces the sentence.
- **CI fonts (Break-Even):** see "Still Not Checked After The Break-Even Pass". I pinned fonts with the Windows widths and did not change the page or a check.
- **Nine engine checks in `test.js` (Break-Even):** the team wrote the earlier ones. These only hold that each plan's stop age is a plain input.
- **The two cards (High Pass):** the team wrote the lines. My choices: they sat between the sentence and the ruler at first and, since follow-up A, under the ruler, 10px clear of the marker's age tab, in a hairline box on the paper with the amount in the page's serif at 24px. On a phone the amount takes its own line so "a month from 67" stays whole. Each card carries its own Example tag. They print with the plan and the link does not. Lines the request did not cover: with no leaving date the Leave card is titled "If You Leave" and reads "Not set yet. Add when you might leave teaching in Step 2 to see it beside staying."; with 0 entered for new work Social Security is "from your other work" or left out; a plan that draws no pension says why with the plan card's own sentence ("A pension starts at 5 years of service credit."); a Stay pension that waits adds "from 60". The one-more-year line needs a pension to name, so it is left out when a year later there is still none. Step 2's heads-up and this line now share one test in the code.
- **Step 2's lead (High Pass, then follow-up B):** the team's sentence. For plans it does not cover I kept its order: the total, the parts, then the sentence about the TRS account that the page already had. A part that is $0 is not named (the team said so for savings; Social Security and the pension follow the same rule). With one source there is no parts sentence, because it would only repeat the total. When the pension starts at the same age as the total it reads "a pension of about $351" and the last sentence is left out, since there is no second figure to explain. An unfinished Plan B has no total, so its lead is as it was. It says "by age 67" when the checks start later than the leaving age and "from age" when they start at once. Only the total is in bold. Since the rework the lead no longer lists the parts. The plan cards do.
- **Parts that add up (follow-up B):** three amounts rounded one by one can come to a dollar more or less than their rounded total. One test plan read "$379 a month... a pension of about $351 and $27 from savings". So in the lead the pension and Social Security keep the figures the page shows everywhere else, and savings is the total less those two. Savings can then be $1 away from the bar under the plan card, which still rounds it by itself. With no savings, Social Security takes the difference. A check adds the parts up for the example and ten other plans.
- **The cards (follow-up B):** a card that totals at a later age than its pension starts gives the pension as it is worth at that age ("Pension $328 a month by then") and then a line with what it starts at. When the two ages are the same the card keeps one line ("Pension $3,342 a month."). The Stay card follows the same rule. "Staying to 34 makes the pension $466." is a starting amount, to be read against the $351 in the line above it.
- **The plan card sentence (High Pass):** the team's sentence goes on the last age checked, which is 85 unless every check starts later than that. Earlier ages use it without "which is 80% of the pay", so a card says where the target comes from once. A covered age ends ", so all of it is covered." The pay is "new" when the new job pays more than teaching did, since that is the pay the engine takes the target from, and "teaching" otherwise. Step 3's rows use the same sentences. Its chart is now "Income Against Your Target".
- **Finished school years (High Pass):** school years run July through June. The line counts the months from the start to the end of last June and rounds to whole years, so an August 2019 start reads 7 in November 2026 and a January start counts its half year as one. It says "an" before April, August and October. It sits under the row that holds the box, full width, because the box's own column is too narrow for it. The Leave Teaching In hint keeps its second sentence, reworded so it does not point back at the new first one: "Your number puts you at age 33, with 10 years of service credit."
- **Returning to teaching (High Pass):** I read the statute before putting a review date on the page. The "years stay" sentence is a second paragraph inside the Leave It In TRS card and shows only with 5 years or more at leaving. The new-member sentence is inside Take It As Cash, and since follow-up C Roll It Over has its own. Rules And Sources has its own Returning To Teaching section after Leaving, with the link and the date on one line under it, and the link is in Sources too (11 links now). The under-5 line moved there from Leaving. The to-do item shows when Plan B is the plan shown and it does not start a pension right away.
- **The inflation row (High Pass):** the team's label. The amount is the multiplier share of the final average salary, less the pension, each rounded as the card shows it, so the rows add up to the dollar. A line under it shows the sum: "34% of $48,317 is $16,428 a year. Less this, the pension is $10,025 a year in today's dollars." The sign is a true minus sign. With 0% inflation there is no row.
- **Ending the example (High Pass):** a box ends the example when its value changes, typed or picked from a list. The ruler, the age buttons on the chart, the plan buttons and the account choice do not. The page then says "These numbers are now yours. Save keeps them in a file.", the same words as These Are Mine.
- **Plan B's name at 320 wide (High Pass):** the longer name ran 6px past its box in Step 3, so under 360 wide those two buttons have 8px of padding in place of 12px.
- **Headline and sentences:** as shown in the preview. Headings, labels and buttons use Title Case as in the brief; sentences use sentence case.
- **Teach Longer:** measured against the largest amount left at any age checked (age 85 in the example), not only `primary.gap`, which is already 0 at 55 in the example. Save More and Work After Teaching use the same number.
- **Summary strip:** shows the three sources at the age every check is running, and Left To Plan For at the age where it is largest, with the other ages beside it.
- **Social Security comparison:** the page says the pension is "more than" Social Security only when that holds at 67 and still holds at 85.
- **Page colors (Step 4):** the mock's. Ink `#14171a`, paper `#ffffff`, desk gray `#e9ece8`, rule lines `#d3d8d2`, gray text `#56605a`, ruler yellow `#f2c649`. Primary buttons are ink. Links are ink and underlined. The focus ring is the mock's 3px blue. I added one gray the mock does not have, `#6b746e`, for the edges of boxes you type in, because the mock's rule line is too faint to mark a field. Before Step 4 the page was off-white, near-black and deep green from the taste skill.
- **Chart colors (Step 4):** the team's. Pension `#1f7a4d`, Social Security `#2f6db5`, savings `#b98300`, in every chart, legend, swatch and bar. The colorblind check is the validator from the dataviz skill, run on all three pairs: lightness, chroma, separation under red-green color blindness (worst pair 10.1, target 8), normal vision (18.2, floor 15) and 3:1 against white all pass, so no value was adjusted. The script also prints a blue-yellow (tritan) figure of 4.0 for green against blue and does not fail on it; that form is rare, and every amount is also in words and in a table view. Lighter tints are my own: `#9ac3af` for the bars not picked, `#d3e1f1` for the empty part of the credits bar. Print and high contrast mode swap in stripes: Social Security `#1d4a80` on `#cfdff1`, savings `#6e4e00` on `#f3e2b3`, leaning opposite ways. Before Step 4 the three were blue, orange and teal.
- **Left To Plan For:** a hatched gray outline. The heads-up style appears only on milestone heads-ups and refund notes. Input errors are in black, not red.
- **Heads-up style (Step 5):** the team set the parts: a 3px ink left border, a pale gray background, a small warning icon and a bold lead-in. My choices inside that: the gray is `#f4f6f3`, lighter than the desk and darker than paper, because a heads-up sits on the desk in Steps 1 and 2 and on a white card in the TRS account box, and one fill had to show on both. A hairline in the page's rule color closes the other three sides, so the box still has a shape on the desk. The sign is a 20px outline triangle drawn in the text color, so it follows high contrast mode. The three refund titles now open with "Heads-Up:" ("Heads-Up: A Refund Cannot Be Undone"), to match the milestone one, which already did. Ordinary notes are a plain gray box or gray text with no edge, no sign and no bold line. Contrast: ink on the fill is 16.5 to 1.
- **The name (Step 5):** the team's rule. I left "Full Credit KY" in the three code comments that open the file, the engine and the page script. The engine's comment is part of `calc.js`, which is frozen, and nobody using the page reads the other two.
- **Fonts:** system fonts only, so nothing is downloaded and no font license applies. Since Step 4 the name, headings, big numbers and summary amounts use the mock's serif stack, and the browser takes the first one the device has: Century Schoolbook where it is installed, Palatino Linotype on a plain Windows laptop, Georgia after that. Everything else is the system sans.
- **Taste skill:** the installed version is 2.5.1, a kit for marketing sites. I used its spacing, type sizes, corner sizes, button timing and copy rules. I did not use its hero screen, photographs, web fonts, sentence-case rule, "nothing sticky" rule or its finish gate, because the brief's rules win. For the November 13 fixes I loaded it again and kept to its "one system" rule: every new piece reuses a style the page already had, and the only new style is the service note. I did not run its dealer or its gate.
- **Network block:** a Content-Security-Policy tag in the file stops the page from loading or sending anything. The ten source links still open when clicked.
- **Blank page:** New and Clear Example leave personal numbers empty and keep starting assumptions: 2.5% raises, 2.5% inflation, 6% yearly return, 80% income wanted, 4% withdrawal, claim at 67.
- **Yearly return at 6%:** the team's rule. I put the box with the yearly withdrawal under a second "Assumptions You Can Change" heading in Step 3, to match raises and inflation in Step 1, and shortened its hint to "Starts at 6%, an assumption you can change." The Save More table marks the row "(used here)" in place of "(your choice)", because a starting value is not a choice. An emptied box still reads "0% (none entered)".
- **Plan B unfinished:** the team's rule and line. My choices inside it: the line sits in the same quiet box style as the sentence under the pension chart, not in the amber caution style, because nothing here is irreversible. When there is no pension the card adds a "TRS account" row with the amount. The Social Security row counts credits from other work only. The Step 2 lead ends with a short note that Plan B is not finished. The rollover choice drops "it could pay about $X a month", because that depends on when work stops. The table view shows Plan A only. Emptying the pay while Plan B is picked sets the picked plan back to A in the saved numbers too.
- **Plan B with 0 entered:** a "New work: None" row with "This plan treats leaving at 33 as the end of paid work." It also shows when pay is entered but Until Age is not past the leaving age, because the engine counts no new work then either.
- **New Work Pays hint:** "Enter 0 if you would stop working."
- **The big number's sentence (Step 4):** one sentence, the first of the old result, from the same cases as before. A reduced pension keeps its sentence about the reduction there too. The Social Security comparison moved to the top of the Step 1 panel and starts "This pension is" in place of "That is", because it no longer follows the sentence it pointed back to. I measured it both ways: with the comparison beside the number, the ruler's marker ends 7px below the bottom of a 390 by 664 phone screen. On a 1366 by 650 laptop it would fit, with the step buttons ending 22px above the edge.
- **No pension, a waiting pension, a blank plan (Step 4):** under 5 years the number is dropped and the sentence stays. A pension that waits shows its amount with "a month, from age 60" and the line "Leaving for other work? Step 2 adds your new job and its Social Security." A blank plan shows "Add your numbers to see what your teaching years have earned." in the number's place, what the page still needs under it, and no ruler.
- **The ruler's range (Step 4):** from the teacher's age now to the last age on the Step 1 chart, which is 67 unless a later age is picked. The chart starts just before the first pension age, so the ruler reaches further left than the chart does until an earlier age is picked; then the chart grows to meet it.
- **The ruler's milestones (Step 4):** from the list Step 1 already shows. One counts when its sentence speaks of the multiplier, the career factor or a pension with no reduction. A full pension is picked first, then the others in order, up to three, and one within two years of a flag already picked is left out (26 years beside 27). Each stands at the age that many years are reached. ", full pension" is added only where that age is the first with no reduction. A screen reader hears the list as one sentence.
- **Fitting the flags (Step 5):** the flag that opens a full pension is placed first and always keeps its reason. Its words sit centred on its mark where there is room. Where there is not, they hang to the right of the mark or to the left, whichever lets more of the other flags show, and they stop at the end of the ruler. The others take the room that is left, centred or hung to one side, with 8px between any two. One that would still touch is left out. A flag's mark never leaves its age. For the example this shows all three flags from 320 to 1366 wide.
- **The marker's tab (Step 5):** 19px tall, as wide as the marker (30px with a mouse, 44px on a touch screen), 13px bold white on ink, with the bottom corners rounded like the marker's. It hangs 7px below the ruler's lower edge, where the marker's foot ends, so nothing on the ruler is under it. It is placed from the slider's own value, not from the page's redraw, so it does not trail the marker. Screen readers do not hear it, because the slider already says the age. The ruler's block is 20px taller for it.
- **Room on a phone (Step 5):** the longer hint wraps to two lines at 390 wide. To keep everything through the ruler and its tab on a 390 by 664 screen, the cover's padding went from 20px to 17px and the space above the hint from 10px to 6px. After the flag words moved up 4px to clear the focus ring, 9px are left, and 47px on a 1366 by 650 laptop.
- **High contrast mode (Step 5):** the ruler is the one thing that keeps its own colors, because yellow with dark ticks already reads on white and on black. Everything else that was drawn in ink follows the system: flag words, chart words and axes, the marker's edge and tab. What is picked (plan, step, age, the pressed button) uses the system's highlight pair, since the ink fill that marked it is removed by the mode. The pick lists use the browser's own arrow there. Chart grid lines use the system's gray at 45%.
- **Step 3's cards between 1080 and 1239 wide (Step 5):** stacked, as on a phone. Three across from 860 to 1079 and from 1240 up.
- **Foot of a step (Step 5):** the button that has nowhere to go is hidden, not kept as an empty half. On a laptop Next stays on the right.
- **The license text (Step 5):** each paragraph is one line in the file and wraps on screen. The words are the MIT License unchanged.
- **The ruler for hands and keys (Step 4):** a real slider, so arrow keys, Home and End work as the browser provides. It says "Stop teaching at 55, $3,342 a month". The marker is 30px wide with a mouse and 44px on a touch screen. The focus ring is a white gap and 3px of blue round the marker.
- **The summary strip (Step 4):** a bar the width of the page in the desk color holds it, so nothing shows beside it while it rests at the top of the window. The caption row carries Plan A and Plan B on the right.
- **The strip's caption (Step 5):** the team's words. A blank plan has no age, so it reads "Monthly income, in today's dollars". On a phone "in" still drops out. From 390 wide the caption is one line. Narrower, it breaks after the comma and "today's dollars" stays together.
- **Step buttons (Step 4):** one row under the strip on a laptop, three stacked rows on a phone, as in the mock. They no longer move into each step. Picking Step 2 or 3 from the top of the page scrolls down until the strip is at the top of the window, because those steps start below the first screen. Picking Step 1 from the top does not scroll.
- **Example line and status (Step 4):** "Example numbers, not yours." with the two buttons, on the first page. The longer sentence about the made-up teacher prints with the plan. The line that says what Save, Open and New just did sits in the same place.
- **More (Step 4):** a small menu under the button. Escape or a tap elsewhere shuts it, and focus goes back to More when a dialog opened from it closes.
- **Width (Step 4):** the page is 1220px wide at most with 20px at the sides, 12px on a phone, as in the mock. Before it was 1280px with wider margins.
- **Lead sentences (Step 4):** 21px on a laptop and 17.5px on a phone, down from 27px and 21px, so they do not outweigh the sentence beside the big number. Corners are 10px on cards and 6px on fields, from the mock.
- **Printing (Step 4):** no marbled texture, spine, ruler or buttons. The label prints as a plain bordered box, then the example line, the number and its sentence.
- **First screen (Step 3, replaced in Step 4):** the team set the goal and I chose how to meet it. The summary strip sits right under the headline, above the steps. The step buttons live inside the step being shown: above the result from 640px wide, after it on a phone. The example banner sits with Your Numbers. The headline went from 51px to 40px on a laptop and 32px to 28px on a phone, and the step title from 39px to 30px and 28px to 24px. The lede is the who-it-is-for line alone. The top notice is one line: the full sentence from 1280px wide, "For education only. Not advice." below that. The full text is unchanged in the footer, in About and in print. Body text, buttons and inputs keep their sizes.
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
- `.github/workflows/tests.yml`: runs both test commands and the screenshots on GitHub, on every pull request and every push to a `feedback/**` branch, and uploads the `screenshots` folder as an artifact.
- `checks/fonts.sh`, `checks/fonts.conf`: Linux only. The script fetches Selawik (the widths of Segoe UI) and P052 (the widths of Palatino Linotype), each checked against a SHA-256, into your own fonts folder. The conf file points the page's first Windows font names at them. Use `bash checks/fonts.sh`, then `FONTCONFIG_FILE=$PWD/checks/fonts.conf node checks/verify.mjs`. Windows and macOS do not need either.
- `checks/shots.mjs`: `node checks/shots.mjs` writes the first screen and each step at 1280 and 390 wide, a close-up of the comparison at both, the same close-up with See Every Number open, and the printed plan as a PDF, into `screenshots/`.
- `checks/verify.mjs`: the browser checks: save and open, New, Clear Example, These Are Mine, Show The Example, the "not saved yet" question, other teachers against `calc.js`, an unfinished Plan B, the service note, a typed 0% return, a blank page, sideways scroll and overlapping chart words at 320 and 390, the first screen at 1366 by 650 and 390 by 664, More on a phone, the ruler and the chart in step both ways, the marker's tab, the flags, the strip and Step 3's three cards at eight widths, the heads-up style, dark high contrast mode, the buttons at the foot of a step, the license text, the name, and Ctrl+S. Since the high pass: the Stay and Leave cards against `calc.js` (the example, the ruler, with and without a milestone, no pay yet, under 5 years, no new work, no leaving date, a blank plan, five widths), Step 2's lead, the plan card sentences, the finished-years line, the returning-to-teaching sentences and their source, the inflation row, what ends the example and what does not, and Plan B's name (since November 20, the Stay Teaching and Leave Teaching names, with no "Plan A" or "Plan B" left anywhere on the page, and section 21: a file saved before the rename still opens). Since pass 2b the cards and the lead are checked against lines built from `calc.js` for every plan the checks load. Since the break-even pass, section 20 (now the same-age comparison): the same-age row at 62, 67 and 70, the rows for the years before at four stop ages, a plan with no Social Security on either path, and the picker kept out of the saved file; also where the box starts for the example, for one switch, two switches with the ruler near each, no switch either way, a close stretch that is not a switch, and the teacher reviewer's plan; the 5% line; the sentence in each case; every cell against `calc.js`; parts that add up at the same age; the range limits; the what-if kept out of the saved file and off the rest of the page; the hidden states; 320 and 390 wide; the table view; print; and the inlined engine against `calc.js` byte for byte. Since the rework of November 19: the totals against the sum of the yearly figures, the sentence and the smaller line in each case, the two boxes word for word and against the table on the page, the empty box, the cap of three, the picker leaving the stop age alone, See Every Number closed, open and in print, the pension line, "Paid since" on the cards and the shorter lead with its totals matched to the same-age row. At the end it counts its own checks and `test.js`'s, because About states both numbers. Run `node checks/verify.mjs` from the project folder. It takes about a minute.
- `checks/saved-before-rename.json`: a plan saved by the page before the Stay and Leave names, opened by section 21 of `verify.mjs`. Not part of the entry.
- `design/`: the team's mock of the first screen and its two screenshots. Not part of the entry.
- `CLAUDE.md`, `.claude/`: the team's instructions, test hook and reviewer agents.
- `screenshots/`: where screenshots go. Git ignores it. `checks/shots.mjs` fills it, and each CI run keeps its own copy as an artifact for 30 days. The high pass left `highpass-first-desktop.png`, `highpass-first-phone.png`, each step whole at 1280 and 390 wide (`highpass-step1-desktop.png` and so on) and `highpass-plan.pdf`.
- `BUILD-NOTES.md`: this file.
