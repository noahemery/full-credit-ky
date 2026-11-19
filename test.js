// Hand-worked checks for the calculation engine. Run: node test.js
const TG = require('./calc.js');
let pass = 0, fail = 0;
function eq(name, got, want, tol) {
  const ok = typeof want === 'number' ? Math.abs(got - want) <= (tol == null ? 1e-9 : tol) : got === want;
  if (ok) pass++; else { fail++; console.log('FAIL', name, 'got', got, 'want', want); }
}
const base = { nowYear: 2026, birthYear: 1996, entryYear: 2019, entryMonth: 8, service: 7, salary: 52000,
  raisePct: 0, inflPct: 0, retireAge: 50, acctBal: 0, suppBal: 0, pastYears: 0, pastPay: 0, sidePay: 0, spousePIA: 0,
  claimAge: 67, leaveIn: 3, acctChoice: 'leave', nextPayA: 0, workUntilA: 67, nextPayB: 62000, workUntilB: 67,
  fedBracket: 12, balance: 0, monthly: 0, returnPct: 0, targetPct: 80, drawPct: 4, plan: 'A' };
const S = (o) => Object.assign({}, base, o);

// Tier boundaries
eq('tier 2002-06', TG.tierOf(2002, 6), 1); eq('tier 2002-07', TG.tierOf(2002, 7), 2);
eq('tier 2008-06', TG.tierOf(2008, 6), 2); eq('tier 2008-07', TG.tierOf(2008, 7), 3);
eq('tier 2021-12', TG.tierOf(2021, 12), 3); eq('tier 2022-01', TG.tierOf(2022, 1), 4);

// Eligibility and early-retirement cuts
eq('t1 55/20 cut', TG.elig(1, 55, 20).cut, 0.25); eq('t1 58/26 cut', TG.elig(1, 58, 26).cut, 0.05);
eq('t1 54/20 no', TG.elig(1, 54, 20).ok, false); eq('t2 60/5 full', TG.elig(2, 60, 5).cut, 0);
eq('t3 55/9 no', TG.elig(3, 55, 9).ok, false); eq('t3 56/15 cut', TG.elig(3, 56, 15).cut, 0.24);
eq('t3 49/27 ok', TG.elig(3, 49, 27).ok, true); eq('t3 49/27 cut', TG.elig(3, 49, 27).cut, 0);
eq('t3 55/10 cut', TG.elig(3, 55, 10).cut, 0.30);
eq('t4 57/12 cut', TG.elig(4, 57, 12).cut, 0.18); eq('t4 58/29 cut', TG.elig(4, 58, 29).cut, 0.06);
eq('t4 57/30 full', TG.elig(4, 57, 30).cut, 0); eq('t4 57/30 ok', TG.elig(4, 57, 30).ok, true);
eq('t4 64/8 no', TG.elig(4, 64, 8).ok, false); eq('t4 65/5 ok', TG.elig(4, 65, 5).ok, true);
eq('t4 56/30 no', TG.elig(4, 56, 30).ok, false); eq('t4 60/10 full', TG.elig(4, 60, 10).cut, 0);

// Multipliers
eq('t3 10y', TG.mult(3, 60, 10).pct, 0.17); eq('t3 11y', TG.mult(3, 60, 11).pct, 0.22);
eq('t3 20y', TG.mult(3, 60, 20).pct, 0.40); eq('t3 21y', TG.mult(3, 60, 21).pct, 0.483);
eq('t3 26y', TG.mult(3, 60, 26).pct, 0.598); eq('t3 27y', TG.mult(3, 60, 27).pct, 0.675);
eq('t3 32y', TG.mult(3, 60, 32).pct, 0.81); eq('t2 9.5y', TG.mult(2, 60, 9.5).pct, 0.19);
eq('t2 10y', TG.mult(2, 60, 10).pct, 0.25); eq('t1 31y', TG.mult(1, 60, 31).pct, 0.78);
eq('t4 62/22', TG.mult(4, 62, 22).pct, 0.0203 * 22); eq('t4 65/30', TG.mult(4, 65, 30).pct, 0.72);
eq('t4 60/10', TG.mult(4, 60, 10).pct, 0.17); eq('t4 57/30', TG.mult(4, 57, 30).rate, 0.022);
eq('t4 64/25', TG.mult(4, 64, 25).rate, 0.0211); eq('t4 65/7', TG.mult(4, 65, 7).rate, 0.019);
eq('fas high3', TG.fasYears(3, 55, 27), 3); eq('fas high5 young', TG.fasYears(3, 50, 27), 5); eq('fas t4', TG.fasYears(4, 60, 30), 5);

// Pension with no raises and no inflation
let p = TG.pensionAt(S({}), 50);   // 27 years at 50: 67.5% of 52,000
eq('27y annual', p.annual, 35100); eq('27y monthly', p.monthly, 2925); eq('27y immediate', p.immediate, true);
p = TG.pensionAt(S({}), 33);       // 10 years, waits until 60, 17%
eq('10y deferred', p.deferred, true); eq('10y drawAge', p.drawAge, 60); eq('10y annual', p.annual, 8840);
p = TG.pensionAt(S({}), 34);       // 11 years, 22%
eq('11y annual', p.annual, 11440);
p = TG.pensionAt(S({}), 32);       // 9 years, vested, 15.3%
eq('9y annual', p.annual, 0.153 * 52000, 1e-6);
p = TG.pensionAt(S({ service: 1 }), 33);  // 4 years, not vested
eq('4y not vested', p.vested, false); eq('4y zero', p.monthly, 0);
// Inflation erodes a frozen pension: 2.5% raises and inflation, leave at 33, draw at 60
p = TG.pensionAt(S({ raisePct: 2.5, inflPct: 2.5 }), 33);
let fas = 0; for (let j = 0; j < 5; j++) fas += 52000 * Math.pow(1.025, 2 - j); fas /= 5;   // last salary earned is year 2
eq('frozen pension', p.annual, fas * 0.17 / Math.pow(1.025, 30), 1e-6);
// Final average salary uses salaries actually earned: leave in 1 year = average of years 0, -1, ... -4
p = TG.pensionAt(S({ raisePct: 2.5, birthYear: 1993, service: 26 }), 34);
fas = 0; for (let j = 0; j < 5; j++) fas += 52000 * Math.pow(1.025, -j); fas /= 5;
eq('fas uses earned years', p.annual, fas * TG.mult(3, 60, 27).pct, 1e-6);
eq('stop now uses last year salary', TG.lastYear(0), -1);
p = TG.pensionAt(S({ raisePct: 2.5, birthYear: 1966, entryYear: 1999, service: 27 }), 60);
fas = 0; for (let j = 0; j < 3; j++) fas += 52000 * Math.pow(1.025, -1 - j); fas /= 3;
eq('stop now pension', p.annual, fas * 0.675, 1e-6);
// TRS 4: hired 2023, born 2000, 3 years now; teach to 60 = 37 years, 2.20% at 60
p = TG.pensionAt(S({ birthYear: 2000, entryYear: 2023, service: 3 }), 60);
eq('t4 60/37', p.annual, 0.022 * 37 * 52000, 1e-6);
p = TG.pensionAt(S({ birthYear: 2000, entryYear: 2023, service: 3 }), 31);   // 8 years: waits to 65 at 1.90%
eq('t4 8y drawAge', p.drawAge, 65); eq('t4 8y annual', p.annual, 0.019 * 8 * 52000, 1e-6);

// Social Security
let ss = TG.ssCalc(Array(35).fill(60000), 67, 0);
eq('aime', ss.aime, 5000); eq('pia', ss.pia, 0.9 * 1286 + 0.32 * (5000 - 1286), 1e-9); eq('credits', ss.credits, 140);
eq('claim62', TG.ssCalc(Array(35).fill(60000), 62, 0).own, ss.pia * 0.70, 1e-9);
eq('claim70', TG.ssCalc(Array(35).fill(60000), 70, 0).own, ss.pia * 1.24, 1e-9);
eq('claim65', TG.ownFactor(65), 1 - 24 * 5 / 900, 1e-12);
ss = TG.ssCalc(Array(6).fill(9000), 67, 0);
eq('24 credits', ss.credits, 24); eq('not insured', ss.own, 0);
eq('spousal 67', TG.ssCalc([], 67, 2400).monthly, 1200); eq('spousal 62', TG.ssCalc([], 62, 2400).monthly, 780, 1e-9);
ss = TG.ssCalc(Array(10).fill(20000), 67, 2400);   // own PIA 428.57 (insured) tops up to 1200
eq('own+spousal', ss.monthly, 1200, 1e-9);
eq('wage base cap', TG.ssCalc(Array(35).fill(500000), 67, 0).aime, 184500 * 35 / 420, 1e-9);
eq('low pay credits', TG.ssCalc([4000], 67, 0).credits, 2);

// Whole plans
let e = TG.evalPlan(S({}), 'A');
eq('A pension', e.pensionMonthly, 2925); eq('A target', e.target, 0.8 * 52000 / 12, 1e-9);
eq('A gap', e.primary.gap, 0.8 * 52000 / 12 - 2925, 1e-9); eq('A ss', e.ss.monthly, 0);
eq('A missed ss > 0', e.ssMissed > 0, true);
e = TG.evalPlan(S({}), 'B');   // leave at 33 for $62,000 until 67: 34 covered years
eq('B mode', e.mode, 'deferred'); eq('B pension', e.pensionMonthly, 8840 / 12, 1e-9);
eq('B ss', e.ss.monthly, 0.9 * 1286 + 0.32 * (34 * 62000 / 420 - 1286), 1e-6);
eq('B target', e.target, 0.8 * 62000 / 12, 1e-9); eq('B allAge', e.allAge, 67);
e = TG.evalPlan(S({ acctChoice: 'rollover' }), 'B');
eq('B rollover no pension', e.pensionMonthly, 0);
eq('B rollover pot', e.pot, e.refundToday, 1e-6);   // 0% real return
e = TG.evalPlan(S({ acctChoice: 'cash' }), 'B');
eq('B cash lost', e.cashLost, e.refundToday * 0.22, 1e-6); eq('B cash pot', e.pot, 0);
e = TG.evalPlan(S({ service: 1, leaveIn: 2 }), 'B');   // 3 years: not vested, forced refund
eq('not vested forced', e.forced, true); eq('not vested mode', e.mode, 'rollover');
// Account estimate with no raises: 7 past years of 9.105% plus 2.5% interest
let a = TG.account(S({}), 0), want = 0;
for (let i = 1; i <= 7; i++) want += 0.09105 * 52000 * Math.pow(1.025, i - 0.5);
eq('acct estimate', a.member, want, 1e-6); eq('acct typed', TG.account(S({ acctBal: 30000 }), 0).member, 30000);
// Savings and the solver
e = TG.evalPlan(S({ balance: 10000 }), 'A');
eq('savings income', e.savingsMonthly, 10000 * 0.04 / 12, 1e-9);
let rows = TG.closeGap(S({ returnPct: 6, inflPct: 2.5 }), 'A'), mid = rows.find(r => r.chosen);
let chk = TG.evalPlan(S({ returnPct: 6, inflPct: 2.5 }), 'A', { extraMonthly: mid.extra });
eq('solver closes gap', chk.primary.gap, 0, 1e-6); eq('solver rows', rows.length, 3);
eq('waiting costs more', mid.extraWait5 > mid.extra, true);
let r85 = TG.closeGap(S({ returnPct: 6, inflPct: 2.5 }), 'A', 85).find(r => r.chosen);
let chk85 = TG.evalPlan(S({ returnPct: 6, inflPct: 2.5 }), 'A', { extraMonthly: r85.extra });
eq('solver closes gap at 85', chk85.at(85).gap, 0, 1e-6); eq('85 needs more', r85.extra > mid.extra, true);
eq('table starts at chosen age', TG.pensionTable(S({}), 40).rows[0].age, 40);
eq('ann', TG.ann(0, 12), 12); eq('ann r', TG.ann(0.01, 2), 2.01, 1e-12);
// COLA erosion: 1.5% COLA against 2.5% inflation
e = TG.evalPlan(S({ inflPct: 2.5, raisePct: 2.5 }), 'A');
eq('erosion', e.at(85).pension / e.at(50).pension, Math.pow(1.015 / 1.025, 35), 1e-12);
// Milestones and guards
eq('milestones t3', TG.milestones(S({})).filter(m => !m.done).length, 7);
eq('ready', TG.ready(S({})), true); eq('not ready', TG.ready(S({ salary: 0 })), false);
eq('table has rows', TG.pensionTable(S({}), 50).rows.length > 4, true);
eq('table first age', TG.pensionTable(S({}), 50).firstAge, 50);
// Each plan's stop age is a plain input: Plan A stops teaching at retireAge, and Plan B's new job ends at workUntilB.
// Step 2's break-even comparison runs the engine this way for every stop age, with no change to the engine.
e = TG.evalPlan(S({ retireAge: 49 }), 'A');   // 26 years at 49: the pension waits for 60, at 2.3% a year
eq('A stops at the age given', e.stopAge, 49); eq('A 26y waits for 60', e.drawAge, 60);
eq('A 26y annual', e.pension.annual, 0.598 * 52000, 1e-6); eq('A 26y all checks at 60', e.allAge, 60);
e = TG.evalPlan(S({ workUntilB: 49 }), 'B');  // leave at 33, new job until 49: 16 covered years
eq('B new job ends at the age given', e.stopAge, 49); eq('B still leaves at 33', e.sepAge, 33); eq('B all checks at 67', e.allAge, 67);
eq('B 16y ss', e.ss.monthly, 0.9 * 1286 + 0.32 * (16 * 62000 / 420 - 1286), 1e-6);
eq('B end age leaves A alone', TG.evalPlan(S({ workUntilB: 49 }), 'A').pensionMonthly, 2925);
// The age Social Security is claimed is a plain input too: 62 pays 70% of the full amount, 67 all of it and 70 pays 124%.
// Step 2's same-age comparison runs the engine with each. Same plan as above: 16 covered years at $62,000.
let pia16 = 0.9 * 1286 + 0.32 * (16 * 62000 / 420 - 1286);
e = TG.evalPlan(S({ workUntilB: 49, claimAge: 62 }), 'B');
eq('B claim 62 pays 70%', e.ss.monthly, pia16 * 0.70, 1e-6); eq('B claim 62 all checks at 62', e.allAge, 62);
eq('B claim 62 none at 61', e.at(61).ss, 0); eq('B claim 62 paid at 62', e.at(62).ss, pia16 * 0.70, 1e-6);
e = TG.evalPlan(S({ workUntilB: 49, claimAge: 70 }), 'B');
eq('B claim 70 pays 124%', e.ss.monthly, pia16 * 1.24, 1e-6); eq('B claim 70 all checks at 70', e.allAge, 70);
eq('B claim 70 none at 69', e.at(69).ss, 0); eq('B claim 67 pays 100%', TG.evalPlan(S({ workUntilB: 49, claimAge: 67 }), 'B').ss.monthly, pia16, 1e-6);
eq('claim age leaves the pension alone', TG.evalPlan(S({ workUntilB: 49, claimAge: 70 }), 'B').pensionMonthly, 8840 / 12, 1e-9);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
