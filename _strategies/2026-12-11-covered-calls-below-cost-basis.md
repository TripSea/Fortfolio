---
title: "Selling Covered Calls Below Your Cost Basis: The Math and Your Options"
subtitle: "You were assigned, the stock kept falling, and calls at your cost basis pay almost nothing. Here's how to think about the hardest moment in the wheel."
description: "Should you sell a covered call below your cost basis? The math of locking in a loss, three ways to handle shares that are underwater, and how premium affects cost basis."
date: 2026-12-11
tags: [covered-calls, cost-basis, wheel-strategy, options, strategy]
---

It's the most common question in every options-selling community. You sold a put, got assigned, and the stock kept falling. Now it's well below what you paid. A covered call at your cost basis pays pennies; one near today's price pays well but could sell your shares at a loss.

There's no single right answer, but there is a clear way to think about it.

## Why calls below cost basis are risky

If a covered call is assigned, you sell your shares at the strike. If that strike is below your cost basis, **even after counting the premium**, you've locked in a loss on the shares. The premium you collected only softens it.

Example: you were assigned at $50 after selling a put for $1.50, so your effective cost is $48.50. The stock is now $42.

- A $49 call 30 days out pays $0.15. If it's assigned, you'd make about $65 on the shares plus premium. But $0.15 is almost nothing for a month.
- A $43 call pays $1.10. If the stock rebounds and the call is assigned, you'd sell at $43 + $1.10 = $44.10 effective, about **$440 below** your $48.50 cost. You'd have turned a paper loss into a real one, right when the stock was recovering.

## Three ways to handle shares below your basis

### 1. Sell calls at or above your cost basis

Calls at or above your basis can only end two ways: you keep the premium, or you sell at breakeven or better. It works best when the stock is only modestly below your basis and volatility is high enough that those strikes still pay something. When the shares are deeply underwater, those strikes pay pennies, and this becomes waiting with extra steps.

### 2. Sell calls below your cost basis, deliberately

This isn't automatically a mistake. It's a decision to accept a defined worst case, being called away at a loss, in exchange for steady income while you wait. If you go this way:

- **Know your worst case before you sell.** Strike + premium − cost basis, times 100, is what being called away would cost you.
- **Avoid it right after a sharp drop.** Rebounds are common, and that's exactly when a low call gets assigned.
- **Prefer further-out strikes with lower delta,** so the stock has room to recover before it reaches the strike.
- **Be ready to roll the call up and out** for a credit if the stock climbs toward the strike.

### 3. Hold the shares and wait

If you still like the company and calls at your basis pay too little, it's fine to simply hold, collect any dividends, and start selling calls again when the stock recovers or volatility rises. Many experienced wheel traders do this rather than force a trade.

## Ask the real question first

Before choosing, ask: **would I buy this stock today at this price?** If the answer is no, because the business has changed, the most honest move may be to sell the shares, take the loss and redeploy the cash. Selling calls on a stock you no longer want just stretches out the decision.

## Cost basis: effective vs tax

Wheel traders talk about **effective cost basis**: what you paid for the shares minus the premiums and dividends you've kept. It's the right number for choosing call strikes and judging the whole position.

Your **tax basis** can be different. In the US, a put premium generally reduces the cost basis of shares you're assigned, but a covered call premium generally isn't subtracted from your share basis while the call is open. It's taxed when the call expires or is closed, or added to your sale proceeds if the shares are called away. Rules vary and have exceptions, so ask a tax professional before you rely on either number for taxes.

## Do the math before you sell

The free [covered call calculator](/tools/covered-call-calculator/) flags any strike that would lock in a loss against your cost basis, and the [wheel strategy calculator](/tools/wheel-strategy-calculator/) shows how each premium moves your effective basis. In [FortFolio Lite](/), the Trade Tracker keeps that basis through every roll and assignment, and the call screener uses it when it scores strikes.

## The bottom line

Selling below your cost basis can make sense, but only as a deliberate choice with the worst case written down. When in doubt, sell at or above your basis, or wait. And if you wouldn't buy the stock today, the problem isn't which call to sell.
