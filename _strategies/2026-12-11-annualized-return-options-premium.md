---
title: "How to Calculate Annualized Return on Covered Calls and Cash-Secured Puts"
subtitle: "Annualized return lets you compare a 7-day trade with a 45-day trade. It's also the most misread number in options selling."
description: "The annualized return formula for covered calls and cash-secured puts, worked examples, simple vs compounded annualizing, and why high annualized returns can mislead."
date: 2026-12-11
tags: [annualized-return, covered-calls, cash-secured-puts, math, strategy]
---

A $1.00 premium on a $50 put is 2%. Is that good? It depends entirely on how long your cash is tied up. Annualizing puts every trade on the same yearly scale.

## The formula

**Annualized return = (premium ÷ capital) × (365 ÷ days to expiration)**

What counts as capital:

- **Cash-secured put:** the strike × 100 (some traders subtract the premium you receive; either is fine if you're consistent).
- **Covered call:** the stock's current price × 100, or your cost basis if you prefer to measure against what you paid. Be consistent.

## Worked examples

**Cash-secured put:** $45 strike, $0.90 premium, 30 days.

- Return: $90 ÷ $4,500 = 2.0%
- Annualized: 2.0% × (365 ÷ 30) ≈ 24.3%

**Covered call:** stock at $60, $62 strike, $1.10 premium, 21 days.

- Return if not called: $110 ÷ $6,000 ≈ 1.83%
- Annualized: 1.83% × (365 ÷ 21) ≈ 31.9%
- If called away, add the $2 a share from $60 to $62: ($110 + $200) ÷ $6,000 ≈ 5.17%, or about 89.8% annualized.

## Simple vs compounded

The formula above is simple annualizing: it assumes you earn the same return again and again but don't reinvest the gains. Compounded annualizing assumes you do:

**Compounded = (1 + return)^(365 ÷ days) − 1**

The 30-day put above compounds to about 27.2% instead of 24.3%. Neither is "right"; just know which one a tool shows you. FortFolio's [calculators](/tools/) show simple annualized returns.

## Why a high annualized number can mislead

- **It assumes you can repeat the trade.** Every expiration, at the same return, with no losses. Real trades sometimes get assigned at a loss.
- **Short trades blow up small differences.** A 0.3% return on a 2-day trade annualizes to about 55%. One bad move wipes out weeks of these.
- **High premium usually means high risk.** If a put pays 80% annualized, the market expects a big move, often an earnings report or news.
- **It ignores what happens after assignment.** A put that gets assigned stops being a 24% trade and becomes a stock position.

Use annualized return to compare similar trades, not as a forecast of what your account will earn in a year.

## Better ways to judge a trade

Look at annualized return alongside:

- **Cushion:** how far the stock can fall (puts) before you lose money.
- **Delta / chance of profit:** see [what delta to sell](/blog/strategies/what-delta-to-sell-covered-calls-puts/).
- **Liquidity:** a wide bid-ask spread eats the premium.
- **Events:** earnings and ex-dividend dates before expiration.

FortFolio Lite's [screeners](/guide/screeners/) show all of these together, and the free [cash-secured put calculator](/tools/cash-secured-put-calculator/) and [covered call calculator](/tools/covered-call-calculator/) do the math above for any trade.
