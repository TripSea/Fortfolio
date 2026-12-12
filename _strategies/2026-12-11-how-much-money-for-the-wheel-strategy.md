---
title: "How Much Money Do You Need for the Wheel Strategy?"
subtitle: "The real minimum is one put's collateral. The comfortable minimum is enough to survive an assignment without your whole account riding on one stock."
description: "How much money you need to start the wheel strategy: the collateral math, why one stock shouldn't take over your account, and how to wheel a small account."
date: 2026-12-11
tags: [wheel-strategy, cash-secured-puts, small-account, position-sizing, strategy]
---

The short answer: one contract needs **the strike × 100** in cash. A $25 strike ties up $2,500. That's the floor, and it's also where most small-account problems start.

## The collateral math

A cash-secured put is "secured" because you hold enough cash to buy 100 shares at the strike if you're assigned. So the money you need depends entirely on the stock's price:

| Put strike | Cash per contract |
| --- | --- |
| $10 | $1,000 |
| $25 | $2,500 |
| $50 | $5,000 |
| $100 | $10,000 |
| $200 | $20,000 |

If you're assigned, that cash becomes 100 shares, and you then sell covered calls on them. Nothing extra is needed for the call: the shares cover it.

## Why the floor isn't the right number

With exactly $2,500 and a $25 put, one bad stock is your whole account. If it falls 40% after assignment, the account is down nearly 40%, the calls at your cost basis pay almost nothing, and you can't do anything else until it recovers.

The wheel works best when no single assignment dominates. A common guide among wheel traders is to keep any one stock to a modest share of the account, often somewhere around 5% to 20% depending on how many positions you want, and to keep some cash free for the next opportunity. Those are habits, not rules, but the logic holds: the more positions you can spread across, the less one surprise hurts.

| Account | What it can do |
| --- | --- |
| Under about $5,000 | One wheel at a time on a lower-priced stock or ETF. Fine for learning; concentrated by nature. |
| About $5,000 to $25,000 | Two to five positions on stocks or ETFs priced roughly $10 to $60. |
| About $25,000 to $100,000 | Several positions, including some well-known large companies. |
| Above about $100,000 | Wide choice of underlyings and room to keep cash in reserve. |

## Small-account traps

- **Picking stocks for their price, not their quality.** A $4 stock with a juicy premium is often juicy for a reason. Sell puts only on companies you'd be glad to own through a bad year.
- **Using margin to stretch.** Selling more puts than your cash covers turns a conservative strategy into a leveraged one. A market drop can then force you to sell at the worst time.
- **Chasing the annualized number.** A 60% annualized return on a single trade usually means the market expects a big move.
- **No room for a second step.** After assignment you need patience, not more cash, but you do need the account to survive the drawdown emotionally.

## Ways to start smaller

- **Begin with shares you already own.** If you have 100 shares of something, a covered call needs no extra cash.
- **Use a lower-priced ETF** instead of a single stock, for built-in diversification.
- **Paper trade first.** Run the wheel on paper for a few months to learn how assignments, rolls and cost basis feel before using real money. FortFolio Lite's [paper autopilot](/guide/automations/) can run a paper account for you.

## Check the numbers before you commit

The free [cash-secured put calculator](/tools/cash-secured-put-calculator/) shows the cash each put ties up and its return, and the [wheel strategy calculator](/tools/wheel-strategy-calculator/) models a full cycle. In FortFolio Lite, the [Plan Builder](/guide/planning/) starts from the cash you have and shows which symbols it can cover, how many lots, and the most money a plan would have needed on history.
