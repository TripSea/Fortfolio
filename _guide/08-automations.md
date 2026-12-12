---
title: "Options alerts by email or Discord, and the paper autopilot"
nav_title: "Automations"
description: "Market-day reports by email or Discord, saved screens, and paper trading on autopilot."
order: 8
permalink: /guide/automations/
---

Automations send you a short report on market days, so you don't have to open the app to know where your positions stand.

1. **⏰ Automations → Automations on**, then pick when: about 30 minutes after the open, midday, and/or about 45 minutes before the close. Weekends and market holidays are skipped.
2. **Choose what goes in the report:** your Today alerts (built from the same alert rules as the Today page), and the top results of any saved screens. Tick **Only send when an alert matched or a screen found something** to skip quiet days.
3. **Choose where it goes:**
   - **Email** goes to your account's email address (when the site has email set up).
   - **Discord**: in your Discord server, open *Server Settings → Integrations → Webhooks → New Webhook*, choose the channel, copy the webhook URL and paste it here. Only discord.com webhook addresses are accepted, and the address is stored encrypted. Treat it like a password: anyone with it can post to that channel.
4. **Preview the next message** shows the report as it would look right now. **Send me a test message** delivers it to the channels you chose. Press **Save** to keep your settings.

**Saving a screen.** After running the Put or Call Screener, open **⏰ Save this screen for automations** under the results, name it and press **Save screen**. It saves the symbols, filters and scoring settings (up to 5 screens of up to 40 symbols each). Each scheduled run re-runs the screen with live prices and includes the top results. Saved screens can be deleted from the Automations page. **Recent runs** shows when each report went out and whether anything failed.

Reports are the output of your own filters and rules. They don't tell you what to trade.

**Save real quotes for forward tracking** (on by default). With it ticked, each saved screen's results are saved for forward tracking every time it runs, and once a day the first scheduled run also saves put quotes for your own symbols plus a short list of liquid ETFs (SPY, QQQ, IWM, DIA, XLP, XLU, XLV, XLF, GLD, TLT, EEM, SCHD), and call quotes on any symbol where you hold at least 100 shares. That gives forward tracking and **Calibrate** a steady supply of real prices even on days you don't open the app. On a home computer, automations only run when the scheduled task is set up (`scripts\schedule_automation.ps1`) and the computer is on.

**Paper autopilot (paper trades only).** For an account you use for paper trading, the Automations page can keep a flywheel plan going in the Trade Tracker by itself. Turn it on, enter the paper account's starting cash and how many puts to keep working per symbol (leave that blank and save to set it from the shares you hold, one put per 100 shares). Choose the **Plan style**: with *Steadier ride*, every new put waits for the plan's dip filter (RSI at or below 45 and MACD above its signal line), as in the Plan Builder's steadier plan. For a brand-new paper account, tick **Buy the starting shares at the next run**: the next run buys 100 shares per lot of each symbol at the price then, once, so the plan starts with shares and puts the way the backtests do. Once a day, in your first automation slot, it:

1. settles options that expired: a put that finished in the money is assigned at its strike, the rest are marked expired (judged on that day's close);
2. rolls a covered call that is in the money on its expiration day: buys it back and sells the highest strike 30 to 120 days out (at or above the old strike and your cost basis) that pays a credit;
3. logs a dividend after each ex-date, using the most recent dividend per share (an estimate);
4. sells one call per 100 uncovered shares near 0.35 delta and 17 to 45 days out, never below cost basis;
5. keeps each symbol's puts working near 0.25 delta when the paper cash covers the collateral and the symbol's position cap allows; symbols with a Cboe volatility index wait until premium is rich, the plan's own rule;
6. with **Build shares** ticked, uses the net premium and dividends each symbol has earned since you ticked it to buy whole shares of that symbol at the current price. It never spends cash held for open puts, and new puts are sold before shares are bought. Each new 100 shares gets a covered call the same morning. The Automations page shows how much is waiting to buy shares.

**Position cap per symbol.** A new put waits once a symbol's shares (in lots of 100) plus its open puts reach its cap. A symbol you don't list gets 2 × its puts to keep working, the same cap the Plan Builder's backtests use: a flywheel lot's cash covers 100 shares plus one put's collateral, about two lots of shares. So after a put is assigned, the symbol holds its shares and sells calls but no new put until the position shrinks or you raise the cap. Enter a different cap as SYMBOL NUMBER (for example TLT 30), or 0 for no cap. As in the backtests, the cap only stops new puts: **Build shares** keeps buying past it.

**A call in the money on its expiration day** is **reset** (the default for new paper accounts): bought back, with a new call sold near the target delta the same morning. **Roll** keeps the old rule of rolling it up and out for a credit. The trade-off is explained in the full guide in the app (**Help** in the sidebar).

**No new covered calls on** lists symbols that keep their shares and puts but sell no new calls. Open calls run to expiration, and one in the money on its expiration day is bought back rather than rolled or replaced. It's meant for symbols whose calls sell too cheaply for the plan (the track record's call-price check).

**Retire at the next run** leaves a symbol cleanly. The next run buys back its open options at the quote, sells its shares at the price then, and removes its lot. If an option has no quote that morning, the shares wait too, so a call is never left without its shares. To swap one symbol for another:
1. List the old symbol here.
2. Add the new one to the lots.
3. Tick **Buy the starting shares**.

The old symbol's sale pays for the new shares the same morning, and the page lists retired symbols with their dates.

**Track record.** Each day the autopilot runs, the account is valued: cash, shares at the day's price, and open options at the mid of their quotes (what buying them back would cost). The Automations page charts it next to SPY and next to buy & hold of the same symbols bought on the first day (both price only, so the account, which collects its dividends, is favored by about their dividend yield). It also checks four decision rules and shows a status:
- **Worst drop** no deeper than -20%.
- **Option spreads:** the median bid/ask spread on the options it sold no wider than 25% of the mid, the widest the backtests were checked with.
- **Call prices vs the backtest:** the median implied volatility of the calls it sold, divided by the symbol's Cboe volatility index, at least 0.85. The backtests assume 0.9. An account of single stocks without a volatility index skips this check once five calls are logged: their backtests price options from the stock's own volatility, which real chains matched in December 2026.
- **Time running:** at least 6 months before reading anything into the results.

*On track* means every rule is met, *Running* means none is broken but some need more time or data, and *Off track* means one is broken. The morning message carries a one-line summary every day, the full table on Mondays, and always goes out when the status is Off track. **Start the track record over** clears it, for example after changing the plan.

Every row it writes is marked PAPER and carries a reference, so a second run on the same day never adds a trade twice. The morning message lists what it did. It never places a broker order, and its prices are estimates from the quotes at the time, so paper results will differ from real fills. **Run the paper autopilot now** on the Automations page runs it on demand.
