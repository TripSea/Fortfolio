---
title: "Covered Calls and Ex-Dividend Dates: When Early Assignment Happens"
subtitle: "Most covered calls are only assigned at expiration. The day before an ex-dividend date is the big exception. Here's how to spot it and what to do."
description: "Why covered calls get assigned early before an ex-dividend date, the time value vs dividend test, a worked example, and four ways to manage the risk."
date: 2026-12-11
tags: [covered-calls, dividends, assignment, options, strategy]
---

US stock options can be exercised any day before they expire, but buyers rarely do it early. Exercising throws away the option's remaining time value, and selling the option usually pays more. There's one regular exception, and covered call sellers on dividend stocks meet it every quarter: **the day before an ex-dividend date.**

## Why call owners exercise before the ex-dividend date

Only people who own the shares before the ex-dividend date get the next dividend. On that date the stock usually opens lower by about the dividend amount. A call owner who wants the dividend has to exercise the day before, becoming a shareholder in time.

That only pays for them when the dividend is worth more than what they give up. The rule of thumb:

**A call is a likely early-exercise candidate when it's in the money and its remaining time value is less than the dividend.**

Time value is the part of the option's price above its in-the-money amount. Near expiration, deep in the money, time value shrinks toward zero, and a $0.50 dividend easily beats it.

## A worked example

You own 100 shares at $48 and sold a $50 call. The day before a $0.60 ex-dividend date, the stock is at $53 and the call trades at $3.15 with 9 days left.

- In-the-money amount: $53 − $50 = $3.00.
- Time value: $3.15 − $3.00 = $0.15.
- Dividend: $0.60, which is more than $0.15.

The call owner gains about $0.45 a share by exercising today instead of holding. Expect your shares to be called away tonight: you'll sell at $50, keep your premium, and miss the dividend.

Now change one thing: the call has 60 days left and trades at $4.10. Time value is $1.10, more than the dividend. Exercising would throw away $1.10 to collect $0.60, so early assignment is unlikely.

## Is early assignment bad?

Not necessarily. If you were happy to sell at the strike, being assigned a few days early just ends the trade sooner. You keep the full premium and the sale price.

It hurts in two cases:

- **You wanted the dividend.** It's gone, along with the shares.
- **You didn't want to sell.** For example, shares with a low tax basis, or a stock you planned to keep wheeling. An unexpected sale can mean an unexpected tax bill.

## Four ways to manage it

1. **Check the calendar before you sell the call.** If an ex-dividend date falls before expiration, decide up front whether you'd mind losing the shares and the dividend.
2. **Choose an expiration that ends before the ex-date,** or a strike further out of the money, so the call is less likely to be deep in the money when the date arrives.
3. **Roll before the ex-date.** If the call is in the money with little time value, roll it up and out to a later expiration. The new option has more time value than the dividend, which removes the incentive. Aim for a net credit.
4. **Buy it back.** If you want to keep the shares and collect the dividend, close the call the day before. Compare the cost with the dividend you'd keep.

## Cash-secured puts and dividends

Puts behave the other way: the drop on the ex-dividend date makes a put more valuable, so put owners have no reason to exercise early to capture a dividend. Deep in-the-money puts can still be exercised early for other reasons, but dividends aren't the usual trigger.

## Let the software watch the dates

Most early assignments surprise people because they forgot the ex-date. FortFolio Lite's [Today page](/guide/today/) flags any in- or near-the-money call with an ex-dividend date before expiration whose time value is below the dividend, which is exactly the test above. Before you sell, check the trade in the free [covered call calculator](/tools/covered-call-calculator/), and see [the covered call guide](/blog/strategies/covered-calls/) for the basics.
