---
title: "Wheel Strategy Taxes: How Covered Calls and Cash-Secured Puts Are Taxed in the US"
subtitle: "Premiums, assignments and covered calls each follow their own tax rules. Here's a plain-English overview of the main ones before you talk to a tax professional."
description: "A plain-English guide to US taxes on the wheel strategy: expired and closed options, assignment and cost basis, qualified covered calls, holding periods, and wash sales."
date: 2026-12-11
tags: [taxes, wheel-strategy, covered-calls, cash-secured-puts, strategy]
---

**This is general information, not tax advice.** Tax rules change and depend on your situation. Talk to a qualified tax professional, and see IRS Publication 550 for the official rules.

The wheel creates a lot of small taxable events. Knowing how each one is treated helps you keep good records and avoid surprises.

## Options that expire or are closed

When an option you sold expires worthless, the premium is a capital gain. If you buy it back, the gain or loss is the premium minus what you paid to close. For options you sell, these gains and losses are short-term regardless of how long the option was open.

## When a put is assigned

If your cash-secured put is assigned, there's no separate tax event for the premium at that point. Instead, the premium **lowers the cost basis** of the shares you buy.

Example: assigned on a $45 put that paid $1.00. Your cost basis is $44 a share. Your holding period for the shares starts on the day you buy them.

## When a covered call is assigned

If your call is assigned, the premium is **added to your sale price**. The gain or loss on the shares is long-term or short-term depending on how long you held the shares.

Example: you bought at $44 and are called away at $47 on a call that paid $0.80. Your sale price is $47.80, so your gain is $3.80 a share.

## Qualified covered calls and holding periods

This is the rule that catches people out. Covered calls are either "qualified" or "unqualified", and the difference can change your holding period.

- A **qualified covered call** generally has more than 30 days to expiration when sold and a strike that isn't "deep in the money" (the exact limit depends on the stock price and the time to expiration).
- Selling a qualified call **at or out of the money** lets your holding period keep running.
- Selling a qualified call **in the money** pauses your holding period while the call is open.
- **Unqualified** covered calls fall under the tax straddle rules, which can reset or suspend your holding period and defer losses.

Why it matters: it can turn what would have been a long-term gain into a short-term one. It can also affect whether your dividends count as qualified dividends.

## Wash sales

If you sell shares at a loss and buy substantially identical shares within 30 days before or after, the loss can be disallowed and added to the new shares' basis. Options can count too: selling a put that gets assigned, or buying a call, within that window can trigger the rule. This often comes up when wheeling the same stock repeatedly after a loss.

## Retirement accounts

In an IRA or other tax-advantaged account, trades aren't taxed as they happen. Many brokers allow covered calls and cash-secured puts in IRAs, which avoids most of these rules (but not the account's own rules). One rule still reaches across accounts: buying the same stock in an IRA within 30 days of selling it at a loss in a taxable account forfeits that loss, and an assigned put counts as buying. See [the wheel strategy in a Roth IRA](/blog/strategies/wheel-strategy-roth-ira/).

## Keep records that make tax time easy

Your broker's 1099-B reports option trades and adjusts basis for assignments, but checking it is easier when you've tracked every trade yourself. The free [wheel tracker spreadsheet](/tools/wheel-strategy-tracker-spreadsheet/) records premiums, assignments and adjusted cost basis per position, and FortFolio's [Portfolio page](/guide/portfolio/) keeps the same history inside the app.
