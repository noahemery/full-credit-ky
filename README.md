# Full Credit

Kentucky public school teachers earn a pension, and most don't earn Social Security for those years. Full Credit shows a teacher what the pension is worth, what changes if they leave, and how to cover the rest.

**Won the Savings and Investment category of the 2026 Kentucky PFM Challenge.** Built by Noah Emery and Noah Crider.

![The first screen, with example numbers. A notebook cover sits beside a pension of $3,342 a month, a ruler to pick the age you stop teaching, and cards for staying until 55 and leaving at 33.](docs/first-screen.png)

## Try It

1. Download [`full-credit-ky.html`](https://raw.githubusercontent.com/noahemery/full-credit-ky/main/full-credit-ky.html). Right-click the link and choose Save Link As.
2. Double-click the file.

It opens with an example teacher, so you can look around before entering your own numbers. There is nothing to install, and it works with no internet connection.

## What It Does

- **What You Have Earned:** drag a ruler to the age you stop teaching and watch the pension change.
- **If Your Plans Change:** compare staying with leaving for another job, side by side.
- **Cover The Rest:** see what is left to plan for, and what saving more, teaching longer, or working after teaching would do.

![The comparison of staying and leaving. For the example teacher, if work stops at 47, the two paths bring in about the same through age 85.](docs/comparison.png)

## Decisions Behind It

- **One file, no network.** Salary and retirement numbers are private, so the page never sends anything. There is no server, no account, and no outside code. Work is saved to a file on the teacher's own computer.
- **The math is separate from the page.** `calc.js` holds every pension and Social Security rule and never touches the page. That lets the tests check it alone, and one more check makes sure the copy inside the page matches it exactly.
- **It describes and never judges.** Staying and leaving are both shown as workable plans. Warnings are only for choices that can't be undone, such as cashing out a refund.
- **Rules have sources.** The Rules And Sources dialog lists each rule with links to TRS, Social Security, and the IRS. They were last reviewed in November 2026.

## How It Is Checked

```bash
node test.js             # the math
node checks/verify.mjs   # the page, in a real browser (Node 22 and Chrome)
```

The first runs 123 checks on the math. The second opens the page in Chrome and checks what a teacher would see: the numbers on screen, saving and reopening, bad files being refused, phone and laptop layouts, and that no network request is made. GitHub Actions runs both on every pull request.

## Files

| Path | Contents |
|---|---|
| `full-credit-ky.html` | The whole app |
| `calc.js` | The pension and Social Security math |
| `test.js` | Checks on the math |
| `checks/` | Checks in the browser, and screenshots |
| `BUILD-NOTES.md` | What was asked for, built, and changed at each step |

Built with help from Claude by Anthropic.

## For Education Only

This is not financial advice, and it is not connected to TRS or the Social Security Administration. Check your own numbers with TRS before you decide anything.

[MIT License](LICENSE)
