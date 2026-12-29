---
title: "Cash-Secured Puts Explained: How They Work, With an Example"
subtitle: "Get paid for agreeing to buy a stock at a price you choose. How the trade works, what can go wrong, and how to pick a strike."
date: 2025-11-03
last_modified_at: 2026-12-29
author: FortFolio Team
tags: [cash-secured-puts, options, assignment, risk, strategy]
description: "How cash-secured puts work: the premium, the cash you set aside, breakeven, assignment, choosing a strike and the real risk, with a worked example and chart."
sources:
  - title: "Managing cash-secured equity puts"
    publisher: "Charles Schwab"
    url: "https://www.schwab.com/learn/story/managing-cash-secured-equity-puts"
  - title: "Expiration process and risks"
    publisher: "E*TRADE"
    url: "https://us.etrade.com/l/h/options/expiration-process-risk"
  - title: "Options exercise: frequently asked questions"
    publisher: "Options Industry Council"
    url: "https://www.optionseducation.org/referencelibrary/faq/options-exercise"
---

When you sell a cash-secured put, you agree to buy 100 shares of a stock at a price you choose, any time until a set date. Someone pays you for that promise today, and you keep the payment whatever happens. You also set aside enough cash to buy the shares.

If the stock stays above your price, you keep the payment and never buy. If it falls below, you buy the shares, even if they're now worth much less. That second part is the real risk.

## How a cash-secured put works

1. **Pick a stock you'd be willing to own.** One contract is 100 shares.
2. **Sell one put option.** You choose the **strike** (the price you'd pay) and the **expiration** (the last day of the promise).
3. **Collect the premium and set aside the cash.** That's the strike times 100. Your broker holds it until the trade ends.
4. **At expiration, one of two things happens.** Above the strike, the put normally expires and your cash is free again. Below it, you buy 100 shares at the strike. That's called **assignment**.

## A worked example

A stock trades at $50, and you'd be glad to own it at $45. You sell one $45 put that expires in 30 days for $1.00 a share. You receive **$100** and set aside **$4,500**.

Here's how you'd stand at expiration, next to simply buying 100 shares today:

| Stock ends at | Cash-secured put | Buy the shares today |
| --- | --- | --- |
| $60 | +$100 | +$1,000 |
| $50 | +$100 | $0 |
| $45 | +$100 | −$500 |
| $44 | $0 | −$600 |
| $40 | −$400 | −$1,000 |
| $30 | −$1,400 | −$2,000 |

{% include charts/cash-secured-put-payoff.html %}

Four numbers sum up the trade:

- **Most you can make: $100.** The premium, and nothing more, however high the stock goes.
- **Breakeven: $44.** The strike minus the premium. This is also what the shares really cost you if you're assigned.
- **Most you can lose: $4,400,** if the stock went to zero.
- **Return if the put expires: 2.2%** on the $4,500 set aside, for 30 days.

Count the premium only once. If the stock ends at $40 and you're assigned, your shares cost $44 each after the premium and are worth $40, so you're down $400. The $100 is already in that number.

To try your own trade, use the free [cash-secured put calculator](/tools/cash-secured-put-calculator/), which opens with this same example plus a $0.65 commission.

## A put isn't the same as a limit order

People often describe this trade as being paid to place a limit order. It's a helpful picture, but there are three differences:

- **You might not get the shares.** If the stock dips to $43 and is back at $46 by expiration, you probably won't have bought. A limit order at $45 would have filled.
- **You can't simply cancel.** If bad news arrives, you'd have to buy the put back, often at a loss.
- **You miss the rally.** If the stock jumps to $60, you keep $100 while a buyer made $1,000.

The premium is your pay for accepting those terms.

## Choosing a strike

First ask: **would I still want these shares at this price if the news were bad?** That's usually when you get them. Then weigh the trade-off:

| Strike | Premium | Chance of buying the shares | Cushion before you lose money |
| --- | --- | --- | --- |
| Well below today's price | Small | Lower | Larger |
| Just below today's price | Larger | Higher | Smaller |
| At today's price | Larger still | About even | Only the premium |

Many sellers use **delta** as a rough guide: a put with a delta of 0.20 has very roughly a 20% chance of ending below its strike. See [what delta to sell](/blog/strategies/what-delta-to-sell-covered-calls-puts/).

## Choosing an expiration

- **A week or two:** time value fades fastest near expiration, but each premium is small and a sudden drop leaves little time to react.
- **About 30 to 45 days:** a common middle ground.
- **Several months:** more premium up front, but less per day, and your cash is tied up for longer.

Check for an **earnings report** before the expiration you pick. Premiums rise ahead of earnings because the stock may jump or gap down, so the extra money comes with extra risk.

## Which stocks to use

The premium should be the last thing you look at. Check these first:

- **You'd own it anyway.** Assume you'll be assigned at a bad moment, and ask whether you'd be comfortable holding.
- **The options trade actively,** with a narrow gap between the bid and the ask.
- **One contract fits your account.** A $45 strike needs $4,500 and a $150 strike needs $15,000. If one assignment would take up most of your money, the stock is too expensive for this trade. See [how much money you need for the wheel](/blog/strategies/how-much-money-for-the-wheel-strategy/).
- **You're not repeating the same bet.** Five puts on similar companies can all be assigned in the same week.

## What happens at expiration

- **Above the strike:** the put normally expires worthless and your cash is free.
- **Below the strike, even by a cent:** expect to buy. Puts that finish at least $0.01 in the money are normally exercised automatically.
- **Right at the strike:** you may not know until the next business day.

You can also be assigned early on most US stock and ETF options. It's uncommon, and more likely when a put is deep in the money with almost no time value left.

## If the stock falls

You have three choices, and none of them undoes the drop:

- **Take the shares.** You own them at the strike, less the premium. You can hold them, sell them or [sell covered calls](/blog/strategies/covered-calls/) on them. Doing this over and over is called the **wheel**.
- **Roll the put.** Buy it back and sell a later one, often at a lower strike. It only makes sense for a net credit on a stock you still want. See [rolling cash-secured puts](/blog/strategies/rolling-cash-secured-puts/).
- **Close it and take the loss.** If the reason you wanted the stock is gone, this is often the cleanest answer.

## Common mistakes

- **Selling puts on stocks you don't want** because the premium looks good.
- **Using all your cash.** If every put is assigned at once, you own a lot of falling stock and have nothing left to work with.
- **Treating the cushion as safety.** A stock can drop 20% overnight. A 12% cushion won't stop that.
- **Turning one good month into a yearly rate.** Repeating 2.2% twelve times looks like about 27% a year, but it assumes the same price every month and no losses. Real results include the months when the stock falls. See [how annualized return works](/blog/strategies/annualized-return-options-premium/).
- **Forgetting taxes.** If you're assigned, the premium lowers the cost basis of your shares. See [wheel strategy taxes](/blog/strategies/wheel-strategy-taxes/) and ask a tax professional.

## When it fits, and when it doesn't

**A cash-secured put may suit you if** you have the cash, you'd like to own the stock at a lower price, and you expect it to stay flat or rise.

**It probably doesn't if** you think the stock is about to jump (you'd miss it), you think it could fall hard, or you may need the cash before expiration.

If you want a smaller, fixed maximum loss and don't care about owning the shares, compare it with a [put credit spread](/blog/strategies/cash-secured-put-vs-put-credit-spread/). If you already own the shares, look at [covered calls](/blog/strategies/covered-calls/).

## Before you sell your first one

1. Check that you have the strike times 100 in cash and that your broker has approved you for cash-secured puts.
2. Pick a strike you'd be glad to pay, even after bad news.
3. Look up the next earnings report.
4. Work out your breakeven, and what you'd lose if the stock fell 20%.
5. Use a limit order near the middle of the bid and ask.
6. Decide now what you'll do if you're assigned.
