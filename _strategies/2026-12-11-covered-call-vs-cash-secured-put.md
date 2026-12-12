---
title: "Covered Call vs Cash-Secured Put: Same Risk, Different Starting Point"
subtitle: "On paper the two trades look almost identical. In practice they differ in what you start with, how dividends work, and what happens next."
description: "Covered call vs cash-secured put: why the payoffs are nearly the same, the real differences (starting point, dividends, taxes, management), and when to use each."
date: 2026-12-11
tags: [covered-calls, cash-secured-puts, wheel-strategy, options, strategy]
---

A covered call and a cash-secured put at the same strike and expiration have almost the same payoff. Both make a small, capped profit if the stock rises or holds, and both lose roughly like owning the stock if it falls. That's not a coincidence; it's a relationship called put-call parity. So why do traders treat them so differently?

Because they start from different places, and the details around the payoff aren't the same.

## The core difference

| | Covered call | Cash-secured put |
| --- | --- | --- |
| You start with | 100 shares | Cash for 100 shares at the strike |
| You're paid to agree to | Sell your shares at the strike | Buy shares at the strike |
| If assigned | Your shares are sold | You buy the shares |
| Best outcome | Stock ends at or just below the strike | Stock ends above the strike |
| Main risk | The stock falls (you own it); you miss gains above the strike | The stock falls below your breakeven |
| Dividends | You collect them while you hold the shares | None until you own the shares |

## Why the payoffs match

Owning 100 shares and selling a call gives you: limited upside (capped at the strike plus premium) and the stock's downside, offset by the premium. Holding cash and selling a put at the same strike gives you: limited upside (the premium) and, below the strike, the stock's downside offset by the premium. At the same strike, the two premiums differ by about the in-the-money amount, interest and dividends, so the totals land in nearly the same place.

## The differences that matter

**1. What you already have.** If you own the shares, a covered call is the natural trade. If you have cash and want to own the stock, a put gets paid while you wait.

**2. Dividends.** Covered call sellers collect the dividend while they hold the shares, but a call deep in the money can be assigned early just before an ex-dividend date. Put sellers don't get dividends, and put prices already reflect them. See [covered calls and ex-dividend dates](/blog/strategies/covered-calls-ex-dividend-early-assignment/).

**3. Interest on cash.** The cash behind a put can often sit in a money market or T-bills while it secures the trade, depending on your broker. That income is part of the put's return.

**4. Taxes.** They're treated differently. Covered calls can affect the holding period of your shares, and assignment on either side changes your cost basis or sale price. Ask a tax professional before you trade in a taxable account.

**5. Commissions and steps.** Starting from cash, a put is one trade. Buying shares and then selling a call is two.

## When to use which

- **You own the stock and would sell at a higher price:** covered call.
- **You want the stock but at a lower price:** cash-secured put.
- **You want both:** that's the [wheel strategy](/tools/wheel-strategy-calculator/): puts until assigned, calls until called away.

## Compare them on your own numbers

Run the same stock, strike and expiration through the free [covered call calculator](/tools/covered-call-calculator/) and [cash-secured put calculator](/tools/cash-secured-put-calculator/). FortFolio Lite's [screeners](/guide/screeners/) score both sides on return, cushion, liquidity and chance of profit, so you can compare them across every strike at once.
