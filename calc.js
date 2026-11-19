/* ===== Full Credit KY: calculation engine (no page access) =====
   Every rule below was last reviewed against TRS, Kentucky statutes, the
   Social Security Administration and the IRS on November 12, 2026, and the
   KRS 161.470 rules on November 18, 2026. Some come from Kentucky statute
   rather than a TRS fact sheet. Sources are listed in the Rules And Sources
   dialog on the page. */
var TG = (function () {
  'use strict';

  var RULES = {
    year: 2026,
    checked: 'November 12, 2026',
    cola: 0.015,        // TRS cost-of-living adjustment, each July 1
    vestYears: 5,       // years of service to qualify for any pension
    healthYears: 15,    // years needed for TRS retiree health (hired since July 1, 2008)
    suppRate: 0.04,     // assumed interest on the TRS 4 supplemental account
    ss: { bend1: 1286, bend2: 7749, credit: 1890, wageBase: 184500, fra: 67, need: 40 },
    limits: { deferral: 24500, catch50: 8000, catch6063: 11250, ira: 7500, iraCatch: 1100 },
    tiers: {
      1: { name: 'TRS 1', joined: 'before July 1, 2002', contrib: 0.12855, pension: 0.09105, health: 0.0375, interest: 0.03 },
      2: { name: 'TRS 2', joined: 'July 1, 2002 through June 30, 2008', contrib: 0.12855, pension: 0.09105, health: 0.0375, interest: 0.03 },
      3: { name: 'TRS 3', joined: 'July 1, 2008 through December 31, 2021', contrib: 0.12855, pension: 0.09105, health: 0.0375, interest: 0.025 },
      4: { name: 'TRS 4', joined: 'on or after January 1, 2022', contrib: 0.1475, pension: 0.09, health: 0.0375, supp: 0.02, interest: 0.025 }
    }
  };

  function num(x) { return typeof x === 'number' && isFinite(x) ? x : 0; }

  /* Which TRS account type, from the month and year of entry. */
  function tierOf(y, m) {
    var k = y * 12 + (m - 1);
    if (k < 2002 * 12 + 6) return 1;
    if (k < 2008 * 12 + 6) return 2;
    if (k < 2022 * 12) return 3;
    return 4;
  }

  function basics(s) {
    var infl = num(s.inflPct) / 100, raise = num(s.raisePct) / 100;
    return {
      age0: s.nowYear - s.birthYear,
      tier: tierOf(s.entryYear, s.entryMonth),
      infl: infl, raise: raise, g: (1 + raise) / (1 + infl),
      ret: num(s.returnPct) / 100,
      draw: Math.max(num(s.drawPct) / 100, 0.001)
    };
  }

  function ready(s) {
    if (!(s.birthYear > 1900) || !(s.entryYear > 1900) || !(s.salary > 0)) return false;
    var a = s.nowYear - s.birthYear;
    return a >= 18 && a <= 80;
  }

  /* Can a member with this age and service start a pension, and with what cut? */
  function elig(tier, age, svc) {
    var cut = null;
    if (tier <= 3) {
      if (svc >= 27 || (age >= 60 && svc >= 5)) return { ok: true, cut: 0 };
      if (age >= 55 && svc >= (tier === 3 ? 10 : 5)) cut = (tier === 3 ? 0.06 : 0.05) * Math.min(60 - age, 27 - svc);
    } else {
      if ((age >= 57 && svc >= 30) || (age >= 60 && svc >= 10) || (age >= 65 && svc >= 5)) return { ok: true, cut: 0 };
      if (age >= 57 && svc >= 10) cut = 0.06 * Math.min(60 - age, 30 - svc);
    }
    if (cut === null) return { ok: false, cut: 0 };
    return { ok: true, cut: Math.max(0, cut) };
  }

  /* Share of final average salary paid per year of service, and in total. */
  function mult(tier, age, svc) {
    var rate;
    if (tier === 4) {
      var af = age <= 60 ? 1.70 : age >= 65 ? 1.90 : 1.70 + 0.04 * (age - 60);
      var cf = svc >= 30 ? 0.5 : svc >= 20 ? 0.25 : 0;
      rate = (af + cf) / 100;
      return { rate: rate, pct: rate * svc, over30: 0 };
    }
    if (tier === 1) rate = 0.025;
    else if (tier === 2) rate = svc < 10 ? 0.02 : 0.025;
    else rate = svc <= 10 ? 0.017 : svc <= 20 ? 0.02 : svc <= 26 ? 0.023 : 0.025;
    var extra = Math.max(0, svc - 30);
    return { rate: rate, pct: rate * Math.min(svc, 30) + 0.03 * extra, over30: extra };
  }

  function fasYears(tier, age, svc) { return (tier <= 3 && age >= 55 && svc >= 27) ? 3 : 5; }
  function salaryAt(s, k) { return s.salary * Math.pow(1 + num(s.raisePct) / 100, k); }
  /* Year 0 is the salary typed in, for the school year in progress, so the
     last salary earned is year t - 1. Stopping now uses last year's salary. */
  function lastYear(t) { return t - 1; }
  function fasNominal(s, t, n) {
    var sum = 0, L = lastYear(t);
    for (var j = 0; j < n; j++) sum += salaryAt(s, L - j);
    return sum / n;
  }

  /* The pension if you stop teaching at sepAge. Amounts are today's dollars
     at the first check. If you cannot draw right away, the pension waits
     for the first age with no reduction, using the salary you left with. */
  function pensionAt(s, sepAge) {
    var b = basics(s), t = Math.max(0, sepAge - b.age0), svc = num(s.service) + t;
    var out = { sepAge: sepAge, t: t, service: svc, tier: b.tier, vested: svc >= RULES.vestYears,
      immediate: false, deferred: false, drawAge: null, cut: 0, rate: 0, pct: 0, annual: 0, monthly: 0,
      payToday: s.salary * Math.pow(b.g, lastYear(t)), replace: 0, fasToday: 0, fasYears: 5 };
    if (!out.vested) return out;
    var e = elig(b.tier, sepAge, svc), drawAge = sepAge, cut = e.cut;
    if (e.ok) out.immediate = true;
    else {
      out.deferred = true; drawAge = null; cut = 0;
      for (var a = Math.ceil(sepAge); a <= 80; a++) {
        var e2 = elig(b.tier, a, svc);
        if (e2.ok && e2.cut === 0) { drawAge = a; break; }
      }
      if (drawAge === null) return out;
    }
    var n = fasYears(b.tier, drawAge, svc), fasN = fasNominal(s, t, n), m = mult(b.tier, drawAge, svc);
    out.drawAge = drawAge; out.cut = cut; out.rate = m.rate; out.pct = m.pct; out.fasYears = n;
    out.fasToday = fasN / Math.pow(1 + b.infl, t);
    out.annual = fasN * m.pct * (1 - cut) / Math.pow(1 + b.infl, drawAge - b.age0);
    out.monthly = out.annual / 12;
    out.replace = out.payToday > 0 ? out.annual / out.payToday : 0;
    return out;
  }

  /* Pension for each retirement age, for the chart. */
  function pensionTable(s, toAge) {
    var b = basics(s), rows = [], first = null, a;
    for (a = b.age0; a <= 80; a++) if (elig(b.tier, a, num(s.service) + a - b.age0).ok) { first = a; break; }
    var from = Math.max(b.age0, Math.min(first === null ? 60 : first - 1, 62, toAge || 99));
    var to = Math.max(67, toAge || 0, from + 4);
    for (a = from; a <= to; a++) {
      var p = pensionAt(s, a);
      rows.push({ age: a, service: p.service, ok: p.immediate, cut: p.cut, rate: p.rate, monthly: p.immediate ? p.monthly : 0, replace: p.immediate ? p.replace : 0 });
    }
    return { rows: rows, firstAge: first };
  }

  /* Your refundable TRS account at separation (dollars of that year). */
  function account(s, t) {
    var b = basics(s), T = RULES.tiers[b.tier], r = T.interest, c = T.pension, sr = RULES.suppRate, i, x;
    var svc = num(s.service), full = Math.floor(svc), frac = svc - full;
    var member = 0, sm = 0, se = 0, est = false;
    if (s.acctBal > 0) member = s.acctBal;
    else {
      est = true;
      for (i = 1; i <= full; i++) member += c * salaryAt(s, -i) * Math.pow(1 + r, i - 0.5);
      if (frac > 0) member += frac * c * salaryAt(s, -(full + 1)) * Math.pow(1 + r, full);
    }
    if (b.tier === 4) {
      if (s.suppBal > 0) { sm = s.suppBal / 2; se = s.suppBal / 2; }
      else {
        for (i = 1; i <= full; i++) { x = T.supp * salaryAt(s, -i) * Math.pow(1 + sr, i - 0.5); sm += x; se += x; }
        if (frac > 0) { x = frac * T.supp * salaryAt(s, -(full + 1)) * Math.pow(1 + sr, full); sm += x; se += x; }
      }
    }
    for (i = 0; i < t; i++) {
      var sal = salaryAt(s, i);
      member = member * (1 + r) + c * sal * (1 + r / 2);
      if (b.tier === 4) {
        sm = sm * (1 + sr) + T.supp * sal * (1 + sr / 2);
        se = se * (1 + sr) + T.supp * sal * (1 + sr / 2);
      }
    }
    return { member: member, suppMember: sm, suppEmployer: se, estimated: est };
  }

  /* Social Security estimate in today's dollars from a list of yearly
     covered earnings. Uses the 2026 formula; years with no covered pay are zeros. */
  function ownFactor(age) {
    var m = Math.round((age - RULES.ss.fra) * 12);
    if (m >= 0) return 1 + Math.min(m, 36) * (2 / 300);
    m = -m;
    return 1 - Math.min(m, 36) * (5 / 900) - Math.max(0, m - 36) * (5 / 1200);
  }
  function spouseFactor(age) {
    var m = Math.round((RULES.ss.fra - age) * 12);
    if (m <= 0) return 1;
    return 1 - Math.min(m, 36) * (25 / 3600) - Math.max(0, m - 36) * (5 / 1200);
  }
  function ssCalc(years, claimAge, spousePIA) {
    var S = RULES.ss, credits = 0, capped = [], i;
    for (i = 0; i < years.length; i++) {
      var pay = Math.min(num(years[i]), S.wageBase);
      if (pay <= 0) continue;
      credits += Math.min(4, Math.floor(pay / S.credit));
      capped.push(pay);
    }
    capped.sort(function (a, b) { return b - a; });
    var sum = 0;
    for (i = 0; i < Math.min(35, capped.length); i++) sum += capped[i];
    var aime = sum / 420;
    var pia = 0.9 * Math.min(aime, S.bend1) + 0.32 * Math.max(0, Math.min(aime, S.bend2) - S.bend1) + 0.15 * Math.max(0, aime - S.bend2);
    var insured = credits >= S.need, ownPIA = insured ? pia : 0;
    var own = ownPIA * ownFactor(claimAge);
    var spousal = Math.max(0, 0.5 * num(spousePIA) - ownPIA) * spouseFactor(claimAge);
    return { credits: credits, coveredYears: capped.length, aime: aime, pia: pia, insured: insured, ownPIA: ownPIA, own: own, spousal: spousal, monthly: own + spousal };
  }

  function coveredYears(s, sepAge, nextPay, workUntil, includeTeaching) {
    var b = basics(s), yrs = [], i, py = num(s.pastYears), full = Math.floor(py), frac = py - full;
    for (i = 0; i < full; i++) yrs.push(num(s.pastPay));
    if (frac > 0) yrs.push(num(s.pastPay) * frac);
    var t = Math.max(0, sepAge - b.age0);
    for (i = 0; i < t; i++) {
      var pay = num(s.sidePay) + (includeTeaching ? s.salary * Math.pow(b.g, i) : 0);
      if (pay > 0) yrs.push(pay);
    }
    if (includeTeaching) for (i = 1; i <= Math.floor(num(s.service)); i++) yrs.push(s.salary * Math.pow(b.g, -i));
    if (nextPay > 0) for (i = sepAge; i < workUntil; i++) yrs.push(nextPay);
    return yrs;
  }

  /* Future value of $1 a month for n months at monthly rate rm. */
  function ann(rm, n) { return n <= 0 ? 0 : (Math.abs(rm) < 1e-9 ? n : (Math.pow(1 + rm, n) - 1) / rm); }

  /* One whole plan: 'A' teaches until the planned retirement age,
     'B' leaves early. Everything is monthly, in today's dollars. */
  function evalPlan(s, which, o) {
    o = o || {};
    var b = basics(s);
    var ret = (o.returnPct != null ? o.returnPct : num(s.returnPct)) / 100;
    var sepAge = which === 'A' ? num(s.retireAge) : b.age0 + num(s.leaveIn);
    if (sepAge < b.age0) sepAge = b.age0;
    var nextPay = which === 'A' ? num(s.nextPayA) : num(s.nextPayB);
    var workUntil = which === 'A' ? num(s.workUntilA) : num(s.workUntilB);
    var hasNext = nextPay > 0 && workUntil > sepAge;
    if (!hasNext) nextPay = 0;
    var stopAge = hasNext ? workUntil : sepAge, t = sepAge - b.age0;
    var p = pensionAt(s, sepAge), acct = account(s, t), defl = Math.pow(1 + b.infl, t);
    var refundToday = (acct.member + acct.suppMember + (p.vested ? acct.suppEmployer : 0)) / defl;
    var forfeitToday = p.vested ? 0 : acct.suppEmployer / defl;

    var mode, forced = false;
    if (p.vested && p.immediate) mode = 'retire';
    else if (p.vested && p.drawAge !== null && s.acctChoice === 'leave') mode = 'deferred';
    else if (s.acctChoice === 'cash') mode = 'cash';
    else { mode = 'rollover'; forced = s.acctChoice === 'leave'; }
    var hasPension = mode === 'retire' || mode === 'deferred';
    var drawAge = hasPension ? p.drawAge : null, pen0 = hasPension ? p.monthly : 0;

    var penaltyRate = sepAge < 55 ? 0.10 : 0, taxRate = num(s.fedBracket) / 100;
    var cashLost = mode === 'cash' ? refundToday * Math.min(1, penaltyRate + taxRate) : 0;

    var claimAge = num(s.claimAge) || RULES.ss.fra;
    var ss = ssCalc(coveredYears(s, sepAge, nextPay, workUntil, false), claimAge, num(s.spousePIA));
    var ssCov = ssCalc(coveredYears(s, sepAge, nextPay, workUntil, true), RULES.ss.fra, 0);
    var ssMissed = Math.max(0, ssCov.ownPIA - ss.ownPIA);

    var rReal = (1 + ret) / (1 + b.infl) - 1, rm = Math.pow(1 + rReal, 1 / 12) - 1;
    var nY = stopAge - b.age0, nM = Math.round(nY * 12);
    var fvOwn = num(s.balance) * Math.pow(1 + rReal, nY) + num(s.monthly) * ann(rm, nM);
    var fvExtra = o.extraMonthly ? o.extraMonthly * ann(rm, Math.max(0, nM - 12 * (o.delayYears || 0))) : 0;
    var fvRoll = mode === 'rollover' ? refundToday * Math.pow(1 + rReal, stopAge - sepAge) : 0;
    var fvSupp = 0;
    if (b.tier === 4 && hasPension) {
      fvSupp = (acct.suppMember + acct.suppEmployer) * Math.pow(1 + RULES.suppRate, stopAge - sepAge) / Math.pow(1 + b.infl, stopAge - b.age0);
    }
    var pot = fvOwn + fvExtra + fvRoll + fvSupp, savMonthly = pot * b.draw / 12;

    var basePay = Math.max(s.salary * Math.pow(b.g, lastYear(t)), nextPay);
    var target = num(s.targetPct) / 100 * basePay / 12;

    function at(x) {
      var pen = (drawAge !== null && x >= drawAge) ? pen0 * Math.pow((1 + RULES.cola) / (1 + b.infl), x - drawAge) : 0;
      var soc = x >= claimAge ? ss.monthly : 0;
      var total = pen + soc + savMonthly;
      return { age: x, pension: pen, ss: soc, savings: savMonthly, total: total, gap: Math.max(0, target - total) };
    }
    var allAge = Math.max(stopAge, drawAge || 0, ss.monthly > 0 ? claimAge : 0);
    var ages = [stopAge];
    if (allAge > stopAge) ages.push(allAge);
    if (allAge < 85) ages.push(85);
    var snaps = ages.map(at);

    return { which: which, tier: b.tier, age0: b.age0, sepAge: sepAge, stopAge: stopAge, t: t, hasNext: hasNext, nextPay: nextPay,
      pension: p, mode: mode, forced: forced, hasPension: hasPension, drawAge: drawAge, pensionMonthly: pen0,
      acct: acct, refundToday: refundToday, forfeitToday: forfeitToday, cashLost: cashLost, penaltyRate: penaltyRate, taxRate: taxRate,
      ss: ss, ssMissed: ssMissed, claimAge: claimAge,
      pot: pot, potParts: { own: fvOwn, extra: fvExtra, rollover: fvRoll, supplemental: fvSupp }, savingsMonthly: savMonthly,
      basePay: basePay, target: target, allAge: allAge, snaps: snaps, primary: at(allAge), at: at, nM: nM, rReal: rReal };
  }

  /* Extra monthly saving that closes the gap, at the chosen return and two
     points either side, plus what waiting five years does to that number. */
  function closeGap(s, which, atAge) {
    var b = basics(s), rows = [], seen = {};
    [num(s.returnPct) - 2, num(s.returnPct), num(s.returnPct) + 2].forEach(function (rp) {
      if (rp < 0) rp = 0;
      if (seen[rp]) return;
      seen[rp] = true;
      var e = evalPlan(s, which, { returnPct: rp });
      var gap = e.at(atAge == null ? e.allAge : atAge).gap, needPot = gap * 12 / b.draw;
      var rm = Math.pow(1 + e.rReal, 1 / 12) - 1, f = ann(rm, e.nM), f5 = ann(rm, e.nM - 60);
      rows.push({ returnPct: rp, chosen: rp === num(s.returnPct), gap: gap, needPot: needPot,
        extra: f > 0 ? needPot / f : null, extraWait5: f5 > 0 ? needPot / f5 : null });
    });
    return rows;
  }

  /* Service milestones that change what a year of teaching is worth. */
  function milestones(s) {
    var tier = tierOf(s.entryYear, s.entryMonth), svc = num(s.service), list = [];
    function add(at, past, text) { list.push({ at: at, past: past, done: past ? svc > at : svc >= at, togo: Math.max(0, at - svc), text: text }); }
    add(5, false, tier === 4
      ? 'You are vested. A pension is owed to you at 65, and the 2% your employer adds to your supplemental account is yours to keep.'
      : 'You are vested. A pension is owed to you at 60 even if you leave.');
    if (tier === 2) add(10, false, 'Your multiplier is 2.5% on every year instead of 2.0%.');
    if (tier === 3) {
      add(10, true, 'Your multiplier rises from 1.7% to 2.0% on every year.');
      add(10, false, 'You can retire early at 55 with a reduced pension.');
      add(15, false, 'You qualify for TRS retiree health coverage.');
      add(20, true, 'Your multiplier rises from 2.0% to 2.3% on every year.');
      add(26, true, 'Your multiplier rises from 2.3% to 2.5% on every year.');
    }
    if (tier <= 3) {
      add(27, false, 'You can retire at any age with no reduction.');
      add(30, true, 'Each year past 30 counts at 3.0%.');
    }
    if (tier === 4) {
      add(10, false, 'You can draw a full pension at 60 instead of 65, or a reduced one from 57.');
      add(15, false, 'You qualify for TRS retiree health coverage.');
      add(20, false, 'A 0.25% career factor is added to your multiplier on every year.');
      add(30, false, 'The career factor rises to 0.5% on every year, and you can retire at 57 with no reduction.');
    }
    list.sort(function (a, b) { return a.at - b.at || (a.past ? 1 : -1); });
    return list;
  }

  return { RULES: RULES, tierOf: tierOf, basics: basics, ready: ready, elig: elig, mult: mult, fasYears: fasYears,
    lastYear: lastYear, pensionAt: pensionAt, pensionTable: pensionTable, account: account, ssCalc: ssCalc, ownFactor: ownFactor,
    spouseFactor: spouseFactor, coveredYears: coveredYears, ann: ann, evalPlan: evalPlan, closeGap: closeGap, milestones: milestones };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = TG;
