---
title: "The Wheel Strategy in a Roth IRA: What's Allowed and What Changes"
subtitle: "Cash-secured puts and covered calls usually fit inside a Roth IRA. Here's what your broker allows, what changes for taxes, the wash-sale trap across accounts, and how the contribution limit shapes what you can wheel."
description: "Can you run the wheel strategy in a Roth IRA? What brokers allow, how taxes change, the IRA wash-sale trap and how the $7,500 limit sizes your cash-secured puts."
date: 2026-12-14
tags: [wheel-strategy, roth-ira, cash-secured-puts, covered-calls, taxes, ira]
faq:
  - q: "Can you sell cash-secured puts in a Roth IRA?"
    a: "Usually, yes. Most brokers put cash-secured puts and covered calls in their lowest options approval level for IRAs, because both are fully covered: the put by cash, the call by shares. Your broker decides the details, so check its IRA options levels."
  - q: "Do wash sale rules apply to a Roth IRA?"
    a: "Trades inside the Roth don't create deductible losses, so the usual wash-sale bookkeeping doesn't matter there. But if you sell a stock at a loss in a taxable account and buy the same stock in your IRA or Roth IRA within 30 days before or after, the IRS treats it as a wash sale: the loss is disallowed and isn't added to anything. A put assigned in the Roth counts as a purchase."
  - q: "Is option income in a Roth IRA taxed?"
    a: "Premiums, assignments and gains inside a Roth IRA aren't taxed as they happen, and qualified withdrawals are tax-free. Losses inside the account can't be deducted either. Ask a tax professional about your situation."
  - q: "How much money do you need to run the wheel in a Roth IRA?"
    a: "One cash-secured put needs the strike times 100 in cash. With annual contributions capped at $7,500 for 2026, a newer Roth may only cover lower-priced stocks or ETFs. See [how much money you need for the wheel](/blog/strategies/how-much-money-for-the-wheel-strategy/)."
---

Yes, you can usually run the wheel strategy in a Roth IRA. Both of its trades, selling cash-secured puts and selling covered calls, are fully covered, which is what brokers want to see in a retirement account. What changes is everything around the trades: taxes, how much cash you can add, and one wash-sale rule that catches people who trade the same stock in two accounts.

This guide covers US Roth IRAs. It's general education, not tax advice.

## What your broker will let you do

IRAs can't borrow on margin, so the options trades allowed in them are the ones that are fully backed by cash or shares. Schwab, for example, puts [covered calls and cash-secured puts in its most basic IRA options level](https://workplace.schwab.com/story/trading-options-ira), together with protective puts and collars. That's the whole wheel:

- **Cash-secured puts:** the account must hold the strike price times 100 in cash for each contract until the put expires, is bought back or is assigned.
- **Covered calls:** you sell calls only against shares you already hold in the same account, 100 shares per contract.

What you usually can't do in an IRA: sell uncovered (naked) calls, or sell puts backed by margin instead of cash. Spreads often need a separate, higher approval level. Every broker sets its own levels, so check yours before your first trade.

## What changes for taxes

In a taxable account, the wheel creates a steady stream of tax events. Premiums from puts and calls that expire are short-term gains. An assigned put lowers the cost basis of the shares you buy. Shares called away can be a short-term or long-term gain, and some in-the-money calls can even pause your holding period. Our [guide to wheel strategy taxes](/blog/strategies/wheel-strategy-taxes/) walks through it.

Inside a Roth IRA, none of that is taxed as it happens. Premiums, assignments and gains stay in the account, and [qualified withdrawals from a Roth](https://www.irs.gov/retirement-plans/roth-iras) are tax-free. For a strategy that realizes short-term gains all year, that's the main appeal.

The other side: **losses inside a Roth can't be deducted.** A bad assignment that you sell at a loss just shrinks the account, with no tax offset, and the room you lost isn't easy to replace because new contributions are capped.

## The wash-sale trap across accounts

This is the rule that surprises wheel traders who also hold the same stocks in a taxable account. In [Revenue Ruling 2008-5](https://www.irs.gov/pub/irs-irbs/irb08-03.pdf), the IRS said that if you sell stock at a loss in a taxable account and your IRA or Roth IRA buys substantially identical stock within 30 days before or after, the loss is disallowed. Normally a disallowed wash-sale loss is added to the cost basis of the replacement shares. Here, [the loss is simply gone](https://www.kitces.com/blog/irs-shuts-down-wash-sale-evasion-technique/), because the basis inside the IRA isn't increased.

With the wheel, a purchase can happen without you placing a buy order: **a put assigned in your Roth buys the shares.** If you sold the same stock at a loss in your taxable account within the previous 30 days, or do so within the next 30, that assignment can wipe out the loss. The simplest habit is to keep different tickers in each account, or to watch the 61-day window around any loss sale.

## Contribution limits shape what you can wheel

The amount you can put into a Roth each year is capped. The IRS set the [IRA contribution limit at $7,500 for 2026](https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500), with an extra $1,100 catch-up for people 50 and older, and it [stays at $7,500 for 2027](https://www.irs.gov/node/167581). Income limits can reduce or rule out direct Roth contributions.

Because one cash-secured put needs the strike times 100 in cash, a younger Roth may only be able to sell one put at a time, on a stock or ETF priced under about $75. That's a real constraint:

- **One position is not diversified.** If the account can only hold one wheel, a single bad assignment is a big share of it.
- **Lower-priced ETFs can help.** A broad ETF spreads one assignment across many companies.
- **Rollovers and conversions** can bring in more money than annual contributions, but they have their own tax rules. Talk to a tax professional before moving money.

Use the [cash-secured put calculator](/tools/cash-secured-put-calculator/) to see how much cash a given put ties up, and our guide on [how much money you need for the wheel](/blog/strategies/how-much-money-for-the-wheel-strategy/) to size positions.

## Settled cash and the day-to-day

An IRA is a cash account. Money from a sale or a closed option has to settle before it can be used again, and brokers flag trades that rely on cash that hasn't settled yet. For the wheel this mostly matters when you close one put and want to sell another the same day: check your broker's buying power for settled cash first.

Everything else works the way it does in a taxable account. Calls can be [assigned early before an ex-dividend date](/blog/strategies/covered-calls-ex-dividend-early-assignment/), puts can be assigned when a stock drops, and [rolling a covered call](/blog/strategies/rolling-covered-calls/) follows the same math.

## Track it anyway

The IRS won't need your cost basis for trades inside a Roth, but you will. Knowing your real cost basis after every premium is what stops you from selling calls that would lock in a loss. Keep a log with our free [wheel strategy tracker spreadsheet](/tools/wheel-strategy-tracker-spreadsheet/), or let FortFolio's trade tracker keep it for you.

## The short version

- Cash-secured puts and covered calls are usually allowed in a Roth IRA; check your broker's levels.
- Gains and premiums aren't taxed inside the account, but losses can't be deducted.
- Buying the same stock in your Roth within 30 days of a loss sale in a taxable account forfeits the loss, and an assigned put counts as buying.
- The contribution limit caps how many puts a Roth can secure, so start small and diversified.
