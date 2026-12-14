---
title: "How to Roll a Covered Call: Up, Out, or Both"
subtitle: "Rolling lets you keep your shares when a covered call goes in the money, but it's easy to roll into a worse position. Here's the decision step by step."
description: "How and when to roll a covered call: rolling out, up, or up and out, net credit vs debit, a worked example, and when to let the shares go instead."
date: 2026-12-11
tags: [rolling, covered-calls, wheel-strategy, trade-management, strategy]
---

Your stock rallied past your covered call's strike. If nothing changes, your shares get called away at expiration. Rolling is how you push that decision into the future: buy back the current call and sell a new one in the same trade.

## The three rolls

- **Roll out:** same strike, later expiration. Usually a net credit. Buys time, keeps the same cap.
- **Roll up:** higher strike, same expiration. Usually a net debit. Raises your cap but costs money now.
- **Roll up and out:** higher strike, later expiration. The common compromise, often aiming for a small net credit.

## The rule most wheel traders follow

**Roll for a net credit, or don't roll.** If you have to pay to roll, you're spending money to stay in a trade, and you're paying more than the premium you originally collected. A credit roll at least gets paid for the extra time.

## A worked example

You own 100 shares bought at $48. You sold the $50 call for $1.20. With 5 days left, the stock is at $53 and the $50 call trades at $3.15.

**Option A, let it go:** shares are called at $50. Profit: ($50 − $48 + $1.20) × 100 = $320.

**Option B, roll up and out:** buy back the $50 call for $3.15 and sell a $52 call 35 days out for $3.40.

- Net credit: $3.40 − $3.15 = $0.25 ($25).
- New cap: $52, so you'd keep $2 a share more of the upside if called away later.
- Total if called at $52: ($52 − $48 + $1.20 + $0.25) × 100 = $545.
- Cost: 35 more days of risk. If the stock falls, you still own it.

Rolling earned $225 more in the best case, in exchange for staying exposed for five more weeks.

## When rolling makes sense

- You want to keep the shares (taxes, a long-term holding, or you still like the stock).
- You can roll for a credit, ideally to a higher strike.
- No earnings report sits in the new expiration window, or you're comfortable with it.

## When to let the shares go

- The only rolls available are for a debit.
- You'd have to go many months out to get a credit. Long-dated rolls tie up the position and can turn into the habit of never taking a profit.
- Being called away at your strike is a good result. In the example, $320 on a $4,800 position in one cycle is a fine outcome; the wheel then starts again with a new put.

## Watch the ex-dividend date

An in-the-money call with little time value can be assigned early right before an ex-dividend date. If you want to keep the shares, roll before that day. See [covered calls and ex-dividend dates](/blog/strategies/covered-calls-ex-dividend-early-assignment/).

## Tools that help

FortFolio's [Today page](/guide/today/) flags in-the-money calls approaching expiration and shows the credit available for nearby rolls. Compare a roll with letting the shares go in the free [covered call roll calculator](/tools/covered-call-roll-calculator/), model the new call on its own with the [covered call calculator](/tools/covered-call-calculator/), and for the put side see [rolling cash-secured puts](/blog/strategies/rolling-cash-secured-puts/).
