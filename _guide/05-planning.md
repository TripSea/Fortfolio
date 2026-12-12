---
title: "Plan Builder, Plan Report Card and Strategy Finder"
nav_title: "Plan Builder and Report Card"
description: "Turn your cash into a tested plan, read its report card, and compare strategies."
order: 5
permalink: /guide/planning/
---

## Plan Builder

<div class="guide-shot">{% include app-shot.html shot="plan-builder" alt="Step one of the Plan Builder in FortFolio" %}</div>

**🧭 Plan Builder** (right under Today) is the quickest way from "how much do I have?" to today's put candidates:

1. **Your starting point:** the cash you'd set aside, an optional monthly income goal, a *steadier ride* or *more return*, and the classic wheel (cash for 100 shares) or the flywheel (cash for at least 200 shares). Tick **Build shares** to have premium and dividends buy more shares instead of sitting in cash (covered in the full guide in the app (**Help** in the sidebar)); step 3 then shows how many shares that bought. **Reset in-the-money calls** (flywheel only, on by default) replaces an in-the-money call at expiration with a new one near the target delta; untick it for the old rule of rolling it for a credit (covered in the full guide in the app (**Help** in the sidebar)).
2. **Symbols that fit:** pick a list, your positions, or type symbols. You see what 100 shares cost, how many lots your cash covers, and each symbol's **trend score**, with the strongest trends that fit listed first. Pick up to three. **Check option spreads** looks up today's quotes for each symbol: the call near 0.35 delta and the put near 0.25 delta about 30 days out, and how wide their bid/ask spread is. *OK* means up to 15% of the mid, *Wide* 15–25%, and *Too wide* over 25% or no quote. A symbol rated *Too wide* isn't pre-selected. The backtests assume spreads of about 6%. In FortFolio's paper trial of 25 S&P stocks, 14 were over 25% on the first morning. Spreads are widest just after the open, so check again later in the day before dropping a symbol.
3. **How the plan did:** a 10-year test of the plan on each symbol, with return, worst drop and 12-month gains next to buy-and-hold, and the money it needed. The plan never uses more than the cash you entered: each test starts with exactly that cash and never adds more (when cash runs short, a new put waits), and shares plus open puts are capped at the lots your cash covers. The test starts with as many lots as your cash covers at the test's start price (100 shares plus one put per lot for the flywheel, 100 shares for the wheel), so the cash is working rather than sitting in T-bills. If a symbol cost more at the start of the test than your cash covers, the test starts with the minimum it needs and says so.
4. **Today's put candidates:** for the steady plan, whether its timing filter (RSI ≤ 45 and MACD above its signal line) is on today for each symbol, then the puts closest to the plan's delta and days, ranked by Edge score.

**Trend score** = the 12-month price return divided by 1-year volatility (return per unit of bumpiness). *Strong* means up over 12 months, above its 200-day average, and steady (a score of 1 or more). *Fair* means up and above its average. *Weak* means down over 12 months or below its 200-day average. It's there because the symbols you run a plan on turned out to matter more than any setting; the study behind that is in the full guide in the app (**Help** in the sidebar), and you can check it on your own list with the **Rotation test**. It's one input, not a signal to act on.

**Save as my plan** keeps it on your account, and the page opens with it next time. **Save this screen for automations** sends the same put screen to you on market days. The plans come from a basket study described in the full guide in the app (**Help** in the sidebar). They're starting points to test, not advice.

## Plan Report Card

Describe your plan (strategy, call and put delta and days to expiration, what happens when a put finishes in the money, the daily-move trigger, starting lots and commission) and click **Build report card**. If you have saved settings for the symbol, **Use my saved settings** fills the form in. The report shows:

- **Summary:** annual return and worst drop next to buying and holding the same stock with the same deposits, the most money the plan needed, and the premium it sold.
- **Growth chart:** your plan and buy-and-hold, each starting at $1.
- **Compared with buy-and-hold:** annual return, worst drop, return per unit of worst drop, the share of 12-month periods with a gain, the **Sharpe ratio**, the **Ulcer index**, the **Martin ratio** and the **longest time below a previous high**. A ✓ marks where the plan's number was ahead.
- **The overall market:** the S&P 500 (SPY, dividends included) as its own column and chart line, so you can see whether the plan beat the market, not only the stock (left out when the symbol is SPY, VOO or IVV).
- **At equal risk:** the stock mixed with T-bills until its worst drop matches the plan's (see *Why losses count more than gains* below), on the chart, in the table and in one summary line.
- **Year by year** and **stress periods** (the 2018 sell-off, the COVID crash, the 2022 bear market, the 2025 tariff shock) when they fall inside the history.
- **Simulated futures with no market trend:** the stock's past moves reshuffled with the trend removed, showing the median and bad (5th percentile) cases and the cash needed. It is a stress test, not a forecast.

Option prices come from the symbol's Cboe volatility index where it has one (the top of the report says so), and are modeled otherwise; once you have saved enough real quotes and clicked **Calibrate** (Flywheel lab), the report uses your calibrated volatility and spreads and says so at the top. **Download this report** saves it as a web page you can print to PDF. Everything in the report is hypothetical and describes the plan you entered; it does not rate whether to trade it.

## Why losses count more than gains

A loss needs a bigger gain to recover: -10% needs +11%, -20% needs +25%, -33% needs +50%, and -50% needs +100%. Bumpy returns also compound to less than smooth ones with the same average. And the deeper and longer a drop, the more likely it is that someone abandons a plan at the worst moment. FortFolio measures this three ways:

| Measure | What it shows | Better |
| --- | --- | --- |
| Sharpe ratio | Return above T-bills ÷ volatility. Above 1 is strong; 0.5 to 1 is typical for stocks. It counts rises and falls alike, so a plan that gives up rallies can score lower even with much smaller drops | Higher |
| Ulcer index | The typical depth of drops below a previous high, counted every day, so a long shallow slump scores like a short deep one | Lower |
| Martin ratio | Annual return ÷ Ulcer index: return per unit of that pain | Higher |
| Longest time below a previous high | The longest stretch from a peak until it was regained (or to today, if it hasn't been) | Shorter |

The Optimizer can rank by **Return ÷ pain (Martin ratio)** or by **Sharpe ratio**.

**The fair test for a lower-risk plan: equal risk.** Comparing a calmer plan with 100% stock isn't fair, because you could also lower risk by holding less stock. So the report mixes the stock with T-bills (rebalanced daily) until its worst drop matches the plan's, and compares returns. If the plan returns more than that mix, the options added something for the risk taken; if not, a plain stock and cash split would have done the same job with less work.


**Benchmarks.** Next to buy-and-hold, the report shows Cboe's S&P 500 **PutWrite index** (sells S&P 500 puts against cash every month) and **BuyWrite index** (holds the S&P 500 and sells a call every month) over the same dates, on the chart and in the comparison table. They're the plain, rules-based versions of the same idea, so they show what a plan adds (or costs) compared with doing the simple thing on the index.

## Strategy Finder

**Research → Strategy Finder** takes a stock (or up to 10) and backtests 15 strategies on each:

- **Buy & hold.**
- **Eight option plans,** built the way the Plan Builder builds them: the flywheel and the classic wheel in their steadier and more-return styles, a flywheel with 0.20-delta calls for more upside, the flywheel in both styles with **build shares** (premium and dividends buy more shares), and, for comparison, the steadier build-shares flywheel with the old rule of **rolling calls**. Every other flywheel plan resets in-the-money calls (covered in the full guide in the app (**Help** in the sidebar)).
- **Six share-based strategies** that stay fully in the stock and manage it:
  - *Shares + far calls*: a 0.10-delta covered call on every 100 shares, which gives up little of a rally.
  - *Shares + protective puts*: a 0.10-delta put 90 days out on every 100 shares, replaced when 30 days remain.
  - *Collar*: the same puts plus 0.15-delta calls, which pay for part of them.
  - *Collar in downtrends only*: puts are bought only while the stock is below its 200-day average.
  - *Shares sized to 20% volatility*: holds 20% ÷ the stock's 60-day volatility (at most all of the cash), adjusted monthly, so it holds less of a stock that is swinging hard.
  - *Sized in downtrends only*: the same, but only while the stock is below its 200-day average.

Every strategy starts with the cash you enter and never adds more. The share-based strategies use the same option prices as the plans, except that puts they buy are priced higher and far calls they sell lower, as real out-of-the-money options trade.

Two columns compare each strategy with buy & hold. **Beat buy & hold on return and drop?** says whether it earned more *and* fell less over the full period. **Edge at equal drop** compares it with the stock plus T-bills mixed to have the same worst drop: above zero, the strategy earned more than simply holding less of the stock, which is the real test of an edge.

It ranks them by the measure you pick (Sharpe ratio, Martin ratio, return or smallest worst drop), then checks whether the winner held up: in the earlier and later halves of the period, and from 6 overlapping start dates. The verdict says **consistent** only when the same strategy came out on top in both halves and from most start dates. Under the table, a yardstick shows the stock plus T-bills with the same worst drop as the winner.

**How much to trust a pick.** When FortFolio tested the page on 122 stocks, a strategy picked on one period often wasn't the best in the next, and using one strategy for every stock did better on average. What carried over was each strategy's character: plans that hold more cash kept having smaller drops, and plans that hold more stock kept earning more. Use the page to see those trade-offs on a stock you care about, not to pick a strategy for it. The numbers behind this are in the full guide in the app (**Help** in the sidebar).
