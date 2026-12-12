---
title: "How to read an options backtest honestly"
nav_title: "Reading results honestly"
description: "What the model gets right, where it can be wrong, and habits of a careful user."
order: 10
permalink: /guide/reading-results/
---

Every number in the lab is an estimate built on a model and on one stock's past. Treat the results as a way to compare choices and size your cash reserve, not as a forecast of what you will earn.

## What the model gets right

- The mechanics: assignment, rolling, cost basis, cash flows, commissions and tax lots are worked out trade by trade.
- The relative picture: whether a lower delta or a longer expiration helped or hurt on this stock.
- The cash you would have needed, which is often the most useful number of all.

## Where it can be wrong

| Limitation | Effect | How to reduce it |
| --- | --- | --- |
| Option prices are modeled, not real history | Premiums can be too rich or too cheap | Use real implied vol where a Cboe index exists; otherwise calibrate with your saved quotes |
| Fills assume a fixed 6% spread | Thinly traded options cost more to trade than shown | Stick to liquid options; raise the spread setting for small stocks |
| Earnings moves are averaged from the past | A record surprise is not in the model | Use the no-puts-before-earnings guard rail |
| Survivorship | You test stocks that still exist and you still like, which flatters backtests and the Rotation test most of all | Also test a stock that went badly; read the Rotation test as a comparison between lines, not as a forecast |
| Overfitting | The best of hundreds of settings looks better than it is | Use walk-forward; trust only settings that held up |
| One history | The future may be nothing like the past | Use Monte Carlo with no trend |

## Habits of a careful user

1. **Judge by out-of-sample, never in-sample.** An in-sample score of 5.5 with an out-of-sample score of −1.9 means the setting was fitted to noise.
2. **Plan cash around the bad case.** Keep enough for the 95th-percentile capital needed, from the pool Monte Carlo if you trade several symbols.
3. **Compare with doing nothing.** If a setting does not beat buy and hold or the index after costs and tax, the options are not earning their risk.
4. **Look for values that keep winning.** A delta that wins in every window is a finding. A row that won once is not.
5. **Re-check every few months.** Markets change. Re-run walk-forward and calibration, and watch forward tracking.
6. **Start small.** Trade one or two contracts on new settings until forward tracking shows they work with real prices.

## Common misreadings

- **"It returned 40% a year."** Check the drawdown and the capital needed. A high return on a small starting amount that later needed large deposits is not 40% on your money.
- **"The wheel lost, so options don't work on this stock."** Check buy and hold over the same period. If the stock fell 60%, losing 30% means the premiums helped.
- **"The optimizer says 0.35 delta."** Check agreement. If it is negative, the top row is the least reliable thing on the page.
