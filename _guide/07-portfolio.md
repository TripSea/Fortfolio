---
title: "Trade Tracker, Roll Calculator and Income Planner"
nav_title: "Trade Tracker, rolls and income"
description: "Your trade log, pricing a roll, planning income, and where market data comes from."
order: 7
permalink: /guide/portfolio/
---

## Trade Tracker

<div class="guide-shot">{% include app-shot.html shot="trade-tracker" alt="Open short options and a position overview in the FortFolio Trade Tracker" %}</div>

Every other page reads this log, so accuracy matters. **Import trades from your broker** (Schwab, Fidelity, tastytrade or Interactive Brokers) turns each transaction into a trade: options sold and bought back, assignments, expirations, share trades and dividends. Prices include commissions and fees, so they count in your cost basis. You review every row before anything is added; cash movements, transfers and long options are listed but left out, and importing the same file twice never adds a trade twice. To enter a trade by hand, give its date, strike, expiration, contracts and price, and record an assignment as PUT_ASSIGNED or CALL_ASSIGNED. The tracker works out cost basis, realized profit and open positions. Upload or download a CSV at any time; every save is kept in the history, so you can undo.

## Roll Calculator

For each open option, the Roll Calculator shows where it stands and prices later expirations at the same strike or further out of the money (lower for puts, higher for calls), within the look-ahead and strike range you set. For each roll it shows the net credit at the mid price and at the natural price (the worst likely fill), the credit per added day, the yearly return on the roll, and the modeled chance the new option expires out of the money, and it flags earnings before the new date. Sort by whichever column matters to you.

## Income Planner

The Income Planner looks forward from your own trade log.

- **Monthly income goal.** Type the amount you'd like your options and dividends to bring in each month. The cards show what you've taken in so far this month, where that pace would end the month (from day 5 on), how many of the last 12 months reached the goal, and your average net premium per contract over the last 6 months (premium received minus buybacks).
- **What your goal takes.** Plain arithmetic: at your average net premium per contract plus your dividends, how many contracts a month the goal works out to, how many you've actually been averaging, and the goal as a yearly percentage of the money you have at work (shares at cost plus cash reserved for puts). It's a way to see whether a goal fits your account, not a target to trade toward.
- **Calendar.** Choose 30, 60 or 90 days. Each open option's expiration, earnings dates and estimated ex-dividend dates for your symbols appear on a chart and in a table, with the premium already received, the cash each put reserves, and what happens if it's assigned.
- **Cash if assigned.** A bar chart of the cash you'd need, by week, if every open put were assigned at expiration. Compare the tallest bar with the cash in your account.

Dividends and ex-dates are estimates from each company's recent history.

## Market data

The sidebar shows your source. With a Tradier token connected (👤 Account), quotes, chains and Greeks come from your Tradier account: real-time with a brokerage token, 15 minutes delayed with a sandbox token. Without one, the beta uses delayed Yahoo Finance data. If one Tradier request fails, that request falls back to Yahoo so a screen doesn't stop.

If an option comes back without Greeks, FortFolio works out implied volatility from its mid price; that estimate reads a little lower (2 or 3 points) than a broker's figure, which moves delta by about 0.02.

Daily price history comes from Yahoo first, because it is adjusted for stock splits and goes back decades, and from your Tradier account when Yahoo fails. Tradier's history isn't split-adjusted, so FortFolio detects splits and adjusts earlier prices. Dividends and earnings dates come from Yahoo.
