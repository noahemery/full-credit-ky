# Full Credit KY

Kentucky PFM Challenge 2026 entry. One self-contained HTML file for Kentucky public school teachers in TRS. Team: Noah Emery, Noah Crider, Jackson Hall. Deadline Nov 20, 2026, 11:59 p.m. ET.

## Hard Rules (Competition Pass/Fail)
- Ship one file, `full-credit-ky.html`, that opens by double-click. Zero network requests: no CDN, web fonts, remote images or analytics.
- Save to file, reopen, warn before closing with unsaved changes, reject invalid files without touching current work.
- Line 1 is the copyright comment. MIT text in the About dialog. Credit every inlined library (MIT-compatible only).
- "For education only" disclaimer visible at top and bottom.
- Never ask for logins, never send data anywhere, no keys or secrets, never name a fund or security.

## The Engine
- `calc.js` is tested and frozen, and is inlined in the page between the ENGINE START and ENGINE END comments. Do not edit its math or rule constants. If a rule looks wrong, stop and tell me.
- `node test.js` must pass after every change. A Stop hook enforces this.
- Wiring check (example data, Plan A): pension about $3,342 a month, income wanted $3,467, savings $187, $0 left at 55, about $789 left at 85, about $505 more a month covers it.

## Tone
- Lead with what the teacher has earned. Describe, never judge. Staying, leaving and changing careers are all legitimate.
- Shortfalls are "left to plan for", shown next to what is covered. Never hide or shrink one.
- Warning styling only for irreversible things: cashing out a refund, leaving just before vesting or a multiplier step.
- Plain words, short sentences, no exclamation points. Headings in Title Case. No em dashes.
- Keep "gap", "short", "missing", "lose" and "gone" out of headings and labels.

## How To Work
- Small steps. After each step: run `node test.js`, open the page, screenshot desktop (1280) and phone (390), look at them, then commit.
- One commit per working change, with a message that says what changed and why. Never commit a broken build.
- Keep `BUILD-NOTES.md` current: what was asked, what you produced, what a human changed. Finalists must show this.
## Design
- For any visual or layout change, use the design-taste-frontend skill. The Hard Rules above win where they conflict. Skip it for testing and copy-only changes.
