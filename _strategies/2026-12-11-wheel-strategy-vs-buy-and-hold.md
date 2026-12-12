---
title: "Wheel Strategy vs Buy and Hold: How to Compare Them Fairly"
subtitle: "Most comparisons pit the wheel against the stock and stop there. Here's the test that actually tells you whether the options earned their keep."
description: "Wheel strategy vs buy and hold: why raw returns mislead, how drawdowns and capital needed change the picture, and the equal-risk test for judging an options income plan."
date: 2026-12-11
tags: [wheel-strategy, covered-calls, cash-secured-puts, backtesting, strategy]
---

Ask whether the wheel strategy beats buy and hold and you'll get two confident answers. One camp says the wheel wins because you collect premium every month. The other says it loses because covered calls cap your gains in rallies. Both are partly right, and both usually skip the comparison that matters.

This post walks through how the two approaches differ, why the obvious comparison misleads, and how to test a wheel plan fairly before you trust it with real money.

## What each approach actually does

**Buy and hold** means owning the stock and doing nothing else. You get every dollar of upside, every dollar of downside, and the dividends.

**The wheel** sells cash-secured puts until you're assigned shares, then sells covered calls on those shares until they're called away, then starts over. You collect premium at each step. In exchange, you agree to buy at the put strike and sell at the call strike, whatever the stock does next.

That trade-off shapes everything:

- **In a strong rally,** the wheel keeps selling your upside. Shares get called away, and you're back to selling puts at higher prices. Buy and hold usually wins.
- **In a sideways market,** the wheel keeps collecting premium while buy and hold goes nowhere. The wheel usually wins.
- **In a crash,** both lose. The wheel loses a little less, because premium offsets part of the drop, but you still own the shares on the way down.

## Why "wheel return vs stock return" misleads

Comparing the two final returns side by side leaves out three things.

**1. The capital you really needed.** A cash-secured put ties up the strike × 100 in cash. If a run needed you to add money to keep going, a return on the starting amount overstates what you earned on your money. Always ask how much cash the plan needed at its worst point.

**2. How deep and how long the drops were.** A plan that returns slightly less with much smaller drawdowns can be the better plan for a real person, because people abandon strategies at the bottom. A loss also needs a bigger gain to recover: −20% needs +25%, and −33% needs +50%. Measures like the Ulcer index (the typical depth of drops below a previous high) and the longest time spent below a previous high capture this better than the final return does.

**3. That you could lower risk without options.** This is the big one. A wheel holds stock part of the time and cash the rest. So it's naturally calmer than holding 100% stock, but so is holding 60% stock and 40% T-bills. Beating 100% stock on drawdown proves nothing about the options; any mix with less stock would do that.

## The fair test: equal risk

To find out whether the options added anything, compare the wheel with a plain mix of the same stock and T-bills that had **the same worst drop**. If the wheel earned more than that mix, the options did something a simple stock and cash split couldn't. If it earned less, you could have had the same ride with less work and fewer taxable trades.

Cboe publishes two rule-based benchmarks built on the same idea, the S&P 500 BuyWrite index (BXM), which holds the index and sells a call every month, and the PutWrite index (PUT), which sells index puts against cash. They're the plain versions of the trade, and a useful yardstick for any options income plan.

When FortFolio ran this kind of test on its own plans across many stocks and ETFs (all hypothetical, with modeled option prices), the honest summary was:

- The plans delivered what they're designed for: noticeably smaller and shorter drops than holding the stock.
- At equal risk, they came out roughly even with the stock and T-bill mix: ahead on some symbols, behind on others.
- Which symbols they beat the mix on didn't carry over from one period to the next, so a good backtest on one stock wasn't a reliable sign it would suit the strategy later.

That's not a reason to avoid the wheel. It's a reason to run it for the right goal, a steadier ride and income from stocks you'd hold anyway, rather than expecting it to beat the market.

## How to run the comparison yourself

1. **Pick the stock and the rules.** Put and call delta, days to expiration, what you do when a call goes in the money, and how much cash you start with.
2. **Run the wheel on history** and record the return, the worst drop, the longest time below a high, and the most cash it needed.
3. **Run buy and hold** on the same stock over the same dates, with the same deposits.
4. **Build the equal-risk mix:** blend the stock with T-bills until its worst drop matches the wheel's, and compare returns.
5. **Check the stress periods** individually: 2020's crash and 2022's bear market tell you more than an average does.
6. **Repeat on a stock that did badly.** Testing only stocks you like today flatters every backtest.

The [Plan Report Card in FortFolio Lite](/guide/planning/#plan-report-card) does steps 2 through 5 in one report, with the equal-risk line on the chart. For a single cycle, the [wheel strategy calculator](/tools/wheel-strategy-calculator/) shows the income and cost basis at each step.

## When the wheel makes sense

- You'd be glad to own the stock through a bad year, and you'd hold it anyway.
- You value a steadier ride and regular income more than catching every rally.
- You have enough cash that one assignment doesn't take over your account.
- You're willing to keep a record, because cost basis gets complicated fast. A [wheel strategy tracker spreadsheet](/tools/wheel-strategy-tracker-spreadsheet/) helps.

## When buy and hold is the better choice

- You expect the stock to grow quickly and want all of the upside.
- You don't want the work, the record-keeping or the short-term taxes that frequent option trades create.
- Your plan only beats the stock because it holds less of it. A stock and cash mix does the same job more simply.

## The bottom line

The wheel isn't a way to beat the market; it's a way to trade upside for a smoother ride and steady premium. Judge it against buy and hold *and* against holding less stock with more cash. If it doesn't clear that second bar after costs and taxes, the simpler portfolio wins. Read [how to read a backtest honestly](/guide/reading-results/) before trusting any result, ours included.
