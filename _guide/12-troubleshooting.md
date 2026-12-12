---
title: "Troubleshooting and FAQ"
nav_title: "Troubleshooting and FAQ"
description: "Fixes for common FortFolio Lite problems, and answers to questions about trades, market data, Tradier and backtests."
order: 12
permalink: /guide/troubleshooting/
---

| Problem | Likely cause | Fix |
| --- | --- | --- |
| A screener returns no rows | Filters too tight, or the market is closed and quotes show no bid | Widen the delta range or lower the minimum return; run during market hours |
| Prices look stale | Yahoo and the Tradier sandbox are delayed about 15 minutes | Connect a Tradier brokerage token for real-time data |
| "Tradier didn't accept that token" | Token copied partly, or the wrong token type picked | Copy the whole token again; sandbox tokens only work with "Sandbox" selected |
| "Connect your Tradier account to load market data" | This site requires each user's own data connection | Connect a Tradier token under 👤 Account |
| The Today page shows a position you closed | The close was not entered in the Trade Tracker | Add the closing trade and save |
| "Too many wrong passwords" | Five failed sign-ins | Wait 15 minutes, or ask the admin to reset your password |
| A page says it hit a problem | A temporary data or network error | Refresh the page; the other pages keep working |
| The optimizer or Monte Carlo is slow | Large grid or many paths | Narrow the grid, use fewer years, or fewer paths |
| You were signed out after a refresh | Email + password sessions end when the page reloads | Sign in again; your data is saved. Provider sign-in (Continue with Google) keeps you signed in |

## FAQ

**Does FortFolio Lite place trades?** No. It never places, changes or cancels orders, and never reads your brokerage account.

**Is it investment advice?** No. It is a tool: it calculates and reports from the filters, settings and rules you choose.

**Do I need a Tradier account?** Not during the beta: without one, delayed Yahoo data is used. A free Tradier account gives better data, and real-time data with a brokerage token.

**What's the difference between the scoring modes?** Only the weights (see The screeners). Forward tracking shows how each mode's top-scored contracts actually turned out on your saved quotes.

**Why does a backtest differ from real results?** The backtest models option prices; real trades use real ones. Calibrate, check the model-check bias, and compare with forward tracking.

**Is the optimizer's top setting the one to use?** Not necessarily: settings that held up out-of-sample, especially in walk-forward mode, are more trustworthy than the in-sample winner. See Reading results honestly.

**Are the tax numbers good enough to file?** No. They are an estimate to compare strategies. Your broker's tax forms and a tax professional are the authority.

**Can I get my data out?** Yes, any time: 👤 Account → Download all my data.
