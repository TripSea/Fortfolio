---
title: "What Delta Should You Sell for Covered Calls and Cash-Secured Puts?"
subtitle: "Delta is the single most useful number on an options chain for wheel traders. Here's what it tells you, what it doesn't, and how to pick a range that fits your goals."
description: "How to choose a delta for covered calls and cash-secured puts: what delta means, the income vs assignment trade-off, common ranges, and how to adjust for earnings and volatility."
date: 2026-12-11
tags: [delta, covered-calls, cash-secured-puts, wheel-strategy, greeks, strategy]
---

Pick a strike for a covered call or a cash-secured put and you're really picking a trade-off: more premium now, or a better chance of keeping your shares (or your cash). Delta is the number that puts that trade-off on one scale.

## What delta tells a seller

Delta measures how much an option's price moves when the stock moves $1. A call with a delta of 0.30 gains about $0.30 when the stock rises $1. Put deltas are negative; sellers usually just drop the sign and talk about a "30-delta put".

For sellers, delta has a second, more useful reading: **it's a rough market estimate of the chance the option finishes in the money.** A 0.30-delta call is, very roughly, a 30% chance of your shares being called away at expiration. A 0.20-delta put is roughly a 20% chance of being assigned the shares.

Two cautions:

- It's an approximation from a pricing model, not a promise. Real outcomes depend on what the stock actually does.
- "In the money at expiration" isn't the same as "touched the strike at some point". The stock can cross your strike mid-trade far more often than delta suggests, which matters if you manage trades early.

## The trade-off in one table

| Delta | Premium | Chance of assignment | Typical use |
| --- | --- | --- | --- |
| 0.10–0.15 | Low | Low | Keep the shares; small, steady income |
| 0.20–0.30 | Moderate | Moderate | The most common wheel range |
| 0.35–0.50 | High | High | You'd be happy to be assigned or called away |

Higher delta means more income per trade, but also more assignments, and for covered calls, less of the stock's upside kept.

## Covered calls: how much upside do you want to keep?

- **You want to keep the shares** (long-term holding, low tax basis, a stock you like): sell lower deltas, around 0.10–0.20, and accept smaller premiums.
- **You're fine being called away** at the strike: 0.25–0.35 collects more and is the classic wheel choice.
- **You're below your cost basis:** a higher delta can lock in a loss if you're called away. See [selling covered calls below cost basis](/blog/strategies/covered-calls-below-cost-basis/).

## Cash-secured puts: how badly do you want the stock?

- **You'd buy it today anyway:** a higher delta (0.30–0.40) gets paid more while you wait, with a better chance of getting the shares.
- **You only want it on a dip:** a lower delta (0.15–0.25) puts the strike further below the market, with more cushion and less income.

## Adjusting for the calendar and volatility

- **Earnings:** an earnings report before expiration means a possible big move in either direction. Many sellers skip those expirations or go lower in delta.
- **Ex-dividend dates** matter for calls: see [early assignment before ex-dividend dates](/blog/strategies/covered-calls-ex-dividend-early-assignment/).
- **High implied volatility** raises premiums at every delta. The same delta pays more, but it pays more because the market expects bigger moves.
- **Days to expiration:** the same delta further out pays more in total but less per day. Many wheel traders sell 20 to 45 days out.

## Making it a habit

Pick a delta range you're comfortable with, write it down, and stick to it for a while so you can judge the results fairly. FortFolio Lite's [screeners](/guide/screeners/) let you set a delta range and show chance of profit, cushion and annualized return for every strike in it. To test a single trade, use the [covered call calculator](/tools/covered-call-calculator/) or the [cash-secured put calculator](/tools/cash-secured-put-calculator/).
