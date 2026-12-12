---
title: "How to Backtest the Wheel Strategy Without Fooling Yourself"
subtitle: "Most wheel backtests you'll find online look better than reality. Six common mistakes explain most of the gap. Here's how to avoid them."
description: "How to backtest the wheel strategy honestly: real option prices, survivorship bias, bid-ask costs, early assignment, dividends, and comparing against buy and hold."
date: 2026-12-11
tags: [wheel-strategy, backtesting, research, risk, strategy]
---

A backtest replays a strategy on past data to see how it would have done. For the wheel, it's easy to build one that looks great and tells you very little. These are the mistakes that most often make a wheel backtest too optimistic, and how to fix each one.

All backtest results are hypothetical. They don't account for every real-world cost or decision, and past results don't predict future ones.

## 1. Using modeled option prices instead of real ones

Many backtests don't have historical option prices, so they calculate them from a formula and an estimated volatility. That estimate is usually too smooth: it misses how premiums spike before earnings and collapse after them.

**Fix:** use historical option quotes when you can get them. If you must model prices, use each stock's actual implied volatility history, not a single constant, and treat the results as rough.

## 2. Survivorship bias

Testing on today's list of stocks quietly removes every company that went bankrupt, was delisted or got acquired along the way, which are exactly the stocks that would have hurt a put seller most.

**Fix:** use a historical constituent list (what was actually in the index at each date), including the stocks that later disappeared.

## 3. Trading at the midpoint

Filling every trade at the midpoint between the bid and the ask is common and unrealistic, especially for less liquid options and for rolls, which cross the spread twice.

**Fix:** assume you sell at the bid (or somewhere between the bid and the midpoint) and buy at the ask. Include commissions and per-contract fees.

## 4. Ignoring early assignment and dividends

Covered calls can be assigned early before an ex-dividend date, and the backtest should handle that. Shares you hold should also collect dividends, or the comparison with buy and hold is unfair.

**Fix:** model ex-dividend dates and the time value vs dividend test. See [covered calls and ex-dividend dates](/blog/strategies/covered-calls-ex-dividend-early-assignment/).

## 5. Choosing the rules after seeing the results

Trying 50 combinations of delta, expiration and roll rules and keeping the best one finds the combination that fit the past, not one that will work in the future.

**Fix:** decide the rules first, or test on one period and confirm on a different one you didn't look at while choosing.

## 6. Comparing against the wrong benchmark

A wheel backtest should be compared with simply buying and holding the same stocks, with dividends reinvested, over the same period, using the same capital. Comparing with cash or a savings account flatters almost any strategy.

**Fix:** see [wheel strategy vs buy and hold](/blog/strategies/wheel-strategy-vs-buy-and-hold/) for a fair setup.

## What to look at besides the return

- **Worst drawdown:** the deepest fall from a high point, and how long recovery took.
- **Cash needed:** the most collateral the plan ever needed at once.
- **Time stuck below cost basis** after assignments.
- **How results vary by stock.** A strategy that only worked on two names isn't a strategy.

## Testing it yourself

FortFolio Lite's [Plan Builder](/guide/planning/) replays a plan on historical data and reports the cash it would have needed, the worst drawdown and how it compared with holding the shares, with results labeled hypothetical. You can also run a [paper account](/guide/automations/) forward in time, which avoids most of these problems because it uses prices as they actually happen.
