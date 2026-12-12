---
title: "Covered call and cash-secured put screeners: how scoring works"
nav_title: "The screeners"
description: "How the put and call screeners filter and score contracts, and what the edge columns add."
order: 6
permalink: /guide/screeners/
---

Both screeners pull the option chain for each symbol, keep the contracts that pass your filters, and give each one a score. The default filters keep puts with a delta between 0.05 and 0.35, at least 12% annualized return, at least a 65% chance of profit, and a bid/ask spread under 25% of the mid price. Change any of them.

<div class="guide-shot">{% include app-shot.html shot="put-screener" alt="Put screener results in FortFolio" %}</div>

The score blends four things, each ranked within its own symbol:

- **ROI:** the premium after commission, as a yearly rate on the cash or shares tied up.
- **Cushion:** how far the stock can fall (puts) before the trade loses money.
- **Liquidity:** open interest and the tightness of the spread.
- **Probability of profit:** the modeled chance the stock finishes beyond breakeven.

The scoring mode sets the weights:

| Mode | ROI | Cushion | Liquidity | Probability of profit | Emphasis |
| --- | --- | --- | --- | --- | --- |
| Shield | 30% | 30% | 10% | 30% | Cushion and probability weighted as much as ROI |
| Fortify | 45% | 25% | 5% | 25% | ROI weighted a little more |
| Siege | 70% | 12.5% | 5% | 12.5% | ROI weighted most; lower-cushion contracts score higher |
| Custom | Your sliders |  |  |  | Your own weights |

The star on each chart marks the highest score under the mode you picked: a calculation from your filters and weights, not a recommendation. Commission is taken off the premium before ROI, breakeven and cushion are worked out. Trades that expire after an earnings report are flagged, and you can exclude them.

## Rank by my saved settings

Once you have saved settings for a symbol from the Flywheel lab, the **Rank by my saved settings** toggle re-ranks that symbol's options around them: 40% the scoring mode's score and 60% how closely the option matches your saved delta and days to expiration. A trigger column shows whether today's move meets the daily-move trigger in your settings. Symbols without saved settings keep their normal score.

## Edge Mode and the edge columns

Every other number in the screener (ROI, probability of profit, cushion, delta) comes from the option's own price. Those numbers can tell you where a trade sits on the market's price curve: more premium and less safety, or the reverse. They can't tell you whether the price itself is generous. The edge columns add an independent view: what the option would be worth if the stock keeps moving the way it has.

**How it works**

1. **A volatility forecast.** FortFolio blends the stock's realized volatility over the last 10 days, 1 month, 3 months and 1 year. Earnings-reaction days are left out, because they're added back separately for options that span a report.
2. **Scenarios from the stock's own history.** Up to 10 years of daily moves are scaled to today's forecast and strung together into 20,000 possible paths to expiration. Real crash days, gaps and streaks stay in. If an option expires after an earnings report, each path also gets one of the stock's past earnings moves. Every path is centered on the forward price, so a past uptrend can't make puts look safer than they are.
3. **Fair value.** The fair value is the option's average payoff across those paths, and it's never set below the textbook (Black-Scholes) value at the same forecast. A calm history with no crash in it isn't evidence that crashes can't happen.

**The columns**

| Column | Meaning |
| --- | --- |
| fill_est | The price you can expect to sell at: mid minus your "expected fill" share of the bid/ask spread (🧭 Edge settings; 25% by default) |
| edge_$ | Expected result of selling one contract at fill_est, after commission, on the stock's own history. Positive means the option is priced above its history-based value |
| edge_ann_% | edge_$ per year, as % of the capital the trade ties up |
| pop_hist_% | Share of the historical paths where the trade ends in profit |
| tail_% | Average result of the worst 5% of paths, as % of capital (puts: the obligation to buy; covered calls: the shares plus the call) |
| iv_vs_forecast | The option's implied volatility ÷ the forecast for its life. Above 1 means it's priced for bigger moves than the stock has been making |

The **By symbol** table under the results shows the forecast, 30-day at-the-money implied volatility, **IV rank** (where today's IV sits between its past-year low and high), the realized-volatility percentile, price vs the 200-day average, and the **earnings move the options price in vs the stock's actual moves** on its last reports. FortFolio records each symbol's implied volatility every day it's screened. IV rank appears once a symbol has 60 days recorded; until then, rv_pct gives a realized-volatility reading instead.

**Edge Mode** ranks by these numbers: 55% expected value per year on capital (negative edge ranks lowest), 25% tail size and 20% chance of profit on history. Because everything is in dollars and percent of capital, the ranking is comparable across symbols. The other modes rank strikes well within a symbol but can't tell which symbol's options are richer.

**🧭 Edge settings** also let you hide options priced below their history-based value, and hide symbols trading below their 200-day average.

**Market backdrop.** Above the results, the VIX curve is shown: calm (VIX below VIX3M), flattening, or inverted. Historically, premium selling had its worst stretches when the curve was inverted.

**Index ETFs.** The first stock list is SPY, QQQ, IWM and DIA. Research on option prices has found that index options have carried the most consistent volatility premium (implied volatility above what followed), while single-stock options have carried much less. The edge columns let you see where each symbol stands today.

**Keep in mind:** this is a model of the past applied to today. A stock's next month can be unlike its last ten years, and a positive edge can still lose money on any single trade. Treat the columns as one more input. The **🧭 Signal check** shows whether they have actually lined up with results on your own saved quotes.
