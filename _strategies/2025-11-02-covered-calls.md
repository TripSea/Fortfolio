---
title: "Covered Calls Explained: How They Work, With an Example"
subtitle: "Get paid for agreeing to sell shares you own at a set price. How the trade works, what it costs you, and how to manage it."
date: 2025-11-02
last_modified_at: 2026-12-29
author: FortFolio Team
tags: [covered-calls, options, assignment, risk, strategy]
description: "How covered calls work: what you're paid, what you give up, choosing a strike and expiration, assignment, dividends and rolling, with a worked example and chart."
sources:
  - title: "Expiration process and risks"
    publisher: "E*TRADE"
    url: "https://us.etrade.com/l/h/options/expiration-process-risk"
  - title: "Options exercise: frequently asked questions"
    publisher: "Options Industry Council"
    url: "https://www.optionseducation.org/referencelibrary/faq/options-exercise"
  - title: "How dividends can increase options assignment risk"
    publisher: "Fidelity"
    url: "https://fidelity.com/learning-center/investment-products/options/dividends-options-assignment-risk"
---

A covered call is a simple deal. You own 100 shares, and someone pays you today for the right to buy them from you at a set price until a set date. You keep that payment, called the **premium**, whatever happens.

In return, you give up any rise above the set price, and you still carry the risk of the shares falling. Whether that's a good trade depends on the stock, the price you pick and how you'd feel about selling.

## How a covered call works

1. **You own 100 shares.** One option contract covers 100 shares, so 300 shares can cover three calls.
2. **You sell one call option.** You choose the **strike** (the price you'd sell at) and the **expiration** (the last day of the deal).
3. **You collect the premium.** It lands in your account right away.
4. **At expiration, one of two things happens.** Below the strike, the call normally expires and you keep your shares. Above it, your shares are sold at the strike. That's called **assignment**.

It's "covered" because you already own the shares you might have to deliver. Selling a call without owning them is a different trade, with no limit on the loss.

## A worked example

You own 100 shares of a stock trading at $50. You sell one $55 call that expires in 30 days for $0.80 a share, or **$80**. Here's how you'd stand at expiration, measured from today:

| Stock ends at | Shares alone | With the covered call |
| --- | --- | --- |
| $40 | −$1,000 | −$920 |
| $45 | −$500 | −$420 |
| $50 | $0 | +$80 |
| $55 | +$500 | +$580 |
| $65 | +$1,500 | +$580 |

{% include charts/covered-call-payoff.html %}

Three numbers sum up the trade:

- **Most you can make: $580.** That's the $5 rise to the strike plus the premium.
- **Breakeven: $49.20.** That's today's price minus the premium. Below it, you're losing money.
- **Most you can lose: $4,920,** if the stock went to zero. The premium softens a drop by $80 and no more.

Above **$55.80**, you'd have been better off not selling the call. To try your own numbers, use the free [covered call calculator](/tools/covered-call-calculator/), which opens with this same example plus a $0.65 commission.

## The real cost: the upside you sell

It's easy to see the premium as extra money for doing nothing. It isn't. The buyer is paying for the gains above the strike, and the price reflects how likely those gains are.

So a covered call trades a chance at a large gain for a small, certain payment. That works in your favor when the stock drifts, dips a little or rises slowly. It works against you in a strong rally, and it doesn't protect you in a crash. A fair test always compares the result with simply holding the shares, as the table above does.

## Choosing a strike

Your first question should be: **would I be happy to sell at this price?** After that, it's a trade-off:

| Strike | Premium | Chance of selling your shares | Room for the stock to rise |
| --- | --- | --- | --- |
| Well above today's price | Small | Lower | More |
| Just above today's price | Larger | Higher | Less |
| At or below today's price | Largest | About even or higher | None |

Many sellers use **delta** as a rough guide: a call with a delta of 0.20 has very roughly a 20% chance of ending above its strike. See [what delta to sell](/blog/strategies/what-delta-to-sell-covered-calls-puts/).

Check the strike against what you paid, too. If the stock has dropped, a strike below your cost basis can lock in a loss. [Selling covered calls below your cost basis](/blog/strategies/covered-calls-below-cost-basis/) covers the choices.

## Choosing an expiration

- **A week or two:** time value fades fastest near expiration, but each premium is small. You trade more often, pay more commissions, and a sudden move leaves little time to react.
- **About 30 to 45 days:** a common middle ground, with a meaningful premium and time to adjust.
- **Several months:** a bigger premium up front, but less per day, and your upside is capped for longer.

Before you settle on a date, check whether an **earnings report** or an **ex-dividend date** falls before it.

## Which shares to use

Start with shares you already own and understand, and would be comfortable holding through a bad year. The premium won't rescue a stock you no longer want. Then check:

- **The options trade actively.** Look for a narrow gap between the bid and the ask. A wide one costs you on every trade.
- **The premium isn't suspiciously high.** A rich premium usually means the market expects a big move.
- **You'd be fine selling.** If a sale would mean a large tax bill, or you'd hate to lose the shares, think twice.

There's a fuller checklist in [how to choose stocks for the wheel](/blog/strategies/how-to-choose-wheel-strategy-stocks/).

## What happens at expiration

- **Below the strike:** the call normally expires worthless. You keep the shares and the premium, and you can decide whether to sell another call.
- **Above the strike, even by a cent:** expect to sell. Calls that finish at least $0.01 in the money are normally exercised automatically.
- **Right at the strike:** you may not know until the next business day. Option owners can still make a different choice after the market closes, so don't assume either outcome.

## Assignment before expiration

Most stock and ETF options in the US can be exercised on any day. It's uncommon, because the call's owner gives up the option's remaining time value. The main exception is **the day before an ex-dividend date**. If your call is in the money and its time value is less than the dividend, expect to lose the shares and the dividend. [Covered calls and ex-dividend dates](/blog/strategies/covered-calls-ex-dividend-early-assignment/) has the simple test.

## Managing the trade

You don't have to wait for expiration. You can:

- **Buy the call back early.** Some sellers do this once most of the premium has been earned, because the little that's left isn't worth the risk of a sudden rally.
- **Roll it.** Buy back the call and sell a later one, often at a higher strike. That can keep your shares, but it can also turn into paying more and more to avoid a sale you once agreed to. See [how to roll a covered call](/blog/strategies/rolling-covered-calls/).
- **Let the shares go.** You sell at a price you picked in advance and keep the premium. That isn't a failure; it's the deal you made.

If you sell the shares while the call is still open, you're left with an uncovered call. Close the call first, or close both together.

## Common mistakes

- **Selling calls on shares you can't bear to lose.** A rally then pushes you into expensive rolls.
- **Chasing the biggest premium.** It usually sits on the riskiest stock, or just before earnings.
- **Counting only the premium.** If you collect $80 and the shares fall $500, you're down $420.
- **Turning one good month into a yearly rate.** It assumes you can repeat the trade at the same price and never have a bad month. See [how annualized return works](/blog/strategies/annualized-return-options-premium/).
- **Forgetting taxes.** Assignment is a sale, and some covered calls can affect how long you're treated as having held the shares. See [wheel strategy taxes](/blog/strategies/wheel-strategy-taxes/) and ask a tax professional.

## When it fits, and when it doesn't

**A covered call may suit you if** you already own at least 100 shares, you'd be content to sell at the strike, and you expect the price to stay flat or rise a little.

**It probably doesn't if** you expect a big rally, you're worried about a big fall, or you want to keep the shares no matter what. A covered call only softens a fall by the premium.

## Before you sell your first one

1. Check that you own at least 100 shares and that your broker has approved you for covered calls.
2. Pick a strike you'd be happy to sell at, and compare it with what you paid.
3. Look up the next earnings report and ex-dividend date.
4. Work out the most you can make, your breakeven and the price where you'd wish you hadn't sold.
5. Use a limit order near the middle of the bid and ask.
6. Decide now what you'll do if the stock jumps past the strike.

Don't own the shares yet? A [cash-secured put](/blog/strategies/cash-secured-puts/) is the same idea from the other side: you're paid for agreeing to buy. If a fund could do the work for you, see [covered call ETFs vs. selling your own](/blog/strategies/covered-call-etf-vs-selling-covered-calls/).
