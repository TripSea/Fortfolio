/* FortFolio free calculators. Plain arithmetic on the numbers you enter; nothing leaves the page. */
(function () {
  "use strict";
  function num(form, name) {
    var el = form.elements[name];
    if (!el || el.value === "") return NaN;
    return parseFloat(String(el.value).replace(/[$,%\s]/g, ""));
  }
  function usd(v, digits) {
    if (!isFinite(v)) return "–";
    var d = digits === undefined ? 2 : digits;
    var s = Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    return (v < 0 ? "−$" : "$") + s;
  }
  function pct(v, digits) {
    if (!isFinite(v)) return "–";
    return (v * 100).toFixed(digits === undefined ? 2 : digits) + "%";
  }
  function set(root, key, text, tone) {
    var el = root.querySelector('[data-out="' + key + '"]');
    if (!el) return;
    el.textContent = text;
    el.classList.remove("good", "bad");
    if (tone) el.classList.add(tone);
  }
  function note(root, text) {
    var el = root.querySelector("[data-note]");
    if (el) { el.textContent = text || ""; el.hidden = !text; }
  }
  function annualize(r, days) { return days > 0 ? r * 365 / days : NaN; }

  var calcs = {
    csp: function (f, out) {
      var stock = num(f, "stock"), strike = num(f, "strike"), prem = num(f, "premium"),
          dte = num(f, "dte"), n = num(f, "contracts") || 1, fee = num(f, "fee") || 0;
      var gross = prem * 100 * n, net = gross - fee * n, cash = strike * 100 * n;
      var netPerShare = net / (100 * n), r = net / cash, be = strike - netPerShare;
      set(out, "premium", usd(net));
      set(out, "cash", usd(cash, 0));
      set(out, "return", pct(r));
      set(out, "annual", pct(annualize(r, dte)));
      set(out, "breakeven", usd(be));
      set(out, "cushion", isFinite(stock) ? pct((stock - be) / stock) : "–", isFinite(stock) && stock - be < 0 ? "bad" : null);
      set(out, "otm", isFinite(stock) ? pct((stock - strike) / stock) : "–");
      set(out, "assigned", usd(be) + " per share");
      note(out, isFinite(stock) && strike >= stock ? "This put is at or in the money: assignment is more likely than not if the stock stays where it is." : "");
    },
    cc: function (f, out) {
      var stock = num(f, "stock"), basis = num(f, "basis"), strike = num(f, "strike"), prem = num(f, "premium"),
          dte = num(f, "dte"), n = num(f, "contracts") || 1, fee = num(f, "fee") || 0;
      var net = prem * 100 * n - fee * n, netPerShare = net / (100 * n), value = stock * 100 * n;
      var rFlat = net / value, rCalled = ((strike - stock) * 100 * n + net) / value;
      set(out, "premium", usd(net));
      set(out, "flat", pct(rFlat));
      set(out, "flatAnnual", pct(annualize(rFlat, dte)));
      set(out, "called", pct(rCalled), rCalled < 0 ? "bad" : null);
      set(out, "calledAnnual", pct(annualize(rCalled, dte)), rCalled < 0 ? "bad" : null);
      set(out, "breakeven", usd(stock - netPerShare));
      set(out, "upside", pct((strike - stock) / stock));
      if (isFinite(basis)) {
        var vsBasis = (strike + netPerShare - basis) * 100 * n;
        set(out, "vsBasis", usd(vsBasis), vsBasis < 0 ? "bad" : "good");
        note(out, vsBasis < 0 ? "If these shares are called away, you'd sell below your cost basis even after the premium: a locked-in loss." : "");
      } else {
        set(out, "vsBasis", "Enter your cost basis");
        note(out, "");
      }
    },
    wheel: function (f, out) {
      var stock = num(f, "stock"), ps = num(f, "putStrike"), pp = num(f, "putPremium"), pd = num(f, "putDte"),
          cs = num(f, "callStrike"), cp = num(f, "callPremium"), cd = num(f, "callDte"),
          div = num(f, "dividend") || 0, n = num(f, "contracts") || 1, fee = num(f, "fee") || 0;
      var shares = 100 * n, cash = ps * shares;
      var putNet = pp * shares - fee * n, callNet = cp * shares - fee * n;
      var rPut = putNet / cash;
      set(out, "putIncome", usd(putNet));
      set(out, "putReturn", pct(rPut));
      set(out, "putAnnual", pct(annualize(rPut, pd)));
      var basis = ps - putNet / shares, basisAfterCall = basis - callNet / shares - div;
      var profit = (cs - ps) * shares + putNet + callNet + div * shares, days = pd + cd;
      var rCycle = profit / cash;
      set(out, "basis", usd(basis));
      set(out, "basisAfterCall", usd(basisAfterCall));
      set(out, "cycleProfit", usd(profit), profit < 0 ? "bad" : "good");
      set(out, "cycleReturn", pct(rCycle), rCycle < 0 ? "bad" : null);
      set(out, "cycleAnnual", pct(annualize(rCycle, days)), rCycle < 0 ? "bad" : null);
      set(out, "days", isFinite(days) ? days + " days" : "–");
      note(out, cs < basis ? "Your call strike is below your cost basis after the put premium. If it's assigned, the cycle loses money on the shares." : (isFinite(stock) && ps > stock ? "The put strike is above today's price, so assignment is likely." : ""));
    },
    roll: function (f, out) {
      var stock = num(f, "stock"), basis = num(f, "basis"), orig = num(f, "orig"), oldK = num(f, "oldStrike"),
          buy = num(f, "buyback"), newK = num(f, "newStrike"), newP = num(f, "newPremium"), dte = num(f, "dte"),
          n = num(f, "contracts") || 1, fee = num(f, "fee") || 0;
      var credit = (newP - buy) * 100 * n - 2 * fee * n, cps = credit / (100 * n);
      var now = Math.min(stock, oldK), capital = now * 100 * n;          // what you'd have if you let it go
      var extra = (newK - now) * 100 * n + credit, flat = credit / capital, called = extra / capital;
      set(out, "credit", usd(credit), credit < 0 ? "bad" : "good");
      set(out, "flat", pct(flat), flat < 0 ? "bad" : null);
      set(out, "flatAnnual", pct(annualize(flat, dte)), flat < 0 ? "bad" : null);
      set(out, "called", pct(called), called < 0 ? "bad" : null);
      set(out, "calledAnnual", pct(annualize(called, dte)), called < 0 ? "bad" : null);
      set(out, "extra", usd(extra), extra < 0 ? "bad" : null);
      if (isFinite(basis)) {
        var o = isFinite(orig) ? orig : 0;
        set(out, "breakeven", usd(basis - o - cps));
        set(out, "vsOld", usd((oldK + o - basis) * 100 * n), oldK + o < basis ? "bad" : "good");
        var vsNew = (newK + o + cps - basis) * 100 * n;
        set(out, "vsNew", usd(vsNew), vsNew < 0 ? "bad" : "good");
      } else {
        ["breakeven", "vsOld", "vsNew"].forEach(function (k) { set(out, k, "Enter your cost basis"); });
      }
      note(out, credit < 0 ? "This roll costs money (a debit). It only pays off if the shares are later called at the higher strike, and the stock can fall in the meantime."
        : (isFinite(basis) && newK < basis ? "The new strike is below your cost basis: if it's assigned, you sell at a loss on the shares, even after the premiums."
        : (stock > newK ? "The new call is in the money too, so assignment is still likely, and more so just before an ex-dividend date." : "")));
    },
    putroll: function (f, out) {
      var stock = num(f, "stock"), orig = num(f, "orig"), oldK = num(f, "oldStrike"), buy = num(f, "buyback"),
          newK = num(f, "newStrike"), newP = num(f, "newPremium"), dte = num(f, "dte"),
          n = num(f, "contracts") || 1, fee = num(f, "fee") || 0, o = isFinite(orig) ? orig : 0;
      var credit = (newP - buy) * 100 * n - 2 * fee * n, cps = credit / (100 * n);
      var cashNow = newK * 100 * n, freed = (oldK - newK) * 100 * n, r = credit / cashNow;
      var oldPrice = oldK - o, newPrice = newK - o - cps;              // effective buy price = breakeven
      set(out, "credit", usd(credit), credit < 0 ? "bad" : "good");
      set(out, "ret", pct(r), r < 0 ? "bad" : null);
      set(out, "annual", pct(annualize(r, dte)), r < 0 ? "bad" : null);
      set(out, "perDay", dte > 0 ? usd(credit / n / dte) : "–", credit < 0 ? "bad" : null);
      set(out, "cash", usd(cashNow, 0));
      set(out, "freed", usd(freed, 0), freed < 0 ? "bad" : null);
      set(out, "oldPrice", usd(oldPrice));
      set(out, "newPrice", usd(newPrice), newPrice < oldPrice ? "good" : (newPrice > oldPrice ? "bad" : null));
      set(out, "room", stock > 0 ? pct((stock - newPrice) / stock) : "–", stock < newPrice ? "bad" : null);
      var msgs = [];
      if (credit < 0) msgs.push("This roll costs money (a debit): you'd pay to keep a losing position open. Taking assignment or closing the put is often the cleaner choice.");
      if (newK === oldK) msgs.push("Rolling out at the same strike buys time, but your price if assigned only drops by the roll's credit, and the same cash stays tied up.");
      else if (newK < oldK) msgs.push(newPrice >= oldPrice
        ? "Rolling down frees " + usd(freed, 0) + " of cash, but the debit leaves your price if assigned at " + usd(newPrice) + ", no better than " + usd(oldPrice) + " now."
        : "Rolling down lowers your price if assigned from " + usd(oldPrice) + " to " + usd(newPrice) + " and frees " + usd(freed, 0) + " of cash." +
          (credit >= 0 ? " Rolling out at the same strike would usually pay a bigger credit but keep the higher strike." : ""));
      else if (newK > oldK) msgs.push("Rolling up needs " + usd(-freed, 0) + " more cash secured, and you'd buy at the higher strike if assigned.");
      if (stock <= newK) msgs.push("The new put is at or in the money, so assignment is still likely.");
      note(out, msgs.join(" "));
    }
  };

  document.querySelectorAll("form[data-calc]").forEach(function (form) {
    var kind = form.getAttribute("data-calc"), out = document.getElementById(form.getAttribute("data-results"));
    function run() { try { calcs[kind](form, out); } catch (e) { /* keep the last results */ } }
    form.addEventListener("input", run);
    form.addEventListener("submit", function (e) { e.preventDefault(); run(); });
    run();
  });
})();
