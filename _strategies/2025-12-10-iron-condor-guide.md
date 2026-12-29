---
title: "Iron Condor Strategy: How It Works, With a Worked Example"
subtitle: "Four options, one range, and a loss that's capped but usually several times bigger than the gain. Here's the math before you try one."
date: 2025-12-10
last_modified_at: 2026-12-29
author: FortFolio Team
tags: [iron-condor, credit-spreads, options, risk, strategy]
description: "How an iron condor works: the four legs, max profit, max loss, breakevens, wing width, exits and assignment, with a worked example and payoff diagram."
sources:
  - title: "The iron condor options strategy"
    publisher: "Fidelity"
    url: "https://www.fidelity.com/viewpoints/active-investor/iron-condor-strategy"
  - title: "Iron Condors: What They Are and How to Use Them"
    publisher: "Charles Schwab"
    url: "https://www.schwab.com/learn/story/iron-condors-what-they-are-and-how-to-use-them"
  - title: "Benefits of index options: European style"
    publisher: "Cboe"
    url: "https://www.cboe.com/tradable_products/index-options-benefits-european-style"
  - title: "Benefits of index options: tax treatment"
    publisher: "Cboe"
    url: "https://www.cboe.com/tradable_products/index-options-benefits-tax-treatment/"
---

An iron condor pays you if a stock or index stays inside a range until expiration. You collect a credit on day one. If the price stays between your two short strikes, you keep all of it. If it moves too far either way, you lose, but never more than an amount you know before you start.

That capped loss is the appeal. The catch is that it's usually several times larger than the most you can make.

## The four legs

An iron condor is two credit spreads with the same expiration, one on each side of the price:

- **Put credit spread, below the price:** sell a put, and buy a cheaper put with a lower strike.
- **Call credit spread, above the price:** sell a call, and buy a cheaper call with a higher strike.

The two options you sell bring in the money. The two you buy, called the **wings**, cost some of it back and cap your loss. If put credit spreads are new to you, start with [cash-secured puts vs put credit spreads](/blog/strategies/cash-secured-put-vs-put-credit-spread/).

## A worked example

An index ETF trades at $500. With 45 days to expiration you place this trade:

| Leg | Strike | Price |
| --- | --- | --- |
| Buy put | $460 | −$2.00 |
| Sell put | $470 | +$3.10 |
| Sell call | $530 | +$1.80 |
| Buy call | $540 | −$0.70 |
| **Net credit** | | **$2.20 ($220 a contract)** |

Everything else follows from those numbers:

- **Most you can make** = the credit: **$220**, if the ETF ends between $470 and $530.
- **Most you can lose** = the wing width minus the credit: $10.00 − $2.20 = $7.80, or **$780**. That happens at or below $460, or at or above $540.
- **Breakevens** = the short strikes, moved out by the credit: $470 − $2.20 = **$467.80** and $530 + $2.20 = **$532.20**.

{% include charts/iron-condor-payoff.html %}

Only one side can lose, because the price can't end below $470 and above $530 at the same time. That's why brokers typically ask for margin on just one of the two spreads.

## Why a high win rate isn't enough

Here you risk $780 to make $220. If every trade ended in a full win or a full loss, you'd need to win **78% of the time** just to break even ($780 ÷ $1,000).

So what are the real odds? In a standard pricing model, using the volatility behind these example prices, they come out at roughly:

- **68%** that the ETF ends between the short strikes and you keep the full $220
- **18%** that it ends beyond a long strike and you lose the full $780
- **14%** that it lands in between, for a smaller gain or loss

Add those up and the average trade loses a little: about $25, before commissions. That isn't a quirk of the example. Option prices already include the odds, so the credit is roughly fair pay for the risk, not a bonus. An iron condor comes out ahead over time only if the market moves less than option prices expected, and nobody knows that in advance.

It also explains why results can mislead. A run of small wins is normal, and one full loss here wipes out about three and a half of them.

## Choosing the strikes

**Short strikes.** Many traders pick them by delta, which doubles as a rough estimate of the chance an option ends in the money. The short options above have deltas of about 0.15. Closer strikes pay more and get tested more often. The trade-off works the same way as it does for a single option, covered in [what delta to sell](/blog/strategies/what-delta-to-sell-covered-calls-puts/).

**Wing width.** Wider wings bring in more credit and add more risk, and the risk grows faster. With the same short strikes:

| Wing width | Credit | Most you can lose | Win rate needed to break even* |
| --- | --- | --- | --- |
| $5 | $125 | $375 | 75% |
| $10 | $220 | $780 | 78% |
| $20 | $340 | $1,660 | 83% |

<small>*If every trade were a full win or a full loss. Example prices for one contract.</small>

Narrow wings aren't automatically better. You may need more contracts to collect the same credit, and four commissions and four bid-ask spreads take a bigger bite out of a small one.

**Expiration.** Around 30 to 45 days is common. The options lose time value at a useful pace, and there's room to react if the price moves toward a strike.

## Managing the trade

Decide your exits before you open it. Common rules include:

- **Take profits early.** Many traders buy the condor back once they've made about half the credit. Here, that means paying about $1.10 to close a trade opened at $2.20.
- **Set a loss limit.** Some traders close when the loss reaches one or two times the credit, here $220 to $440, instead of waiting for the full $780. A fast move or an overnight gap can still jump past the limit.
- **Close before the last week or so.** Near expiration, a small move in the price can swing the condor from a win to a loss.

**Adjusting.** If the price moves toward one side, some traders roll the other side closer to collect more credit. That lowers the most you can lose, but it also narrows your range, so a reversal can hurt you. Closing the trade is often the simpler answer.

## Assignment: stocks and ETFs vs indexes

- **Stock and ETF options** can be assigned any time before expiration. The risk is highest on an in-the-money short call just before an ex-dividend date. If the price ends between a short strike and its wing, you can also end up holding a stock position over the weekend that you didn't plan for.
- **Broad index options**, such as those on the S&P 500 index, are generally European-style and settle in cash. They can't be assigned early, and no shares change hands. In the US they may also qualify for different tax treatment, so check with a tax professional.

## When it fits, and when it doesn't

**An iron condor may suit you if** you expect a quiet market, you want a known maximum loss, and your account is approved for spreads (usually a margin account).

**Think twice when:**

- **Earnings or another big event** falls before expiration. A gap can jump straight over your short strike.
- **The options are thinly traded.** You pay the bid-ask spread on four legs going in and four coming out.
- **Volatility is very low.** The credits are small, and you're paid little for the same maximum loss.
- **The full loss would hurt.** Size the trade by the most you can lose, not by the credit. Several condors on similar stocks can all lose on the same day.

## How it compares with selling covered calls and puts

| | Iron condor | Cash-secured put | Covered call |
| --- | --- | --- | --- |
| What you need the price to do | Stay in a range | Stay flat or rise | Stay flat or rise a little |
| Most you can lose | Wing width minus the credit | The strike minus the premium | The share price minus the premium |
| If you're wrong | A fixed loss, then it's over | You buy the shares | You keep falling shares, or miss a rally |
| Can it become the wheel? | No | Yes | Yes |

A cash-secured put or covered call that goes wrong leaves you with shares, which can fall much further or recover. A condor that goes wrong is simply a loss. Neither is better for everyone.

## Before you place one

1. Work out the most you can make, the most you can lose and both breakevens.
2. Check for earnings, dividends and major economic news before expiration.
3. Write down your profit target and your loss limit.
4. Try it on paper first, and track every trade, including the full losses.

Selling the simpler, single-option version? The free [cash-secured put calculator](/tools/cash-secured-put-calculator/) shows the return, breakeven and cash needed for any put.
