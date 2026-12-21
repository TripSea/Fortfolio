---
title: "Rolling Cash-Secured Puts: When to Roll, When to Take Assignment"
subtitle: "A roll can buy time and lower your strike. It can also turn a small loss into a long one. Here's how to tell the difference."
description: "How to roll a cash-secured put: rolling down and out, the net credit rule, credit per added day, when to take assignment instead, and a worked example."
date: 2026-12-11
tags: [cash-secured-puts, rolling, wheel-strategy, options, strategy]
---

Sooner or later a put you sold goes against you. The stock drops toward your strike, the option you sold for $1.00 now costs $2.50 to buy back, and expiration is a few days away. You have three choices: let it be assigned, close it for a loss, or roll it.

Rolling is the most popular answer, and often the right one. It's also the easiest way to hide a losing trade from yourself. Here's how it works and how to decide.

## What rolling a put means

Rolling means **buying back the put you sold and selling a new one with a later expiration**, usually as a single order. Most rolls also change the strike:

- **Roll out:** same strike, later date. Buys time.
- **Roll down and out:** lower strike, later date. Buys time and lowers the price you'd pay if assigned. This is the most common defensive roll.
- **Roll up and out:** higher strike, later date. Collects more premium after the stock has risen, but raises your purchase price and your risk.

## The rule that matters most: roll for a net credit

A roll is only worth it if the new put pays **more** than the old one costs to close. That difference is the net credit.

If you have to pay to roll (a net debit), you're spending money to keep a losing position open. You'd usually do better taking assignment or closing the trade and starting fresh.

## A worked example

You sold a $50 put for $1.20 with 30 days to go. With 3 days left, the stock is at $48.

- Buying back the $50 put costs about $2.20 (mostly the $2 it's in the money).
- A $48 put 35 days out pays about $2.45.
- Rolling down and out collects a net credit of about $0.25, or $25 a contract.

Is that a good roll? You've lowered your potential purchase price from $50 to $48, collected $25 more, and kept $4,800 tied up for another 35 days. The credit per added day is about $0.71 a contract, and the new breakeven is $46.55: the $48 strike minus the $1.45 of net premium you have kept across both trades.

Now compare the alternative: take assignment at $50, own the shares at an effective $48.80 ($50 minus $1.20), and start selling covered calls. Neither is obviously better. It depends on whether you still want the stock and how much premium the calls would pay. To run the same comparison on your own put, use the free [cash-secured put roll calculator](/tools/cash-secured-put-roll-calculator/).

## When rolling makes sense

- **You still want to own the stock at the new strike**, and nothing about the company has changed.
- **You can roll for a meaningful net credit** without going far out in time. A tiny credit for three more months of risk isn't worth much.
- **The stock dipped with the market**, not on bad company news.
- **There's no earnings report** inside the new expiration that you'd rather avoid.

## When to take assignment instead

- **The roll needs a debit**, or only a token credit.
- **The reason you sold the put has changed:** bad earnings, a guidance cut, a broken thesis. Rolling doesn't fix a stock you no longer want.
- **You're happy to own the shares** at your effective price and sell covered calls. That's simply the next step of the wheel.
- **You've rolled several times already.** Repeated rolls on a falling stock tie up cash for months and can turn a small loss into a large one.

## When to close the trade

Sometimes the best move is to buy the put back, take the loss and move on, especially when the stock broke down on news or the position has grown too large for your account. A clean loss frees your cash for a better trade.

## How to compare roll choices quickly

For each possible roll, look at:

| What to check | Why it matters |
| --- | --- |
| Net credit at the mid price | The headline number |
| Net credit at the natural price | What you'd likely get if you trade at the bid and ask |
| Credit per added day | Whether the extra time is worth it |
| New strike and breakeven | What you'd own the stock at |
| Chance the new put expires out of the money | How likely you are to face this again |
| Earnings before the new expiration | A known risk you can avoid |

[FortFolio's Roll Calculator](/guide/portfolio/) prices every available roll for an open option this way, at the mid and at the worst likely fill, and flags earnings before each new date.

## The bottom line

Roll when you still want the stock and can get paid to wait. Take assignment when you want the shares at your price. Close when the reason for the trade is gone. And whatever you choose, record it: a roll is two trades, and it changes your cost basis. The free [wheel strategy tracker spreadsheet](/tools/wheel-strategy-tracker-spreadsheet/) shows how, and the [cash-secured put calculator](/tools/cash-secured-put-calculator/) checks the new trade's return and breakeven.
