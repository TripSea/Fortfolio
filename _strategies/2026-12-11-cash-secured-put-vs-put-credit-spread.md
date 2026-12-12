---
title: "Cash-Secured Put vs Put Credit Spread: Which Fits Your Account?"
subtitle: "Both pay you when a stock holds above a strike. One ties up much more cash and can turn into stock ownership; the other caps your loss but can't run the wheel."
description: "Cash-secured put vs put credit spread compared: capital needed, maximum loss, return on capital, assignment, and when each one makes sense."
date: 2026-12-11
tags: [cash-secured-puts, credit-spreads, risk, options, strategy]
---

A put credit spread is a cash-secured put with a cheaper put bought underneath it as insurance. That one extra leg changes the capital you need, the most you can lose, and what happens if the stock falls.

## The two trades

**Cash-secured put:** sell one put and hold the strike × 100 in cash. If the stock ends below the strike, you buy 100 shares.

**Put credit spread (bull put spread):** sell one put and buy a lower-strike put with the same expiration. You collect less premium, but your loss is capped at the distance between the strikes minus the credit.

## Side by side

Stock at $50. Sell the $47 put for $1.00. For the spread, also buy the $42 put for $0.35.

| | Cash-secured put | Put credit spread ($47/$42) |
| --- | --- | --- |
| Premium collected | $100 | $65 |
| Cash or margin tied up | $4,700 | $500 − $65 = $435 |
| Maximum loss | $4,600 (if the stock went to $0) | $435 |
| Return on capital if it expires worthless | about 2.1% | about 14.9% |
| Breakeven | $46.00 | $46.35 |
| If the stock ends below the strike | You own 100 shares at $47 | Usually closed or settled for the capped loss |

## Why the spread's return looks so much better

It isn't free money. The spread's return on capital is higher because the capital is smaller, and the capital is smaller because the risk is capped. But when it loses, it can lose most or all of what's at risk, and a spread that ends between the strikes loses money the cash-secured put might have recovered over time by holding the shares.

Put another way: a cash-secured put's worst outcome is owning a stock that fell. A spread's worst outcome is a fixed, fast loss.

## Practical differences

- **The wheel needs the shares.** A cash-secured put can become stock you then sell covered calls on. A spread usually can't; it's a one-step trade.
- **Account type.** Spreads typically need a margin account with a higher options approval level. Cash-secured puts are often allowed in cash accounts and IRAs.
- **Costs.** Two legs mean two commissions and two bid-ask spreads, which matter more on small credits.
- **Early assignment.** The short put in a spread can still be assigned early, leaving you briefly holding shares plus a long put. Brokers handle this, but it can surprise people.

## When each makes sense

- **Cash-secured put:** you want to own the stock, you're running the wheel, or you want the simplest trade.
- **Put credit spread:** you want a defined maximum loss, a smaller account can't secure the full collateral, or you don't actually want the shares.

## Run the numbers

Use the free [cash-secured put calculator](/tools/cash-secured-put-calculator/) for the single put. For the bigger picture, read [how much money you need for the wheel](/blog/strategies/how-much-money-for-the-wheel-strategy/) and the [iron condor guide](/blog/strategies/iron-condor-guide/), which uses put credit spreads as one of its two sides.
